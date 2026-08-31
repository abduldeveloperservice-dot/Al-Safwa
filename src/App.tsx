import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HomeDeliveryBanner } from './components/HomeDeliveryBanner';
import { ProductSection } from './components/ProductSection';
import { WhyAlSafwa } from './components/WhyAlSafwa';
import { AboutAlSafwa } from './components/AboutAlSafwa';
import { QualitySection } from './components/QualitySection';
import { ReviewsSection } from './components/ReviewsSection';
import { OrderDeliverySection } from './components/OrderDeliverySection';
import { DeliveryInfoSection } from './components/DeliveryInfoSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { CartDrawer } from './components/CartDrawer';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { Product, CartItem, CustomerOrder } from './types';
import { siteConfig } from './config/siteConfig';
import { CheckCircle2, ShoppingBag } from 'lucide-react';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      product: siteConfig.products[0], // Cream
      quantity: 1,
    },
  ]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [lastPlacedOrder, setLastPlacedOrder] = useState<CustomerOrder | null>(null);
  const [activeToast, setActiveToast] = useState<string | null>(null);
  const [initialOrderProductId, setInitialOrderProductId] = useState<string>(
    siteConfig.products[0].id
  );

  // Cart total item count
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const showToast = (message: string) => {
    setActiveToast(message);
    setTimeout(() => {
      setActiveToast(null);
    }, 2500);
  };

  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    showToast(`Added ${quantity}x ${product.name} (${product.weight}) to Cart`);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDirectOrder = (product: Product, quantity: number = 1) => {
    setInitialOrderProductId(product.id);
    handleAddToCart(product, quantity);
    scrollToSection('order');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F4EA] text-[#17221D] font-sans">
      
      {/* 1. Header / Sticky Navbar */}
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigateToOrder={() => scrollToSection('order')}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 2. Hero Section */}
        <Hero
          onOrderNow={() => scrollToSection('order')}
          onExplore={() => scrollToSection('products')}
        />

        {/* 3. Home Delivery Banner */}
        <HomeDeliveryBanner onOrderClick={() => scrollToSection('order')} />

        {/* 4. Product Section */}
        <ProductSection
          onAddToCart={handleAddToCart}
          onDirectOrder={handleDirectOrder}
        />

        {/* 5. Why Choose Al-Safwa */}
        <WhyAlSafwa />

        {/* 6. About Al-Safwa */}
        <AboutAlSafwa />

        {/* 7. Quality Section */}
        <QualitySection />

        {/* 8. Customer Reviews */}
        <ReviewsSection />

        {/* 9. Order / Delivery Section */}
        <OrderDeliverySection
          initialProductId={initialOrderProductId}
          onOrderSuccess={(order) => {
            setLastPlacedOrder(order);
          }}
        />

        {/* 11. Delivery Information */}
        <DeliveryInfoSection />

        {/* 12. FAQ Section */}
        <FaqSection />
      </main>

      {/* 13. Footer */}
      <Footer />

      {/* 10. Floating WhatsApp Order Button */}
      <FloatingWhatsApp />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          if (cartItems.length > 0) {
            setInitialOrderProductId(cartItems[0].product.id);
          }
          scrollToSection('order');
        }}
      />

      {/* Order Success Modal */}
      {lastPlacedOrder && (
        <OrderSuccessModal
          order={lastPlacedOrder}
          onClose={() => setLastPlacedOrder(null)}
        />
      )}

      {/* Toast Notification */}
      {activeToast && (
        <div
          id="cart-toast"
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-[#0B3D2E] text-[#F8F4EA] px-5 py-3 rounded-full shadow-2xl border border-[#C9A227] flex items-center gap-2.5 text-xs sm:text-sm font-medium animate-fade-in"
        >
          <ShoppingBag className="w-4 h-4 text-[#C9A227]" />
          <span>{activeToast}</span>
          <CheckCircle2 className="w-4 h-4 text-[#C9A227]" />
        </div>
      )}

    </div>
  );
}
