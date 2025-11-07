import React from "react";
import { FaStar } from "react-icons/fa";

export default function ProductCard({ product, addToCart }) {
  return (
    <div className="group relative [perspective:1000px] bg-white rounded-lg shadow hover:shadow-xl transition">
      <div className="relative h-full w-full text-left transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">

        {/* Front */}
        <div className="absolute inset-0 p-4 [backface-visibility:hidden]">
          <div className="h-44 flex justify-center items-center p-2">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-full max-w-full object-contain"
            />
          </div>

          <p className="text-sm font-semibold h-12 overflow-hidden mt-2">
            {product.title}
          </p>

          {/* Ratings */}
          <div className="flex items-center gap-1 text-yellow-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <FaStar key={i} className={i < product.rating?.rate ? "opacity-100" : "opacity-30"} />
            ))}
          </div>

          <p className="text-lg font-bold mt-1">${product.price.toFixed(2)}</p>

          <button
            onClick={() => addToCart(product)}
            className="w-full mt-4 bg-yellow-400 text-black font-medium py-2 rounded hover:bg-yellow-500 transition"
          >
            Add to Cart
          </button>
        </div>

        {/* BACK side */}
        <div className="absolute inset-0 p-4 [transform:rotateY(180deg)] [backface-visibility:hidden] bg-black text-white rounded-lg">
          <h3 className="font-semibold text-sm mb-2">{product.title}</h3>
          <p className="text-xs h-40 overflow-auto">{product.description}</p>

          <button
            onClick={() => addToCart(product)}
            className="w-full mt-4 bg-yellow-400 text-black font-bold py-2 rounded"
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
}
