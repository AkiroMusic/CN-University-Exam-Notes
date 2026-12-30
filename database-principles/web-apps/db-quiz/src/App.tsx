import { useCallback, useEffect, useRef, useState } from 'react';
import { firstId, locate } from './data/catalog';
import { EMPTY_STATE, loadStore, saveStore, type Store } from './lib/store';
import Sidebar from './components/Sidebar';
import TestView from './components/TestView';
import { cn } from './utils/cn';

const fromHash = () => {
  const id = decodeURIComponent(window.location.hash.slice(1));
  return locate(id) ? id : firstId;
};

export default function App() {
  const [store, setStore] = useState<Store>(loadStore);
  const [id, setId] = useState(fromHash);
  const [nav, setNav] = useState(false);
  const latest = useRef(store);

  useEffect(() => {
    const onHash = () => {
      setId(fromHash());
      setNav(false);
      window.scrollTo(0, 0);
    };
    const onHide = () => saveStore(latest.current);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setNav(false);
    window.addEventListener('hashchange', onHash);
    window.addEventListener('pagehide', onHide);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('pagehide', onHide);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  // 作答写入本机存储（防抖），离开页面时再兜底写一次
  useEffect(() => {
    latest.current = store;
    const t = window.setTimeout(() => saveStore(store), 200);
    return () => window.clearTimeout(t);
  }, [store]);

  // 小屏打开目录抽屉时把键盘焦点移进去
  useEffect(() => {
    if (nav) document.querySelector<HTMLElement>('#toc button')?.focus();
  }, [nav]);

  const at = locate(id)!;
  const { subject, group, test, index } = at;

  useEffect(() => {
    document.title = `${test.title} · ${subject.name}答题卡`;
  }, [test.title, subject.name]);

  const onAnswer = useCallback(
    (n: number, v: string[]) =>
      setStore((s) => {
        const cur = s[id] ?? EMPTY_STATE;
        if (cur.submitted) return s;
        return { ...s, [id]: { ...cur, answers: { ...cur.answers, [n]: v } } };
      }),
    [id],
  );
  const onToggleMark = useCallback(
    (n: number) =>
      setStore((s) => {
        const cur = s[id] ?? EMPTY_STATE;
        const marks = { ...cur.marks };
        if (marks[n]) delete marks[n];
        else marks[n] = true;
        return { ...s, [id]: { ...cur, marks } };
      }),
    [id],
  );
  const onClearMarks = useCallback(
    () =>
      setStore((s) => {
        const cur = s[id] ?? EMPTY_STATE;
        return { ...s, [id]: { ...cur, marks: {} } };
      }),
    [id],
  );
  const onSubmit = useCallback(
    (score: number) => setStore((s) => ({ ...s, [id]: { ...(s[id] ?? EMPTY_STATE), submitted: true, score } })),
    [id],
  );
  const onReset = useCallback(
    () =>
      setStore((s) => {
        const cur = s[id] ?? EMPTY_STATE;
        const marks = cur.marks ?? {};
        // 标记是复习线索，清空作答时保留
        return { ...s, [id]: { ...EMPTY_STATE, marks } };
      }),
    [id],
  );
  const closeNav = useCallback(() => setNav(false), []);

  return (
    <div className="min-h-dvh lg:pl-64">
      {/* 小屏顶栏 */}
      <div className="sticky top-0 z-10 flex h-12 items-center gap-2.5 border-b border-line bg-surface px-3 lg:hidden">
        <button
          type="button"
          className="btn h-9 min-h-0 px-3"
          aria-expanded={nav}
          aria-controls="toc"
          onClick={() => setNav(true)}
        >
          目录
        </button>
        <p className="min-w-0 truncate text-sm">
          <span className="text-mute">
            {subject.name} / {group.kind} {index + 1} ·{' '}
          </span>
          {test.title}
        </p>
      </div>

      {nav && <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={closeNav} aria-hidden />}
      <aside
        id="toc"
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-72 max-w-[86vw] border-r border-line bg-paper lg:z-10 lg:flex lg:w-64',
          nav ? 'flex' : 'hidden',
        )}
      >
        <Sidebar current={id} store={store} onClose={closeNav} />
      </aside>

      <main className="mx-auto max-w-[74rem] px-4 pt-6 pb-28 sm:px-8 sm:pt-10 lg:px-12 xl:pb-20">
        <TestView
          key={id}
          subject={subject.name}
          kind={group.kind}
          index={index}
          count={group.tests.length}
          test={test}
          state={store[id] ?? EMPTY_STATE}
          onAnswer={onAnswer}
          onToggleMark={onToggleMark}
          onClearMarks={onClearMarks}
          onSubmit={onSubmit}
          onReset={onReset}
        />
      </main>
    </div>
  );
}
