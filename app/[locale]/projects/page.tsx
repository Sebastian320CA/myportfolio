import { getTranslations, setRequestLocale } from "next-intl/server";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { PROJECTS } from "@/lib/projects";
import ProjectMedia from "../../components/ProjectMedia";
import SectionHeading from "../../components/SectionHeading";
import TechChip from "../../components/TechChip";

type Props = { params: Promise<{ locale: string }> };

export default async function Projects({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations("projects");

    return (
        <main className="container mx-auto max-w-6xl px-6 py-16">
            <SectionHeading
                label={t("label")}
                title={t("title")}
                intro={t("intro")}
            />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
                {PROJECTS.map((project, index) => {
                    const title = t(`items.${project.id}.title`);

                    return (
                        <article
                            key={project.id}
                            className="flex flex-col overflow-hidden rounded-lg border border-line bg-panel transition-colors hover:border-accent/40"
                        >
                            <ProjectMedia
                                project={project}
                                title={t("videoTitle", { title })}
                            />

                            <div className="flex flex-1 flex-col p-5 sm:p-6">
                                <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest">
                                    <span className="text-accent">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <span className="text-muted">
                                        {t(`items.${project.id}.kind`)}
                                    </span>
                                </div>

                                <h2 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">
                                    {title}
                                </h2>

                                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                                    {t(`items.${project.id}.description`)}
                                </p>

                                <ul className="mt-5 flex flex-wrap gap-2">
                                    {project.tech.map((tech) => (
                                        <TechChip key={tech.key} tech={tech} />
                                    ))}
                                </ul>

                                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                                    {project.repoUrl ? (
                                        <a
                                            href={project.repoUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
                                        >
                                            <FaGithub className="h-4 w-4" aria-hidden="true" />
                                            {t("repo")}
                                        </a>
                                    ) : project.sourceAvailable === false ? (
                                        <span className="inline-block rounded-md border border-line px-3 py-2 text-xs italic text-muted">
                                            {t("videoOnly")}
                                        </span>
                                    ) : null}
                                    {project.demoUrl && (
                                        <a
                                            href={project.demoUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 rounded-md border border-line bg-panel px-4 py-2 text-sm font-medium text-soft transition-colors hover:border-accent/50 hover:text-white"
                                        >
                                            <FaExternalLinkAlt className="h-3.5 w-3.5" aria-hidden="true" />
                                            {t("demo")}
                                        </a>
                                    )}
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>
        </main>
    );
}
