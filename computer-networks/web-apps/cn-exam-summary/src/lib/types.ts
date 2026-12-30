import type { ReactNode } from "react";

export type NoteKind = "必背" | "易错" | "定性" | "定量";

export type Block =
  | { k: "p"; x: string }
  | { k: "h"; x: string }
  | { k: "ul" | "ol"; x: string[] }
  | { k: "table"; head: string[]; rows: string[][]; cap?: string }
  | { k: "fig"; cap: string; el: ReactNode }
  | { k: "lab"; el: ReactNode }
  | { k: "code"; x: string; cap?: string }
  | { k: "note"; kind: NoteKind; x: string[]; f?: string[]; w?: [string, string][] }
  | { k: "eg"; q: string; s: string[]; a: string };

/** 3 掌握（大题/高频） 2 理解（选择/简答） 1 了解（低频） */
export type Level = 1 | 2 | 3;

export interface Section { no: string; t: string; lv: Level; b: Block[] }
export interface Chapter { n: number; t: string; core: string; how: string; secs: Section[] }

export const p = (x: string): Block => ({ k: "p", x });
export const h = (x: string): Block => ({ k: "h", x });
export const ul = (...x: string[]): Block => ({ k: "ul", x });
export const ol = (...x: string[]): Block => ({ k: "ol", x });
export const table = (head: string[], rows: string[][], cap?: string): Block => ({ k: "table", head, rows, cap });
export const fig = (cap: string, el: ReactNode): Block => ({ k: "fig", cap, el });
export const lab = (el: ReactNode): Block => ({ k: "lab", el });
export const code = (x: string, cap?: string): Block => ({ k: "code", x, cap });
export const must = (...x: string[]): Block => ({ k: "note", kind: "必背", x });
export const trap = (...x: string[]): Block => ({ k: "note", kind: "易错", x });
export const qual = (...x: string[]): Block => ({ k: "note", kind: "定性", x });
/** 定量分析：f 公式，w 符号说明，x 解读 */
export const quant = (f: string[], w: [string, string][], ...x: string[]): Block => ({ k: "note", kind: "定量", f, w, x });
export const eg = (q: string, s: string[], a: string): Block => ({ k: "eg", q, s, a });

export type QType = "单选" | "判断" | "计算" | "简答";
export interface Question {
  id: string;
  ch: number;
  type: QType;
  q: string;
  /** 单选的选项 */
  o?: string[];
  /** 单选：正确下标；判断：1 对 0 错 */
  a?: number;
  /** 解析；计算与简答为分步解答 */
  why: string[];
  /** 对应考点 */
  sec: string;
}

export interface Abbr { a: string; en: string; zh: string; d: string; ch: number }
