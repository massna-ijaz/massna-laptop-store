import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
 

const ProductDetails = () => {
    const { id } = useParams();
    const product = products.find(p => p.id === parseInt(id));

    if (!product) {
        return <div className="text-center py-20 text-2xl">Product not found</div>;
    }

    const addToCart = () => {
        const existing = JSON.parse(localStorage.getItem('cart') || '[]');
        existing.push(product);
        localStorage.setItem('cart', JSON.stringify(existing));
        alert(`${product.brand} ${product.model} added to cart!`);
    };

    return (
        <div className="container mx-auto py-12 px-4">
            <Link to="/products" className="text-teal-600 hover:underline mb-6 inline-block font-medium">&larr; Back to Products</Link>
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
                <div className="md:w-1/2 bg-gray-100 flex items-center justify-center p-8">
                    <img src={product.image} alt={product.model} className="max-w-full rounded-lg shadow-sm" />
                </div>
                <div className="md:w-1/2 p-8 md:p-12">
                    <h2 className="text-4xl font-bold text-gray-800 mb-2">{product.brand}</h2>
                    <h3 className="text-2xl text-teal-600 font-semibold mb-6">{product.model}</h3>
                    <p className="text-3xl font-bold text-gray-900 mb-8">${product.price}</p>
                    
                    <div className="mb-8">
                        <h4 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Specifications</h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 text-gray-600">
                            <li><strong>Processor:</strong> {product.specs?.processor || 'N/A'}</li>
                            <li><strong>RAM:</strong> {product.specs?.ram || 'N/A'}</li>
                            <li><strong>Storage:</strong> {product.specs?.storage || 'N/A'}</li>
                            <li><strong>Display:</strong> {product.specs?.display || 'N/A'}</li>
                            <li><strong>Battery:</strong> {product.specs?.battery || 'N/A'}</li>
                            <li><strong>OS:</strong> {product.specs?.os || 'N/A'}</li>
                        </ul>
                    </div>

                    <button 
                        onClick={addToCart}
                        className="w-full md:w-auto px-8 py-4 bg-teal-600 text-white font-bold rounded-full hover:bg-teal-700 transition-all transform hover:scale-105 shadow-lg"
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
