"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  languageCodes,
  languageNames,
  localeStorageKey,
  locales,
  switchLocaleHref,
  type Locale,
} from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    function onPointer(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function choose(next: Locale) {
    try {
      window.localStorage.setItem(localeStorageKey, next);
    } catch {
      // Ignore private-mode storage failures; navigation still works.
    }
    setOpen(false);
    router.push(switchLocaleHref(pathname, next));
  }

  return (
    <div className="lang-switch" ref={rootRef}>
      <button
        type="button"
        className="lang-switch-btn"
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="listbox"
        aria-label={dict.languageMenu}
        onClick={() => setOpen((value) => !value)}
      >
        {languageCodes[locale]}
        <span aria-hidden="true">▾</span>
      </button>
      {open ? (
        <ul className="lang-switch-menu" id={menuId} role="listbox" aria-label={dict.language}>
          {locales.map((item) => (
            <li key={item} role="option" aria-selected={item === locale}>
              <button type="button" onClick={() => choose(item)}>
                <span className="lang-code">{languageCodes[item]}</span>
                {languageNames[item]}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
