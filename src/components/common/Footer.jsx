import React from 'react';
import { FaEnvelope, FaFacebook, FaInstagram, FaPhone, FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { categories, contactInfo } from '../../data/products';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const openWhatsApp = () => {
    window.open(`https://wa.me/91${contactInfo.whatsapp}`, '_blank');
  };

  const openEmail = () => {
    window.location.href = `mailto:${contactInfo.email}?subject=Enquiry from Vaishnomahal Website`;
  };

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white">
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-10 lg:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Company Info */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center space-x-3 mb-4 sm:mb-6 group">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-primary-500/20 transition-shadow">
                <span className="text-white font-bold text-xl sm:text-2xl">V</span>
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold">
                  Vaishno<span className="text-primary-400">mahal</span>
                </h2>
                <p className="text-xs sm:text-sm text-gray-400">Premium Fashion Destination</p>
              </div>
            </Link>
            <p className="text-gray-400 text-sm sm:text-base mb-4 sm:mb-6 leading-relaxed">
              Your one-stop destination for elegant traditional and contemporary fashion wear. 
              Quality products with exceptional customer service.
            </p>
            <div className="flex space-x-3">
              <a
                href="https://www.facebook.com/share/1BdJTnFT56/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 hover:bg-blue-600 p-2.5 sm:p-3 rounded-lg transition-all duration-300 hover:scale-105"
                aria-label="Facebook"
              >
                <FaFacebook className="text-lg sm:text-xl" />
              </a>
              <a
                href="https://instagram.com/vaishnomahal"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 hover:bg-pink-600 p-2.5 sm:p-3 rounded-lg transition-all duration-300 hover:scale-105"
                aria-label="Instagram"
              >
                <FaInstagram className="text-lg sm:text-xl" />
              </a>
              <a
                href={`https://wa.me/91${contactInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 hover:bg-green-600 p-2.5 sm:p-3 rounded-lg transition-all duration-300 hover:scale-105"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="text-lg sm:text-xl" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 text-white pb-2 border-b border-gray-800">
              Quick Links
            </h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <Link 
                  to="/" 
                  className="text-gray-400 hover:text-white transition-colors inline-block py-1.5 hover:pl-2 transform hover:-translate-y-0.5 duration-200"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  to="/shop" 
                  className="text-gray-400 hover:text-white transition-colors inline-block py-1.5 hover:pl-2 transform hover:-translate-y-0.5 duration-200"
                >
                  Shop All
                </Link>
              </li>
              <li>
                <Link 
                  to="/about" 
                  className="text-gray-400 hover:text-white transition-colors inline-block py-1.5 hover:pl-2 transform hover:-translate-y-0.5 duration-200"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link 
                  to="/contact" 
                  className="text-gray-400 hover:text-white transition-colors inline-block py-1.5 hover:pl-2 transform hover:-translate-y-0.5 duration-200"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 text-white pb-2 border-b border-gray-800">
              Top Categories
            </h3>
            <ul className="space-y-2 sm:space-y-3">
              {categories.slice(0, 5).map((category) => (
                <li key={category.id}>
                  <Link 
                    to={`/shop?category=${category.slug}`}
                    className="text-gray-400 hover:text-white transition-colors inline-block py-1.5 hover:pl-2 transform hover:-translate-y-0.5 duration-200"
                  >
                    <span className="flex items-center justify-between">
                      <span>{category.name}</span>
                      <span className="text-xs bg-gray-800 px-2 py-0.5 rounded-full ml-2">
                        {category.count}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
              <li>
                <Link 
                  to="/shop"
                  className="text-primary-400 hover:text-primary-300 font-medium transition-colors inline-block py-1.5 mt-2"
                >
                  View All Categories →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 text-white pb-2 border-b border-gray-800">
              Contact Us
            </h3>
            <div className="space-y-3 sm:space-y-4 mb-6">
              <div className="flex items-start space-x-3">
                <div className="bg-green-900/30 p-2 rounded-lg">
                  <FaWhatsapp className="text-green-400 text-lg" />
                </div>
                <div>
                  <p className="font-semibold text-sm sm:text-base">WhatsApp</p>
                  <p className="text-gray-400 text-sm">+91 {contactInfo.whatsapp}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-blue-900/30 p-2 rounded-lg">
                  <FaPhone className="text-blue-400 text-lg" />
                </div>
                <div>
                  <p className="font-semibold text-sm sm:text-base">Phone</p>
                  <p className="text-gray-400 text-sm">+91 {contactInfo.phone}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-red-900/30 p-2 rounded-lg">
                  <FaEnvelope className="text-red-400 text-lg" />
                </div>
                <div>
                  <p className="font-semibold text-sm sm:text-base">Email</p>
                  <p className="text-gray-400 text-sm break-all">{contactInfo.email}</p>
                </div>
              </div>
            </div>
            <div className="space-y-2 sm:space-y-3">
              <button
                onClick={openWhatsApp}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-2.5 sm:py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-green-600/20 active:scale-95 text-sm sm:text-base"
              >
                <FaWhatsapp className="text-lg" /> WhatsApp Us
              </button>
              <button
                onClick={openEmail}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 sm:py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/20 active:scale-95 text-sm sm:text-base"
              >
                <FaEnvelope className="text-lg" /> Email Us
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-6 sm:mt-8 pt-6 sm:pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-gray-400 text-xs sm:text-sm text-center md:text-left order-2 md:order-1">
              &copy; {currentYear} Vaishnomahal Fashion Store. All rights reserved.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-2 order-1 md:order-2 mb-3 md:mb-0">
              <p className="text-gray-400 text-xs sm:text-sm text-center">
                Website: <span className="text-primary-400">vaishnomahal.com</span>
              </p>
              <span className="hidden sm:inline text-gray-600 mx-2">•</span>
              <p className="text-gray-400 text-xs sm:text-sm text-center">
                Email: <span className="text-primary-400">{contactInfo.email}</span>
              </p>
            </div>
          </div>
          
          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center md:justify-end items-center gap-4 mt-4 pt-4 border-t border-gray-800">
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Secure Payments
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              Easy Returns
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
              Quality Guarantee
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;