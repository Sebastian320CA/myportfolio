import type { CSSProperties } from "react";
import Image from "next/image";

type PenguinProps = {
    /** Text shown in the speech bubble. */
    says: string;
    /** Accessible description of the mascot. */
    alt: string;
    /** Seconds before the bubble appears. */
    delay?: number;
};

type CustomStyle = CSSProperties & Record<`--${string}`, string | number>;

/** The author's penguin mascot with a cowsay-style speech bubble. */
const Penguin = ({ says, alt, delay = 1 }: PenguinProps) => {
    const bubbleStyle: CustomStyle = { "--delay": `${delay}s` };
    const typingStyle: CustomStyle = {
        "--chars": says.length,
        "--delay": `${delay + 0.1}s`,
        "--dur": "0.8s",
    };

    return (
        <figure className="flex flex-col items-center gap-4">
            <figcaption
                className="reveal relative whitespace-nowrap rounded-md border border-line bg-ink px-3 py-2 text-xs text-soft sm:text-sm"
                style={bubbleStyle}
            >
                <span className="typing" style={typingStyle}>
                    {says}
                </span>
                <span
                    className="absolute -bottom-[7px] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-line bg-ink"
                    aria-hidden="true"
                />
            </figcaption>
            <Image
                src="/penguin.webp"
                alt={alt}
                width={287}
                height={353}
                priority
                className="h-auto w-44 drop-shadow-[0_10px_30px_rgba(122,162,247,0.25)] transition-transform duration-300 hover:-rotate-3 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:transform-none sm:w-56 lg:w-72"
            />
        </figure>
    );
};

export default Penguin;
