import { plain } from "../lib/md";
import type { Block, Chapter } from "../lib/types";
import { ABBR } from "./abbr";
import { ch1 } from "./ch1";
import { ch2 } from "./ch2";
import { ch3 } from "./ch3";
import { ch4 } from "./ch4";
import { ch5 } from "./ch5";
import { ch6 } from "./ch6";
import { ch7 } from "./ch7";
import { ch8, ch9 } from "./ch89";
import { QUIZ } from "./quiz";

export const CHAPTERS: Chapter[] = [ch1, ch2, ch3, ch4, ch5, ch6, ch7, ch8, ch9];
export { ABBR, QUIZ };
export const LV = { 3: "掌握", 2: "理解", 1: "了解" } as const;
export const SEC_TITLE: Record<string, string> = Object.fromEntries(CHAPTERS.flatMap((c) => c.secs.map((s) => [s.no, s.t])));
export const secHref = (no: string) => `#/ch${parseInt(no)}/${no}`;

const text = (b: Block): string => {
  switch (b.k) {
    case "p": case "h": case "code": return b.x;
    case "ul": case "ol": return b.x.join(" ");
    case "table": return [b.cap ?? "", ...b.head, ...b.rows.flat()].join(" ");
    case "fig": return b.cap;
    case "note": return [...(b.f ?? []), ...(b.w ?? []).flat(), ...b.x].join(" ");
    case "eg": return [b.q, ...b.s, b.a].join(" ");
    default: return "";
  }
};

export interface Hit { kind: "考点" | "缩写" | "题目"; t: string; body: string; href: string; ch: number }
let cache: Hit[] | null = null;
/** 首次打开搜索时才建立索引 */
export const searchIndex = (): Hit[] =>
  (cache ??= [
    ...CHAPTERS.flatMap((c) => c.secs.map((s): Hit => ({ kind: "考点", t: `${s.no} ${s.t}`, body: plain(s.b.map(text).join(" ")), href: secHref(s.no), ch: c.n }))),
    ...ABBR.map((a): Hit => ({ kind: "缩写", t: a.a, body: `${a.en} ${a.zh}。${a.d}`, href: `#/abbr/${encodeURIComponent(a.a)}`, ch: a.ch })),
    ...QUIZ.map((q): Hit => ({ kind: "题目", t: plain(q.q).slice(0, 60), body: plain([q.q, ...(q.o ?? []), ...q.why].join(" ")), href: `#/quiz/${q.id}`, ch: q.ch })),
  ]);
