"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "./Link";
import Image from "next/image";

const navigation = [
  { label: "Início", href: "/" },
  { label: "TypeScript", href: "/typescript" },
  { label: "React + Vite", href: "/react-vite" },
  { label: "Next.js", href: "/nextjs" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border-custom bg-background/95 backdrop-blur">
      <nav
        aria-label="Navegação principal"
        className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-4"
      >
        <Link
            href="/"
            className="flex items-center gap-2 font-display text-2xl text-foreground"
            >
            <Image
                src="/logo.webp"
                alt=""
                width={40}
                height={40}
                priority
            />
            <span>
                Front<span className="text-accent">Lab.</span>
            </span>
        </Link>
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center text-foreground transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:hidden"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="menu-principal"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 6h16" />
              <path d="M4 12h16" />
              <path d="M4 18h16" />
            </svg>
          )}
        </button>
        <ul
          id="menu-principal"
          className={`${
            menuOpen ? "flex" : "hidden"
          } absolute left-0 top-full w-full flex-col border-b border-border-custom bg-background px-6 py-5 md:static md:flex md:w-auto md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0`}
        >
          {navigation.map((item) => {
            const active = pathname === item.href;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`block border-b-2 py-3 text-sm transition-colors md:px-3 md:py-1 ${
                    active
                      ? "border-accent font-semibold text-accent"
                      : "border-transparent text-foreground hover:text-accent"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}