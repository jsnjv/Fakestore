import React from "react";

export default function CartPage({ cartItems, removeFromCart }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-semibold mb-6">Your Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-center text-gray-500 text-xl">Your cart is empty.</p>
      ) : (
        <div className="space-y-4 max-w-3xl">
          {cartItems.map((item) => (
            <div key={item.id} className="flex items-center gap-4 shadow p-4 rounded bg-white">
              <img
                src={item.image}
                alt={item.title}
                className="w-20 h-20 object-contain"
              />
              <div className="flex-1">
                <p className="font-semibold">{item.title}</p>
                <p className="text-gray-600">${item.price.toFixed(2)}</p>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              >
                Remove
              </button>
            </div>
          ))}

          <div className="text-right text-xl font-bold mt-6">
            Total: ${total.toFixed(2)}
          </div>

          <button className="bg-yellow-400 text-black font-semibold px-8 py-3 rounded hover:bg-yellow-500">
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}
