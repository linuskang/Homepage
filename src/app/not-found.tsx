export default function NotFound() {
    return (
        <div className="flex items-center justify-center min-h-screen px-4 animate-fade-in">
            <a href="/">
                <div className="mt-12 text-center">
                    <div className="mb-6">
                        <h1 className="text-6xl font-bold text-neutral-100 mb-2">404</h1>
                    </div>

                    <p className="text-sm text-neutral-500 mb-8 max-w-xs mx-auto">
                        The page you're looking for doesn't exist or has been moved.
                    </p>
                </div>
            </a>
        </div>
    );
}
