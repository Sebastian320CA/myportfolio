import type { CSSProperties } from "react";
import { FaCodeBranch } from "react-icons/fa";
import { SiArchlinux } from "react-icons/si";
import { TECH, type TechKey } from "@/lib/tech";

type PromptProps = {
    /** Directory shown after "in", e.g. "~/projects". */
    path?: string;
    /** Git branch shown after "on". */
    branch?: string;
    /** Runtimes shown after "via". */
    via?: TechKey[];
    /** Command typed after the prompt. Omit it to show only the cursor. */
    command?: string;
    /** Type the command with an animation. Use it only for content visible on load. */
    animate?: boolean;
    /** Seconds before the animation starts. */
    delay?: number;
    /** Seconds the typing animation lasts. */
    duration?: number;
    /** Show a blinking cursor after the command. */
    cursor?: boolean;
};

type CustomStyle = CSSProperties & Record<`--${string}`, string | number>;

/** Two-line prompt that mirrors the author's Starship configuration. */
const Prompt = ({
    path = "~",
    branch,
    via = [],
    command,
    animate = false,
    delay = 0,
    duration = 0.6,
    cursor = false,
}: PromptProps) => {
    const typingStyle: CustomStyle = {
        "--chars": command?.length ?? 0,
        "--delay": `${delay}s`,
        "--dur": `${duration}s`,
    };
    const cursorStyle: CustomStyle = {
        "--delay": `${animate ? delay + duration : 0}s`,
    };

    return (
        <div className="text-[13px] leading-relaxed sm:text-sm">
            <p className="flex flex-wrap items-center gap-x-2">
                <span className="text-dim" aria-hidden="true">
                    ╭─
                </span>
                <SiArchlinux className="h-4 w-4 text-[#1793d1]" aria-hidden="true" />
                <span>
                    <span className="font-bold text-accent">sebastian</span>
                    <span className="font-bold text-cyan">@archlinux</span>
                </span>
                <span className="text-dim">in</span>
                <span className="font-bold text-blue">{path}</span>
                {branch && (
                    <>
                        <span className="text-dim">on</span>
                        <span className="inline-flex items-center gap-1 font-bold text-purple">
                            <FaCodeBranch className="h-3 w-3" aria-hidden="true" />
                            {branch}
                        </span>
                    </>
                )}
                {via.map((key) => {
                    const { name, Icon, color } = TECH[key];
                    return (
                        <span key={key} className="inline-flex items-center gap-1.5">
                            <span className="text-dim">via</span>
                            <Icon className={`h-3.5 w-3.5 ${color}`} aria-hidden="true" />
                            <span className="text-soft">{name}</span>
                        </span>
                    );
                })}
            </p>
            <p className="flex items-center gap-x-2">
                <span className="text-dim" aria-hidden="true">
                    ╰─
                </span>
                <span className="font-bold text-accent" aria-hidden="true">
                    ❯
                </span>
                {command && (
                    <span
                        className={animate ? "typing" : undefined}
                        style={animate ? typingStyle : undefined}
                    >
                        {command}
                    </span>
                )}
                {cursor && (
                    <span
                        className="cursor"
                        style={cursorStyle}
                        aria-hidden="true"
                    />
                )}
            </p>
        </div>
    );
};

export default Prompt;
