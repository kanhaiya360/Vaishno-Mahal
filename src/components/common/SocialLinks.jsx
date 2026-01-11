import React from 'react';
import { FaEnvelope, FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { socialLinks } from '../../data/products';

const SocialLinks = ({ variant = 'default', showLabels = false }) => {
  const getIcon = (platform) => {
    switch (platform) {
      case 'Facebook':
        return <FaFacebook />;
      case 'Instagram':
        return <FaInstagram />;
      case 'WhatsApp':
        return <FaWhatsapp />;
      case 'Email':
        return <FaEnvelope />;
      default:
        return null;
    }
  };

  const baseClasses = variant === 'circular' 
    ? 'rounded-full p-3' 
    : 'rounded-lg p-3';

  return (
    <div className="flex items-center gap-4">
      {/* Social Media Links */}
      {socialLinks.map((link) => (
        <a
          key={link.platform}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`bg-gray-100 hover:bg-gray-200 text-gray-700 ${baseClasses} transition-colors flex items-center gap-2`}
          aria-label={link.platform}
        >
          {getIcon(link.platform)}
          {showLabels && <span className="text-sm font-medium">{link.platform}</span>}
        </a>
      ))}

      {/* WhatsApp */}
      <button
        onClick={() => openWhatsApp()}
        className={`bg-green-100 hover:bg-green-200 text-green-700 ${baseClasses} transition-colors flex items-center gap-2`}
        aria-label="WhatsApp"
      >
        <FaWhatsapp />
        {showLabels && <span className="text-sm font-medium">WhatsApp</span>}
      </button>

      {/* Email */}
      <button
        onClick={() => openEmail('Enquiry from Website')}
        className={`bg-blue-100 hover:bg-blue-200 text-blue-700 ${baseClasses} transition-colors flex items-center gap-2`}
        aria-label="Email"
      >
        <FaEnvelope />
        {showLabels && <span className="text-sm font-medium">Email</span>}
      </button>
    </div>
  );
};

export default SocialLinks;