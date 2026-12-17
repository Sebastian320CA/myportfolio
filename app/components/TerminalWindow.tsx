import type { ReactNode } from "react";

/** Terminal frame with a title bar. It does not clip its content, so dropdowns can overflow. */
const TerminalWindow = ({
    title,
    children,
}: {
    title: string;
    children: ReactNode;
}) => (
    <div className="w-full rounded-lg border border-line bg-panel shadow-2xl shadow-black/40">
        <div
            className="flex items-center justify-between rounded-t-lg border-b border-line bg-ink/60 px-4 py-2 text-xs text-dim"
            aria-hidden="true"
        >
            <span>{title}</span>
            <span>fish</span>
        </div>
        <div className="p-4 sm:p-6">{children}</div>
    </div>
);

export default TerminalWindow;
