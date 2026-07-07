import Link from "next/link"

export default function NotFound() {
    return (
        <div className="animate-fade-in flex min-h-screen items-center justify-center px-4">
            <Link href="/">
                <div className="mt-12 text-center">
                    <div className="mb-6">
                        <h1 className="mb-2 text-6xl font-bold text-neutral-100">
                            404
                        </h1>
                    </div>

                    <p className="mx-auto mb-8 max-w-xs text-sm text-neutral-500">
                        The page you&apos;re looking for doesn&apos;t exist or has been
                        moved.
                    </p>
                </div>
            </Link>
        </div>
    )
}
