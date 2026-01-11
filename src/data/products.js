export const categories = [
  {
    id: 1,
    name: 'Sarees',
    slug: 'sarees',
    description: 'Traditional and contemporary sarees for all occasions',
    count: 45,
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&auto=format&fit=crop',
    featured: true
  },
  {
    id: 2,
    name: 'Lehengas',
    slug: 'lehengas',
    description: 'Designer lehengas for weddings and festivals',
    count: 32,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&auto=format&fit=crop',
    featured: true
  },
  {
    id: 3,
    name: 'Suits',
    slug: 'suits',
    description: 'Elegant suits for daily wear and special occasions',
    count: 67,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&auto=format&fit=crop',
    featured: true
  },
  {
    id: 4,
    name: 'Gowns',
    slug: 'gowns',
    description: 'Party wear and designer gowns',
    count: 28,
    image: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=400&auto=format&fit=crop',
    featured: true
  },
  {
    id: 5,
    name: 'Kurtis',
    slug: 'kurtis',
    description: 'Casual and printed kurtis',
    count: 89,
    image: 'https://images.unsplash.com/photo-1523381294911-8a3f8094b2c5?w=400&auto=format&fit=crop',
    featured: true
  },
  {
    id: 6,
    name: 'Accessories',
    slug: 'accessories',
    description: 'Jewelry, bags, and fashion accessories',
    count: 56,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&auto=format&fit=crop',
    featured: false
  },
  {
    id: 7,
    name: 'Bridal Wear',
    slug: 'bridal',
    description: 'Exclusive bridal collections',
    count: 23,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop',
    featured: true
  },
  {
    id: 8,
    name: 'Western Wear',
    slug: 'western',
    description: 'Modern western outfits',
    count: 41,
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&auto=format&fit=crop',
    featured: false
  }
];

export const products = [
  {
    id: 1,
    name: 'Traditional Silk Saree with Zari Work',
    price: 2499,
    originalPrice: 3499,
    category: 'Sarees',
    description: 'Pure silk saree with intricate zari work, perfect for weddings and special occasions. Features elegant border design and matching blouse piece.',
    detailedDescription: 'This exquisite silk saree features traditional craftsmanship with modern elegance. Made from pure silk, it has intricate zari work throughout the body and a beautifully designed border. Comes with matching blouse piece. Ideal for weddings, festivals, and special occasions.',
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop'
    ],
    sizes: ['Free Size'],
    colors: ['Red', 'Blue', 'Green', 'Purple', 'Maroon'],
    rating: 4.8,
    reviewCount: 124,
    inStock: true,
    featured: true,
    tags: ['silk', 'traditional', 'zari', 'wedding', 'festival'],
    material: 'Pure Silk',
    care: 'Dry Clean Only',
    deliveryTime: '5-7 business days'
  },
  {
    id: 2,
    name: 'Designer Lehenga Choli Set',
    price: 8999,
    originalPrice: 11999,
    category: 'Lehengas',
    description: 'Heavy embroidered lehenga with dupatta and choli. Perfect for weddings and grand celebrations.',
    detailedDescription: 'This stunning lehenga choli set features heavy embroidery with sequins, beads, and thread work. The lehenga comes with a matching choli and dupatta. Made from premium georgette fabric with silk accents. Available in multiple colors.',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Pink', 'Red', 'Gold', 'Navy Blue'],
    rating: 4.9,
    reviewCount: 89,
    inStock: true,
    featured: true,
    tags: ['designer', 'wedding', 'embroidered', 'lehenga', 'bridal'],
    material: 'Georgette with Silk',
    care: 'Dry Clean Recommended',
    deliveryTime: '7-10 business days'
  },
  {
    id: 3,
    name: 'Embroidered Cotton Suit Set',
    price: 1899,
    originalPrice: 2599,
    category: 'Suits',
    description: 'Cotton suit with beautiful embroidery, perfect for daily wear and special occasions.',
    detailedDescription: 'Comfortable cotton suit set with delicate embroidery work. Includes kurta, salwar, and dupatta. Perfect for both casual and formal occasions. Easy to maintain and comfortable for all-day wear.',
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523381294911-8a3f8094b2c5?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Blue', 'Yellow', 'Pink', 'Green'],
    rating: 4.7,
    reviewCount: 156,
    inStock: true,
    featured: true,
    tags: ['cotton', 'embroidered', 'casual', 'formal', 'comfort'],
    material: 'Pure Cotton',
    care: 'Machine Wash Cold',
    deliveryTime: '4-6 business days'
  },
  {
    id: 4,
    name: 'Evening Party Gown',
    price: 4999,
    originalPrice: 6999,
    category: 'Gowns',
    description: 'Elegant party wear gown with sequin work and designer cut.',
    detailedDescription: 'Stunning evening gown perfect for parties and special events. Features sequin embroidery, flowing silhouette, and comfortable fit. Available in various sizes and colors.',
    images: [
      'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L'],
    colors: ['Black', 'Navy', 'Maroon', 'Emerald Green'],
    rating: 4.6,
    reviewCount: 78,
    inStock: true,
    featured: true,
    tags: ['party', 'sequin', 'evening', 'designer', 'gown'],
    material: 'Chiffon with Sequins',
    care: 'Dry Clean Only',
    deliveryTime: '5-8 business days'
  },
  {
    id: 5,
    name: 'Printed Cotton Kurti',
    price: 899,
    originalPrice: 1299,
    category: 'Kurtis',
    description: 'Comfortable cotton kurti with trendy print for daily wear.',
    detailedDescription: 'Lightweight cotton kurti with beautiful prints. Perfect for daily wear, office, or casual outings. Easy to pair with leggings, palazzos, or jeans.',
    images: [
      'https://images.unsplash.com/photo-1523381294911-8a3f8094b2c5?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Multicolor', 'Blue', 'Green', 'Yellow', 'Red'],
    rating: 4.5,
    reviewCount: 234,
    inStock: true,
    featured: false,
    tags: ['cotton', 'printed', 'casual', 'daily', 'comfort'],
    material: 'Pure Cotton',
    care: 'Machine Wash',
    deliveryTime: '3-5 business days'
  },
  {
    id: 6,
    name: 'Beaded Necklace & Earring Set',
    price: 1299,
    originalPrice: 1999,
    category: 'Accessories',
    description: 'Traditional beaded necklace with matching earrings set.',
    detailedDescription: 'Exquisite beaded jewelry set with traditional design. Perfect complement to ethnic wear. Made with high-quality beads and secure clasps.',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&auto=format&fit=crop'
    ],
    sizes: ['One Size'],
    colors: ['Gold', 'Silver', 'Rose Gold', 'Multicolor'],
    rating: 4.8,
    reviewCount: 67,
    inStock: true,
    featured: false,
    tags: ['jewelry', 'traditional', 'beaded', 'accessories', 'ethnic'],
    material: 'Glass Beads & Alloy',
    care: 'Keep Dry',
    deliveryTime: '2-4 business days'
  },
  {
    id: 7,
    name: 'Bridal Lehenga with Heavy Work',
    price: 15999,
    originalPrice: 21999,
    category: 'Bridal Wear',
    description: 'Exclusive bridal lehenga with heavy embroidery and stone work.',
    detailedDescription: 'Luxurious bridal lehenga featuring heavy embroidery, stone work, and zardozi. Complete with choli and dupatta. Perfect for main wedding ceremony.',
    images: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Red', 'Maroon', 'Gold', 'Pink'],
    rating: 4.9,
    reviewCount: 45,
    inStock: true,
    featured: true,
    tags: ['bridal', 'wedding', 'heavy', 'embroidery', 'luxury'],
    material: 'Silk & Velvet',
    care: 'Professional Dry Clean',
    deliveryTime: '10-15 business days'
  },
  {
    id: 8,
    name: 'Designer Anarkali Suit',
    price: 3499,
    originalPrice: 4999,
    category: 'Suits',
    description: 'Flowy Anarkali suit with printed design and comfortable fit.',
    detailedDescription: 'Elegant Anarkali suit with beautiful prints and flowing silhouette. Perfect for parties and festive occasions. Includes kurta and churidar.',
    images: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Blue', 'Purple', 'Black', 'Red'],
    rating: 4.6,
    reviewCount: 98,
    inStock: true,
    featured: false,
    tags: ['anarkali', 'designer', 'party', 'flowy', 'printed'],
    material: 'Chiffon',
    care: 'Dry Clean',
    deliveryTime: '5-7 business days'
  },
  {
    id: 9,
    name: 'Casual Palazzo Set',
    price: 1499,
    originalPrice: 2199,
    category: 'Suits',
    description: 'Comfortable palazzo suit set for casual and semi-formal wear.',
    detailedDescription: 'Trendy palazzo suit set perfect for everyday wear. Includes kurta, palazzo, and dupatta. Easy to maintain and comfortable fit.',
    images: [
      'https://images.unsplash.com/photo-1523381294911-8a3f8094b2c5?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['White', 'Blue', 'Pink', 'Mustard'],
    rating: 4.4,
    reviewCount: 167,
    inStock: true,
    featured: false,
    tags: ['palazzo', 'casual', 'comfort', 'daily', 'trendy'],
    material: 'Cotton Blend',
    care: 'Machine Wash',
    deliveryTime: '4-6 business days'
  },
  {
    id: 10,
    name: 'Net Saree with Embroidery',
    price: 4299,
    originalPrice: 5999,
    category: 'Sarees',
    description: 'Elegant net saree with intricate embroidery work.',
    detailedDescription: 'Beautiful net saree with delicate embroidery and sequin work. Perfect for parties and evening events. Comes with matching blouse.',
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&auto=format&fit=crop'
    ],
    sizes: ['Free Size'],
    colors: ['Black', 'Navy', 'Red', 'Green'],
    rating: 4.7,
    reviewCount: 89,
    inStock: true,
    featured: true,
    tags: ['net', 'embroidery', 'party', 'evening', 'elegant'],
    material: 'Net with Embroidery',
    care: 'Dry Clean Only',
    deliveryTime: '6-8 business days'
  },
  {
    id: 11,
    name: 'Designer Handbag',
    price: 1999,
    originalPrice: 2999,
    category: 'Accessories',
    description: 'Trendy designer handbag for daily use and special occasions.',
    detailedDescription: 'Stylish handbag with multiple compartments and durable material. Perfect for daily use, office, or parties.',
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=800&auto=format&fit=crop'
    ],
    sizes: ['One Size'],
    colors: ['Black', 'Brown', 'Red', 'Blue'],
    rating: 4.5,
    reviewCount: 56,
    inStock: true,
    featured: false,
    tags: ['handbag', 'accessories', 'designer', 'trendy'],
    material: 'Artificial Leather',
    care: 'Wipe Clean',
    deliveryTime: '3-5 business days'
  },
  {
    id: 12,
    name: 'Western Style Dress',
    price: 2999,
    originalPrice: 4299,
    category: 'Western Wear',
    description: 'Modern western dress for parties and casual outings.',
    detailedDescription: 'Chic western dress with contemporary design. Perfect for parties, dates, or casual outings.',
    images: [
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L'],
    colors: ['Black', 'White', 'Red', 'Blue'],
    rating: 4.6,
    reviewCount: 78,
    inStock: true,
    featured: false,
    tags: ['western', 'dress', 'party', 'modern', 'casual'],
    material: 'Polyester Blend',
    care: 'Machine Wash',
    deliveryTime: '4-6 business days'
  }
];

export const socialLinks = [
  {
    platform: 'Facebook',
    url: 'https://www.facebook.com/share/1BdJTnFT56/',
    icon: 'FaFacebook',
    color: 'blue-600'
  },
  {
    platform: 'Instagram',
    url: 'https://instagram.com/vaishnomahal',
    icon: 'FaInstagram',
    color: 'pink-600'
  },
  {
    platform: 'WhatsApp',
    url: 'https://wa.me/919131189351',
    icon: 'FaWhatsapp',
    color: 'green-600'
  },
  {
    platform: 'Email',
    url: 'mailto:vaishnomahal@gmail.com',
    icon: 'MdEmail',
    color: 'red-600'
  }
];

export const contactInfo = {
  whatsapp: '9131189351',
  email: 'vaishnomahal@gmail.com',
  phone: '9131189351',
  businessHours: {
    weekdays: '10:00 AM - 8:00 PM',
    weekends: '11:00 AM - 6:00 PM'
  }
};

export const shippingInfo = {
  freeShipping: 2999,
  standardDelivery: '5-7 business days',
  expressDelivery: '2-3 business days',
  codAvailable: true,
  returnPolicy: '7 days return policy',
  exchangePolicy: 'Size exchange available'
};

export const productFilters = {
  categories: ['Sarees', 'Lehengas', 'Suits', 'Gowns', 'Kurtis', 'Accessories', 'Bridal Wear', 'Western Wear'],
  priceRanges: [
    { label: 'Under ₹1000', min: 0, max: 1000 },
    { label: '₹1000 - ₹3000', min: 1000, max: 3000 },
    { label: '₹3000 - ₹5000', min: 3000, max: 5000 },
    { label: '₹5000 - ₹10000', min: 5000, max: 10000 },
    { label: 'Above ₹10000', min: 10000, max: 50000 }
  ],
  colors: ['Red', 'Blue', 'Green', 'Black', 'White', 'Pink', 'Yellow', 'Purple', 'Gold', 'Silver'],
  sizes: ['S', 'M', 'L', 'XL', 'XXL', 'Free Size', 'One Size']
};

export const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Delhi',
    rating: 5,
    comment: 'Beautiful collection and excellent quality. My lehenga was perfect for my wedding!',
    product: 'Designer Lehenga Set',
    date: '2024-01-15'
  },
  {
    id: 2,
    name: 'Anjali Patel',
    location: 'Mumbai',
    rating: 4,
    comment: 'Great customer service and fast delivery. The saree was exactly as shown.',
    product: 'Traditional Silk Saree',
    date: '2024-01-10'
  },
  {
    id: 3,
    name: 'Rekha Singh',
    location: 'Bangalore',
    rating: 5,
    comment: 'Perfect fit and amazing quality. Will definitely shop again!',
    product: 'Embroidered Suit Set',
    date: '2024-01-05'
  }
];