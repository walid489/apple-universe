import React, { useState, useEffect } from 'react';
import { X, Check, ShoppingCart } from 'lucide-react';
import { Product, ProductColor } from '../types';
import { motion } from 'motion/react';

interface ProductQuickViewProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, color: ProductColor) => void;
  isDarkMode: boolean;
}

export default function ProductQuickView({
  product,
  onClose,
  onAddToCart,
  isDarkMode,
}: ProductQuickViewProps) {
  if (!product) return null;

  // Track selected titanium finish
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);

  // Sync color selection back when selected product shifts
  useEffect(() => {
    setSelectedColor(product.colors[0]);
  }, [product]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      
      {/* Back overlay filter with blur dynamics */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        id="modal-backdrop"
        onClick={onClose}
        className="fixed inset-0 bg-black/85 backdrop-blur-md cursor-zoom-out" 
      />

      {/* Main Glassmorphic specification frame */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.94, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ type: "spring", stiffness: 100, damping: 26, mass: 1.3 }}
        id="modal-container"
        className={`relative w-full max-w-4xl rounded-2xl overflow-hidden shadow-premium-lg border flex flex-col md:flex-row z-10 max-h-[90vh] md:max-h-[85vh] ${
          isDarkMode 
            ? 'bg-zinc-950 border-zinc-900 text-zinc-100' 
            : 'bg-white border-gray-150 text-zinc-900'
        }`}
      >
        {/* Absolute spec Close Button */}
        <button
          id="close-modal-btn"
          onClick={onClose}
          className={`absolute top-4 right-4 z-20 p-2.5 rounded-full cursor-pointer transition-premium hover:scale-105 active:scale-95 shadow-sm ${
            isDarkMode ? 'bg-zinc-900 text-zinc-400 hover:text-white' : 'bg-gray-100/90 text-zinc-500 hover:text-zinc-900'
          }`}
          aria-label="Close details dialog"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left image catalog view */}
        <div className={`md:w-1/2 p-8 flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-b md:border-r ${
          isDarkMode ? 'from-zinc-950 to-[#0c0c0e] border-zinc-900/40' : 'from-gray-50 to-white border-gray-150/40'
        }`}>
          {/* Accent atmospheric light reflect matching currently chosen titanium hex */}
          <div 
            className="absolute bottom-6 w-60 h-60 rounded-full blur-[80px] opacity-25 transition-all duration-700 ease-out" 
            style={{ backgroundColor: selectedColor.hex }}
          />

          <motion.img
            key={product.id + '-' + selectedColor.name}
            initial={{ opacity: 0, scale: 0.85, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            id="modal-product-img"
            src={product.img}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="max-h-[250px] md:max-h-[320px] w-auto object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.18)] select-none z-10 transform hover:scale-[1.03] transition-transform duration-[1200ms]"
          />

          <div className="mt-6 text-center z-10 select-none">
            <span className="text-[9px] text-[#0071e3] font-bold uppercase tracking-[0.2em] block mb-1">
              Active Specification Selection
            </span>
            <span className="text-[11px] font-bold px-3.5 py-1.5 rounded-full border border-zinc-800/10 dark:border-zinc-800/50 bg-[#0071e3]/5 dark:bg-zinc-900/40 backdrop-blur-md">
              {selectedColor.name}
            </span>
          </div>
        </div>

        {/* Right Purchasing parameters column details */}
        <div className="md:w-1/2 p-8 flex flex-col justify-between overflow-y-auto">
          <div className="space-y-6">
            <div>
              <span className="text-[9px] font-bold text-[#0071e3] tracking-[0.25em] uppercase block mb-1.5 font-mono">
                FLAGSHIP DESIGN DETAILS
              </span>
              <h3 className="text-2.5xl font-extrabold tracking-tight">
                {product.name}
              </h3>
              <p className="text-[#0071e3] text-sm font-bold mt-1">
                {product.tagline}
              </p>
              <p className="text-zinc-400 text-xs leading-relaxed mt-4">
                {product.description}
              </p>
            </div>

            {/* Custom Interactive Finish Colors Selection */}
            <div className="select-none">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block mb-3 font-mono">
                Titanium Finish Finish
              </span>
              <div className="flex items-center gap-3">
                {product.colors.map((color) => {
                  const isColorActive = selectedColor.name === color.name;
                  return (
                    <button
                      key={color.name}
                      id={`color-circle-${color.name.replace(/\s+/g, '-').toLowerCase()}`}
                      onClick={() => setSelectedColor(color)}
                      className={`relative w-8 h-8 rounded-full flex items-center justify-center border-2 cursor-pointer transition-premium ${
                        isColorActive 
                          ? 'border-blue-500 scale-110 shadow-md shadow-blue-500/20' 
                          : 'border-zinc-300 dark:border-zinc-800 hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    >
                      {isColorActive && (
                        <Check className="w-3.5 h-3.5 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] stroke-[3.5px]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* list & Specs Details section */}
            <div className="space-y-5">
              <div>
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block mb-2 font-mono">
                  Innovative Highlights
                </span>
                <ul className="list-disc pl-4 space-y-1.5 text-xs text-zinc-400 leading-relaxed font-semibold">
                  {product.highlights.map((h, idx) => (
                    <li key={idx}>{h}</li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block mb-2 font-mono">
                  Technical Specifications
                </span>
                <div className="border border-zinc-200/60 dark:border-zinc-800 rounded-xl divide-y divide-zinc-200/60 dark:divide-zinc-800 overflow-hidden text-xs text-zinc-400 bg-zinc-400/5">
                  {product.specs.map((spec, idx) => (
                    <div key={idx} className="flex justify-between p-3 text-[11px] font-semibold">
                      <span className="text-zinc-500">{spec.label}</span>
                      <span className="text-current text-right max-w-[190px] font-bold">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Pricing Row and Cart action */}
          <div className="mt-8 pt-5 border-t border-zinc-200/60 dark:border-zinc-800 flex items-center justify-between gap-4 select-none">
            <div>
              <span className="text-[9px] text-zinc-400 uppercase tracking-widest font-bold block font-mono">
                FLAGSHIP VALUE DUE
              </span>
              <span className="text-2xl font-extrabold tracking-tight">
                ${product.price.toLocaleString()}
              </span>
            </div>

            <button
              id="modal-quick-buy-btn"
              onClick={() => {
                onAddToCart(product, selectedColor);
                onClose();
              }}
              className="flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold bg-[#0071e3] hover:bg-[#147ce5] text-white active:scale-95 transition-premium shadow-[0_6px_18px_rgba(0,113,227,0.3)] hover:-translate-y-0.5 cursor-pointer hover:shadow-[0_10px_25px_rgba(0,113,227,0.4)]"
            >
              <ShoppingCart className="w-4 h-4 shrink-0" />
              Add Flagship to Bag
            </button>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
