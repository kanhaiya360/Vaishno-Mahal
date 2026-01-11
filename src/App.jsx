import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Home from './components/Home';
import Shop from './components/Shop';
import About from './components/About';
import Contact from './components/Contact';
import WhatsAppFloat from './components/common/WhatsAppFloat';
import Footer from './components/common/Footer';
import ProductDetail from './components/pages/ProductDetail';


function App() {
  return (
    <Router>
      
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <WhatsAppFloat />
        <Footer />
      </div>
    </Router>
  );
}

export default App;
