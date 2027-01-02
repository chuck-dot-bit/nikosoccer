import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

export function ScholarshipQuote({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <blockquote className="scholarship-quote">
      <p>{dict.scholarshipQuote}</p>
      <footer>{dict.scholarshipAttr}</footer>
    </blockquote>
  );
}
