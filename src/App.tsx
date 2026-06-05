import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Catalog from './components/Catalog';
import Customizer from './components/Customizer';
import HowItWorks from './components/HowItWorks';
import Reviews from './components/Reviews';
import Faq from './components/Faq';
import Footer from './components/Footer';
import OrderModal from './components/OrderModal';
import { Product } from './types';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalOptions, setModalOptions] = useState<{ size?: string; color?: string; price?: number } | undefined>(undefined);

  const handleOpenOrderModal = (
    product: Product, 
    chosenOptions?: { size?: string; color?: string; price?: number }
  ) => {
    setSelectedProduct(product);
    setModalOptions(chosenOptions);
  };

  const handleCloseOrderModal = () => {
    setSelectedProduct(null);
    setModalOptions(undefined);
  };

  const handleScrollToCustomizer = () => {
    const element = document.querySelector('#personalizar');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-background text-on-background font-sans min-h-screen selection:bg-secondary/20 selection:text-secondary">
      {/* Sticky frosted Navbar */}
      <Navbar onCustomClick={handleScrollToCustomizer} />

      {/* Main presentation blocks */}
      <main>
        {/* Animated Hero Section */}
        <Hero onCustomClick={handleScrollToCustomizer} />

        {/* Warm Stats Banner decoration */}
        <Stats />

        {/* Modular Product Store Catalog */}
        <Catalog onOrderClick={handleOpenOrderModal} />

        {/* Practical Custom Fabrications Wizard */}
        <Customizer />

        {/* Visual Ordering Instructions Segment */}
        <HowItWorks />

        {/* Client reviews with instant reaction feedback */}
        <Reviews />

        {/* CARE / Shipping Accordion list FAQ */}
        <Faq />
      </main>

      {/* Cozy Footer summary container */}
      <Footer />

      {/* Structured dialog selector modal for Catalog entries */}
      <OrderModal
        product={selectedProduct}
        chosenOptions={modalOptions}
        onClose={handleCloseOrderModal}
      />
    </div>
  );
}
