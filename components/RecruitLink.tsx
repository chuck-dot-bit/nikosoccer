"use client";

import { useEffect, useState } from "react";
import { recruitingEmail, recruitingGmail, recruitingLabel, recruitingMailto } from "@/lib/site";

export function RecruitLink() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(recruitingEmail);
    } catch {
      const field = document.createElement("textarea");
      field.value = recruitingEmail;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.top = "0";
      field.style.left = "0";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.focus();
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    setCopied(true);
  }

  return (
    <span className="recruit">
      <a className="recruit-link" href={recruitingMailto}>
        {recruitingLabel}
      </a>
      <span className="recruit-actions">
        <button type="button" className={copied ? "recruit-copy is-copied" : "recruit-copy"} onClick={copyEmail}>
          {copied ? "Copied!" : "Copy email"}
        </button>
        <a className="recruit-gmail" href={recruitingGmail} target="_blank" rel="noopener noreferrer">
          Open in Gmail
          <span className="sr"> (opens in a new tab)</span>
        </a>
      </span>
    </span>
  );
}
