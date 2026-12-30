export interface TestState {
  /** 题号 → 作答（选择题为选项字母数组，填空题为各空内容，简答题为 [正文]） */
  answers: Record<number, string[]>;
  submitted: boolean;
  score?: number;
  /** 题号 → true：拿不准、看解析时要重点看的题（标记 / 锚点） */
  marks?: Record<number, true>;
}

export type Store = Record<string, TestState>;

export const EMPTY_STATE: TestState = { answers: {}, submitted: false, marks: {} };

const KEY = 'answer-sheet/v1';

export function loadStore(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    const data = raw ? JSON.parse(raw) : {};
    if (!data || typeof data !== 'object') return {};
    const out: Store = {};
    for (const [id, v] of Object.entries(data as Record<string, unknown>)) {
      if (!v || typeof v !== 'object') continue;
      const s = v as Partial<TestState>;
      const marks: Record<number, true> = {};
      if (s.marks && typeof s.marks === 'object') {
        for (const [n, on] of Object.entries(s.marks)) if (on === true) marks[Number(n)] = true;
      }
      out[id] = {
        answers: s.answers && typeof s.answers === 'object' ? s.answers : {},
        submitted: s.submitted === true,
        ...(typeof s.score === 'number' ? { score: s.score } : {}),
        marks,
      };
    }
    return out;
  } catch {
    return {};
  }
}

export function saveStore(store: Store) {
  try {
    localStorage.setItem(KEY, JSON.stringify(store));
  } catch {
    /* 隐私模式或空间不足时静默失败，作答仍保留在内存中 */
  }
}
