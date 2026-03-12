const deals = [
  {
    id: 1,
    title: "Home Cinema Bundle",
    description: "4K Smart TV + soundbar + HDMI cable and save 20%.",
    discount: "20% off",
  },
  {
    id: 2,
    title: "Work From Anywhere Pack",
    description: "Ultrabook + wireless mouse + backpack for one great price.",
    discount: "Save $120",
  },
];

export default function DealsPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Today&apos;s deals
        </h1>
        <p className="text-sm text-zinc-600">
          Limited‑time offers on curated bundles and bestsellers.
        </p>
      </header>

      <div className="space-y-4">
        {deals.map((deal) => (
          <div
            key={deal.id}
            className="flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 md:flex-row md:items-center md:justify-between"
          >
            <div>
              <h2 className="text-sm font-semibold text-zinc-900">
                {deal.title}
              </h2>
              <p className="mt-1 text-xs text-zinc-700">{deal.description}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400 ring-1 ring-emerald-500/40">
                {deal.discount}
              </span>
              <button className="rounded-full bg-zinc-50 px-4 py-1.5 text-xs font-medium text-zinc-900 hover:bg-zinc-200">
                Shop bundle
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

