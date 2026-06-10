import React from 'react';
import { X, Trash2, Plus, Minus, CreditCard } from 'lucide-react';
import { CartItem } from '../types';
import { motion } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, colorName: string, delta: number) => void;
  onRemoveItem: (productId: string, colorName: string) => void;
  onCheckout: () => void;
  isDarkMode: boolean;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  isDarkMode,
}: CartDrawerProps) {
  // If not open, returning null will still allow AnimatePresence to coordinate
  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const taxRate = 0.08; 
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      {/* Dynamic Overlay Backdrop with deep blur matching Apple Store checkout */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        id="cart-backdrop"
        onClick={onClose}
        className="absolute inset-0 bg-black/65 backdrop-blur-md cursor-pointer" 
      />

      {/* Sliding Canvas Container with spring dynamics */}
      <motion.div 
        initial={{ x: '100%', opacity: 0.95 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: '100%', opacity: 0.95 }}
        transition={{ type: "spring", stiffness: 100, damping: 25, mass: 1.3 }}
        id="cart-panel"
        className={`relative w-full max-w-md flex flex-col justify-between shadow-[0_24px_70px_rgba(0,0,0,0.6)] border-l h-full z-10 ${
          isDarkMode 
            ? 'bg-zinc-950 border-zinc-900 text-zinc-100' 
            : 'bg-white border-gray-150 text-zinc-905'
        }`}
      >
        {/* Drawer Header Area with subtle counters */}
        <div className="px-6 py-5 border-b border-zinc-800/10 dark:border-zinc-900 flex items-center justify-between select-none">
          <h3 className="text-lg font-extrabold tracking-tight flex items-center gap-2">
            Shopping Bag
            <span className="text-xs bg-[#0071e3]/10 text-[#0071e3] font-bold px-2.5 py-0.5 rounded-full border border-[#0071e3]/10">
              {cart.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          </h3>
          <button
            id="close-cart-btn"
            onClick={onClose}
            className={`p-2.5 rounded-full cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-premium`}
            aria-label="Close Shopping Bag"
          >
            <X className="w-4 h-4 text-zinc-400 hover:text-current" />
          </button>
        </div>

        {/* Scrolling Cart Items list with comfortable spacing */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {cart.length > 0 ? (
            cart.map((item, index) => (
              <motion.div 
                layout
                key={`${item.product.id}-${item.selectedColor.name}-${index}`} 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
                className={`flex gap-4 p-4 rounded-xl border transition-premium relative overflow-hidden group ${
                  isDarkMode ? 'bg-[#0f0f12] border-zinc-900/90 shadow-sm' : 'bg-gray-50/40 border-gray-100 shadow-[0_4px_12px_rgba(0,0,0,0.015)]'
                }`}
              >
                {/* Thumbnail Image Container */}
                <div className={`w-20 h-20 rounded-lg p-2 flex items-center justify-center shrink-0 border select-none ${
                  isDarkMode ? 'bg-[#18181c] border-zinc-850' : 'bg-white border-gray-150'
                }`}>
                  <img 
                    src={item.product.img} 
                    alt={item.product.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain p-0.5 transform group-hover:scale-105 transition-transform duration-500" 
                  />
                </div>

                {/* Body Specs */}
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-1">
                      <h4 className="font-bold text-[13px] truncate text-current">{item.product.name}</h4>
                      <span className="text-[13px] font-extrabold shrink-0 text-current">
                        ${(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                    
                    {/* Active Color Info */}
                    <div className="flex items-center gap-1.5 mt-1 select-none">
                      <span 
                        className="w-2.5 h-2.5 rounded-full border border-zinc-350 dark:border-zinc-750 shrink-0 shadow-sm" 
                        style={{ backgroundColor: item.selectedColor.hex }}
                      />
                      <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider">{item.selectedColor.name}</span>
                    </div>
                  </div>

                  {/* Counters controls and delete */}
                  <div className="flex items-center justify-between gap-4 mt-3">
                    <div className={`flex items-center rounded-full border px-2.5 py-1 gap-3 shrink-0 ${
                      isDarkMode ? 'border-zinc-800 bg-[#141416]' : 'border-gray-200 bg-white'
                    }`}>
                      <button
                        id={`qty-dec-${item.product.id}-${item.selectedColor.name.replace(/\s+/g, '-').toLowerCase()}`}
                        onClick={() => onUpdateQuantity(item.product.id, item.selectedColor.name, -1)}
                        className="hover:text-blue-500 cursor-pointer p-0.5 transition-colors"
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="w-3 h-3 text-zinc-400 hover:text-current" />
                      </button>
                      <span className="text-[11px] font-bold px-1 w-4 text-center text-current">{item.quantity}</span>
                      <button
                        id={`qty-inc-${item.product.id}-${item.selectedColor.name.replace(/\s+/g, '-').toLowerCase()}`}
                        onClick={() => onUpdateQuantity(item.product.id, item.selectedColor.name, 1)}
                        className="hover:text-blue-500 cursor-pointer p-0.5 transition-colors"
                      >
                        <Plus className="w-3 h-3 text-zinc-400 hover:text-current" />
                      </button>
                    </div>

                    <button
                      id={`delete-item-${item.product.id}-${item.selectedColor.name.replace(/\s+/g, '-').toLowerCase()}`}
                      onClick={() => onRemoveItem(item.product.id, item.selectedColor.name)}
                      className="text-zinc-400 hover:text-red-500 transition-colors p-1.5 rounded-full hover:bg-red-500/10"
                      title="Remove product"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </motion.div>
            ))
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-zinc-400 select-none">
              <div className="p-5 bg-zinc-800/5 dark:bg-zinc-900 rounded-full mb-4">
                <svg className="w-8 h-8 opacity-45 fill-current" viewBox="0 0 170 170">
                  <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.34.13-9.13-1.92-14.37-6.14-3.57-2.9-7.53-7.74-11.9-14.52-11.21-17.43-16.82-35.03-16.82-52.79 0-14.85 3.8-26.6 11.41-35.26 7.6-8.66 16.57-13.01 26.91-13.01 5.03 0 10.39 1.25 16.08 3.75 5.7 2.49 9.3 3.74 10.82 3.74 1.22 0 4.79-1.25 10.71-3.74 5.92-2.5 10.97-3.71 15.15-3.64 14.07.75 24.87 5.86 32.39 15.34-11.9 7.23-17.75 16.92-17.53 29.1 0.22 10 3.96 18.25 11.21 24.73 7.25 6.49 15.82 9.94 25.75 10.37-3.23 9.47-7.23 18.39-12.01 26.75zM119.22 36.38c0-7.71 2.76-14.88 8.28-21.49 5.54-6.61 12.38-10.45 20.52-11.51 0.15 1.06.22 1.96.22 2.71 0 7.42-2.83 14.42-8.5 21-5.67 6.58-12.69 10.43-21.05 11.54-0.15-0.75-0.22-1.46-0.22-2.25z" />
                </svg>
              </div>
              <h4 className="font-bold text-sm mb-1 text-current">Your Bag is Empty</h4>
              <p className="text-[11px] font-medium text-zinc-400">Choose from our premium items to get started!</p>
            </div>
          )}
        </div>

        {/* Pricing Subtotal, taxes and Checkout summary details */}
        {cart.length > 0 && (
          <div className={`p-6 border-t font-sans transition-premium select-none ${
            isDarkMode ? 'border-zinc-900 bg-[#0a0a0c]/80 backdrop-blur-md' : 'border-gray-200/65 bg-gray-50/50'
          }`}>
            <div className="space-y-2 mt-1">
              <div className="flex justify-between text-xs text-zinc-400">
                <span>Subtotal</span>
                <span className="font-semibold text-current">${subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-xs text-zinc-400">
                <span>Shipping</span>
                <span className="font-semibold text-emerald-500">Complimentary</span>
              </div>
              <div className="flex justify-between text-xs text-zinc-400">
                <span>Estimated Tax (8%)</span>
                <span className="font-semibold text-current">${tax.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
              <div className="border-t border-dashed my-3 dark:border-zinc-800 border-gray-300/85" />
              <div className="flex justify-between items-end">
                <span className="text-xs font-bold text-current">Total Due</span>
                <span className="text-xl font-bold tracking-tight text-current">${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
            </div>

            {/* Checkout Action Trigger Button */}
            <button
              id="cart-checkout-btn"
              onClick={onCheckout}
              className="w-full mt-6 py-3.5 rounded-full text-xs font-bold leading-none bg-[#0071e3] hover:bg-[#147ce5] text-white transition-premium active:scale-95 shadow-[0_4px_14px_rgba(0,113,227,0.3)] flex items-center justify-center gap-2 cursor-pointer hover:-translate-y-0.5"
            >
              <CreditCard className="w-4 h-4" />
              Checkout with Card
            </button>

            <p className="text-[9px] text-zinc-400 text-center mt-3 tracking-tight">
              Secure transaction guaranteed. Trade-ins & Apple Care applied at receipt.
            </p>
          </div>
        )}

      </motion.div>
    </div>
  );
}
