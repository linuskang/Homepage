import { ExternalLink } from "lucide-react";

export default function Link({
    name,
    href,
    index,
}: {
    name: string;
    href: string;
    index: number;
}) {
    return (
        <a
            href={href}
            target={"_blank"}
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 px-0 py-2 w-auto relative animate-fade-in-up mb-0"
            style={{ animationDelay: `${(index + 1) * 100}ms` }}
        >
            <span className="text-sm text-neutral-400 group-hover:text-neutral-200 transition-colors duration-300">
                {name}
            </span>

            <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-neutral-400 transition-all duration-300" />
            <span className="absolute bottom-0 left-0 w-full h-px bg-neutral-700 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
        </a>
    );
}