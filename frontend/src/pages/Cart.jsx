import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Cart = () => {
    const [cartItems, setCartItems] = useState(() => JSON.parse(localStorage.getItem('cart') || '[]'));

    

    const removeItem = (index) => {
        const items = JSON.parse(localStorage.getItem('cart') || '[]');
        const next = items.filter((_, i) => i !== index);
        localStorage.setItem('cart', JSON.stringify(next));
        setCartItems(next);
    };

    const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

    return (
        <div className="container mx-auto py-12 px-4">
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Your Cart</h2>
            
            {cartItems.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-3xl shadow-sm">
                    <p className="text-2xl text-gray-500 mb-6">Your cart is currently empty.</p>
                    <Link to="/products" className="text-teal-600 hover:text-teal-800 font-bold text-lg hover:underline transition-all">Start Shopping &rarr;</Link>
                </div>
            ) : (
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white shadow-xl rounded-3xl overflow-hidden border border-gray-100">
                        {cartItems.map((item, index) => (
                            <div key={index} className="flex items-center justify-between p-6 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors">
                                <div className="flex items-center space-x-6">
                                    <img src={item.image} alt={item.model} className="w-24 h-24 object-cover rounded-xl shadow-sm" />
                                    <div>
                                        <h4 className="text-xl font-bold text-gray-800">{item.brand} {item.model}</h4>
                                        <p className="text-teal-600 font-semibold mt-1">${item.price}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => removeItem(index)}
                                    className="text-red-600 hover:text-red-800 font-semibold"
                                >
                                    Remove
                                </button>
                            </div>
                        ))}
                    </div>
                    
                    <div className="mt-8 flex flex-col sm:flex-row justify-between items-center bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
                        <h3 className="text-3xl font-bold text-gray-800 mb-4 sm:mb-0">Total: <span className="text-teal-600">${totalPrice}</span></h3>
                        <Link to="/checkout" className="bg-linear-to-r from-teal-500 to-emerald-600 text-white px-10 py-4 rounded-xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 font-bold text-lg">
                            Proceed to Checkout
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;
