import React, { useState, useEffect, useRef } from 'react';
import Slider from 'react-slick';
import { FaShieldAlt, FaShippingFast, FaTag, FaWhatsapp, FaChevronLeft, FaChevronRight, FaStar, FaRupeeSign } from 'react-icons/fa';
import { MdEmail, MdLocalShipping, MdVerified } from 'react-icons/md';
import { GiOpenedFoodCan, GiDress } from 'react-icons/gi';
import { Link } from 'react-router-dom';
import ProductCard from './common/ProductCard';
import SocialLinks from './common/SocialLinks';
import { categories, products, contactInfo } from '../data/products';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const Home = () => {
  const featuredProducts = products.filter(p => p.featured);
  const sliderRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  
  const openWhatsApp = (message = "Namaste! I would like to explore your latest fashion collection.") => {
    window.open(`https://wa.me/91${contactInfo.whatsapp}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const openEmail = () => {
    window.location.href = `mailto:${contactInfo.email}?subject=Style Advice Request`;
  };

  // Banner Slider Settings
  const bannerSettings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    fade: true,
    arrows: false,
    beforeChange: (current, next) => setActiveSlide(next),
    appendDots: dots => (
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
        <ul className="flex space-x-2">{dots}</ul>
      </div>
    ),
    customPaging: i => (
      <div className={`w-2 h-2 rounded-full transition-all duration-300 ${i === activeSlide ? 'bg-white w-8' : 'bg-white/50'}`}></div>
    )
  };

  // Product Slider Settings
  const productSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    arrows: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  };

  // Banner Data
  const banners = [
    {
      id: 1,
      title: "Traditional Elegance",
      subtitle: "Exclusive Collection",
      description: "Discover our premium sarees & lehengas for weddings & festivals",
      image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=1200&auto=format&fit=crop",
      buttonText: "Shop Now",
      buttonLink: "/shop?category=sarees",
      color: "from-primary-600/90 to-primary-800/90"
    },
    {
      id: 2,
      title: "Festive Sale",
      subtitle: "Up to 40% OFF",
      description: "Special discounts on designer wear for festive season",
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1200&auto=format&fit=crop",
      buttonText: "View Offers",
      buttonLink: "/shop",
      color: "from-secondary-600/90 to-secondary-800/90"
    },
    {
      id: 3,
      title: "New Arrivals",
      subtitle: "Latest Collection",
      description: "Fresh styles added every week. Stay ahead in fashion",
      image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=1200&auto=format&fit=crop",
      buttonText: "Explore New",
      buttonLink: "/shop?sort=new",
  
    },
    {
      id: 4,
      title: "Custom Orders",
      subtitle: "Tailored Just For You",
      description: "Get outfits customized to your measurements & preferences",
      image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=1200&auto=format&fit=crop",
      buttonText: "Book Consultation",
      buttonLink: "/contact",
      // color: "from-pink-600/90 to-pink-800/90"
    }
  ];

  // Category Slider Data
  const categorySlider = [
    {
      id: 1,
      title: "Wedding Collection",
      description: "Bridal wear & wedding outfits",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop",
      link: "/shop?category=bridal"
    },
    {
      id: 2,
      title: "Party Wear",
      description: "Evening gowns & cocktail dresses",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&auto=format&fit=crop",
      link: "/shop?category=gowns"
    },
    {
      id: 3,
      title: "Daily Wear",
      description: "Comfortable kurtis & suits",
      image: "https://images.unsplash.com/photo-1523381294911-8a3f8094b2c5?w=400&auto=format&fit=crop",
      link: "/shop?category=kurtis"
    },
    {
      id: 4,
      title: "Festive Special",
      description: "Traditional wear for festivals",
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&auto=format&fit=crop",
      link: "/shop?category=sarees"
    },
    {
      id: 5,
      title: "Accessories",
      description: "Jewelry, bags & more",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&auto=format&fit=crop",
      link: "/shop?category=accessories"
    }
  ];

  // Promotional Banners
  const promoBanners = [
    {
      id: 1,
      title: "Free Shipping",
      subtitle: "On orders above ₹2,999",
      icon: <MdLocalShipping className="text-4xl" />,
      color: "bg-gradient-to-r from-green-500 to-green-600"
    },
    {
      id: 2,
      title: "Easy Returns",
      subtitle: "7-day return policy",
      icon: <MdVerified className="text-4xl" />,
      color: "bg-gradient-to-r from-blue-500 to-blue-600"
    },
    {
      id: 3,
      title: "COD Available",
      subtitle: "Cash on delivery",
      icon: <FaRupeeSign className="text-4xl" />,
      color: "bg-gradient-to-r from-purple-500 to-purple-600"
    }
  ];

  const nextSlide = () => {
    sliderRef.current.slickNext();
  };

  const prevSlide = () => {
    sliderRef.current.slickPrev();
  };

  return (
    <div className="overflow-hidden">
      {/* Main Banner Slider */}
      <section className="relative">
        <Slider {...bannerSettings} ref={sliderRef}>
          {banners.map((banner) => (
            <div key={banner.id} className="relative h-[500px] sm:h-[600px] md:h-[700px]">
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${banner.image})` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${banner.color}`}></div>
              </div>
              
              {/* Content */}
              <div className="relative h-full flex items-center">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 mb-6">
                      <GiDress className="text-white" />
                      <span className="text-sm font-medium text-white">{banner.subtitle}</span>
                    </div>
                    
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                      {banner.title}
                    </h1>
                    
                    <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-xl">
                      {banner.description}
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Link 
                        to={banner.buttonLink}
                        className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white text-gray-900 font-bold text-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-2xl"
                      >
                        {banner.buttonText}
                      </Link>
                      <button
                        onClick={() => openWhatsApp(`I'm interested in ${banner.title}`)}
                        className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-transparent border-2 border-white text-white font-bold text-lg hover:bg-white/10 transition-all duration-300 hover:scale-105"
                      >
                        <FaWhatsapp className="text-xl" />
                        Enquire Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>

        {/* Custom Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
          aria-label="Previous slide"
        >
          <FaChevronLeft className="text-xl" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
          aria-label="Next slide"
        >
          <FaChevronRight className="text-xl" />
        </button>
      </section>

      {/* Promotional Banners */}
      <section className="py-8 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {promoBanners.map((banner) => (
              <div
                key={banner.id}
                className={`${banner.color} rounded-xl p-6 flex items-center gap-4 shadow-lg hover:shadow-xl transition-shadow duration-300`}
              >
                <div className="text-white">
                  {banner.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{banner.title}</h3>
                  <p className="text-white/90">{banner.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
   <section className="py-12 md:py-16 bg-white">
  <div className="container mx-auto px-4">
    <div className="text-center mb-10">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
        Why Choose Vaishnomahal?
      </h2>
      <p className="text-gray-600">
        Premium quality with exceptional service
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="text-center p-6 rounded-xl border shadow-lg border-gray-200 hover:shadow-2xl transition-shadow bg-white">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-primary-50 rounded-full mb-5">
          <FaShippingFast className="text-2xl text-primary-600" />
        </div>
        <h3 className="text-xl font-bold mb-3 text-gray-900">All-India Delivery</h3>
        <p className="text-gray-600 text-sm">
          Free shipping on orders above ₹2,999 across India
        </p>
      </div>

      <div className="text-center p-6 rounded-xl border shadow-lg border-gray-200 hover:shadow-2xl transition-shadow bg-white">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-secondary-50 rounded-full mb-5">
          <FaShieldAlt className="text-2xl text-secondary-600" />
        </div>
        <h3 className="text-xl font-bold mb-3 text-gray-900">Trusted Quality</h3>
        <p className="text-gray-600 text-sm">
          Carefully stitched & quality-checked authentic designs
        </p>
      </div>

      <div className="text-center p-6 rounded-xl border border-gray-200 shadow-lg border-gray-200 hover:shadow-2xl transition-shadow bg-white">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-primary-50 rounded-full mb-5">
          <FaTag className="text-2xl text-primary-600" />
        </div>
        <h3 className="text-xl font-bold mb-3 text-gray-900">Best Prices</h3>
        <p className="text-gray-600 text-sm">
          Factory-direct pricing with festive offers & discounts
        </p>
      </div>
    </div>
  </div>
</section>

      {/* Category Slider */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Shop by Occasion
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Perfect outfits for every event
            </p>
          </div>

          <Slider {...productSettings}>
            {categorySlider.map((category) => (
              <div key={category.id} className="px-2">
                <Link
                  to={category.link}
                  className="group block bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-bold text-lg mb-1">{category.title}</h3>
                    <p className="text-sm text-gray-600">{category.description}</p>
                  </div>
                </Link>
              </div>
            ))}
          </Slider>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Shop by Category
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Ethnic wear, festive styles & everyday fashion for Indian women
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/shop?category=${category.slug}`}
                className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                <div className="relative h-32 sm:h-40 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                  <div className="absolute top-2 right-2 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold">
                    {category.count}
                  </div>
                </div>
                <div className="p-3 sm:p-4 text-center">
                  <h3 className="font-bold text-sm sm:text-base mb-1">{category.name}</h3>
                  <p className="text-xs text-gray-600 hidden sm:block">
                    {category.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Slider */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Featured Collections
              </h2>
              <p className="text-gray-600">
                Customer favourites across India
              </p>
            </div>
            <Link 
              to="/shop" 
              className="px-6 py-3 rounded-full bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-colors"
            >
              View All
            </Link>
          </div>

          <Slider {...productSettings}>
            {featuredProducts.map((product) => (
              <div key={product.id} className="px-2">
                <ProductCard product={product} />
              </div>
            ))}
          </Slider>
        </div>
      </section>

      {/* Special Offer Banner */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-3xl overflow-hidden shadow-2xl">
            <div className="grid md:grid-cols-2">
              <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 mb-6">
                  <GiOpenedFoodCan className="text-black" />
                  <span className="text-sm font-medium ">Limited Time Offer</span>
                </div>
                
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                  Festive Season Sale
                </h2>
                
                <p className="text-white/90 text-lg mb-8">
                  Get up to 40% OFF on selected collections. Offer valid till Diwali.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link 
                    to="/shop"
                    className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white text-primary-700 font-bold text-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105"
                  >
                    Shop Now
                  </Link>
                  <button
                    onClick={() => openWhatsApp("I want to know about your festive offers")}
                    className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-transparent border-2 border-white text-white font-bold text-lg hover:bg-white/10 transition-all duration-300 hover:scale-105"
                  >
                    <FaWhatsapp className="text-xl" />
                    Enquire Offers
                  </button>
                </div>
              </div>
              
              <div className="relative h-64 md:h-auto">
                <img
                  src="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&auto=format&fit=crop"
                  alt="Festive Offer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-primary-600/50 to-transparent md:hidden"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Slider */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Real feedback from happy customers across India
            </p>
          </div>

          <Slider
            dots={true}
            infinite={true}
            speed={500}
            slidesToShow={3}
            slidesToScroll={1}
            autoplay={true}
            autoplaySpeed={3000}
            responsive={[
              {
                breakpoint: 1024,
                settings: {
                  slidesToShow: 2,
                }
              },
              {
                breakpoint: 640,
                settings: {
                  slidesToShow: 1,
                }
              }
            ]}
          >
            {[
              {
                name: "Priya Sharma",
                location: "Delhi",
                rating: 5,
                comment: "Beautiful collection! The lehenga I ordered was perfect for my sister's wedding.",
                product: "Designer Lehenga"
              },
              {
                name: "Anjali Patel",
                location: "Mumbai",
                rating: 5,
                comment: "Excellent quality and fast delivery. Will definitely shop again!",
                product: "Silk Saree"
              },
              {
                name: "Rekha Singh",
                location: "Bangalore",
                rating: 4,
                comment: "Good customer service and reasonable prices. Happy with my purchase.",
                product: "Cotton Kurti"
              },
              {
                name: "Meera Nair",
                location: "Chennai",
                rating: 5,
                comment: "Perfect fit and amazing fabric. Exactly as shown in pictures.",
                product: "Party Gown"
              }
            ].map((testimonial, index) => (
              <div key={index} className="px-2">
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 h-full">
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4 italic">"{testimonial.comment}"</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-gray-900">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.location}</p>
                    </div>
                    <p className="text-sm text-primary-600 font-medium">{testimonial.product}</p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 bg-gradient-to-r from-primary-600 to-primary-800 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-white/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold  mb-6">
            Need Styling Help?
          </h2>
          <p className="text-xl  mb-10 max-w-3xl mx-auto">
            Talk to our fashion experts for weddings, festivals, or daily wear
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button
              onClick={() => openWhatsApp("Hello! I need help choosing an outfit for an occasion.")}
              className="bg-white text-green-600 hover:bg-gray-100 px-10 py-4 rounded-full font-bold text-lg flex items-center gap-3 shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <FaWhatsapp className="text-2xl" />
              Chat on WhatsApp
            </button>

            <button
              onClick={openEmail}
              className="border-2 border-white  hover:bg-white/10 px-10 py-4 rounded-full font-bold text-lg flex items-center gap-3 transition-all duration-300 hover:scale-105"
            >
              <MdEmail className="text-2xl" />
              Get Style Advice
            </button>
          </div>

          <div className="mt-12">
            <h3 className="text-2xl font-bold text-white mb-6">Follow Us</h3>
            <div className="flex justify-center">
              <SocialLinks variant="circular" showLabels={false} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;