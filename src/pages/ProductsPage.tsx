import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../CartContext";

const products = [
  {
    id: 1,
    name: "OLED Smartphone",
    price: "$899",
    description: "6.5\" OLED display, triple‑camera system and 5G connectivity.",
    tag: "Smartphones",
    image:
      "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 2,
    name: "Ultrabook 14\"",
    price: "$1,199",
    description: "Lightweight laptop with all‑day battery for work and play.",
    tag: "Laptops",
    image:
      "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 3,
    name: "Wireless Headphones",
    price: "$199",
    description: "Active noise‑cancellation and 30‑hour battery life.",
    tag: "Audio",
    image:
      "https://images.pexels.com/photos/159643/headphones-music-earpads-earphones-159643.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 4,
    name: "4K Monitor 27\"",
    price: "$349",
    description: "Ultra‑sharp 4K panel with slim bezels and HDMI/DisplayPort.",
    tag: "Monitors",
    image:
      "https://images.pexels.com/photos/5721900/pexels-photo-5721900.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];

export default function ProductsPage() {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleClick = (id: number) => {
    navigate(`/products/${id}`);
  };

  const handleAddToCart = (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
    product: (typeof products)[number]
  ) => {
    e.stopPropagation();
    const numericPrice = Number(product.price.replace(/[^0-9.]/g, ""));
    addToCart({
      id: product.id,
      name: product.name,
      price: numericPrice,
      image: product.image,
    });
  };
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          All electronics
        </h1>
        <p className="text-sm text-zinc-600">
          Phones, laptops, audio and accessories picked for everyday use.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => handleClick(product.id)}
            className="flex flex-col rounded-xl border border-zinc-200 bg-white p-3 shadow-sm"
          >
            <img
              src={product.image}
              alt={product.name}
              className="mb-3 h-32 w-full rounded-lg object-cover"
            />
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-medium text-zinc-900">
                  {product.name}
                </h2>
                <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-700">
                  {product.tag}
                </span>
              </div>
              <p className="text-xs text-zinc-600">{product.description}</p>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <p className="text-sm font-semibold text-zinc-900">
                {product.price}
              </p>
              <div className="flex items-center gap-2">
                <Link
                  to={`/products/${product.id}`}
                  className="text-xs font-medium text-sky-600 hover:text-sky-700"
                  onClick={(e) => e.stopPropagation()}
                >
                  View more
                </Link>
                <button
                  onClick={(e) => handleAddToCart(e, product)}
                  className="rounded-full bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-900 hover:bg-zinc-200"
                >
                  Add to cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

