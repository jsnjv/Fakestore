import React from 'react';

/**
 * CartModal component.
 * Displays the items in the cart and allows users to remove them.
 * @param {object} props - Component props.
 * @param {Array<object>} props.cartItems - The items in the cart.
 * @param {function} props.onClose - Function to call to close the modal.
 * @param {function} props.removeFromCart - Function to call to remove an item from the cart.
 */
export default function CartModal({ cartItems, onClose, removeFromCart }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl m-4">
        <div className="p-4 border-b flex justify-between items-center">
          <h2 className="text-xl font-semibold">Your Cart</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-2xl">&times;</button>
        </div>
        
        <div className="p-4 max-h-[60vh] overflow-y-auto">
          {cartItems.length === 0 ? (
            <p className="text-center py-8">Your cart is empty.</p>
          ) : (
            <div className="space-y-4">
              {cartItems.map(item => (
                <div key={item.id} className="flex items-center gap-4">
                  <img src={item.image} alt={item.title} className="w-16 h-16 object-contain border rounded" />
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{item.title}</p>
                    <p className="text-gray-600">${item.price.toFixed(2)}</p>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded-md text-sm hover:bg-red-600"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-4 border-t">
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold">Total: ${total.toFixed(2)}</span>
              <button className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600">
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}