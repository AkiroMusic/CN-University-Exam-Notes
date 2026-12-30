import { useSyncExternalStore } from "react";

interface State {
  /** 已掌握的考点编号 */
  done: Record<string, 1>;
  /** 题目作答：单选/判断存所选下标；计算/简答存 1 会 0 不会 */
  ans: Record<string, number>;
}

const KEY = "cn-review-v1";
let state: State = { done: {}, ans: {} };
try {
  const raw = localStorage.getItem(KEY);
  if (raw) state = { ...state, ...(JSON.parse(raw) as Partial<State>) };
} catch {
  /* 隐私模式下不可用，退化为内存状态 */
}

const subs = new Set<() => void>();
const subscribe = (f: () => void) => {
  subs.add(f);
  return () => void subs.delete(f);
};

function commit(next: State) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* 忽略写入失败 */
  }
  subs.forEach((f) => f());
}

/** 选择器需返回原始值或 state 内的稳定引用 */
export const useStore = <T,>(sel: (s: State) => T): T => useSyncExternalStore(subscribe, () => sel(state));

export function toggleDone(no: string) {
  const done = { ...state.done };
  if (done[no]) delete done[no];
  else done[no] = 1;
  commit({ ...state, done });
}

export function setAnswer(id: string, v: number | null) {
  const ans = { ...state.ans };
  if (v === null) delete ans[id];
  else ans[id] = v;
  commit({ ...state, ans });
}

export function clearAnswers(ids: string[]) {
  const ans = { ...state.ans };
  ids.forEach((i) => delete ans[i]);
  commit({ ...state, ans });
}

/* 当前阅读到的考点，仅供侧栏高亮，不触发正文重渲染 */
let active = "";
const asubs = new Set<() => void>();
export const setActive = (v: string) => {
  if (v === active) return;
  active = v;
  asubs.forEach((f) => f());
};
export const useActive = () =>
  useSyncExternalStore(
    (f) => {
      asubs.add(f);
      return () => void asubs.delete(f);
    },
    () => active,
  );

/* 哈希路由 */
const hsub = (f: () => void) => {
  addEventListener("hashchange", f);
  return () => removeEventListener("hashchange", f);
};
export const useHash = () => useSyncExternalStore(hsub, () => location.hash.replace(/^#\/?/, ""));
