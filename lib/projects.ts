import type { TechRef } from "./tech";

export type ProjectId = "chaosbrake" | "hauntedAtlas" | "scanner" | "nirimote" | "hospitalService" | "monitor" | "ecogrow" | "voting";

export interface Project {
    id: ProjectId;
    tech: TechRef[];
    repoUrl?: string;
    /** YouTube video ID (unlisted is fine). The demo is embedded lazily. */
    youtubeId?: string;
    /** Live version of the project, if it has one. */
    demoUrl?: string;
    /** Set to false only when the project has no public source code. */
    sourceAvailable?: boolean;
}

export const PROJECTS: Project[] = [
    {
        id: "chaosbrake",
        youtubeId: "vm1LEORLo0c",
        repoUrl: "https://github.com/Sebastian320CA/ChaosBrake",
        tech: [
            { key: "c" },
            { key: "qnx", label: "QNX 8.0" },
            { key: "realtime" },
            { key: "qemu" },
            { key: "python" },
            { key: "javascript" },
            { key: "linux" },
            { key: "kiro" },
        ],
    },
    {
        id: "hauntedAtlas",
        youtubeId: "Of9ylUm_1ho",
        repoUrl: "https://github.com/Sebastian320CA/HauntedAtlas",
        demoUrl: "https://haunted-atlas.vercel.app",
        tech: [
            { key: "typescript" },
            { key: "nextjs" },
            { key: "react" },
            { key: "tailwind" },
            { key: "ocr" },
            { key: "pdfjs" },
            { key: "maplibre" },
            { key: "speech" },
            { key: "vitest" },
            { key: "kiro" },
        ],
    },
    {
        id: "scanner",
        youtubeId: "Dhu3PyfF8_c",
        repoUrl: "https://github.com/daimersonAvila/vuInscope",
        demoUrl: "https://vulnscope-sigma.vercel.app",
        tech: [
            { key: "python" },
            { key: "flask" },
            { key: "hexagonal" },
            { key: "jwt" },
            { key: "sqlite" },
            { key: "docker" },
        ],
    },
    {
        id: "nirimote",
        youtubeId: "lBYw4d7e8jM",
        repoUrl: "https://github.com/Sebastian320CA/NiriMote",
        tech: [
            { key: "python" },
            { key: "fastapi" },
            { key: "kotlin" },
            { key: "android" },
            { key: "javascript" },
            { key: "tls" },
            { key: "linux" },
        ],
    },
    {
        id: "hospitalService",
        youtubeId: "6_CX0HyXV6Y",
        repoUrl: "https://github.com/Sebastian320CA/hospital-service",
        tech: [
            { key: "java", label: "Java 17" },
            { key: "springBoot" },
            { key: "springSecurity" },
            { key: "thymeleaf" },
            { key: "postgres" },
            { key: "docker" },
            { key: "maven" },
        ],
    },
    {
        id: "monitor",
        youtubeId: "HlBAvJlrCWk",
        repoUrl: "https://github.com/Sebastian320CA/san_rafael",
        tech: [
            { key: "java", label: "Java 21" },
            { key: "springBoot" },
            { key: "thymeleaf" },
            { key: "postgres", label: "PostgreSQL 16" },
            { key: "docker" },
            { key: "gradle" },
            { key: "sonar" },
        ],
    },
    {
        id: "ecogrow",
        youtubeId: "eCQvv3YDWVc",
        repoUrl: "https://github.com/Sebastian320CA/areas-de-vida",
        tech: [
            { key: "java", label: "Java 25" },
            { key: "javafx" },
            { key: "mariadb" },
            { key: "maven" },
            { key: "bcrypt" },
            { key: "gof" },
        ],
    },
    {
        id: "voting",
        youtubeId: "xL7WxB5KAAo",
        sourceAvailable: false,
        tech: [
            { key: "react" },
            { key: "node" },
            { key: "typescript" },
            { key: "postgres" },
            { key: "vscode" },
        ],
    },
];
