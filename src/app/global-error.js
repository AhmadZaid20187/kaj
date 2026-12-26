"use client";

import { fontVariables } from "@/app/fonts";
import "./globals.css";

// Only used when the root layout itself fails, so it needs its own <html>. It doesn't
// know the language, so its text is in both.
export default function GlobalError({ retry }) {
  return (
    <html lang="en" className={`${fontVariables} antialiased`}>
      <body>
        <title>কিছু একটা সমস্যা হয়েছে / Something went wrong | Kaj</title>
        <main role="alert" className="mx-auto max-w-md px-4 py-24 text-center">
          <div lang="bn">
            <h1 className="text-2xl font-semibold tracking-tight">কিছু একটা সমস্যা হয়েছে</h1>
            <p className="mt-2 text-muted">কাজ খোলা যায়নি। আবার চেষ্টা করুন।</p>
          </div>
          <div className="mt-6">
            <h2 className="text-2xl font-semibold tracking-tight">Something went wrong</h2>
            <p className="mt-2 text-muted">Kaj couldn&apos;t be loaded. Please try again.</p>
          </div>
          <button type="button" onClick={() => retry()} className="button button--primary mt-6">
            <span lang="bn">আবার চেষ্টা করুন</span> / Try again
          </button>
        </main>
      </body>
    </html>
  );
}
