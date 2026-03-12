import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio | Your Name",
  description:
    "Personal developer portfolio to showcase software projects with videos and detailed explanations.",
};

function Navbar() {
  return (
    <header className="border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-black/80">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-sm font-semibold tracking-tight">
          <span className="rounded-full bg-zinc-900 px-2 py-1 text-xs text-white dark:bg-zinc-100 dark:text-black">
            &gt;_
          </span>{" "}
          <span className="align-middle">Your Name</span>
        </Link>
        <nav className="flex gap-4 text-sm text-zinc-700 dark:text-zinc-300">
          <Link
            href="/"
            className="rounded-full px-3 py-1 hover:bg-zinc-100 dark:hover:bg-zinc-900"
          >
            Home
          </Link>
          <Link
            href="/projects"
            className="rounded-full px-3 py-1 hover:bg-zinc-100 dark:hover:bg-zinc-900"
          >
            Projects
          </Link>
          <a
            href="#about"
            className="rounded-full px-3 py-1 hover:bg-zinc-100 dark:hover:bg-zinc-900"
          >
            About
          </a>
          <a
            href="#contact"
            className="rounded-full px-3 py-1 hover:bg-zinc-100 dark:hover:bg-zinc-900"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white/80 py-6 text-sm text-zinc-500 dark:border-zinc-800 dark:bg-black/80 dark:text-zinc-400">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p>&copy; {new Date().getFullYear()} Your Name. All rights reserved.</p>
        <div className="flex gap-4">
          <a
            href="https://github.com/your-username"
            target="_blank"
            rel="noreferrer"
            className="hover:text-zinc-800 dark:hover:text-zinc-200"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/your-linkedin"
            target="_blank"
            rel="noreferrer"
            className="hover:text-zinc-800 dark:hover:text-zinc-200"
          >
            LinkedIn
          </a>
          <a
            href="mailto:you@example.com"
            className="hover:text-zinc-800 dark:hover:text-zinc-200"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1 bg-gradient-to-b from-zinc-50 to-white dark:from-black dark:to-zinc-950">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

