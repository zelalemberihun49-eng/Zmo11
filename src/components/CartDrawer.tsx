import React from 'react';
import { X, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 50000; // ETB
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const shippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-sm">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0A0A0A] border-l border-white/10 text-white flex flex-col shadow-2xl">
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-4 h-4 text-[#C9A227]" />
              <h2 className="font-serif text-lg font-bold italic text-white">Your Editorial Bag</h2>
              <span className="text-[10px] font-mono text-[#C9A227] px-2 py-0.5 border border-[#C9A227]/30">({cartItems.length})</span>
            </div>
            <button
              onClick={onClose}
              className="p-1 text-stone-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Meter */}
          <div className="p-4 bg-[#0F0F0F] border-b border-white/5 text-xs font-mono">
            {remainingForFreeShipping > 0 ? (
              <p className="text-stone-300 text-[11px]">
                Add <span className="text-[#C9A227] font-bold">{remainingForFreeShipping.toLocaleString()} ETB</span> for Free Express Delivery
              </p>
            ) : (
              <p className="text-[#C9A227] text-[11px] font-bold uppercase tracking-wider">Free Express Shipping Unlocked</p>
            )}
            <div className="w-full h-1 bg-stone-900 mt-2 overflow-hidden">
              <div 
                className="h-full bg-[#C9A227] transition-all duration-300" 
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-20 space-y-3">
                <ShoppingBag className="w-10 h-10 text-stone-700 mx-auto" />
                <p className="text-stone-400 text-sm font-serif italic">Your shopping bag is currently empty.</p>
                <button
                  onClick={onClose}
                  className="mt-2 text-[10px] uppercase font-bold tracking-widest text-[#C9A227] hover:underline"
                >
                  Explore Traditional Collections
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedSize}`}
                  className="flex gap-4 p-3.5 bg-[#0F0F0F] border border-white/10 hover:border-[#C9A227]/40 transition-all"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-20 h-24 object-cover bg-stone-950 border border-white/5"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="font-serif text-sm font-bold text-white italic line-clamp-1">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="text-stone-500 hover:text-red-400 transition-colors p-0.5"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-[10px] text-stone-400 font-mono mt-1">
                        Size: <span className="text-white font-bold">{item.selectedSize}</span> | Color: <span className="text-[#C9A227]">{item.selectedColor}</span>
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-white/20 bg-black text-xs font-mono">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                          className="px-2 py-0.5 text-stone-400 hover:text-white"
                        >
                          -
                        </button>
                        <span className="px-2 font-bold text-white text-[11px]">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="px-2 py-0.5 text-stone-400 hover:text-white"
                        >
                          +
                        </button>
                      </div>

                      <span className="text-xs font-serif font-bold text-[#C9A227]">
                        {(item.product.price * item.quantity).toLocaleString()} ETB
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Summary */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-white/10 bg-black space-y-4">
              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between text-stone-400 text-[11px]">
                  <span>Subtotal</span>
                  <span className="text-white">{subtotal.toLocaleString()} ETB</span>
                </div>
                <div className="flex justify-between text-stone-400 text-[11px]">
                  <span>Local Shipping</span>
                  <span className="text-white">250 ETB</span>
                </div>
                <div className="flex justify-between text-sm font-serif font-bold text-[#C9A227] pt-2 border-t border-white/10">
                  <span>Estimated Total</span>
                  <span>{(subtotal + 250).toLocaleString()} ETB</span>
                </div>
              </div>

              <button
                onClick={() => {
                  onClose();
                  onProceedToCheckout();
                }}
                className="w-full bg-white hover:bg-[#C9A227] text-black font-bold uppercase tracking-widest py-3.5 flex items-center justify-center gap-2 transition-colors text-xs"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default CartDrawer;
