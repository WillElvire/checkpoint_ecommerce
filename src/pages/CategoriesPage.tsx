const categories = [
  {
    id: 1,
    name: "Smartphones",
    description: "Latest Android and iOS phones with stunning displays.",
  },
  {
    id: 2,
    name: "Laptops",
    description: "Portable power for work, gaming, and everything between.",
  },
  {
    id: 3,
    name: "Audio",
    description: "Headphones, earbuds, and speakers for every situation.",
  },
  {
    id: 4,
    name: "Accessories",
    description: "Chargers, cables, cases and more to complete your setup.",
  },
];

export default function CategoriesPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Shop by category
        </h1>
        <p className="text-sm text-zinc-600">
          Explore collections built around how you work, create, and unwind.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        {categories.map((category) => (
          <div
            key={category.id}
            className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm"
          >
            <h2 className="text-sm font-semibold text-zinc-900">
              {category.name}
            </h2>
            <p className="mt-1 text-xs text-zinc-600">
              {category.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

