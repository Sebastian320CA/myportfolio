"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";

const LINKS = [
    { href: "/", key: "home" },
    { href: "/projects", key: "projects" },
    { href: "/about", key: "about" },
    { href: "/credentials", key: "credentials" },
] as const;

const NavBar = () => {
    const t = useTranslations("nav");
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    const closeMenu = () => setIsOpen(false);
    const isActive = (href: string) =>
        href === "/" ? pathname === "/" : pathname.startsWith(href);

    return (
        <header className="sticky top-0 z-50 border-b border-line bg-ink/80 backdrop-blur-md">
            <div className="container mx-auto flex h-14 items-center justify-between px-4 sm:px-6">
                <Link
                    href="/"
                    onClick={closeMenu}
                    className="group flex items-center gap-3"
                >
                    <Image
                        src="/penguin.webp"
                        alt={t("logoAlt")}
                        width={287}
                        height={353}
                        className="h-9 w-auto transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-105"
                        priority
                    />
                    <span className="text-sm font-bold">
                        <span className="text-accent">sebastian</span>
                        <span className="text-cyan">@archlinux</span>
                    </span>
                </Link>

                <div className="flex items-center gap-4">
                    <nav className="hidden md:block" aria-label="Main">
                        <ul className="flex items-center gap-6 text-sm">
                            {LINKS.map(({ href, key }) => (
                                <li key={href}>
                                    <Link
                                        href={href}
                                        aria-current={isActive(href) ? "page" : undefined}
                                        className={`inline-flex items-center gap-1.5 transition-colors hover:text-fg ${
                                            isActive(href) ? "text-fg" : "text-muted"
                                        }`}
                                    >
                                        <span
                                            className={isActive(href) ? "text-accent" : "text-dim"}
                                            aria-hidden="true"
                                        >
                                            ❯
                                        </span>
                                        {t(key)}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <LanguageSwitcher />

                    <button
                        type="button"
                        onClick={() => setIsOpen(!isOpen)}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-soft transition-colors hover:text-fg md:hidden"
                        aria-label={isOpen ? t("closeMenu") : t("openMenu")}
                        aria-expanded={isOpen}
                    >
                        <span aria-hidden="true" className="text-xl leading-none">
                            {isOpen ? "×" : "☰"}
                        </span>
                    </button>
                </div>
            </div>

            {isOpen && (
                <nav
                    className="border-t border-line bg-ink md:hidden"
                    aria-label="Mobile"
                >
                    <ul className="container mx-auto space-y-1 px-4 py-3">
                        {LINKS.map(({ href, key }) => (
                            <li key={href}>
                                <Link
                                    href={href}
                                    onClick={closeMenu}
                                    aria-current={isActive(href) ? "page" : undefined}
                                    className={`flex items-center gap-2 rounded-md px-3 py-2.5 text-sm transition-colors hover:bg-panel hover:text-fg ${
                                        isActive(href) ? "bg-panel text-fg" : "text-muted"
                                    }`}
                                >
                                    <span
                                        className={isActive(href) ? "text-accent" : "text-dim"}
                                        aria-hidden="true"
                                    >
                                        ❯
                                    </span>
                                    {t(key)}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}
        </header>
    );
};

export default NavBar;
