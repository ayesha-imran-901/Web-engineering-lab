import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Study Group Finder",
  description: "Find and join study groups.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content">Skip to content</a>
        <header>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/add">Add Study Group</Link>
            <Link href="/office-hours">Office Hours</Link>
            <Link href="/feedback">Feedback</Link>
            <Link href="/register">Register</Link>
            <Link href="/login">Log in</Link>
            <Link href="/account">My account</Link>
          </nav>
        </header>
        <main id="main-content">{children}</main>
        <footer>
          <p>Contact your instructor for help.</p>
        </footer>
      </body>
    </html>
  );
}