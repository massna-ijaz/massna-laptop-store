import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    const addToCart = (e) => {
        e.preventDefault(); // Prevent navigating to details page
        const existing = JSON.parse(localStorage.getItem('cart') || '[]');
        existing.push(product);
        localStorage.setItem('cart', JSON.stringify(existing));
        alert(`${product.brand} ${product.model} added to cart!`);
    };

    return (
        <Link to={`/product/${product.id}`} className="group block bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 flex flex-col h-full">
            <div className="relative overflow-hidden">
                <img src={product.image} alt={product.model} className="w-full h-56 object-cover transform group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-teal-100/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div className="p-6 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-800 group-hover:text-teal-600 transition-colors">{product.brand} {product.model}</h3>
                </div>
                <p className="text-2xl font-bold text-teal-600 mb-4">${product.price}</p>
                <button 
                    onClick={addToCart}
                    className="mt-auto w-full bg-gradient-to-r from-teal-500 to-emerald-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
                >
                    Add to Cart
                </button>
            </div>
        </Link>
    );
};

export default ProductCard;
