import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <div className="px-4 mt-4">
            <nav className="w-full bg-gradient-to-r from-teal-100 via-emerald-100 to-teal-50 backdrop-blur-md shadow-lg rounded-full px-12 py-5 flex justify-between items-center border border-teal-200 flex-wrap">
                <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-teal-500 to-emerald-600 bg-clip-text text-transparent">
                    Massna Store
                </Link>
                <div className="flex items-center gap-8 flex-wrap">
                    <Link to="/" className="text-teal-700 hover:text-teal-900 font-medium transition-colors">Home</Link>
                    <Link to="/products" className="text-teal-700 hover:text-teal-900 font-medium transition-colors">All Products</Link>
                    <Link to="/categories" className="text-teal-700 hover:text-teal-900 font-medium transition-colors">Categories</Link>
                    <Link to="/cart" className="text-teal-700 hover:text-teal-900 font-medium transition-colors flex items-center">
                        Cart
                    </Link>
                </div>
            </nav>
        </div>
    );
};

export default Navbar;
