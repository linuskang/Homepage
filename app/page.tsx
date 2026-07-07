"use client"

import Image from "next/image"
import Link from "../components/links"
import { links, name, profiledesc, profileImage } from "../configuration"

export default function Home() {
    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-6">
            <article className="relative z-10 w-full max-w-sm">
                <div className="animate-fade-in flex items-center gap-3">
                    <Image
                        src={profileImage}
                        alt="linus kang"
                        width={32}
                        height={32}
                        className="rounded-md"
                    />
                    <h1 className="text-xl font-medium tracking-tight text-neutral-100">
                        {name}
                    </h1>
                </div>

                <p
                    className="animate-fade-in mt-4 text-sm leading-relaxed text-neutral-500"
                    style={{ animationDelay: "50ms" }}
                >
                    {profiledesc}
                </p>

                <nav className="mt-8 flex flex-col">
                    {links.map((link, index) => (
                        <Link key={link.name} {...link} index={index} />
                    ))}
                </nav>
            </article>
        </div>
    )
}
