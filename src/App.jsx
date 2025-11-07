import React, { useEffect, useState } from "react";
import axios from "axios";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import CartPage from "./components/CartPage";
import { Toaster, toast } from "react-hot-toast";
import SkeletonProductList from "./components/SkeletonProductList";

/**
 * Main application component.
 * Manages product and cart state, and renders the main layout.
 */
export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch products from the API on component mount
  useEffect(() => {
    setIsLoading(true);
    axios.get("https://fakestoreapi.com/products")
      .then(res => setProducts(res.data))
      .catch(err => {
        console.error("Failed to fetch products:", err);
        toast.error("Failed to load products.");
      })
      .finally(() => setIsLoading(false));
  }, []);

  /**
   * Adds a product to the cart.
   * If the item is already in the cart, it shows a toast notification.
   * @param {object} product - The product to add to the cart.
   */
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        toast.error("Item already added to the cart");
        return prevCart;
      }
      toast.success("Added to cart!");
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  /**
   * Removes a product from the cart.
   * @param {number} productId - The ID of the product to remove.
   */
  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
    toast.success("Removed from cart.");
  };

  // Calculate the total number of items in the cart
  const cartCount = cart.length;

  return (
    <div className="min-h-screen bg-gray-100">
      <Toaster position="bottom-right" />
      <Navbar cartCount={cartCount} />
      
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route 
            path="/" 
            element={isLoading ? <SkeletonProductList /> : <ProductList products={products} addToCart={addToCart} />}
          />
          <Route 
            path="/cart" 
            element={<CartPage cartItems={cart} removeFromCart={removeFromCart} />}
          />
        </Routes>
      </main>
    </div>
  );
}