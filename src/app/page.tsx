"use client";

import Image from "next/image";
import Link from "@/components/links";
import { links, name, profiledesc } from "@/configuration";

export default function Home() {
	return (
		<div className="relative flex items-center justify-center min-h-screen px-4 py-6 overflow-hidden">
			<article className="relative max-w-sm w-full z-10">
				<div className="flex items-center gap-3 animate-fade-in">
					<Image
						src="/avatar.png"
						alt="linus kang"
						width={32}
						height={32}
						className="rounded-full ring-1 ring-white/10"
						priority
					/>
					<h1 className="text-xl font-medium tracking-tight text-neutral-100">
						{name}
					</h1>
				</div>

				<p
					className="text-sm text-neutral-500 mt-4 leading-relaxed animate-fade-in"
					style={{ animationDelay: "50ms" }}
				>
					{profiledesc}
				</p>

				<nav className="flex flex-col mt-8">
					{links.map((link, index) => (
						<Link key={link.name} {...link} index={index} />
					))}
				</nav>
			</article>
		</div>
	);
}
