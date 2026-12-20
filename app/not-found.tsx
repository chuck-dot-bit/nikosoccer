import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="kicker">404</p>
        <h1>That page is not here</h1>
        <p className="lede">The recruiting profile is on the home page.</p>
      </header>
      <p>
        <Link className="ig" href="/">
          Back to Niko
        </Link>
      </p>
    </div>
  );
}
