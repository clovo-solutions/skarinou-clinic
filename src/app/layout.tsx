import type { ReactNode } from "react";
import "./globals.css";

// The locale layout owns <html>; this root layout simply passes children through
// so that Next.js has a top-level layout as required by the App Router.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
