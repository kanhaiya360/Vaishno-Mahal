export const contactInfo = {
  whatsapp: '9131189351',
  email: 'vaishnomahal@gmail.com',
  phone: '9131189351'
};

export const openWhatsApp = (message = 'Hello Vaishnomahal, I have an enquiry') => {
  const url = `https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
};

export const openEmail = (subject = 'Enquiry', body = '') => {
  const url = `mailto:${contactInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = url;
};

export const openWhatsAppProductEnquiry = (productName) => {
  const message = `Hello Vaishnomahal, I'm interested in ${productName}. Please share more details.`;
  openWhatsApp(message);
};

export const openWhatsAppOrderEnquiry = (orderDetails) => {
  const message = `Hello Vaishnomahal, I have an enquiry about my order:\n\n${orderDetails}`;
  openWhatsApp(message);
};