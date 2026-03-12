import { useParams, Link } from "react-router-dom";
import { useCart } from "../CartContext";

const products = [
  {
    id: 1,
    name: "OLED Smartphone",
    price: "$899",
    description: "6.5\" OLED display, triple‑camera system and 5G connectivity.",
    tag: "Smartphones",
    image:
      "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 2,
    name: "Ultrabook 14\"",
    price: "$1,199",
    description: "Lightweight laptop with all‑day battery for work and play.",
    tag: "Laptops",
    image:
      "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 3,
    name: "Wireless Headphones",
    price: "$199",
    description: "Active noise‑cancellation and 30‑hour battery life.",
    tag: "Audio",
    image:
      "https://images.pexels.com/photos/159643/headphones-music-earpads-earphones-159643.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 4,
    name: "4K Monitor 27\"",
    price: "$349",
    description: "Ultra‑sharp 4K panel with slim bezels and HDMI/DisplayPort.",
    tag: "Monitors",
    image:
      "https://images.pexels.com/photos/5721900/pexels-photo-5721900.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

export default function ProductDetailPage() {
  const { id } = useParams();
  const productId = Number(id);
  const product = products.find((p) => p.id === productId);
  const { addToCart } = useCart();

  if (!product) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-zinc-600">Product not found.</p>
        <Link
          to="/products"
          className="text-sm font-medium text-sky-600 hover:text-sky-700"
        >
          Back to products
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 md:grid-cols-[1.1fr,1fr] md:items-start">
      <div className="space-y-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full rounded-2xl border border-zinc-200 object-cover"
        />
      </div>
      <div className="space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-500">
            {product.tag}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
            {product.name}
          </h1>
        </div>
        <p className="text-sm text-zinc-600">{product.description}</p>
        <p className="text-xl font-semibold text-zinc-900">{product.price}</p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            onClick={() =>
              addToCart({
                id: product.id,
                name: product.name,
                price: Number(product.price.replace(/[^0-9.]/g, "")),
                image: product.image,
              })
            }
            className="rounded-full bg-zinc-900 px-5 py-2 text-sm font-medium text-white hover:bg-zinc-800"
          >
            Add to cart
          </button>
          <Link
            to="/products"
            className="text-sm font-medium text-zinc-600 hover:text-zinc-900"
          >
            Back to products
          </Link>
        </div>
      </div>
    </div>
  );
}

