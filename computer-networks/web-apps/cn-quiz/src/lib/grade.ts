import type { AllocField, AnswerValue, BlankField, Field, FieldResult, Question, Result } from '../types';

export const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

/** 全角转半角、去空白、转大写 */
export const norm = (s: string | undefined) =>
  (s ?? '').normalize('NFKC').replace(/\s+/g, '').toUpperCase();

/** 提取所有整数并用 - 连接：用于区间、序列、路径类答案 */
export const ints = (s: string) => (norm(s).match(/\d+/g) || []).join('-');

export function parseNum(raw: string): number | null {
  const s = norm(raw).replace(/，/g, '');
  const frac = s.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
  if (frac) return Number(frac[1]) / Number(frac[2]);
  const m = s.match(/-?\d+(?:\.\d+)?(?:E[-+]?\d+)?/);
  if (!m) return null;
  let v = parseFloat(m[0]);
  if (s.includes('%')) v /= 100;
  return Number.isFinite(v) ? v : null;
}

function gradeBlank(f: BlankField, v: string | undefined): FieldResult {
  const raw = (v ?? '').trim();
  if (!raw) return { filled: false, ok: false };
  const n = norm(raw);
  if (f.mode === 'ints') {
    const a = ints(raw);
    const ok = f.accept.some((x) => {
      const ax = ints(x);
      if (ax) return ax === a;
      return n.includes(norm(x));
    });
    return { filled: true, ok };
  }
  if (f.accept.some((x) => norm(x) === n)) return { filled: true, ok: true };
  const targets = [...(f.num !== undefined ? [f.num] : []), ...(f.nums ?? [])];
  if (targets.length) {
    const val = parseNum(raw);
    if (val !== null && targets.some((t) => Math.abs(val - t) <= (f.tol ?? 0) + 1e-9)) return { filled: true, ok: true };
  }
  return { filled: true, ok: false };
}

export function parsePairs(raw: string): [string, string][] {
  const out: [string, string][] = [];
  const seen = new Set<string>();
  for (const line of (raw ?? '').split(/[\n;；,，、]+/)) {
    const s = norm(line).replace(/_?MAC|接口|端口|PORT/g, '');
    const m = s.match(/([A-Z])[^A-Z0-9]*(\d+)/);
    if (m && !seen.has(m[1] + m[2])) {
      seen.add(m[1] + m[2]);
      out.push([m[1], m[2]]);
    }
  }
  return out;
}

export interface Cidr {
  addr: number;
  len: number;
  size: number;
}
export function parseCidr(s: string): Cidr | null {
  const m = norm(s).match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/);
  if (!m) return null;
  const p = m.slice(1, 5).map(Number);
  const len = Number(m[5]);
  if (p.some((x) => x > 255) || len > 32) return null;
  const addr = p[0] * 2 ** 24 + p[1] * 2 ** 16 + p[2] * 2 ** 8 + p[3];
  return { addr, len, size: 2 ** (32 - len) };
}
export const ipStr = (n: number) =>
  [Math.floor(n / 2 ** 24) % 256, Math.floor(n / 2 ** 16) % 256, Math.floor(n / 2 ** 8) % 256, n % 256].join('.');

function gradeAlloc(f: AllocField, v: string[] | undefined): FieldResult {
  const parent = parseCidr(f.parent)!;
  const vals = f.items.map((_, i) => (v?.[i] ?? '').trim());
  const parsed = vals.map((x) => (x ? parseCidr(x) : null));
  const cells = f.items.map((it, i) => {
    if (!vals[i]) return { filled: false, ok: false, msg: '未填写' };
    const c = parsed[i];
    if (!c) return { filled: true, ok: false, msg: '格式应为 a.b.c.d/n' };
    if (c.addr % c.size !== 0) {
      const base = c.addr - (c.addr % c.size);
      return { filled: true, ok: false, msg: `起始地址未按块大小对齐：/${c.len} 的块应从 ${ipStr(base)} 起` };
    }
    if (c.addr < parent.addr || c.addr + c.size > parent.addr + parent.size)
      return { filled: true, ok: false, msg: `超出了 ${f.parent} 的范围` };
    const cap = c.len >= 31 ? c.size : c.size - 2;
    if (!it.p2p && c.len >= 31)
      return { filled: true, ok: false, msg: `/${c.len} 没有可分配给主机的地址（局域网至少 /30）` };
    if (cap < it.need)
      return { filled: true, ok: false, msg: `容量不足：/${c.len} 可用 ${cap} 个地址，至少需要 ${it.need} 个` };
    for (let j = 0; j < f.items.length; j++) {
      const o = parsed[j];
      if (j === i || !o) continue;
      if (!(c.addr + c.size <= o.addr || o.addr + o.size <= c.addr))
        return { filled: true, ok: false, msg: `与 ${f.items[j].name} 的地址块重叠` };
    }
    return {
      filled: true,
      ok: true,
      msg: `${ipStr(c.addr)} ~ ${ipStr(c.addr + c.size - 1)}，可用 ${cap} 个 ≥ 需要 ${it.need} 个`,
    };
  });
  return { filled: cells.some((c) => c.filled), ok: cells.every((c) => c.ok), cells };
}

export function gradeField(f: Field, v: string | string[] | undefined): FieldResult {
  switch (f.t) {
    case 'blank':
      return gradeBlank(f, v as string | undefined);
    case 'pick': {
      const s = (v as string) ?? '';
      return { filled: !!s, ok: s === f.answer };
    }
    case 'essay': {
      const text = ((v as string) ?? '').toLowerCase();
      const filled = text.trim().length > 0;
      const hits = f.points.map((p) => filled && p.kw.some((k) => text.includes(k.toLowerCase())));
      return { filled, ok: filled && hits.every(Boolean), hits };
    }
    case 'wave': {
      const s = (v as string) ?? '';
      const filled = /[HLUD]/.test(s);
      if (s === f.answer) return { filled, ok: true };
      if (f.mode === 'man') {
        const flip = f.answer.replace(/[UD]/g, (c) => (c === 'U' ? 'D' : 'U'));
        if (s === flip)
          return { filled, ok: true, note: '你用的是另一种约定（0 = 高→低，1 = 低→高），按该约定作图正确。' };
      }
      return { filled, ok: false };
    }
    case 'pairs': {
      const got = parsePairs((v as string) ?? '');
      const key = (p: [string, string]) => `${p[0]} → 接口 ${p[1]}`;
      const ans = f.answer.map(key);
      const mine = got.map(key);
      const right = mine.filter((x) => ans.includes(x));
      const extra = mine.filter((x) => !ans.includes(x));
      const missing = ans.filter((x) => !mine.includes(x));
      return {
        filled: ((v as string) ?? '').trim().length > 0,
        ok: extra.length === 0 && missing.length === 0,
        right,
        extra,
        missing,
      };
    }
    case 'alloc':
      return gradeAlloc(f, v as string[] | undefined);
    case 'grid': {
      const arr = (v as string[]) ?? [];
      const cells = f.answer.map((a, i) => {
        const x = (arr[i] ?? '').trim();
        return { filled: !!x, ok: !!x && norm(x) === norm(a) };
      });
      return { filled: cells.some((c) => c.filled), ok: cells.every((c) => c.ok), cells };
    }
  }
}

export function isAnswered(q: Question, v: AnswerValue): boolean {
  if (q.options) return typeof v === 'string' && v.length > 0;
  if (!q.fields || !Array.isArray(v)) return false;
  return q.fields.some((f, i) => gradeField(f, v[i]).filled);
}

export function gradeQuestion(q: Question, v: AnswerValue): Result {
  if (q.options) {
    const mine = typeof v === 'string' ? v : '';
    if (!mine) return { status: 'blank', text: '未作答', fields: [] };
    if (mine === q.answer) return { status: 'correct', text: '回答正确', fields: [] };
    if (q.kind === 'multi') {
      const ans = q.answer ?? '';
      const subset = mine.split('').every((c) => ans.includes(c));
      if (subset) return { status: 'partial', text: '漏选', fields: [] };
      return { status: 'wrong', text: '有错选', fields: [] };
    }
    return { status: 'wrong', text: '回答错误', fields: [] };
  }
  const fs = q.fields ?? [];
  const arr = Array.isArray(v) ? v : [];
  const res = fs.map((f, i) => gradeField(f, arr[i]));
  if (!res.some((r) => r.filled)) return { status: 'blank', text: '未作答', fields: res };
  const onlyEssay = fs.every((f) => f.t === 'essay');
  if (res.every((r) => r.ok))
    return { status: 'correct', text: onlyEssay ? '要点齐全' : '全部正确', fields: res };
  if (onlyEssay) return { status: 'partial', text: '要点待补充', fields: res };
  const anyOk = res.some((r) => r.ok || r.cells?.some((c) => c.ok) || (r.right?.length ?? 0) > 0 || r.hits?.some(Boolean));
  return anyOk
    ? { status: 'partial', text: '部分正确', fields: res }
    : { status: 'wrong', text: '回答错误', fields: res };
}
