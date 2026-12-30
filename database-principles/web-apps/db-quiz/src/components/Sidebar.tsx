import { subjects } from '../data/catalog';
import { autoTotal, isAnswered } from '../lib/grade';
import type { Store } from '../lib/store';
import { cn } from '../utils/cn';

interface Props {
  current: string;
  store: Store;
  onClose: () => void;
}

/** 目录：学科 → 类别（测试 / 作业）→ 单份 */
export default function Sidebar({ current, store, onClose }: Props) {
  return (
    <nav aria-label="目录" className="flex h-full w-full flex-col overflow-y-auto px-3 pt-5 pb-8">
      <div className="flex items-start justify-between px-2">
        <div>
          <div className="ticks w-[4.5rem]" aria-hidden />
          <p className="mt-3 text-[17px] font-semibold tracking-tight">答题卡</p>
        </div>
        <button type="button" className="btn lg:hidden" onClick={onClose}>
          关闭
        </button>
      </div>

      {subjects.map((s) => {
        const tests = s.groups.flatMap((g) => g.tests);
        const total = tests.reduce((n, t) => n + t.questions.length, 0);
        return (
          <section key={s.id} className="mt-7">
            <p className="label px-2">学科</p>
            <h2 className="mt-1 px-2 text-[15px] font-semibold">{s.name}</h2>
            <p className="px-2 text-[12.5px] tabular-nums text-mute">
              {s.source} · {tests.length} 份 · {total} 题
            </p>

            {s.groups.map((g) => (
              <div key={g.kind} className="mt-4 ml-2 border-l border-line pl-2">
                <h3 className="label px-2 py-1">
                  {g.kind} <span className="font-normal tabular-nums">{g.tests.length}</span>
                </h3>
                <ol className="mt-0.5 grid gap-px">
                  {g.tests.map((t, i) => {
                    const st = store[t.id];
                    const active = t.id === current;
                    const done = st ? t.questions.filter((q) => isAnswered(st.answers[q.n])).length : 0;
                    return (
                      <li key={t.id}>
                        <a
                          href={`#${t.id}`}
                          aria-current={active ? 'page' : undefined}
                          onClick={onClose}
                          className={cn(
                            'flex min-h-11 items-baseline gap-2 rounded-md px-2 py-2 text-[14px] leading-snug',
                            active ? 'bg-ink text-surface' : 'hover:bg-sunk',
                          )}
                        >
                          <span className={cn('w-4 flex-none font-mono text-[12.5px] tabular-nums', !active && 'text-mute')}>
                            {i + 1}
                          </span>
                          <span className="min-w-0 flex-1">{t.title}</span>
                          <span
                            className={cn(
                              'flex-none text-[12.5px] tabular-nums',
                              active ? 'opacity-80' : st?.submitted ? 'font-semibold text-ok' : 'text-mute',
                            )}
                          >
                            {st?.submitted
                              ? `${st.score ?? 0}/${autoTotal(t.questions)} 分`
                              : done > 0
                                ? `${done}/${t.questions.length}`
                                : `${t.questions.length} 题`}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </section>
        );
      })}

      <p className="mt-auto px-2 pt-8 text-[12.5px] leading-relaxed text-mute">作答自动保存在本机浏览器，刷新不会丢失。</p>
    </nav>
  );
}
