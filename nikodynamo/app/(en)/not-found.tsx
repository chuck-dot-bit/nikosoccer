import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="kicker">404</p>
        <h1>That page is not here</h1>
        <p className="lede">The NikoDynamo home page has the shop, video, and training notes.</p>
      </header>
      <p>
        <Link className="cta" href="/">
          Back to NikoDynamo
        </Link>
      </p>
    </div>
  );
}
