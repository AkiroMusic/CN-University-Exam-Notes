import type { Block, ChoiceQ, EssayQ, Explain, FillQ, Question } from '../types';

type Stem = string | Block[];
type Draft = Omit<ChoiceQ, 'n'> | Omit<FillQ, 'n'> | Omit<EssayQ, 'n'>;

interface Opt {
  /** 分值，默认 1 */
  pts?: number;
  /** 其他同样判对的选项组合 */
  alt?: string[];
  /** 题干补充说明 */
  note?: string;
}

const arr = (s: Stem): Block[] => (typeof s === 'string' ? [s] : s);

const choice = (
  type: ChoiceQ['type'],
  stem: Stem,
  options: Block[],
  answer: string,
  explain: Explain,
  o: Opt,
): Omit<ChoiceQ, 'n'> => ({
  type,
  points: o.pts ?? 1,
  stem: arr(stem),
  options,
  answer,
  explain,
  alt: o.alt,
  note: o.note,
});

/** 单选题 */
export const S = (stem: Stem, options: Block[], answer: string, explain: Explain, o: Opt = {}): Draft =>
  choice('single', stem, options, answer, explain, o);

/** 多选题 */
export const M = (stem: Stem, options: Block[], answer: string, explain: Explain, o: Opt = {}): Draft =>
  choice('multi', stem, options, answer, explain, o);

/** 判断题：answer 为 true 表示“对” */
export const J = (stem: Stem, answer: boolean, explain: Explain, o: Opt = {}): Draft =>
  choice('judge', stem, ['对', '错'], answer ? 'A' : 'B', explain, o);

/** 填空题：blanks 为每个空可接受的写法 */
export const F = (
  stem: Stem,
  blanks: string[][],
  ex: Explain & { show?: string; unordered?: boolean },
  o: Opt = {},
): Draft => {
  // show（展示用参考答案）与 unordered（各空可调换顺序）和解析写在一起，书写更顺手
  const { show, unordered, ...explain } = ex;
  return { type: 'fill', points: o.pts ?? 1, stem: arr(stem), blanks, explain, unordered, show, note: o.note };
};

/** 简答题（主观题，不自动判分） */
export const E = (stem: Stem, reference: Block[], explain: Explain, o: Opt = {}): Draft => ({
  type: 'essay',
  points: o.pts ?? 1,
  stem: arr(stem),
  reference,
  explain,
  note: o.note,
});

/** 数据表格（单元格不换行） */
export const T = (rows: string[][], caption?: string): Block => ({ table: rows, caption });
/** 说明性表格（单元格可换行） */
export const TW = (rows: string[][], caption?: string): Block => ({ table: rows, caption, wrap: true });
/** 代码块 */
export const C = (code: string): Block => ({ code });

/** 按顺序编题号 */
export const number = (list: Draft[]): Question[] => list.map((q, i) => ({ ...q, n: i + 1 }) as Question);
