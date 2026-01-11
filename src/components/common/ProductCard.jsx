import React from 'react';
import { FaEye, FaShoppingCart, FaStar, FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const {
    id,
    name,
    price,
    originalPrice,
    category,
    images,
    rating,
    reviewCount,
    inStock,
    featured,
    description
  } = product;

  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  const handleWhatsAppEnquiry = () => {
    openWhatsAppProductEnquiry(name);
  };

  return (
    <div className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100">
      {/* Product Image */}
      <div className="relative overflow-hidden">
        <img
          src={images[0]}
          alt={name}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 space-y-2">
          {featured && (
            <span className="bg-primary-600 text-white text-xs px-3 py-1 rounded-full font-semibold">
              Featured
            </span>
          )}
          {discount > 0 && (
            <span className="bg-red-500 text-white text-xs px-3 py-1 rounded-full font-semibold">
              {discount}% OFF
            </span>
          )}
          {!inStock && (
            <span className="bg-gray-500 text-white text-xs px-3 py-1 rounded-full font-semibold">
              Out of Stock
            </span>
          )}
        </div>

        {/* Category */}
        <div className="absolute top-3 right-3">
          <span className="bg-white/90 backdrop-blur-sm text-gray-800 text-xs px-3 py-1 rounded-full font-semibold">
            {category}
          </span>
        </div>

        {/* Action Buttons Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <Link
            to={`/product/${id}`}
            className="bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center gap-2"
          >
            <FaEye /> View
          </Link>
          <button
            onClick={handleWhatsAppEnquiry}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors"
          >
            <FaWhatsapp /> Enquire
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5">
        <div className="mb-3">
          <span className="text-sm text-gray-500">{category}</span>
          <h3 className="font-semibold text-lg text-gray-900 line-clamp-1 hover:text-primary-600 transition-colors">
            <Link to={`/product/${id}`}>{name}</Link>
          </h3>
          <p className="text-gray-600 text-sm line-clamp-2 mt-1">{description}</p>
        </div>

        {/* Rating */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className={i < Math.floor(rating) ? 'fill-current' : 'fill-gray-300'}
                  size={14}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600 ml-2">
              {rating} ({reviewCount} reviews)
            </span>
          </div>
        </div>

        {/* Price & Action */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-primary-700">₹{price.toLocaleString()}</span>
            {originalPrice && (
              <span className="text-sm text-gray-500 line-through ml-2">
                ₹{originalPrice.toLocaleString()}
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <button className="p-2 bg-primary-50 hover:bg-primary-100 text-primary-600 rounded-lg transition-colors">
              <FaShoppingCart />
            </button>
          </div>
        </div>

        {/* Quick Enquiry Button */}
        <button
          onClick={handleWhatsAppEnquiry}
          className="w-full mt-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300"
        >
          <FaWhatsapp /> Quick Enquiry on WhatsApp
        </button>
      </div>
    </div>
  );
};

export default ProductCard;