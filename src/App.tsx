import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProducts from './components/FeaturedProducts';
import Categories from './components/Categories';
import ProductQuickView from './components/ProductQuickView';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import { products } from './data';
import { Product, CartItem, ProductColor } from './types';
import { Sparkles, ShoppingBag, CheckCircle, Info } from 'lucide-react';
import Lenis from 'lenis';
import { AnimatePresence } from 'motion/react';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info';
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'mac' | 'iphone' | 'ipad' | 'watch'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Initialize Lenis smooth scroll and catch hash jump navigations
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // premium Apple ease-out-expo curve
      infinite: false,
      syncTouch: true
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Global listener for smooth anchor link scrolling
    const handleAnchorLinkClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchorElement = target.closest('a[href^="#"]');
      if (anchorElement) {
        const href = anchorElement.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          if (href === '#') {
            lenis.scrollTo(0, { duration: 1.8 });
            return;
          }
          try {
            const targetSection = document.querySelector(href) as HTMLElement | null;
            if (targetSection) {
              lenis.scrollTo(targetSection, {
                offset: -80,
                duration: 2.2,
              });
            }
          } catch (err) {
            console.warn('Invalid anchor selector:', href, err);
          }
        }
      }
    };

    document.addEventListener('click', handleAnchorLinkClick);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      document.removeEventListener('click', handleAnchorLinkClick);
    };
  }, []);

  // Smoothly synchronize HTML dark layout class for tailwind 
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Load custom saved cart from localStorage if exists
  useEffect(() => {
    const savedCart = localStorage.getItem('apple_store_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (err) {
        console.error('Failed to parse cart local storage cache:', err);
      }
    }
  }, []);

  // Save cart to localStorage on changes
  const updateCartState = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('apple_store_cart', JSON.stringify(newCart));
  };

  // Toast feedback dispatcher
  const triggerToast = (message: string, type: 'success' | 'info' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3800);
  };

  // Add item to shopping bag
  const handleAddToCart = (product: Product, selectedColor?: ProductColor) => {
    const color = selectedColor || product.colors[0];
    const existingIndex = cart.findIndex(
      item => item.product.id === product.id && item.selectedColor.name === color.name
    );

    let updated: CartItem[];
    if (existingIndex > -1) {
      updated = [...cart];
      updated[existingIndex].quantity += 1;
    } else {
      updated = [...cart, { product, quantity: 1, selectedColor: color }];
    }

    updateCartState(updated);
    triggerToast(`Added ${product.name} (${color.name}) to your Shopping Bag!`);
  };

  // Increment or decrement quantity inside bag
  const handleUpdateQuantity = (productId: string, colorName: string, delta: number) => {
    const updated = cart.map(item => {
      if (item.product.id === productId && item.selectedColor.name === colorName) {
        const nextQuantity = item.quantity + delta;
        return { ...item, quantity: Math.max(1, nextQuantity) };
      }
      return item;
    });
    updateCartState(updated);
  };

  // Remove individual item from drawer listing
  const handleRemoveItem = (productId: string, colorName: string) => {
    const updated = cart.filter(
      item => !(item.product.id === productId && item.selectedColor.name === colorName)
    );
    updateCartState(updated);
    triggerToast('Item removed from Shopping Bag.', 'info');
  };

  // Mock checkout handler
  const handleCheckout = () => {
    triggerToast('Order confirmed! A receipt has been dispatched to your email.', 'success');
    updateCartState([]);
    setIsCartOpen(false);
  };

  // Find natural iPhone product to render directly in Hero
  const iphone15ProMax = products.find(p => p.id === 'iphone-15-pro-max');

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${
      isDarkMode ? 'bg-[#121214] text-zinc-100' : 'bg-[#f5f5f7] text-zinc-900'
    }`}>
      
      {/* Sticky Premium Navbar */}
      <Navbar
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        onSelectProduct={setSelectedProduct}
        setActiveCategory={setActiveCategory}
      />

      {/* Main Container Stage wrapper */}
      <main className="pb-16 space-y-12 animate-fade-in">
        
        {/* Dynamic Marketing Notification banner */}
        <div className={`w-full py-3 px-4 text-center text-xs font-semibold tracking-wide flex items-center justify-center gap-1.5 transition-colors border-b ${
          isDarkMode 
            ? 'bg-zinc-900/60 border-zinc-800 text-zinc-300' 
            : 'bg-white border-zinc-100 text-zinc-650'
        }`}>
          <Sparkles className="w-4.5 h-4.5 text-blue-500 animate-pulse" />
          <span>Save on new gears with Apple Trade In.</span>
          <a href="#products-section" className="text-[#0071e3] hover:underline flex items-center">
            Shop all offers &rarr;
          </a>
        </div>

        {/* Hero Product Banner section */}
        {activeCategory === 'all' && (
          <Hero
            iphoneProduct={iphone15ProMax}
            onSelectProduct={setSelectedProduct}
            onAddToCart={handleAddToCart}
          />
        )}

        {/* Categories grid menu layout */}
        <Categories
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          isDarkMode={isDarkMode}
        />

        {/* Featured Products dynamic list bento rows */}
        <FeaturedProducts
          activeCategory={activeCategory}
          onResetCategory={() => setActiveCategory('all')}
          onSelectProduct={setSelectedProduct}
          onAddToCart={handleAddToCart}
          isDarkMode={isDarkMode}
        />

      </main>

      {/* Product Detail Spec QuickView Modal with exit transitions */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductQuickView
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={handleAddToCart}
            isDarkMode={isDarkMode}
          />
        )}
      </AnimatePresence>

      {/* Interactive Sliding Shopping Drawer with exit transitions */}
      <AnimatePresence>
        {isCartOpen && (
          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            cart={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onCheckout={handleCheckout}
            isDarkMode={isDarkMode}
          />
        )}
      </AnimatePresence>

      {/* Premium Apple Style Footer column catalogs */}
      <Footer isDarkMode={isDarkMode} />

      {/* Custom Fixed Toast Feedbacks Container */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full px-4">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            id={`toast-${toast.id}`}
            className={`shadow-2xl border p-4 rounded-2xl flex items-start gap-3 w-full backdrop-blur-md animate-slide-up ${
              isDarkMode
                ? 'bg-zinc-900/95 border-zinc-800 text-zinc-100'
                : 'bg-white/95 border-gray-150 text-zinc-900'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
            ) : (
              <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
            )}
            <div className="flex-1">
              <p className="text-xs font-semibold leading-relaxed">
                {toast.message}
              </p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
