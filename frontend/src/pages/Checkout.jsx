import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
    const navigate = useNavigate();
    const [cartItems, setCartItems] = useState(() => JSON.parse(localStorage.getItem('cart') || '[]'));
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        province: '',
        zip: ''
    });

    

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (cartItems.length === 0) {
            alert('Your cart is empty!');
            return;
        }

        const totalAmount = cartItems.reduce((sum, item) => sum + item.price, 0);

        try {
            const orderData = {
                customer: formData,
                items: cartItems,
                totalAmount
            };

            await axios.post('http://localhost:5000/api/orders', orderData);
            localStorage.removeItem('cart');
            setCartItems([]);
            alert('Order placed successfully! Thank you for shopping with Massna Store.');
            navigate('/');
        } catch (error) {
            console.error('Error placing order:', error);
            alert('Failed to place order.');
        }
    };

    return (
        <div className="container mx-auto py-12 px-4">
            <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">Checkout</h2>
            <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">First Name</label>
                            <input 
                                type="text" 
                                name="firstName" 
                                required
                                value={formData.firstName}
                                onChange={handleChange}
                                className="w-full border border-gray-200 bg-gray-50 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">Last Name</label>
                            <input 
                                type="text" 
                                name="lastName" 
                                required
                                value={formData.lastName}
                                onChange={handleChange}
                                className="w-full border border-gray-200 bg-gray-50 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">Email</label>
                            <input 
                                type="email" 
                                name="email" 
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full border border-gray-200 bg-gray-50 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                            <input 
                                type="tel" 
                                name="phone" 
                                required
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full border border-gray-200 bg-gray-50 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-gray-700 font-semibold mb-2">Address</label>
                        <textarea 
                            name="address" 
                            required
                            value={formData.address}
                            onChange={handleChange}
                            className="w-full border border-gray-200 bg-gray-50 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all h-28"
                        ></textarea>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">City</label>
                            <input 
                                type="text" 
                                name="city" 
                                required
                                value={formData.city}
                                onChange={handleChange}
                                className="w-full border border-gray-200 bg-gray-50 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">Province</label>
                            <input 
                                type="text" 
                                name="province" 
                                required
                                value={formData.province}
                                onChange={handleChange}
                                className="w-full border border-gray-200 bg-gray-50 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">ZIP Code</label>
                            <input 
                                type="text" 
                                name="zip" 
                                required
                                value={formData.zip}
                                onChange={handleChange}
                                className="w-full border border-gray-200 bg-gray-50 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                            />
                        </div>
                    </div>
                    
                    <div className="pt-4 border-t border-gray-100">
                         <div className="flex justify-between items-center mb-6">
                            <span className="text-gray-600">Total Amount:</span>
                            <span className="text-2xl font-bold text-teal-600">
                                ${cartItems.reduce((sum, item) => sum + item.price, 0)}
                            </span>
                         </div>
                        <button 
                            type="submit" 
                            className="w-full bg-linear-to-r from-teal-500 to-emerald-600 text-white font-bold py-4 rounded-xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
                        >
                            Place Order
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Checkout;
