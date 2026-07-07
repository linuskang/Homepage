import { ExternalLink } from "lucide-react"

export default function Link({
    name,
    href,
    index,
}: {
    name: string
    href: string
    index: number
}) {
    return (
        <a
            href={href}
            target={"_blank"}
            rel="noopener noreferrer"
            className="animate-fade-in-up group relative mb-0 flex w-auto items-center justify-between gap-3 px-0 py-2"
            style={{ animationDelay: `${(index + 1) * 100}ms` }}
        >
            <span className="text-sm text-neutral-400 transition-colors duration-300 group-hover:text-neutral-200">
                {name}
            </span>

            <ExternalLink className="h-3.5 w-3.5 text-neutral-400 opacity-0 transition-all duration-300 group-hover:opacity-100" />
            <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-neutral-700 transition-transform duration-300 ease-out group-hover:scale-x-100" />
        </a>
    )
}
