"use client";

import { useEffect, useState } from "react";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { recruitingEmail, recruitingGmail, recruitingMailto } from "@/lib/site";

export function RecruitLink({ locale = "en" }: { locale?: Locale }) {
  const dict = getDictionary(locale);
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
        {dict.recruitLabel}
      </a>
      <span className="recruit-actions">
        <button type="button" className={copied ? "recruit-copy is-copied" : "recruit-copy"} onClick={copyEmail}>
          {copied ? dict.copied : dict.copyEmail}
        </button>
        <a className="recruit-gmail" href={recruitingGmail} target="_blank" rel="noopener noreferrer">
          {dict.openGmail}
          <span className="sr">{dict.opensNewTab}</span>
        </a>
      </span>
    </span>
  );
}
