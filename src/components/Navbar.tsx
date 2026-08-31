import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { ShoppingBag, Menu, X, PhoneCall, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigateToOrder: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onNavigateToOrder,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Active section detection
      const sections = ['home', 'about', 'products', 'why-us', 'quality', 'reviews', 'order', 'faq', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About Us', href: '#about', id: 'about' },
    { label: 'Our Ghee', href: '#products', id: 'products' },
    { label: 'Why Al-Safwa', href: '#why-us', id: 'why-us' },
    { label: 'Quality', href: '#quality', id: 'quality' },
    { label: 'Reviews', href: '#reviews', id: 'reviews' },
    { label: 'FAQ', href: '#faq', id: 'faq' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top micro announcement bar */}
      <div id="top-announcement-bar" className="bg-[#07261D] text-[#C9A227] text-xs py-1.5 px-4 text-center font-medium border-b border-[#C9A227]/20 flex items-center justify-between sm:justify-center gap-4">
        <div className="flex items-center gap-2 mx-auto">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C9A227] animate-pulse"></span>
          <span>100% Pure Desi Ghee • Delivered Fresh Across Pakistan</span>
        </div>
        <a 
          href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-1.5 text-xs text-[#F8F4EA]/80 hover:text-[#C9A227] transition-colors"
        >
          <PhoneCall className="w-3 h-3 text-[#C9A227]" />
          <span>WhatsApp Helpline: {siteConfig.contact.phoneDisplay}</span>
        </a>
      </div>

      {/* Main Sticky Navbar */}
      <header
        id="main-header"
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0B3D2E]/95 backdrop-blur-md shadow-lg shadow-black/15 py-3'
            : 'bg-[#0B3D2E] py-4'
        } border-b border-[#C9A227]/20`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            id="nav-logo-link"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#home');
            }}
            className="focus:outline-none focus:ring-2 focus:ring-[#C9A227] rounded-md p-0.5"
          >
            <Logo variant="light" size="md" />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2 text-sm">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`px-3 py-1.5 rounded-md font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-[#C9A227] bg-[#F8F4EA]/10 font-semibold'
                      : 'text-[#F8F4EA]/85 hover:text-[#C9A227] hover:bg-[#F8F4EA]/5'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Action CTAs: Cart + Order Now */}
          <div className="flex items-center space-x-3">
            {/* Cart Icon Button */}
            <button
              id="cart-drawer-toggle-btn"
              onClick={onOpenCart}
              aria-label="Open Shopping Cart"
              className="relative p-2.5 rounded-full text-[#F8F4EA] bg-[#F8F4EA]/10 hover:bg-[#C9A227] hover:text-[#0B3D2E] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C9A227] text-[#0B3D2E] text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-scale">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Prominent Order Now Button */}
            <button
              id="header-order-now-btn"
              onClick={onNavigateToOrder}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm text-[#0B3D2E] bg-gradient-to-r from-[#C9A227] via-[#E4C765] to-[#C9A227] hover:shadow-lg hover:shadow-[#C9A227]/25 hover:brightness-105 active:scale-[0.98] transition-all duration-200 font-semibold"
            >
              <span>Order Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Mobile Navigation"
              className="lg:hidden p-2 rounded-lg text-[#F8F4EA] hover:bg-[#F8F4EA]/10 focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div 
          id="mobile-nav-backdrop"
          className="fixed inset-0 z-50 bg-black/60 lg:hidden backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            id="mobile-nav-drawer"
            className="absolute top-0 right-0 w-4/5 max-w-sm h-full bg-[#0B3D2E] text-[#F8F4EA] p-6 flex flex-col justify-between border-l border-[#C9A227]/30 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#C9A227]/20 mb-6">
                <Logo variant="light" size="sm" />
                <button
                  id="mobile-close-btn"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg text-[#F8F4EA]/80 hover:text-white"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col space-y-2">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className={`px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                      activeSection === link.id
                        ? 'bg-[#C9A227]/20 text-[#C9A227] font-semibold'
                        : 'text-[#F8F4EA]/90 hover:bg-[#F8F4EA]/10 hover:text-[#C9A227]'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Mobile CTAs */}
            <div className="pt-6 border-t border-[#C9A227]/20 space-y-3">
              <button
                id="mobile-order-now-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigateToOrder();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full font-semibold text-[#0B3D2E] bg-gradient-to-r from-[#C9A227] via-[#E4C765] to-[#C9A227] shadow-md"
              >
                <span>Order Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                id="mobile-whatsapp-call-btn"
                href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent('Assalam-o-Alaikum, I want to order Al-Safwa Pure Ghee.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full font-medium text-sm text-[#F8F4EA] bg-[#F8F4EA]/10 hover:bg-[#F8F4EA]/20 border border-[#C9A227]/30"
              >
                <span>Order via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
