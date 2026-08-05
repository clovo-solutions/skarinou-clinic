import Link from "next/link";

// Global fallback for paths that never reach the locale layout.
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
          background: "#F5F5F3",
          color: "#0A0A0A",
        }}
      >
        <h1 style={{ fontSize: "4rem", margin: 0, color: "#0B63F6" }}>404</h1>
        <p style={{ color: "#6B7280" }}>This page could not be found.</p>
        <Link href="/" style={{ color: "#0B63F6", fontWeight: 600 }}>
          Go home
        </Link>
      </body>
    </html>
  );
}
