"use client";

import { fontVariables } from "@/app/fonts";
import "./globals.css";

// Only used when the root layout itself fails, so it needs its own <html>
export default function GlobalError({ retry }) {
  return (
    <html lang="en" className={`dark ${fontVariables} antialiased`}>
      <body>
        <title>Something went wrong | Kaj</title>
        <main role="alert" className="mx-auto max-w-md px-4 py-24 text-center">
          <h1 className="font-title text-2xl">Something went wrong</h1>
          <p className="mt-2 text-muted">Kaj couldn&apos;t be loaded. Please try again.</p>
          <button type="button" onClick={() => retry()} className="button button--primary mt-6">
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
