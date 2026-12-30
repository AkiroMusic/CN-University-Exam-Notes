import type { FillQ, Question } from '../types';

export type Status = 'correct' | 'wrong' | 'blank' | 'manual';

export interface Verdict {
  status: Status;
  earned: number;
  /** 填空题：每个空是否正确 */
  blanks?: boolean[];
}

export const isAnswered = (v?: string[]) => !!v && v.some((s) => s.trim() !== '');

/** 统一全半角、大小写，去掉空白、引号和常见标点，避免“ADD phone / add phone”这类误判 */
const norm = (s: string) =>
  s
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\s'"‘’“”`´，,。.;；、:：()[\]【】《》<>]/g, '');

function gradeFill(q: FillQ, v: string[] | undefined): boolean[] {
  const given = q.blanks.map((_, i) => norm(v?.[i] ?? ''));
  const accept = q.blanks.map((list) => list.map(norm));
  if (!q.unordered) return given.map((g, i) => g !== '' && accept[i].includes(g));
  const used = new Set<number>();
  return given.map((g) => {
    if (!g) return false;
    const j = accept.findIndex((list, k) => !used.has(k) && list.includes(g));
    if (j < 0) return false;
    used.add(j);
    return true;
  });
}

export function grade(q: Question, v: string[] | undefined): Verdict {
  if (q.type === 'essay') return { status: 'manual', earned: 0 };
  const answered = isAnswered(v);
  if (q.type === 'fill') {
    const blanks = gradeFill(q, v);
    const ok = blanks.every(Boolean);
    return { status: ok ? 'correct' : answered ? 'wrong' : 'blank', earned: ok ? q.points : 0, blanks };
  }
  if (!answered) return { status: 'blank', earned: 0 };
  const mine = [...(v ?? [])].sort().join('');
  const ok = mine === q.answer || !!q.alt?.includes(mine);
  return { status: ok ? 'correct' : 'wrong', earned: ok ? q.points : 0 };
}

/** 可自动判分的总分（主观题不计入） */
export const autoTotal = (qs: Question[]) =>
  qs.reduce((s, q) => s + (q.type === 'essay' ? 0 : q.points), 0);

export const fullTotal = (qs: Question[]) => qs.reduce((s, q) => s + q.points, 0);
