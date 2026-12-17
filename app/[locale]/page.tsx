import type { CSSProperties } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
    FaBriefcase,
    FaChevronDown,
    FaEnvelope,
    FaFilePdf,
    FaGithub,
    FaLinkedin,
    FaMapMarkerAlt,
    FaWhatsapp,
    FaYoutube,
} from "react-icons/fa";
import { Link } from "@/i18n/navigation";
import { PROJECTS } from "@/lib/projects";
import { SITE } from "@/lib/site";
import type { TechRef } from "@/lib/tech";
import Penguin from "../components/Penguin";
import Prompt from "../components/Prompt";
import TechChip from "../components/TechChip";
import TerminalWindow from "../components/TerminalWindow";

const MAIN_STACK: TechRef[] = [
    { key: "java" },
    { key: "springBoot" },
    { key: "postgres" },
    { key: "docker" },
    { key: "linux" },
];

const ALSO_STACK: TechRef[] = [
    { key: "typescript" },
    { key: "nextjs" },
    { key: "python" },
];

const secondaryButton =
    "inline-flex items-center gap-2 rounded-md border border-line bg-ink px-4 py-2.5 text-sm font-medium text-soft transition-colors hover:border-blue/60 hover:text-fg";

const primaryButton =
    "inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-ink transition-opacity hover:opacity-90";

/** Output block that sits under a prompt, like the result of a command. */
const outputBlock = "mt-3 border-l-2 border-line pl-4";

/** Starts an animation after `seconds`. Used by the `.reveal` class. */
const at = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

type Props = { params: Promise<{ locale: string }> };

export default async function Home({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations("home");

    const featured = PROJECTS.find((p) => p.id === "chaosbrake")!;
    const highlights = t.raw("featured.highlights") as string[];
    const whatsappUrl = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(
        t("whatsappMessage"),
    )}`;

    return (
        <main className="overflow-x-hidden">
            {/* HERO: a terminal session that types itself out on load. */}
            <section className="container mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-16">
                <TerminalWindow title="sebastian@archlinux: ~">
                    <div className="space-y-7">
                        <div>
                            <Prompt
                                path="~"
                                via={["java", "springBoot"]}
                                command="whoami"
                                animate
                                delay={0.2}
                                duration={0.4}
                            />
                            <div
                                className={`reveal ${outputBlock} grid items-center gap-8 md:grid-cols-[1fr_auto]`}
                                style={at(0.65)}
                            >
                                <div>
                                    <p className="text-sm text-dim">{t("greeting")}</p>
                                    <h1 className="mt-1 break-words text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                                        {SITE.name}
                                    </h1>
                                    <p className="mt-3 text-xl font-semibold text-accent sm:text-3xl">
                                        {t("role")}
                                    </p>
                                    <p className="mt-2 text-sm text-soft sm:text-base">
                                        {t("focus")}
                                    </p>
                                </div>
                                <div className="justify-self-center md:justify-self-end">
                                    <Penguin
                                        says={t("penguin.says")}
                                        alt={t("penguin.alt")}
                                        delay={1}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="reveal" style={at(0.95)}>
                            <Prompt
                                path="~"
                                command="cat about.txt"
                                animate
                                delay={1}
                                duration={0.6}
                            />
                            <div className={`reveal ${outputBlock}`} style={at(1.65)}>
                                <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                                    {t("intro")}
                                </p>
                                <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                                    <span className="inline-flex items-center gap-1.5">
                                        <FaBriefcase className="h-3.5 w-3.5" aria-hidden="true" />
                                        {t("student")}
                                    </span>
                                    <span className="inline-flex items-center gap-1.5">
                                        <FaMapMarkerAlt className="h-3.5 w-3.5" aria-hidden="true" />
                                        {t("location")}
                                    </span>
                                </p>
                                <p className="mt-4 flex items-start gap-2.5 text-sm text-soft">
                                    <span
                                        className="relative mt-1.5 flex h-2 w-2 shrink-0"
                                        aria-hidden="true"
                                    >
                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
                                        <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                                    </span>
                                    {t("openTo")}
                                </p>
                            </div>
                        </div>

                        <div className="reveal relative z-10" style={at(1.95)}>
                            <Prompt
                                path="~/contact"
                                command="ls -l"
                                animate
                                delay={2}
                                duration={0.4}
                            />
                            <div
                                className={`reveal ${outputBlock} flex flex-wrap items-center gap-3`}
                                style={at(2.45)}
                            >
                                <a href={`mailto:${SITE.email}`} className={primaryButton}>
                                    <FaEnvelope className="h-4 w-4" aria-hidden="true" />
                                    {t("emailCta")}
                                </a>
                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={t("whatsappLabel")}
                                    className={secondaryButton}
                                >
                                    <FaWhatsapp className="h-4 w-4 text-accent" aria-hidden="true" />
                                    {t("whatsappCta")}
                                </a>
                                <a
                                    href={SITE.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={secondaryButton}
                                >
                                    <FaGithub className="h-4 w-4" aria-hidden="true" />
                                    GitHub
                                </a>
                                <a
                                    href={SITE.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={secondaryButton}
                                >
                                    <FaLinkedin className="h-4 w-4 text-blue" aria-hidden="true" />
                                    LinkedIn
                                </a>
                                <details className="group/cv relative">
                                    <summary
                                        className={`${secondaryButton} cursor-pointer list-none select-none [&::-webkit-details-marker]:hidden`}
                                    >
                                        <FaFilePdf className="h-4 w-4 text-red" aria-hidden="true" />
                                        {t("cv")}
                                        <FaChevronDown
                                            className="h-3 w-3 transition-transform group-open/cv:rotate-180"
                                            aria-hidden="true"
                                        />
                                    </summary>
                                    <div className="absolute left-0 z-20 mt-2 flex min-w-full flex-col overflow-hidden rounded-md border border-line bg-panel shadow-xl shadow-black/40">
                                        <a
                                            href={SITE.cvEn}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="whitespace-nowrap px-4 py-2.5 text-sm text-soft transition-colors hover:bg-white/5 hover:text-fg"
                                        >
                                            {t("cvEn")}
                                        </a>
                                        <a
                                            href={SITE.cvEs}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="whitespace-nowrap px-4 py-2.5 text-sm text-soft transition-colors hover:bg-white/5 hover:text-fg"
                                        >
                                            {t("cvEs")}
                                        </a>
                                    </div>
                                </details>
                            </div>
                        </div>

                        <div className="reveal" style={at(2.85)} aria-hidden="true">
                            <Prompt path="~" cursor animate delay={2.9} duration={0.1} />
                        </div>
                    </div>
                </TerminalWindow>
            </section>

            {/* STACK */}
            <section className="container mx-auto max-w-5xl px-4 py-8 sm:px-6">
                <Prompt path="~/stack" command="cat stack.txt" />
                <div className={`${outputBlock} space-y-5`}>
                    <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-4">
                        <h2 className="text-sm text-dim lg:w-48 lg:shrink-0">
                            # {t("stack.main")}
                        </h2>
                        <ul className="flex flex-wrap gap-2">
                            {MAIN_STACK.map((tech) => (
                                <TechChip key={tech.key} tech={tech} />
                            ))}
                        </ul>
                    </div>
                    <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-4">
                        <h2 className="text-sm text-dim lg:w-48 lg:shrink-0">
                            # {t("stack.also")}
                        </h2>
                        <ul className="flex flex-wrap gap-2">
                            {ALSO_STACK.map((tech) => (
                                <TechChip key={tech.key} tech={tech} />
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* FEATURED PROJECT */}
            <section className="container mx-auto max-w-5xl px-4 py-8 sm:px-6">
                <Prompt
                    path="~/projects/chaosbrake"
                    branch="main"
                    via={["c", "qnx"]}
                    command="cat README.md"
                />
                <div className={outputBlock}>
                    <p className="mb-3 text-sm text-dim"># {t("featured.label")}</p>
                    <article className="grid gap-8 rounded-lg border border-line bg-panel p-5 transition-colors hover:border-blue/40 sm:p-8 lg:grid-cols-[1.2fr_1fr]">
                        <div>
                            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                                {t("featured.title")}
                            </h2>
                            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                                {t("featured.description")}
                            </p>
                            <ul className="mt-5 flex flex-wrap gap-2">
                                {featured.tech.map((tech) => (
                                    <TechChip key={tech.key} tech={tech} />
                                ))}
                            </ul>
                            <div className="mt-6 flex flex-wrap gap-3">
                                {featured.repoUrl && (
                                    <a
                                        href={featured.repoUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={primaryButton}
                                    >
                                        <FaGithub className="h-4 w-4" aria-hidden="true" />
                                        {t("featured.repo")}
                                    </a>
                                )}
                                {featured.youtubeId && (
                                    <a
                                        href={`https://youtu.be/${featured.youtubeId}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={secondaryButton}
                                    >
                                        <FaYoutube className="h-4 w-4 text-red" aria-hidden="true" />
                                        {t("featured.video")}
                                    </a>
                                )}
                                <Link href="/projects" className={secondaryButton}>
                                    {t("featured.viewAll")}
                                </Link>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-xs uppercase tracking-widest text-dim">
                                {t("featured.highlightsTitle")}
                            </h3>
                            <ul className="mt-4 space-y-4">
                                {highlights.map((item) => (
                                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-soft">
                                        <span className="mt-0.5 text-accent" aria-hidden="true">
                                            ❯
                                        </span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </article>
                </div>
            </section>

            {/* CONTACT */}
            <section className="container mx-auto max-w-5xl px-4 pb-20 pt-8 sm:px-6">
                <Prompt path="~/contact" command="cat contact.md" />
                <div className={outputBlock}>
                    <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                        {t("contact.title")}
                    </h2>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                        {t("contact.text")}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
                        <a
                            href={`mailto:${SITE.email}`}
                            className="inline-flex items-center gap-2 font-medium text-blue transition-opacity hover:opacity-80"
                        >
                            <FaEnvelope className="h-4 w-4" aria-hidden="true" />
                            {SITE.email}
                        </a>
                        <a
                            href={SITE.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 font-medium text-blue transition-opacity hover:opacity-80"
                        >
                            <FaLinkedin className="h-4 w-4" aria-hidden="true" />
                            LinkedIn
                        </a>
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={t("whatsappLabel")}
                            className="inline-flex items-center gap-2 font-medium text-blue transition-opacity hover:opacity-80"
                        >
                            <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                            {t("whatsappCta")}
                        </a>
                    </div>
                </div>
            </section>
        </main>
    );
}
