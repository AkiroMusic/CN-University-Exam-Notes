import type { BlankField, EssayField, Field, Kind, PickField, Question } from '../types';

interface X {
  src?: string;
  img?: string[];
}

/** 单选 */
export const S = (
  no: number,
  stem: string,
  options: string[],
  answer: string,
  notes: string[],
  explain: string,
  x: X = {},
): Question => ({ id: '', no: String(no), kind: 'single', stem, options, answer, notes, explain, src: x.src, imgs: x.img });

/** 多选 */
export const M = (
  no: number,
  stem: string,
  options: string[],
  answer: string,
  notes: string[],
  explain: string,
  x: X = {},
): Question => ({ id: '', no: String(no), kind: 'multi', stem, options, answer, notes, explain, src: x.src, imgs: x.img });

/** 判断 */
export const J = (no: number, stem: string, answer: '对' | '错', notes: string[], explain: string, x: X = {}): Question => ({
  id: '',
  no: String(no),
  kind: 'judge',
  stem,
  options: ['对', '错'],
  answer,
  notes,
  explain,
  src: x.src,
  imgs: x.img,
});

/** 填空（测试） */
export const F = (no: number, stem: string, fields: Field[], explain: string, x: X = {}): Question => ({
  id: '',
  no: String(no),
  kind: 'fill',
  stem,
  fields,
  explain,
  src: x.src,
  imgs: x.img,
});

/** 作业题（计算 / 简答 / 实践） */
export const H = (
  no: string,
  label: string,
  kind: Kind,
  stem: string,
  fields: Field[],
  explain: string,
  x: X & { ref?: string; cols?: number } = {},
): Question => ({ id: '', no, label, kind, stem, fields, explain, src: x.src, imgs: x.img, ref: x.ref, cols: x.cols });

/** 文本填空 */
export const blank = (accept: string | string[], o: Partial<BlankField> = {}): BlankField => ({
  t: 'blank',
  accept: Array.isArray(accept) ? accept : [accept],
  ...o,
});

/** 数值填空（带容差） */
export const numb = (num: number, tol: number, o: Partial<BlankField> = {}): BlankField => ({
  t: 'blank',
  accept: [String(num)],
  num,
  tol,
  ...o,
});

/** 整数序列填空（区间 / 列表 / 路径） */
export const seq = (accept: string | string[], o: Partial<BlankField> = {}): BlankField => ({
  t: 'blank',
  mode: 'ints',
  accept: Array.isArray(accept) ? accept : [accept],
  ...o,
});

export const pick = (label: string, choices: string[], answer: string): PickField => ({ t: 'pick', label, choices, answer });

export const essay = (points: [string, string[]][], o: Partial<EssayField> = {}): EssayField => ({
  t: 'essay',
  points: points.map(([name, kw]) => ({ name, kw })),
  ...o,
});
