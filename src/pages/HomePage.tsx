import { Link } from "react-router-dom";

const featuredProducts = [
  {
    id: 1,
    name: "4K Smart TV 55\"",
    price: "$699",
    badge: "New",
    image:
      "https://images.pexels.com/photos/1444416/pexels-photo-1444416.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 2,
    name: "Wireless Noise‑Cancelling Earbuds",
    price: "$149",
    badge: "Top pick",
    image:
      "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 3,
    name: "Gaming Laptop RTX",
    price: "$1,399",
    badge: "Limited",
    image:
      "https://images.pexels.com/photos/6898859/pexels-photo-6898859.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="grid gap-8 md:grid-cols-[1.4fr,1fr] md:items-center">
        <div className="space-y-4">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 md:text-4xl">
           Welcome to GoMyStore
          </h1>
          <p className="text-sm text-zinc-600 md:text-base">
            GoMyStore is your curated shop for phones, laptops,
            audio and smart home devices at fair prices.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to="/products"
              className="rounded-full bg-zinc-50 px-5 py-2 text-sm font-medium text-zinc-900 shadow-lg shadow-zinc-900/40 transition-colors hover:bg-zinc-200"
            >
              Shop products
            </Link>
            <Link
              to="/deals"
              className="rounded-full border border-zinc-700 px-4 py-2 text-sm font-medium text-gray transition-colors hover:border-zinc-500 hover:bg-zinc-900 hover:text-white"
            >
              View today&apos;s deals
            </Link>
          </div>
          <p className="text-[11px] text-zinc-500">
            Free shipping over $100 · 30‑day returns · Secure checkout
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-xl shadow-zinc-200/60">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-500">
              Featured bundle
            </span>
            <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-400 ring-1 ring-emerald-500/30">
              Save 20%
            </span>
          </div>
          <div className="mt-4 space-y-3">
            <img
              src="https://images.pexels.com/photos/5721900/pexels-photo-5721900.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Home cinema bundle with TV and speakers"
              className="h-32 w-full rounded-xl object-cover"
            />
            <p className="text-sm font-medium text-zinc-900">
              Focus Starter Kit
            </p>
            <p className="text-xs text-zinc-600">
              A clean setup with everything you need for deep work.
            </p>
            <div className="flex items-center justify-between pt-1">
              <p className="text-sm font-semibold text-zinc-900">$249</p>
              <button className="rounded-full bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-900 hover:bg-zinc-200">
                Add to cart
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">
            Featured products
          </h2>
          <Link
            to="/products"
            className="text-xs font-medium text-zinc-500 hover:text-zinc-900"
          >
            View all
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {featuredProducts.map((product) => (
            <Link
              key={product.id}
              to="/products"
              className="group rounded-xl border border-zinc-200 bg-white p-3 transition-colors hover:border-zinc-300 hover:bg-zinc-50"
            >
              <img
                src={product.image}
                alt={product.name}
                className="mb-3 h-32 w-full rounded-lg object-cover"
              />
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-zinc-900">
                    {product.name}
                  </p>
                  <p className="text-xs text-zinc-600">{product.price}</p>
                </div>
                <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-700">
                  {product.badge}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

