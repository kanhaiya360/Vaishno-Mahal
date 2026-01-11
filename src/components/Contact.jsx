import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { FaClock, FaPhone, FaWhatsapp } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import SocialLinks from './common/SocialLinks';
import { contactInfo } from '../data/products';

const Contact = () => {
  const initialValues = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    enquiryType: 'general'
  };

  const validationSchema = Yup.object({
    name: Yup.string().required('Name is required'),
    email: Yup.string().email('Invalid email format').required('Email is required'),
    phone: Yup.string().matches(/^[0-9]{10}$/, 'Phone number must be 10 digits').required('Phone is required'),
    subject: Yup.string().required('Subject is required'),
    message: Yup.string().required('Message is required'),
    enquiryType: Yup.string().required('Please select enquiry type')
  });

  const enquiryTypes = [
    { value: 'general', label: 'General Enquiry' },
    { value: 'product', label: 'Product Information' },
    { value: 'wholesale', label: 'Wholesale/Bulk Order' },
    { value: 'custom', label: 'Custom Design' },
    { value: 'return', label: 'Return/Exchange' },
    { value: 'other', label: 'Other' }
  ];

  const handleSubmit = (values, { resetForm }) => {
    const emailBody = `
Enquiry Type: ${values.enquiryType}
Name: ${values.name}
Email: ${values.email}
Phone: ${values.phone}
Subject: ${values.subject}

Message:
${values.message}
    `.trim();

    openEmail(`Enquiry: ${values.subject}`, emailBody);
    resetForm();
  };

  const quickEnquiries = [
    {
      title: 'Saree Collection',
      message: "Hello Vaishnomahal, I'm interested in your saree collection"
    },
    {
      title: 'Lehenga Designs',
      message: "Hello Vaishnomahal, please share your latest lehenga designs"
    },
    {
      title: 'Price List',
      message: "Hello Vaishnomahal, can you share your price list?"
    },
    {
      title: 'Wholesale Rates',
      message: "Hello Vaishnomahal, I'm interested in wholesale purchase"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800  py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Get in touch with us for any queries, custom orders, or wholesale information
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <FaWhatsapp className="text-2xl text-green-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">WhatsApp</h3>
                  <p className="text-gray-600">Instant Response</p>
                </div>
              </div>
              <p className="text-gray-800 font-semibold mb-4">+91 {contactInfo.whatsapp}</p>
              <button
                onClick={() => openWhatsApp()}
                className="w-full btn-whatsapp py-3"
              >
                <FaWhatsapp /> Message Now
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <MdEmail className="text-2xl text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Email</h3>
                  <p className="text-gray-600">Detailed Enquiries</p>
                </div>
              </div>
              <p className="text-gray-800 font-semibold mb-4">{contactInfo.email}</p>
              <button
                onClick={() => openEmail('Enquiry from Website')}
                className="w-full btn-email py-3"
              >
                <MdEmail /> Send Email
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <FaPhone className="text-2xl text-purple-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Phone</h3>
                  <p className="text-gray-600">Call us directly</p>
                </div>
              </div>
              <p className="text-gray-800 font-semibold mb-4">+91 {contactInfo.phone}</p>
              <a
                href={`tel:${contactInfo.phone}`}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
              >
                <FaPhone /> Call Now
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send Your Enquiry</h2>
              
              <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
              >
                {({ isSubmitting, isValid, values }) => (
                  <Form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="form-label">Full Name *</label>
                        <Field
                          type="text"
                          id="name"
                          name="name"
                          className="form-input"
                          placeholder="Enter your full name"
                        />
                        <ErrorMessage name="name" component="div" className="error-message" />
                      </div>
                      <div>
                        <label htmlFor="enquiryType" className="form-label">Enquiry Type *</label>
                        <Field
                          as="select"
                          id="enquiryType"
                          name="enquiryType"
                          className="form-input"
                        >
                          <option value="">Select type</option>
                          {enquiryTypes.map((type) => (
                            <option key={type.value} value={type.value}>
                              {type.label}
                            </option>
                          ))}
                        </Field>
                        <ErrorMessage name="enquiryType" component="div" className="error-message" />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="email" className="form-label">Email Address *</label>
                        <Field
                          type="email"
                          id="email"
                          name="email"
                          className="form-input"
                          placeholder="your@email.com"
                        />
                        <ErrorMessage name="email" component="div" className="error-message" />
                      </div>
                      <div>
                        <label htmlFor="phone" className="form-label">Phone Number *</label>
                        <Field
                          type="tel"
                          id="phone"
                          name="phone"
                          className="form-input"
                          placeholder="10-digit number"
                        />
                        <ErrorMessage name="phone" component="div" className="error-message" />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="form-label">Subject *</label>
                      <Field
                        type="text"
                        id="subject"
                        name="subject"
                        className="form-input"
                        placeholder="What is this regarding?"
                      />
                      <ErrorMessage name="subject" component="div" className="error-message" />
                    </div>

                    <div>
                      <label htmlFor="message" className="form-label">Message *</label>
                      <Field
                        as="textarea"
                        id="message"
                        name="message"
                        rows="6"
                        className="form-input"
                        placeholder="Please provide details of your enquiry..."
                      />
                      <ErrorMessage name="message" component="div" className="error-message" />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting || !isValid}
                      className="w-full bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white py-4 rounded-lg font-bold text-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message via Email'}
                    </button>

                    <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
                      <p className="text-sm text-blue-800">
                        <strong>Note:</strong> This will open your email client. For faster response, 
                        use WhatsApp for instant communication.
                      </p>
                    </div>
                  </Form>
                )}
              </Formik>
            </div>
          </div>
        </div>

        {/* Quick Enquiry Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Quick Enquiry</h2>
          <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
            Click any button below to send a pre-filled WhatsApp message
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickEnquiries.map((enquiry, index) => (
              <button
                key={index}
                onClick={() => openWhatsApp(enquiry.message)}
                className="bg-gradient-to-r from-green-50 to-blue-50 hover:from-green-100 hover:to-blue-100 border border-green-200 rounded-xl p-6 text-center transition-all duration-300 hover:shadow-lg group"
              >
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200">
                  <FaWhatsapp className="text-xl text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{enquiry.title}</h3>
                <p className="text-sm text-gray-600">Click to WhatsApp</p>
              </button>
            ))}
          </div>
        </div>

        {/* Social & Business Info */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Business Hours</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <FaClock className="text-primary-600" />
                  <span className="font-medium">Monday - Saturday</span>
                </div>
                <span className="font-semibold">10:00 AM - 8:00 PM</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <FaClock className="text-primary-600" />
                  <span className="font-medium">Sunday</span>
                </div>
                <span className="font-semibold">11:00 AM - 6:00 PM</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Follow Us</h2>
            <p className="text-gray-600 mb-6">
              Stay updated with our latest collections and offers
            </p>
            <div className="flex justify-center">
              <SocialLinks variant="circular" showLabels={true} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;