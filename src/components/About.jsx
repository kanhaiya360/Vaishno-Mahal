import React from 'react';
import { FaAward, FaCheckCircle, FaShieldAlt, FaShippingFast, FaUsers, FaWhatsapp } from 'react-icons/fa';
import { MdEmail, MdGroups, MdVerified } from 'react-icons/md';
import { GiJewelCrown, GiClothes } from 'react-icons/gi';
import SocialLinks from './common/SocialLinks';
import { contactInfo } from '../data/products';

const About = () => {
  const openWhatsApp = (message = "Hello Vaishnomahal, I'd like to know more about your collections") => {
    window.open(`https://wa.me/91${contactInfo.whatsapp}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const openEmail = () => {
    window.location.href = `mailto:${contactInfo.email}?subject=Enquiry about Vaishnomahal Collections`;
  };

  const features = [
    {
      icon: <FaShippingFast />,
      title: 'Pan-India Delivery',
      description: 'Fast delivery across India within 5-7 business days',
      color: 'primary'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Quality Assured',
      description: 'Every product undergoes rigorous quality checks',
      color: 'secondary'
    },
    {
      icon: <MdGroups />,
      title: 'Expert Stylists',
      description: 'Personalized fashion guidance for every occasion',
      color: 'primary'
    },
    {
      icon: <FaAward />,
      title: 'Premium Collections',
      description: 'Curated selection of premium fashion wear',
      color: 'secondary'
    }
  ];

  const values = [
    {
      icon: <FaCheckCircle />,
      title: 'Quality First',
      description: 'We source premium materials and maintain strict quality standards',
      color: 'green'
    },
    {
      icon: <FaUsers />,
      title: 'Customer Centric',
      description: 'Your satisfaction is our top priority with expert assistance',
      color: 'blue'
    },
    {
      icon: <GiJewelCrown />,
      title: 'Authenticity',
      description: 'Transparent pricing and authentic traditional craftsmanship',
      color: 'yellow'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50/50 to-white">
      {/* Hero Section */}
      <section className="relative pt-20 pb-12 sm:pt-24 sm:pb-16 overflow-hidden">
        {/* Background Elements - Reduced on mobile */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 via-secondary-600/5 to-transparent" />
        <div className="absolute -top-20 -right-20 w-40 h-40 sm:w-60 sm:h-60 lg:w-80 lg:h-80 bg-primary-300/10 rounded-full blur-xl sm:blur-2xl lg:blur-3xl" />
        <div className="absolute bottom-1/4 -left-10 w-32 h-32 sm:w-48 sm:h-48 lg:w-60 lg:h-60 bg-secondary-300/10 rounded-full blur-xl sm:blur-2xl lg:blur-3xl" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge - Smaller on mobile */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/80 backdrop-blur-sm border border-white/30 mb-4 sm:mb-6">
              <GiClothes className="text-primary-600 text-sm sm:text-base" />
              <span className="text-xs sm:text-sm font-medium text-gray-700">Our Story</span>
            </div>

            {/* Heading - Responsive sizes */}
            <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">Vaishnomahal</span>
            </h1>
            
            {/* Subtitle - Smaller on mobile */}
            <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8 max-w-3xl mx-auto px-2">
              Your premier destination for elegant traditional and contemporary Indian fashion
            </p>

            {/* Stats - Stacked on mobile */}
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-8 mt-8 sm:mt-12">
              <div className="text-center min-w-[100px] sm:min-w-[120px]">
                <div className="text-2xl sm:text-3xl font-bold text-primary-600 mb-1 sm:mb-2">1000+</div>
                <div className="text-xs sm:text-sm text-gray-600">Happy Customers</div>
              </div>
              <div className="text-center min-w-[100px] sm:min-w-[120px]">
                <div className="text-2xl sm:text-3xl font-bold text-secondary-600 mb-1 sm:mb-2">45+</div>
                <div className="text-xs sm:text-sm text-gray-600">Cities Served</div>
              </div>
              <div className="text-center min-w-[100px] sm:min-w-[120px]">
                <div className="text-2xl sm:text-3xl font-bold text-primary-600 mb-1 sm:mb-2">4.8★</div>
                <div className="text-xs sm:text-sm text-gray-600">Customer Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
            {/* Mission */}
            <div className="group relative p-6 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl bg-white/60 backdrop-blur-md border border-white/40 hover:bg-white/80 hover:border-primary-500/20 transition-all duration-500 hover:-translate-y-1 sm:hover:-translate-y-2 shadow-lg sm:shadow-xl hover:shadow-2xl hover:shadow-primary-500/10">
              <div className="absolute -top-3 sm:-top-4 left-4 sm:left-8 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-gradient-to-r from-primary-500/10 to-primary-600/10 backdrop-blur-sm border border-primary-500/20">
                <span className="text-xs sm:text-sm font-medium text-primary-700">Our Mission</span>
              </div>
              
              <div className="relative z-10 pt-2">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
                  Blending Tradition with Modern Elegance
                </h2>
                <div className="space-y-3 sm:space-y-4">
                  <p className="text-sm sm:text-base text-gray-600">
                    At Vaishnomahal, our mission is to provide exquisite fashion wear that 
                    blends traditional craftsmanship with contemporary designs. We aim to 
                    make premium fashion accessible to everyone.
                  </p>
                  <p className="text-sm sm:text-base text-gray-600">
                    We believe that every woman deserves to feel confident and beautiful 
                    in what she wears, and we're committed to making that happen through 
                    our carefully curated collections.
                  </p>
                </div>
              </div>
            </div>

            {/* Vision */}
            <div className="group relative p-6 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-primary-50/60 to-secondary-50/60 backdrop-blur-md border border-white/40 hover:border-primary-500/20 transition-all duration-500 hover:-translate-y-1 sm:hover:-translate-y-2 shadow-lg sm:shadow-xl hover:shadow-2xl hover:shadow-primary-500/10">
              <div className="absolute -top-3 sm:-top-4 left-4 sm:left-8 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-gradient-to-r from-secondary-500/10 to-secondary-600/10 backdrop-blur-sm border border-secondary-500/20">
                <span className="text-xs sm:text-sm font-medium text-secondary-700">Our Vision</span>
              </div>
              
              <div className="relative z-10 pt-2">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
                  India's Most Trusted Fashion Brand
                </h2>
                <div className="space-y-3 sm:space-y-4">
                  <p className="text-sm sm:text-base text-gray-600">
                    To become India's most trusted fashion brand, known for quality, 
                    authenticity, and exceptional customer service. We envision creating 
                    a community of fashion enthusiasts.
                  </p>
                  <p className="text-sm sm:text-base text-gray-600">
                    Through continuous innovation and customer-centric approach, we strive 
                    to set new standards in the fashion industry.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 sm:py-16 bg-gradient-to-b from-white to-gray-50/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-primary-500/10 backdrop-blur-sm border border-primary-500/20 mb-3 sm:mb-4">
              <span className="text-xs sm:text-sm font-medium text-primary-700">Why Choose Us</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
              Experience the Vaishnomahal Difference
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-3xl mx-auto px-2">
              We combine traditional craftsmanship with modern elegance
            </p>
          </div>

          <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white/60 backdrop-blur-md border border-white/40 hover:bg-white/80 hover:border-primary-500/20 transition-all duration-500 hover:-translate-y-1 sm:hover:-translate-y-2 shadow-md sm:shadow-lg hover:shadow-xl hover:shadow-primary-500/10"
              >
                <div className={`inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-lg sm:rounded-xl mb-3 sm:mb-4 md:mb-5 bg-gradient-to-br from-${feature.color}-500/10 to-${feature.color}-600/10 border border-${feature.color}-500/20 group-hover:scale-105 sm:group-hover:scale-110 transition-transform duration-300`}>
                  <div className={`text-lg sm:text-xl md:text-2xl text-${feature.color}-600`}>
                    {feature.icon}
                  </div>
                </div>
                
                <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-2 sm:mb-3">
                  {feature.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-secondary-500/10 backdrop-blur-sm border border-secondary-500/20 mb-3 sm:mb-4">
              <span className="text-xs sm:text-sm font-medium text-secondary-700">Our Values</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
              What We Stand For
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-3xl mx-auto px-2">
              Core principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="group relative p-5 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl md:rounded-3xl bg-white/60 backdrop-blur-md border border-white/40 hover:bg-white/80 hover:border-primary-500/20 transition-all duration-500 hover:-translate-y-1 sm:hover:-translate-y-2 shadow-md sm:shadow-lg md:shadow-xl hover:shadow-2xl hover:shadow-primary-500/10"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-lg sm:rounded-xl md:rounded-2xl mb-4 sm:mb-5 md:mb-6 bg-gradient-to-br from-${value.color}-500/10 to-${value.color}-600/10 border border-${value.color}-500/20 group-hover:scale-105 sm:group-hover:scale-110 transition-transform duration-300`}>
                  <div className={`text-xl sm:text-2xl md:text-3xl text-${value.color}-600`}>
                    {value.icon}
                  </div>
                </div>
                
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
                  {value.title}
                </h3>
                
                <p className="text-sm sm:text-base text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 sm:py-20 md:py-24 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&q=80')] opacity-5 sm:opacity-10 mix-blend-overlay bg-cover bg-center" />
        </div>
        
        {/* Animated Elements - Reduced on mobile */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 sm:w-60 sm:h-60 bg-white/10 rounded-full blur-xl sm:blur-2xl" />
          <div className="absolute bottom-1/4 left-1/4 w-32 h-32 sm:w-40 sm:h-40 bg-secondary-500/20 rounded-full blur-xl sm:blur-2xl" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 mb-4 sm:mb-6">
              <MdVerified className="text-white text-sm sm:text-base" />
              <span className="text-xs sm:text-sm font-medium ">Premium Experience</span>
            </div>
            
            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold  mb-4 sm:mb-6">
              Ready to Experience Premium Fashion?
            </h2>
            
            {/* Subtitle */}
            <p className="text-sm sm:text-base md:text-lg lg:text-xl  mb-6 sm:mb-8 md:mb-10 max-w-3xl mx-auto px-2">
              Connect with us today and discover why thousands of customers trust Vaishnomahal
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
              <button
                onClick={() => openWhatsApp()}
                className="relative group w-full sm:w-auto px-6 py-3.5 sm:px-8 sm:py-4 md:px-10 md:py-5 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base md:text-lg transition-all duration-300 hover:scale-105 active:scale-95"
              >
                <div className="absolute inset-0 rounded-xl sm:rounded-2xl backdrop-blur-md bg-white/90 border border-white/30" />
                <span className="relative z-10 flex items-center justify-center gap-2 sm:gap-3 text-green-600">
                  <FaWhatsapp className="text-lg sm:text-xl md:text-2xl" />
                  WhatsApp Us
                </span>
              </button>

              <button
                onClick={openEmail}
                className="relative group w-full sm:w-auto px-6 py-3.5 sm:px-8 sm:py-4 md:px-10 md:py-5 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base md:text-lg transition-all duration-300 hover:scale-105 active:scale-95"
              >
                <div className="absolute inset-0 rounded-xl sm:rounded-2xl backdrop-blur-md bg-transparent border border-white/50 sm:border-2 group-hover:bg-white/10" />
                <span className="relative z-10 flex items-center justify-center gap-2 sm:gap-3 ">
                  <MdEmail className="text-lg sm:text-xl md:text-2xl" />
                  Email Us
                </span>
              </button>
            </div>

            {/* Social Links */}
            <div className="mt-10 sm:mt-12 md:mt-16">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold  mb-4 sm:mb-6 md:mb-8">
                Follow Our Journey
              </h3>
              <div className="flex justify-center">
                <SocialLinks variant="circular" showLabels={false} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;