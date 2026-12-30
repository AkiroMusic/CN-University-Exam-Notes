/** 富文本块：纯文本段落（支持 `code`、**加粗**、_{下标}）、表格、代码块 */
export type Block =
  | string
  | { table: string[][]; caption?: string; wrap?: boolean }
  | { code: string };

export interface Explain {
  /** 解题思路 */
  why: Block | Block[];
  /** 逐项辨析，键为选项字母 */
  opts?: Record<string, string>;
  /** 知识点扩展：[术语, 说明] */
  know?: [string, string][];
  /** 易错提醒 */
  tip?: string;
  /** 答案存疑说明（与参考答案不一致或题目本身有瑕疵时） */
  dispute?: string;
}

interface QBase {
  n: number;
  points: number;
  stem: Block[];
  /** 题干下方的补充说明（如原题缺失、笔误） */
  note?: string;
  explain: Explain;
}

export interface ChoiceQ extends QBase {
  type: 'single' | 'multi' | 'judge';
  options: Block[];
  /** 正确选项字母，按字母序拼接，如 "B"、"ACD" */
  answer: string;
  /** 其他同样判对的选项组合 */
  alt?: string[];
}

export interface FillQ extends QBase {
  type: 'fill';
  /** 每个空可接受的写法列表（判分时忽略大小写、空格、引号与标点） */
  blanks: string[][];
  /** 多个空之间是否可以调换顺序 */
  unordered?: boolean;
  /** 展示用的参考答案 */
  show?: string;
}

export interface EssayQ extends QBase {
  type: 'essay';
  reference: Block[];
}

export type Question = ChoiceQ | FillQ | EssayQ;

export interface TestMeta {
  id: string;
  title: string;
  questions: Question[];
}

/** 类别层：测试 / 作业 …… */
export interface Group {
  kind: string;
  tests: TestMeta[];
}

/** 学科层 */
export interface Subject {
  id: string;
  name: string;
  source: string;
  groups: Group[];
}
