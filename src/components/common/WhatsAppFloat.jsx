import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { openWhatsApp } from '../../assets/utils/contact';


const WhatsAppFloat = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={() => openWhatsApp()}
        className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 animate-bounce group"
        aria-label="Contact on WhatsApp"
      >
        <FaWhatsapp className="text-2xl" />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-lg">
          Quick Enquiry on WhatsApp
        </span>
      </button>
    </div>
  );
};

export default WhatsAppFloat;