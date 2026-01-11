import React, { useState } from 'react';
import { FaFilter, FaWhatsapp } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import { useSearchParams } from 'react-router-dom';
import ProductCard from './common/ProductCard';
import { openWhatsApp } from '../assets/utils/contact';
import { categories, products } from '../data/products';


const Shop = () => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || 'all');
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = products.filter(product => {
    if (selectedCategory !== 'all' && product.category.toLowerCase() !== selectedCategory) {
      return false;
    }
    if (product.price < priceRange[0] || product.price > priceRange[1]) {
      return false;
    }
    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      default:
        return a.featured ? -1 : 1;
    }
  });

  const handleBulkEnquiry = () => {
    const selectedProducts = sortedProducts.map(p => p.name).join(', ');
    const message = `Hello Vaishnomahal, I'm interested in multiple products: ${selectedProducts}. Please share wholesale prices.`;
    openWhatsApp(message);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800  py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Shop Collection</h1>
          <p className="text-xl max-w-3xl">
            Discover our premium collection of traditional and contemporary fashion wear
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <FaFilter /> Filters
                </h2>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setPriceRange([0, 10000]);
                  }}
                  className="text-sm text-primary-600 hover:text-primary-700"
                >
                  Clear All
                </button>
              </div>

              {/* Categories */}
              <div className="mb-8">
                <h3 className="font-semibold text-lg mb-4">Categories</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      selectedCategory === 'all'
                        ? 'bg-primary-50 text-primary-600 border border-primary-200'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    All Products ({products.length})
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.slug)}
                      className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        selectedCategory === category.slug
                          ? 'bg-primary-50 text-primary-600 border border-primary-200'
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex justify-between">
                        <span>{category.name}</span>
                        <span className="text-gray-500">{category.count}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-8">
                <h3 className="font-semibold text-lg mb-4">Price Range</h3>
                <div className="space-y-4">
                  <input
                    type="range"
                    min="0"
                    max="20000"
                    step="500"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>₹{priceRange[0]}</span>
                    <span>₹{priceRange[1]}</span>
                  </div>
                </div>
              </div>

              {/* Quick Contact */}
              <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6 border border-green-100">
                <h3 className="font-bold text-lg mb-4">Need Help?</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Our fashion experts can help you choose the perfect outfit
                </p>
                <button
                  onClick={() => openWhatsApp("Hello Vaishnomahal, I need help choosing products")}
                  className="w-full btn-whatsapp mb-3"
                >
                  <FaWhatsapp /> Chat Now
                </button>
                <a
                  href="mailto:vaishnomahal@gmail.com"
                  className="w-full btn-email inline-flex justify-center"
                >
                  <MdEmail /> Email Us
                </a>
              </div>
            </div>

            {/* Bulk Enquiry */}
            <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-xl shadow-lg p-6">
              <h3 className="font-bold text-lg mb-4">Wholesale/Bulk Order?</h3>
              <p className="text-sm text-gray-600 mb-4">
                Get special prices for bulk orders
              </p>
              <button
                onClick={handleBulkEnquiry}
                className="w-full bg-gray-800 hover:bg-gray-900 text-white py-3 rounded-lg font-semibold"
              >
                Enquire for Wholesale
              </button>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:w-3/4">
            {/* Toolbar */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                  <p className="text-gray-600">
                    Showing <span className="font-bold">{sortedProducts.length}</span> of{' '}
                    <span className="font-bold">{products.length}</span> products
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                  </select>
                  <button
                    onClick={handleBulkEnquiry}
                    className="btn-whatsapp hidden md:flex"
                  >
                    <FaWhatsapp /> Bulk Enquiry
                  </button>
                </div>
              </div>
            </div>

            {/* Products */}
            {sortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                <div className="text-6xl mb-6">😔</div>
                <h3 className="text-2xl font-bold mb-4">No products found</h3>
                <p className="text-gray-600 mb-8">
                  Try adjusting your filters or browse all products
                </p>
                <button
                  onClick={() => setSelectedCategory('all')}
                  className="btn-primary"
                >
                  View All Products
                </button>
              </div>
            )}

            {/* Contact CTA */}
            <div className="mt-12 bg-gradient-to-r from-primary-600 to-primary-800  rounded-2xl p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">Can't find what you're looking for?</h2>
              <p className="mb-6 max-w-2xl mx-auto">
                Contact us directly and we'll help you find the perfect outfit
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => openWhatsApp("Hello Vaishnomahal, I'm looking for a specific product")}
                  className="bg-gray-300 text-green-600 hover:bg-gray-600 px-8 py-3 rounded-full font-bold text-lg flex items-center justify-center gap-3"
                >
                  <FaWhatsapp className="text-xl" />
                  WhatsApp Us
                </button>
                <a
                  href="mailto:vaishnomahal@gmail.com"
                  className="border-2 bg-gray-300 hover:bg-gray-600 px-8 py-3 rounded-full font-bold text-lg flex items-center justify-center gap-3"
                >
                  <MdEmail className="text-xl" />
                  Send Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;