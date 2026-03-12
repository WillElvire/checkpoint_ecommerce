import { useCart } from "../CartContext";
import { useState } from "react";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeFromCart, clearCart } =
    useCart();
  const [checkedOut, setCheckedOut] = useState(false);

  const total = subtotal;

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Your cart
        </h1>
        <p className="text-sm text-zinc-600">
          Review your items before you continue to checkout.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr),minmax(0,1fr)]">
        <div className="space-y-3">
          {items.length === 0 && (
            <p className="text-sm text-zinc-600">
              Your cart is empty. Add some products to get started.
            </p>
          )}
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4 rounded-xl border border-zinc-200 bg-white p-3 shadow-sm"
            >
              <div className="flex items-center gap-3">
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-12 w-12 rounded-lg object-cover"
                  />
                )}
                {!item.image && (
                  <div className="h-12 w-12 rounded-lg bg-zinc-100" />
                )}
                <div>
                  <p className="text-sm font-medium text-zinc-900">
                    {item.name}
                  </p>
                  <p className="text-xs text-zinc-600">
                    ${item.price.toFixed(2)} each
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center rounded-full border border-zinc-200 bg-zinc-50 text-xs">
                  <button
                    className="px-2 py-1"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    −
                  </button>
                  <span className="px-2">{item.quantity}</span>
                  <button
                    className="px-2 py-1"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <p className="text-sm font-semibold text-zinc-900">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-xs text-zinc-500 hover:text-zinc-800"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="space-y-3 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-zinc-900">
            Order summary
          </h2>
          <div className="space-y-1 text-xs text-zinc-600">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Shipping</span>
              <span className="text-emerald-500">
                {items.length > 0 ? "Free" : "-"}
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-zinc-200 pt-3 text-sm font-semibold text-zinc-900">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button
            disabled={items.length === 0}
            onClick={() => {
              clearCart();
              setCheckedOut(true);
            }}
            className="mt-2 w-full rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-300"
          >
            Continue to checkout
          </button>
          {checkedOut && (
            <p className="text-xs text-emerald-600">
              Thank you for your order! This is a demo checkout flow.
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}

