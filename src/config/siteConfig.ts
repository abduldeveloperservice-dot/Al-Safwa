import { FAQItem, Product, Review } from '../types';

// Image assets
import heroImage from '../assets/images/hero_ghee_jar_1787553413631.jpg';
import aboutImage from '../assets/images/about_heritage_1787553431457.jpg';
import productCreamImage from '../assets/images/product_cream_1788161490539.jpg';
import productButterImage from '../assets/images/product_butter_1788161510042.jpg';

export const siteConfig = {
  // =========================================================================
  // GOOGLE APPS SCRIPT WEB APP ENDPOINT (GOOGLE SHEETS DATABASE INTEGRATION)
  // =========================================================================
  // Paste your published Google Apps Script Web App URL here.
  // All website orders are automatically submitted to this endpoint via POST.
  googleSheetsWebAppUrl: 'https://script.google.com/macros/s/AKfycbzHI8xad2YmGsXsZ-WikhVD4mUwL8Tj2SawFdQtl7_ip6rhkJbG-mZag2DaK1hS0vTRfw/exec',

  brand: {
    name: 'Al-Safwa',
    tagline: 'Pure Dairy Products',
    arabicText: 'الصفوة - منتجات ألبان نقية',
    description: '100% pure traditional dairy products made from grass-fed milk with authentic richness and natural taste.',
    heroHeadline: 'Pure Dairy. Pure Tradition. Pure Al-Safwa.',
    heroSubheadline: 'Experience the rich taste and natural goodness of premium-quality pure cream and traditional desi butter, carefully prepared for your family.',
    trustBadge: '100% Pure • Premium Quality • Freshly Packed',
  },
  contact: {
    phone: '+92 319 7542773',
    phoneDisplay: '0319-7542773',
    whatsappNumber: '923197542773',
    whatsappDisplay: '+92 319 7542773',
    email: 'contact@alsafwapuredairy.pk',
    address: 'Al-Safwa Heritage Foods, Gulberg III, Lahore, Pakistan',
    operatingHours: 'Monday - Saturday: 9:00 AM - 9:00 PM',
  },
  delivery: {
    headline: 'Fresh Dairy Delivered to Your Doorstep',
    subtext: 'Order Al-Safwa from the comfort of your home and get fresh, carefully packed pure cream & butter delivered to your doorstep.',
    scope: 'Serving all major cities and towns across Pakistan with temperature-safe, secure packaging.',
    standardDeliveryFeePKR: 250,
    freeDeliveryCity: 'Bahawalpur',
    cities: ['Bahawalpur', 'Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Quetta', 'Sialkot', 'Gujranwala', 'Hyderabad'],
    defaultEstTime: '2 to 4 business days depending on destination',
    getDeliveryFee: (cityName: string): number => {
      if (!cityName) return 250;
      const normalized = cityName.trim().toLowerCase();
      if (normalized.includes('bahawalpur')) {
        return 0;
      }
      return 250;
    },
  },
  images: {
    hero: heroImage,
    about: aboutImage,
    productCream: productCreamImage,
    productButter: productButterImage,
  },
  products: [
    {
      id: 'alsafwa-cream',
      name: 'Cream',
      weight: '1kg',
      weightInGrams: 1000,
      pricePKR: 2500,
      originalPricePKR: 2800,
      description: 'Rich, thick, 100% pure organic dairy cream (Malai). Made from fresh grass-fed whole milk without preservatives.',
      highlights: ['100% Pure Dairy Milkfat', 'Thick & Rich Texture', 'Freshly Packed'],
      image: productCreamImage,
      badge: 'Fresh & Pure',
      inStock: true,
      bestFor: 'Breakfast pairing, traditional desserts, coffee, and rich cooking',
    },
    {
      id: 'alsafwa-butter',
      name: 'Butter',
      weight: '1kg',
      weightInGrams: 1000,
      pricePKR: 3300,
      originalPricePKR: 3700,
      description: 'Traditional pure desi makhan (butter) churned from cultured fresh cream with authentic golden aroma and velvety taste.',
      highlights: ['Traditional Cultured Churn', '100% Pure Desi Makhan', 'Aromatic & Golden'],
      image: productButterImage,
      badge: 'Bestseller',
      inStock: true,
      bestFor: 'Hot parathas, baking, saag, and traditional home cooking',
    },
  ] as Product[],
  reviews: [
    {
      id: 'rev-1',
      name: 'Tariq',
      city: 'Lahore',
      rating: 5,
      comment: 'The taste is rich and authentic. The packaging also feels very premium with a solid glass jar and tight seal. Reminds me of pure village ghee.',
      date: '2 days ago',
      verified: true,
      productVariant: '1kg Signature Pack',
    },
    {
      id: 'rev-2',
      name: 'Fatima',
      city: 'Islamabad',
      rating: 5,
      comment: 'Al-Safwa ghee has that distinct nutty, danedaar aroma that elevates simple breakfast parathas. Delivery arrived in perfect condition.',
      date: '1 week ago',
      verified: true,
      productVariant: '500g Starter Jar',
    },
    {
      id: 'rev-3',
      name: 'Bilal',
      city: 'Karachi',
      rating: 5,
      comment: 'Excellent quality and honest pure taste. Tested with hot daal tadka and the fragrance filled the whole kitchen. Highly recommended for families.',
      date: '2 weeks ago',
      verified: true,
      productVariant: '2kg Family Tin',
    },
    {
      id: 'rev-4',
      name: 'Ayesha',
      city: 'Rawalpindi',
      rating: 5,
      comment: 'Ordered for making winter halwa and panjiri. The clarity and golden texture are remarkable. Customer service on WhatsApp was very prompt.',
      date: '3 weeks ago',
      verified: true,
      productVariant: '5kg Feast Tin',
    },
  ] as Review[],
  faqs: [
    {
      id: 'faq-1',
      question: 'What sizes of Al-Safwa Ghee are available?',
      answer: 'Al-Safwa Pure Ghee is currently available in 4 convenient sizes: 500g glass jars, 1kg signature jars, 2kg sealed food-grade tins, and 5kg royal pantry canisters.',
    },
    {
      id: 'faq-2',
      question: 'How can I place an order?',
      answer: 'You can easily place your order online through our website ordering form, add items to your cart and checkout, or directly send us a message on WhatsApp by clicking any "Order on WhatsApp" button.',
    },
    {
      id: 'faq-3',
      question: 'Do you offer home delivery?',
      answer: 'Yes, we provide reliable home delivery across Pakistan including Karachi, Lahore, Islamabad, Rawalpindi, Peshawar, Quetta, Multan, and all other major cities and towns.',
    },
    {
      id: 'faq-4',
      question: 'How is the ghee packaged?',
      answer: 'Our ghee is packaged in food-grade, airtight glass jars (for 500g and 1kg) and rust-resistant, sealed tin canisters (for 2kg and 5kg) with tamper-evident safety seals to ensure maximum freshness and purity during transit.',
    },
    {
      id: 'faq-5',
      question: 'How can I contact Al-Safwa?',
      answer: 'You can reach out to our dedicated support team via WhatsApp at +92 321 8456789, by phone, or via email at contact@alsafwapureghee.pk. We are active Monday through Saturday from 9:00 AM to 9:00 PM.',
    },
    {
      id: 'faq-6',
      question: 'What payment methods are available?',
      answer: 'We support Cash on Delivery (COD) across Pakistan, as well as Direct Bank Transfer / Online Banking. You can also confirm custom order requirements directly on WhatsApp.',
    },
    {
      id: 'faq-7',
      question: 'What is the shelf life and proper storage for Al-Safwa Ghee?',
      answer: 'Pure ghee has a natural shelf life of up to 12 months when kept in a cool, dry place away from direct sunlight. Refrigeration is not required; always use a clean, dry spoon to maintain hygiene.',
    },
  ] as FAQItem[],
};
