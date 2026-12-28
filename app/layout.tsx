import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Nav from "./components/nav";
import { links } from "./data";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Affiq Mohammed", template: "%s · Affiq Mohammed" },
  description: "CS Graduate · UT Dallas · Full-Stack & DevOps",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${jakarta.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <footer className="wrap">
          <div className="flex flex-wrap items-center justify-between gap-x-8 border-t border-line py-6 text-[15px]">
            <p className="text-muted">Affiq Mohammed</p>
            <div className="flex gap-6 font-medium">
              {[
                { label: "Email", href: `mailto:${links.email}` },
                { label: "GitHub", href: links.github },
                { label: "LinkedIn", href: links.linkedin },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="flex h-11 items-center text-muted transition-colors hover:text-ink"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
