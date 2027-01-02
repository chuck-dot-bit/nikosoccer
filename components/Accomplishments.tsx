import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { accomplishments } from "@/lib/site";

export function Accomplishments({ locale = "en" }: { locale?: Locale }) {
  const dict = getDictionary(locale);
  const copy = dict.accomplishments;

  return (
    <>
      <p className="accomplishments-intro">{copy.intro}</p>
      <aside className="season-callout">
        <p className="season-title">{copy.seasonTitle}</p>
        <p>{copy.seasonLine}</p>
      </aside>
      <figure className="badge-frame">
        <img
          src="/images/nationals-badges.jpg"
          alt={copy.badgeAlt}
          width={1058}
          height={715}
        />
        <figcaption>{copy.badgeCaption}</figcaption>
      </figure>
      <ol className="results">
        {accomplishments.map((item) => {
          const side = item.side === "School" ? copy.school : copy.club;
          const mark =
            item.mark === "Gold Medal"
              ? copy.gold
              : item.mark === "Silver Medal"
                ? copy.silver
                : item.mark === "Nationals"
                  ? copy.nationals
                  : null;
          const detail = item.detail ? copy.shootoutDetail : null;

          return (
            <li key={`${item.year}-${item.title}`}>
              <p className="year">{item.year}</p>
              <div>
                <p className="side">
                  {side}
                  {item.team ? <span className="sr">, {item.team}</span> : null}
                </p>
                <h3>{item.title}</h3>
                {mark ? (
                  <p className={item.mark === "Silver Medal" ? "medal silver" : "medal"}>{mark}</p>
                ) : null}
                {item.team ? <p className="result-team">{item.team}</p> : null}
                {detail ? <p>{detail}</p> : null}
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
