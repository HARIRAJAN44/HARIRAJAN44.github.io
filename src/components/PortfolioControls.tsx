"use client";

import { useRef } from "react";


export function ResumeButton() {
  const dialog = useRef<HTMLDialogElement>(null);
  const url = process.env.NEXT_PUBLIC_RESUME_URL;
  return <><button className="text-link" onClick={() => dialog.current?.showModal()}>Preview resume <span aria-hidden="true">↗</span></button>
    <dialog ref={dialog} className="resume-dialog" onClick={e => { if (e.target === dialog.current) dialog.current?.close(); }} aria-labelledby="resume-heading">
      <div className="dialog-head"><strong id="resume-heading">Hari Rajan N · Resume</strong><a href={url} download="Hari_Rajan_N_Resume.pdf">Download PDF ↓</a><button aria-label="Close resume" onClick={() => dialog.current?.close()}>×</button></div>
      <iframe src={url} title="Hari Rajan N resume preview" loading="lazy" /><a href={url} target="_blank" rel="noreferrer" className="dialog-fallback">Open PDF in a new tab ↗</a>
    </dialog></>;
}
