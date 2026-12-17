import { useState } from "react";

export function CopyLink({ label }: { label: string }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try { await navigator.clipboard.writeText(window.location.href); setDone(true); }
    catch { setDone(false); window.prompt("Copy this link", window.location.href); }
  }
  return (
    <span>
      <button type="button" className="btn btn-outline" onClick={copy}>{label}</button>
      <span role="status" className="copy-status">{done ? " Link copied. It opens this same page for anyone." : ""}</span>
    </span>
  );
}
