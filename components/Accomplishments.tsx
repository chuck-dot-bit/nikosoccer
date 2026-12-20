import { accomplishments, clubSeason } from "@/lib/site";

export function Accomplishments() {
  return (
    <>
      <aside className="season-callout">
        <p className="season-title">{clubSeason.title}</p>
        <p>{clubSeason.line}</p>
      </aside>
      <figure className="badge-frame">
        <img
          src="/images/nationals-badges.jpg"
          alt="Embroidered 2026 Canada Soccer National Championships badges on orange and black kit."
          width={1058}
          height={715}
        />
        <figcaption>2026 Canada Soccer National Championships</figcaption>
      </figure>
      <ol className="results">
        {accomplishments.map((item) => (
          <li key={`${item.year}-${item.title}`}>
            <p className="year">{item.year}</p>
            <div>
              <p className="side">
                {item.side}
                {item.team ? <span className="sr">, {item.team}</span> : null}
              </p>
              <h3>{item.title}</h3>
              {item.mark ? (
                <p className={item.mark === "Silver Medal" ? "medal silver" : "medal"}>{item.mark}</p>
              ) : null}
              {item.team ? <p className="result-team">{item.team}</p> : null}
              {item.detail ? <p>{item.detail}</p> : null}
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
