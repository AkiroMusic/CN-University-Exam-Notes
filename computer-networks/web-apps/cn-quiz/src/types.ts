export type Kind = 'single' | 'multi' | 'judge' | 'fill' | 'calc' | 'essay' | 'practice';

/** 填空：文本 / 数值（带容差）/ 整数序列（区间、列表、路径） */
export interface BlankField {
  t: 'blank';
  label?: string;
  unit?: string;
  accept: string[];
  num?: number;
  /** 其他也可接受的数值（不同口径） */
  nums?: number[];
  tol?: number;
  mode?: 'text' | 'ints';
  show?: string;
  wide?: boolean;
}
/** 小问内的单项选择 */
export interface PickField {
  t: 'pick';
  label: string;
  choices: string[];
  answer: string;
}
/** 简答：按要点关键词粗略匹配 */
export interface EssayField {
  t: 'essay';
  label?: string;
  points: { name: string; kw: string[] }[];
  rows?: number;
  placeholder?: string;
}
/** 画波形：NRZ（H/L）或曼彻斯特（U=低→高，D=高→低） */
export interface WaveField {
  t: 'wave';
  label: string;
  bits: string;
  mode: 'nrz' | 'man';
  answer: string;
}
/** 交换表：若干 (MAC, 接口) 表项，顺序无关 */
export interface PairsField {
  t: 'pairs';
  label: string;
  answer: [string, string][];
  placeholder?: string;
}
/** 地址块划分：答案不唯一，按规则校验 */
export interface AllocField {
  t: 'alloc';
  label: string;
  parent: string;
  items: { name: string; need: number; p2p?: boolean; note?: string }[];
  sample: string[];
}
/** 一行多格（例如各轮次的拥塞窗口） */
export interface GridField {
  t: 'grid';
  label: string;
  cols: string[];
  answer: string[];
}
export type Field = BlankField | PickField | EssayField | WaveField | PairsField | AllocField | GridField;

export interface Question {
  id: string;
  /** 答题卡上的短编号 */
  no: string;
  /** 题目标题（如“教材第 10 题”），缺省为“第 N 题” */
  label?: string;
  kind: Kind;
  /** 真题来源 */
  src?: string;
  stem: string;
  imgs?: string[];
  options?: string[];
  answer?: string;
  /** 逐选项解析，与 options 对齐 */
  notes?: string[];
  fields?: Field[];
  /** 多个填空的分栏数 */
  cols?: number;
  /** 参考答案（主观题） */
  ref?: string;
  /** 详解 */
  explain: string;
}

export interface Section {
  title?: string;
  desc?: string;
  questions: Question[];
}

export interface QSet {
  id: string;
  group: 'test' | 'hw';
  title: string;
  chapter: string;
  meta?: string;
  note?: string;
  sections: Section[];
}

export interface Subject {
  id: string;
  name: string;
  desc: string;
  groups: { id: 'test' | 'hw'; name: string; desc: string; sets: QSet[] }[];
}

export type Status = 'correct' | 'wrong' | 'partial' | 'blank';

export interface FieldResult {
  filled: boolean;
  ok: boolean;
  /** 备注，如“按另一种约定正确” */
  note?: string;
  /** essay：各要点是否命中 */
  hits?: boolean[];
  /** grid / alloc：逐格结果 */
  cells?: { filled: boolean; ok: boolean; msg?: string }[];
  /** pairs：对 / 多 / 漏 */
  right?: string[];
  extra?: string[];
  missing?: string[];
}

export interface Result {
  status: Status;
  /** 状态文字 */
  text: string;
  fields: FieldResult[];
}

export type AnswerValue = string | (string | string[] | undefined)[] | undefined;
