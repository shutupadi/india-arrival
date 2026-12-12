import Link from "next/link";

// Fallback for requests that never reach a locale (rare). Localised 404s live in app/[locale].
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily: "system-ui, sans-serif",
          padding: "4rem 1.5rem",
          textAlign: "center",
          background: "#FAF9F6",
          color: "#18251F",
        }}
      >
        <h1>Page not found</h1>
        <p>
          <Link href="/" style={{ color: "#174C3C" }}>
            Go to the homepage
          </Link>
        </p>
      </body>
    </html>
  );
}
