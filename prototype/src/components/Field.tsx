import { useEffect, useRef, type InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & { id: string; label: string; hint?: string; error?: string };

export function Field({ id, label, hint, error, ...rest }: Props) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={error ? "field field-error" : "field"}>
      <label htmlFor={id}>{label}</label>
      {hint && <span className="hint" id={`${id}-hint`}>{hint}</span>}
      {error && <p className="error-text" id={`${id}-error`}>{error}</p>}
      <input id={id} name={id} aria-invalid={error ? true : undefined} aria-describedby={describedBy} {...rest} />
    </div>
  );
}

export function ErrorSummary({ errors }: { errors: Record<string, string> }) {
  const list = Object.entries(errors);
  const box = useRef<HTMLDivElement>(null);
  // Move focus to the summary once per failed submit, not on every keystroke.
  useEffect(() => { if (Object.keys(errors).length) box.current?.focus(); }, [errors]);
  if (!list.length) return null;
  return (
    <div className="alert alert-error" role="alert" tabIndex={-1} ref={box}>
      <h2>Fix {list.length === 1 ? "this" : `these ${list.length}`} to continue</h2>
      <ul>{list.map(([id, msg]) => <li key={id}><a href={`#${id}`}>{msg}</a></li>)}</ul>
    </div>
  );
}
