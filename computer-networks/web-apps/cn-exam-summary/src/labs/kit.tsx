import { useId, useState, type ReactNode } from "react";

export function Lab({ t, hint, children }: { t: string; hint?: string; children: ReactNode }) {
  return (
    <section className="lab">
      <h4 className="text-[16px] font-semibold text-hi">{t}</h4>
      {hint && <p className="text-[14px] leading-relaxed text-mut">{hint}</p>}
      <div className="mt-4 space-y-5">{children}</div>
    </section>
  );
}

/** 数字输入：允许中间态为空或非法，仅在合法时回传 */
export function Num({ l, v, set, min = 0, max = 1e12, step }: { l: string; v: number; set: (n: number) => void; min?: number; max?: number; step?: number }) {
  const [s, setS] = useState(String(v));
  const n = Number(s);
  const bad = s.trim() === "" || !Number.isFinite(n) || n < min || n > max;
  const id = useId();
  return (
    <label className="field">
      {l}
      <input
        type="number"
        inputMode="decimal"
        value={s}
        min={min}
        max={max}
        step={step ?? "any"}
        aria-invalid={bad}
        aria-describedby={bad ? id : undefined}
        style={bad ? { borderColor: "var(--no)" } : undefined}
        onChange={(e) => {
          setS(e.target.value);
          const x = Number(e.target.value);
          if (e.target.value.trim() !== "" && Number.isFinite(x) && x >= min && x <= max) set(x);
        }}
      />
      {bad && <span id={id} className="text-no">请输入 {min} 到 {max >= 1e12 ? "足够大的数" : max}</span>}
    </label>
  );
}

export function Pick<T extends string>({ l, v, set, o }: { l: string; v: T; set: (v: T) => void; o: [T, string][] }) {
  return (
    <label className="field">
      {l}
      <select value={v} onChange={(e) => set(e.target.value as T)}>
        {o.map(([k, t]) => <option key={k} value={k}>{t}</option>)}
      </select>
    </label>
  );
}

export const Inputs = ({ children }: { children: ReactNode }) => (
  <div className="grid grid-cols-1 gap-x-4 gap-y-3 min-[420px]:grid-cols-2 md:grid-cols-[repeat(auto-fit,minmax(150px,1fr))]">{children}</div>
);

export const Out = ({ o }: { o: [string, ReactNode][] }) => (
  <dl className="out" aria-live="polite">
    {o.map(([k, v]) => (
      <div key={k}>
        <dt>{k}</dt>
        <dd>{v}</dd>
      </div>
    ))}
  </dl>
);
