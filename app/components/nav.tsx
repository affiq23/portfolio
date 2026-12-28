"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const pages = [
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header>
      <nav aria-label="Main" className="wrap flex h-20 items-center justify-between gap-3">
        <Link href="/" className="flex h-11 items-center font-display text-lg font-bold">
          Home
        </Link>
        <div className="flex gap-2.5 text-[15px] min-[360px]:gap-3.5 font-medium sm:gap-8">
          {pages.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="flex h-11 items-center text-muted transition-colors hover:text-ink aria-[current=page]:text-ink"
            >
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
