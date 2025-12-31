import React, { useState } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import samsungImg from '../images/samsung.png';
import appleImg from '../images/apple.png';
import dellImg from '../images/dell.png';
import lenovoImg from '../images/lenovo.png';

const Categories = () => {
    const [selectedBrand, setSelectedBrand] = useState(null);

    const brands = [
        { name: 'Samsung', image: samsungImg },
        { name: 'Apple', image: appleImg },
        { name: 'Dell', image: dellImg },
        { name: 'Lenovo', image: lenovoImg }, 

    ];

    const filteredProducts = selectedBrand 
        ? products.filter(p => p.brand === selectedBrand)
        : [];

    return (
        <div className="container mx-auto py-12 px-4 ">
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
                {selectedBrand ? `${selectedBrand} Laptops` : 'Shop by Brand'}
            </h2>

            {!selectedBrand ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {brands.map(brand => (
                        <div 
                            key={brand.name}
                            onClick={() => setSelectedBrand(brand.name)}
                            className="bg-white p-6 rounded-3xl shadow-lg cursor-pointer hover:bg-teal-50 transition-all transform hover:-translate-y-2 flex flex-col items-center justify-center h-64 border border-gray-100 group"
                        >
                            <div className="h-32 w-full flex items-center justify-center mb-4">
                                <img 
                                    src={brand.image} 
                                    alt={brand.name} 
                                    className="max-h-full max-w-full object-contain filter group-hover:brightness-110 transition-all"
                                />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-700 group-hover:text-teal-600 transition-colors">{brand.name}</h3>
                        </div>
                    ))}
                </div>
            ) : (
                <div>
                    <button 
                        onClick={() => setSelectedBrand(null)}
                        className="mb-8 text-teal-600 hover:text-teal-800 font-semibold flex items-center transition-colors"
                    >
                        &larr; Back to Categories
                    </button>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {filteredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Categories;
