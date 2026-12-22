"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="kicker">Error</p>
        <h1>This page did not load</h1>
        <p className="lede">Try it again. If a news feed is down, that section stays empty on its own.</p>
      </header>
      <button type="button" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
