import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  FaWhatsapp, 
  FaStar, 
  FaShoppingCart, 
  FaHeart, 
  FaShareAlt, 
  FaTruck, 
  FaShieldAlt,
  FaUndo,
  FaTag,
  FaCheckCircle,
  FaArrowLeft
} from 'react-icons/fa';
import { products } from '../../data/products';
import { MdEmail, MdLocalShipping } from 'react-icons/md';
import SocialLinks from '../common/SocialLinks';

const ProductDetail = () => {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Find product by ID
  const product = products.find(p => p.id === parseInt(id)) || products[0];
  
  // Find related products
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // Handle WhatsApp enquiry with product details
  const handleWhatsAppEnquiry = () => {
    const message = `Hello Vaishnomahal,\n\nI'm interested in: ${product.name}\nPrice: ₹${product.price}\nSize: ${selectedSize || 'Not selected'}\nColor: ${selectedColor || 'Not selected'}\nQuantity: ${quantity}\n\nPlease share more details and availability.`;
    openWhatsAppProductEnquiry(message);
  };

  // Handle email enquiry
  const handleEmailEnquiry = () => {
    const subject = `Enquiry: ${product.name}`;
    const body = `Product: ${product.name}\nProduct ID: ${product.id}\nPrice: ₹${product.price}\nSize Preference: ${selectedSize}\nColor Preference: ${selectedColor}\nQuantity: ${quantity}\n\nAdditional Notes:\n`;
    openEmail(subject, body);
  };

  // Handle share
  const handleShare = async () => {
    const shareData = {
      title: product.name,
      text: `Check out ${product.name} at Vaishnomahal Fashion Store`,
      url: window.location.href,
    };
    
    try {
      await navigator.share(shareData);
    } catch (err) {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  // Calculate discount
  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  // Stock status
  const stockStatus = product.inStock ? 'In Stock' : 'Out of Stock';
  const stockColor = product.inStock ? 'text-green-600' : 'text-red-600';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center text-sm text-gray-600">
            <Link to="/" className="hover:text-primary-600">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/shop" className="hover:text-primary-600">Shop</Link>
            <span className="mx-2">/</span>
            <Link to={`/shop?category=${product.category.toLowerCase()}`} className="hover:text-primary-600">
              {product.category}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium truncate">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Back Button */}
      <div className="container mx-auto px-4 pt-6">
        <Link 
          to="/shop" 
          className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors"
        >
          <FaArrowLeft /> Back to Shop
        </Link>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column - Images */}
          <div>
            {/* Main Image */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-4">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-96 object-cover"
              />
            </div>

            {/* Thumbnail Images */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                    selectedImage === index 
                      ? 'border-primary-600 ring-2 ring-primary-200' 
                      : 'border-gray-200'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} - view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="mt-6 flex gap-4">
              <button
                onClick={handleShare}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <FaShareAlt /> Share
              </button>
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`flex-1 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors ${
                  isWishlisted
                    ? 'bg-red-100 text-red-600 hover:bg-red-200'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <FaHeart className={isWishlisted ? 'fill-current' : ''} />
                {isWishlisted ? 'Wishlisted' : 'Wishlist'}
              </button>
            </div>
          </div>

          {/* Right Column - Product Info */}
          <div>
            <div className="bg-white rounded-2xl shadow-lg p-8">
              {/* Category & Tags */}
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="bg-primary-100 text-primary-700 text-xs px-3 py-1 rounded-full font-semibold">
                  {product.category}
                </span>
                {product.tags.map((tag, index) => (
                  <span key={index} className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
                {discount > 0 && (
                  <span className="bg-red-100 text-red-700 text-xs px-3 py-1 rounded-full font-semibold">
                    {discount}% OFF
                  </span>
                )}
              </div>

              {/* Product Name */}
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}
                        size={16}
                      />
                    ))}
                  </div>
                  <span className="ml-2 font-semibold">{product.rating}</span>
                </div>
                <span className="text-gray-500">({product.reviewCount} reviews)</span>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${stockColor} bg-${stockColor.split('-')[1]}/10`}>
                  {stockStatus}
                </span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-center gap-3">
                  <span className="text-4xl font-bold text-primary-700">₹{product.price.toLocaleString()}</span>
                  {product.originalPrice && (
                    <>
                      <span className="text-2xl text-gray-400 line-through">
                        ₹{product.originalPrice.toLocaleString()}
                      </span>
                      <span className="text-lg font-bold text-red-600">Save ₹{(product.originalPrice - product.price).toLocaleString()}</span>
                    </>
                  )}
                </div>
                {product.originalPrice && (
                  <p className="text-sm text-gray-600 mt-1">
                    You save {discount}% ({((product.originalPrice - product.price) / 100).toFixed(0)} rupees)
                  </p>
                )}
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-2">Description</h3>
                <p className="text-gray-600">{product.description}</p>
              </div>

              {/* Size Selection */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-3">Select Size</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 rounded-lg border-2 font-medium transition-all ${
                          selectedSize === size
                            ? 'border-primary-600 bg-primary-50 text-primary-700'
                            : 'border-gray-300 hover:border-primary-400'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Color Selection */}
              {product.colors && product.colors.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-3">Select Color</h3>
                  <div className="flex flex-wrap gap-3">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all ${
                          selectedColor === color
                            ? 'border-primary-600 bg-primary-50'
                            : 'border-gray-300 hover:border-primary-400'
                        }`}
                      >
                        <div 
                          className="w-6 h-6 rounded-full"
                          style={{ 
                            backgroundColor: color.toLowerCase(),
                            border: color.toLowerCase() === 'white' ? '1px solid #e5e7eb' : 'none'
                          }}
                        />
                        <span className="font-medium">{color}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-3">Quantity</h3>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100"
                    >
                      -
                    </button>
                    <span className="px-4 py-2 font-semibold">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-gray-600">
                    Total: <span className="font-bold text-lg">₹{(product.price * quantity).toLocaleString()}</span>
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4 mb-8">
                <button
                  onClick={handleWhatsAppEnquiry}
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <FaWhatsapp className="text-2xl" />
                  Enquire Now on WhatsApp
                </button>

                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={handleEmailEnquiry}
                    className="bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
                  >
                    <MdEmail /> Email Enquiry
                  </button>
                  <button className="bg-primary-600 hover:bg-primary-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors">
                    <FaShoppingCart /> Add to Cart
                  </button>
                </div>
              </div>

              {/* Product Features */}
              <div className="border-t border-gray-200 pt-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <MdLocalShipping className="text-green-600 text-xl" />
                    </div>
                    <div>
                      <p className="font-semibold">Free Shipping</p>
                      <p className="text-sm text-gray-600">Above ₹2999</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <FaUndo className="text-blue-600 text-xl" />
                    </div>
                    <div>
                      <p className="font-semibold">Easy Returns</p>
                      <p className="text-sm text-gray-600">7 Days Return</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <FaShieldAlt className="text-purple-600 text-xl" />
                    </div>
                    <div>
                      <p className="font-semibold">Quality Checked</p>
                      <p className="text-sm text-gray-600">100% Authentic</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                      <FaTag className="text-yellow-600 text-xl" />
                    </div>
                    <div>
                      <p className="font-semibold">Best Price</p>
                      <p className="text-sm text-gray-600">Guaranteed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info Tabs */}
        <div className="mt-12 bg-white rounded-2xl shadow-lg p-8">
          <div className="border-b border-gray-200">
            <div className="flex space-x-8">
              <button className="pb-4 border-b-2 border-primary-600 font-semibold text-primary-600">
                Product Details
              </button>
              <button className="pb-4 text-gray-600 hover:text-gray-900">
                Size Guide
              </button>
              <button className="pb-4 text-gray-600 hover:text-gray-900">
                Care Instructions
              </button>
              <button className="pb-4 text-gray-600 hover:text-gray-900">
                Reviews ({product.reviewCount})
              </button>
            </div>
          </div>
          <div className="mt-6">
            <h3 className="text-xl font-bold mb-4">About this Product</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-2">Key Features</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                    <span>Premium quality fabric</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                    <span>Perfect for special occasions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                    <span>Comfortable wear</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                    <span>Easy maintenance</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Specifications</h4>
                <div className="space-y-2">
                  <div className="flex justify-between border-b border-gray-100 py-2">
                    <span className="text-gray-600">Category</span>
                    <span className="font-medium">{product.category}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 py-2">
                    <span className="text-gray-600">Material</span>
                    <span className="font-medium">Premium Fabric</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 py-2">
                    <span className="text-gray-600">Color Options</span>
                    <span className="font-medium">{product.colors.join(', ')}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 py-2">
                    <span className="text-gray-600">Size Options</span>
                    <span className="font-medium">{product.sizes.join(', ')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-12">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Related Products</h2>
              <Link 
                to={`/shop?category=${product.category.toLowerCase()}`}
                className="text-primary-600 hover:text-primary-700 font-semibold"
              >
                View All {product.category} →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <div key={relatedProduct.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={relatedProduct.images[0]}
                      alt={relatedProduct.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3">
                      <span className="bg-white/90 backdrop-blur-sm text-gray-800 text-xs px-2 py-1 rounded">
                        {relatedProduct.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1">{relatedProduct.name}</h3>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xl font-bold text-primary-700">₹{relatedProduct.price.toLocaleString()}</span>
                        {relatedProduct.originalPrice && (
                          <span className="text-sm text-gray-500 line-through ml-2">
                            ₹{relatedProduct.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                      <Link 
                        to={`/product/${relatedProduct.id}`}
                        className="text-primary-600 hover:text-primary-700 text-sm font-semibold"
                      >
                        View →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Contact CTA */}
        <div className="mt-12 bg-gradient-to-r from-primary-600 to-primary-800 text-white rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Need More Information?</h2>
          <p className="mb-6 max-w-2xl mx-auto">
            Contact our fashion experts for personalized assistance, custom orders, or bulk enquiries
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => openWhatsApp(`Hello Vaishnomahal,\n\nI need more information about: ${product.name}\nProduct ID: ${product.id}\n\nPlease help me with:`)}
              className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3 rounded-full font-bold text-lg flex items-center justify-center gap-3"
            >
              <FaWhatsapp className="text-xl" />
              WhatsApp for Details
            </button>
            <button
              onClick={handleEmailEnquiry}
              className="border-2 border-white hover:bg-white/10 px-8 py-3 rounded-full font-bold text-lg flex items-center justify-center gap-3"
            >
              <MdEmail className="text-xl" />
              Email for Quotation
            </button>
          </div>
          <div className="mt-8">
            <p className="mb-4">Or connect with us on social media</p>
            <div className="flex justify-center">
              <SocialLinks variant="circular" showLabels={false} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;