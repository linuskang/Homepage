import "./globals.css"
import { GeistMono } from "geist/font/mono"
import type { Metadata } from "next"
import Script from "next/script"

export const metadata: Metadata = {
    title: "linus kang",
    description: "building things on the web.",
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en" className="dark">
            <body
                className={`${GeistMono.className} bg-background text-foreground min-h-screen`}
            >
                {children}
                <Script
                    src="https://louisabraham.github.io/nekojs/neko.js"
                    data-autostart
                ></Script>
            </body>
        </html>
    )
}
