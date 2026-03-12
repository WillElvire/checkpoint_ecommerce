export default function Footer() {
    return (
        <footer className="border-t border-zinc-200 bg-white">
            <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-6 text-xs text-zinc-500 md:flex-row md:items-center md:justify-between md:px-6">
                <p>&copy; {new Date().getFullYear()} Wilfried Koua. All rights reserved.</p>
                <p className="space-x-3">
                    <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-zinc-900">GitHub</a>
                    <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="hover:text-zinc-900">LinkedIn</a>
                    <a href="mailto:you@example.com" className="hover:text-zinc-900">Email</a>
                </p>
            </div>
        </footer>
    )
}