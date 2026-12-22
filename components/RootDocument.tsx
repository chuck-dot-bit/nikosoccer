import "@fontsource/barlow/latin-400.css";
import "@fontsource/barlow/latin-500.css";
import "@fontsource/barlow/latin-600.css";
import "@fontsource/barlow/latin-ext-400.css";
import "@fontsource/barlow/latin-ext-500.css";
import "@fontsource/barlow/latin-ext-600.css";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/barlow-condensed/latin-800.css";
import "@fontsource/barlow-condensed/latin-ext-600.css";
import "@fontsource/barlow-condensed/latin-ext-700.css";
import "@fontsource/barlow-condensed/latin-ext-800.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import "@/app/globals.css";

export function RootDocument({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const dict = getDictionary(locale);

  return (
    <html lang={dict.htmlLang}>
      <body>
        <a className="skip" href="#content">
          {dict.skip}
        </a>
        <Header locale={locale} />
        <main id="content">{children}</main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
