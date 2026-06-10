import React, { useState, useRef, useEffect } from 'react';
import { Search, ShoppingBag, Moon, Sun, X, ArrowRight } from 'lucide-react';
import { Product, CartItem } from '../types';
import { products } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  cart: CartItem[];
  onOpenCart: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onSelectProduct: (product: Product) => void;
  setActiveCategory: (category: 'all' | 'mac' | 'iphone' | 'ipad' | 'watch') => void;
}

export default function Navbar({
  cart,
  onOpenCart,
  searchQuery,
  onSearchChange,
  isDarkMode,
  onToggleDarkMode,
  onSelectProduct,
  setActiveCategory,
}: NavbarProps) {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'mac' | 'ipad' | 'iphone' | 'watch'>('all');
  const searchRef = useRef<HTMLDivElement>(null);

  // Monitor scroll height to trigger glass border and solid backdrop transformations
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Dynamic Section Active Tracking
      const productsSection = document.getElementById('products-section');
      const categoriesSection = document.getElementById('categories-section');
      const heroSection = document.getElementById('hero-banner');

      const scrollYOffset = window.scrollY + 100;

      if (productsSection && scrollYOffset >= productsSection.offsetTop) {
        // If a filter is selected, keep track or fallback
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close search suggestion box when clicked elsewhere
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Filter products for search bar dropdown list
  const filteredSearchProducts = searchQuery.trim() === '' 
    ? [] 
    : products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tagline.toLowerCase().includes(searchQuery.toLowerCase())
      );

  const navItems = [
    { label: 'Store', key: 'all' },
    { label: 'Mac', key: 'mac' },
    { label: 'iPad', key: 'ipad' },
    { label: 'iPhone', key: 'iphone' },
    { label: 'Watch', key: 'watch' }
  ];

  const handleNavClick = (key: 'all' | 'mac' | 'ipad' | 'iphone' | 'watch') => {
    setActiveTab(key);
    setActiveCategory(key);
    
    // Smoothly scroll down to showcase the lineup selection matching category
    const section = document.getElementById('categories-section');
    if (section) {
      const extraOffset = key === 'all' ? -30 : 0;
      const elementPosition = section.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - 85 + extraOffset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header 
      className={`sticky top-0 z-50 w-full transition-all duration-500 border-b select-none ${
        isScrolled 
          ? (isDarkMode 
              ? 'bg-zinc-950/80 backdrop-blur-xl border-zinc-900/90 shadow-[0_4px_30px_rgba(0,0,0,0.5)]' 
              : 'bg-white/80 backdrop-blur-xl border-gray-200/50 shadow-[0_4px_30px_rgba(0,0,0,0.03)]')
          : (isDarkMode 
              ? 'bg-transparent border-transparent text-zinc-100' 
              : 'bg-transparent border-transparent text-zinc-900')
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-12 h-14 flex items-center justify-between gap-4">
        
        {/* Left: Interactive Flagship Logo */}
        <a 
          href="#" 
          id="nav-logo"
          onClick={(e) => {
            e.preventDefault();
            setActiveTab('all');
            setActiveCategory('all');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-1.5 font-bold text-base hover:opacity-100 transition-opacity tracking-tight active:scale-95 duration-300 group"
        >
          <svg className="w-[18px] h-[18px] fill-current transform group-hover:scale-110 transition-transform duration-500 ease-out" viewBox="0 0 170 170">
            <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.34.13-9.13-1.92-14.37-6.14-3.57-2.9-7.53-7.74-11.9-14.52-11.21-17.43-16.82-35.03-16.82-52.79 0-14.85 3.8-26.6 11.41-35.26 7.6-8.66 16.57-13.01 26.91-13.01 5.03 0 10.39 1.25 16.08 3.75 5.7 2.49 9.3 3.74 10.82 3.74 1.22 0 4.79-1.25 10.71-3.74 5.92-2.5 10.97-3.71 15.15-3.64 14.07.75 24.87 5.86 32.39 15.34-11.9 7.23-17.75 16.92-17.53 29.1 0.22 10 3.96 18.25 11.21 24.73 7.25 6.49 15.82 9.94 25.75 10.37-3.23 9.47-7.23 18.39-12.01 26.75zM119.22 36.38c0-7.71 2.76-14.88 8.28-21.49 5.54-6.61 12.38-10.45 20.52-11.51 0.15 1.06.22 1.96.22 2.71 0 7.42-2.83 14.42-8.5 21-5.67 6.58-12.69 10.43-21.05 11.54-0.15-0.75-0.22-1.46-0.22-2.25z" />
          </svg>
          <span className="font-bold tracking-widest text-[11px] uppercase text-zinc-400 group-hover:text-current transition-colors">APPLE</span>
        </a>

        {/* Center Navigation Links with smooth pill highlighting indicators */}
        <nav className="hidden md:flex items-center gap-1 bg-zinc-400/5 dark:bg-white/5 p-1 rounded-full border border-zinc-500/10 dark:border-white/5">
          {navItems.map((item) => {
            const isActive = activeTab === item.key;
            return (
              <button
                key={item.key}
                id={`nav-link-${item.key}`}
                onClick={() => handleNavClick(item.key as any)}
                className={`relative px-4 py-1.5 rounded-full text-[11.5px] font-bold tracking-tight cursor-pointer transition-all duration-300 ${
                  isActive 
                    ? (isDarkMode ? 'text-white' : 'text-zinc-950') 
                    : 'text-zinc-500 hover:text-zinc-400 dark:hover:text-zinc-200'
                }`}
              >
                {isActive && (
                  <motion.div 
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 shadow-sm z-[-1]"
                    transition={{ type: "spring", stiffness: 100, damping: 20, mass: 1.2 }}
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Section Actions: Search list, Dark control, Shopping bag */}
        <div className="flex items-center gap-3.5 flex-1 md:flex-none justify-end">
          
          {/* Advanced Search Filter interface */}
          <div ref={searchRef} className="relative w-full max-w-[140px] xs:max-w-[180px] sm:max-w-[220px]">
            <div className={`flex items-center gap-2 rounded-full px-3 py-1.5 transition-premium text-xs ${
              isSearchFocused
                ? (isDarkMode ? 'bg-zinc-900 ring-2 ring-[#0071e3]/45 border-transparent' : 'bg-zinc-100 ring-2 ring-[#0071e3]/45 border-transparent')
                : (isDarkMode ? 'bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700' : 'bg-gray-100/80 border border-gray-200/40 hover:border-gray-200')
            }`}>
              <Search className="w-3.5 h-3.5 text-zinc-400 shrink-0 opacity-80" />
              <input
                id="search-input"
                type="text"
                placeholder="Search series..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                className="w-full bg-transparent border-none outline-none text-current placeholder-zinc-500 text-[10.5px] font-semibold"
              />
              {searchQuery && (
                <button 
                  id="clear-search-btn"
                  onClick={() => onSearchChange('')}
                  className="hover:text-red-500 p-0.5 transition-colors"
                >
                  <X className="w-3 h-3 text-zinc-400" />
                </button>
              )}
            </div>

            {/* Animation Dropdown Suggestions */}
            <AnimatePresence>
              {isSearchFocused && searchQuery.trim() !== '' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className={`absolute top-full right-0 mt-3 w-[290px] sm:w-[340px] rounded-2xl shadow-[0_24px_50px_rgba(0,0,0,0.35)] border p-2 z-[60] backdrop-blur-xl ${
                    isDarkMode 
                      ? 'bg-zinc-950/95 border-zinc-800/85 text-zinc-100' 
                      : 'bg-white/95 border-gray-150 text-zinc-900'
                  }`}
                >
                  <div className="px-3.5 py-2 text-[9px] font-bold text-zinc-400 tracking-widest uppercase border-b border-zinc-800/10 dark:border-zinc-800/50 select-none">
                    Available Hardware Models
                  </div>
                  {filteredSearchProducts.length > 0 ? (
                    <div className="mt-1.5 space-y-0.5">
                      {filteredSearchProducts.map((p) => (
                        <button
                          key={p.id}
                          id={`search-suggest-${p.id}`}
                          onClick={() => {
                            onSelectProduct(p);
                            setIsSearchFocused(false);
                            onSearchChange('');
                          }}
                          className={`w-full text-left p-2.5 flex items-center gap-3 rounded-xl transition-all text-xs cursor-pointer ${
                            isDarkMode ? 'hover:bg-zinc-900/70' : 'hover:bg-gray-100/70'
                          }`}
                        >
                          <img 
                            src={p.img} 
                            alt={p.name} 
                            referrerPolicy="no-referrer"
                            className="w-9 h-9 object-contain rounded-lg p-1 bg-white/5 dark:bg-black/10 shadow-sm" 
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-[12px] text-current truncate">{p.name}</h4>
                            <p className="text-[10px] text-zinc-400 truncate mt-0.5">{p.tagline}</p>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-[#0071e3] transition-transform duration-300 hover:translate-x-0.5" />
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="p-5 text-center text-zinc-400 text-[11px] font-medium leading-relaxed select-none">
                      No matching premium gear located
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Interactive Light Mode / Night Mode selector */}
          <button
            id="theme-toggle-btn"
            onClick={onToggleDarkMode}
            className={`p-2 rounded-full cursor-pointer transition-premium hover:bg-zinc-400/10 dark:hover:bg-white/5 text-zinc-500 hover:text-zinc-900 dark:hover:text-white ${
              isDarkMode ? 'text-yellow-400' : 'text-zinc-650'
            }`}
            aria-label="Toggle visual theme mode"
          >
            {isDarkMode ? <Sun className="w-[17px] h-[17px] stroke-[1.5px]" /> : <Moon className="w-[17px] h-[17px] stroke-[1.5px]" />}
          </button>

          {/* Interactive Shopping Bag link */}
          <button
            id="navbar-bag-btn"
            onClick={onOpenCart}
            className="relative p-2 rounded-full cursor-pointer transition-premium hover:bg-zinc-400/10 dark:hover:bg-white/5 text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
            aria-label="Shopping Bag Cart"
          >
            <ShoppingBag className="w-[17px] h-[17px] stroke-[1.5px] text-current" />
            
            {/* Pulsing indicator badge */}
            {totalCartItems > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#0071e3] text-[9px] font-black text-white shadow-md shadow-[#0071e3]/20 animate-scale-up">
                {totalCartItems}
              </span>
            )}
          </button>

        </div>
      </div>
    </header>
  );
}
