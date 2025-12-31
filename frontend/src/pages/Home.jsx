import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] bg-white text-teal-900 text-center p-8 rounded-3xl my-6 shadow-xl">
            
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 z-10">
                Welcome to <br/>
                <span className="bg-linear-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">Massna Laptop Store</span>
            </h1>
            <p className="text-lg md:text-xl mb-10 max-w-2xl font-medium z-10 text-teal-800">
                Experience premium technology with our curated collection of high-performance laptops.
            </p>
            <Link to="/products" className="bg-linear-to-r from-teal-500 to-emerald-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all z-10">
                Shop Now
            </Link>
        </div>
    );
};

export default Home;
