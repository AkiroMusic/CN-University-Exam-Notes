import { memo, type ReactNode } from "react";
import { md } from "../lib/md";
import type { Block } from "../lib/types";

/** 正文栅格：左侧窄栏放标签，右侧放内容；窄屏时标签移到内容上方 */
export function Row({ tag, tone, children }: { tag?: ReactNode; tone?: string; children: ReactNode }) {
  return (
    <div className="lg:grid lg:grid-cols-[56px_minmax(0,1fr)] lg:gap-x-6">
      <div className={`text-[14px] font-semibold leading-[29px] ${tone ?? "text-mut"}`}>{tag}</div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

const TONE = { 必背: "text-c", 易错: "text-no", 定性: "text-mut", 定量: "text-mut" } as const;

export function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="scroll-x" tabIndex={0} role="group" aria-label="表格（可横向滚动）">
      <table className="tbl" style={{ minWidth: head.length > 3 ? 620 : head.length > 2 ? 480 : undefined }}>
        <thead>
          <tr>{head.map((c, i) => <th key={i} scope="col">{md(c)}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j}>{md(c)}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const Steps = ({ s }: { s: string[] }) => (
  <ol className="olist">{s.map((x, i) => <li key={i}>{md(x)}</li>)}</ol>
);

function One({ b }: { b: Block }) {
  switch (b.k) {
    case "p":
      return <Row><p>{md(b.x)}</p></Row>;
    case "h":
      return <Row><h3 className="pt-3 text-[18px]">{md(b.x)}</h3></Row>;
    case "ul":
      return <Row><ul className="list">{b.x.map((x, i) => <li key={i}>{md(x)}</li>)}</ul></Row>;
    case "ol":
      return <Row><Steps s={b.x} /></Row>;
    case "table":
      return (
        <Row>
          {b.cap && <p className="mb-1 text-[14px] text-mut">{md(b.cap)}</p>}
          <Table head={b.head} rows={b.rows} />
        </Row>
      );
    case "fig":
      return (
        <Row>
          <figure className="py-2">
            {b.el}
            <figcaption className="mt-3 text-[14px] leading-relaxed text-mut">{md(b.cap)}</figcaption>
          </figure>
        </Row>
      );
    case "lab":
      return <Row tag="演算" tone="text-c">{b.el}</Row>;
    case "code":
      return (
        <Row>
          <pre className="scroll-x rounded-md bg-panel px-4 py-3 font-mono text-[13.5px] leading-[1.75] text-tx" tabIndex={0}>{b.x}</pre>
          {b.cap && <p className="mt-2 text-[14px] text-mut">{md(b.cap)}</p>}
        </Row>
      );
    case "note":
      return (
        <Row tag={b.kind} tone={TONE[b.kind]}>
          {b.f?.map((f, i) => (
            <p key={i} className="font-math text-[19px] leading-[1.9] text-hi">{md(f)}</p>
          ))}
          {b.w && b.w.length > 0 && (
            <dl className="my-1.5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 text-[14.5px] leading-[1.75]">
              {b.w.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="font-math text-hi">{md(k)}</dt>
                  <dd className="text-mut">{md(v)}</dd>
                </div>
              ))}
            </dl>
          )}
          {b.x.length === 1 ? <p>{md(b.x[0])}</p> : b.x.length > 1 && <ul className="list">{b.x.map((x, i) => <li key={i}>{md(x)}</li>)}</ul>}
        </Row>
      );
    case "eg":
      return (
        <Row tag="例题" tone="text-c">
          <div className="rounded-lg bg-panel px-5 py-4">
            <p className="text-hi">{md(b.q)}</p>
            <div className="mt-3 text-[15px]"><Steps s={b.s} /></div>
            <p className="mt-3 text-[15px]"><span className="text-mut">答案　</span><strong>{md(b.a)}</strong></p>
          </div>
        </Row>
      );
  }
}

export const Blocks = memo(({ b }: { b: Block[] }) => (
  <div className="space-y-5">{b.map((x, i) => <One key={i} b={x} />)}</div>
));
