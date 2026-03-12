import { Link } from "react-router-dom";
import { useCart } from "../../CartContext";

export default function Navbar() {
    const { totalItems } = useCart();
    return (
        <nav className="sticky top-0 z-20 border-b border-zinc-200 bg-white/90 backdrop-blur">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
                <Link to="/" className="flex items-center gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-sky-500 to-violet-500 text-sm font-semibold text-white shadow-lg shadow-sky-500/40">
                        GMS
                    </span>
                    <div className="flex flex-col">
                        <span className="text-sm font-semibold tracking-tight text-zinc-900">
                          GoMyStore
                        </span>
                        <span className="text-[11px] text-zinc-500">
                            Your curated shop for phones, laptops, audio and smart home devices at fair prices.
                        </span>
                    </div>
                </Link>

                <div className="flex items-center gap-6">
                    <nav className="hidden items-center gap-4 text-xs font-medium text-zinc-500 md:flex md:text-sm">
                        <Link
                            to="/"
                            className="rounded-full px-3 py-1 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
                        >
                            Home
                        </Link>
                        <Link
                            to="/products"
                            className="rounded-full px-3 py-1 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
                        >
                            Products
                        </Link>
                        <Link
                            to="/categories"
                            className="rounded-full px-3 py-1 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
                        >
                            Categories
                        </Link>
                        <Link
                            to="/deals"
                            className="rounded-full px-3 py-1 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
                        >
                            Deals
                        </Link>
                    </nav>

                    <Link
                        to="/cart"
                        className="flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white shadow-sm shadow-zinc-200/40 transition-colors hover:bg-zinc-800 md:text-sm"
                    >
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-[11px] font-semibold text-zinc-900">
                            {totalItems}
                        </span>
                        <span>Cart</span>
                    </Link>
                </div>
            </div>
        </nav>
    )
}