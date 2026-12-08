"use client";

/* eslint-disable @next/next/no-html-link-for-pages -- global-error replaces the root layout; plain anchors are intentional */

/** Last-resort boundary: replaces the root layout, so it carries its own html/body and no app styles. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", margin: 0, padding: "4rem 1.5rem", background: "#F5F4EF", color: "#161816" }}>
        <main id="main" style={{ maxWidth: "40rem", margin: "0 auto" }}>
          <h1>Something went wrong</h1>
          <p>The page failed to load. Try again, or go back home.</p>
          <p style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <button type="button" onClick={() => reset()} style={{ minHeight: "2.75rem", padding: "0 1.25rem", font: "inherit" }}>
              Try again
            </button>
            <a href="/" style={{ alignSelf: "center", color: "inherit" }}>Back to home</a>
            <a href="/talk" style={{ alignSelf: "center", color: "inherit" }}>Start your brief</a>
          </p>
        </main>
      </body>
    </html>
  );
}
