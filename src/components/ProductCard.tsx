import React from 'react';
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  onSelectProduct: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onSelectProduct,
}) => {
  return (
    <div className="group relative bg-[#0F0F0F] border border-stone-800 hover:border-[#C9A227] transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#C9A227]/20 flex flex-col justify-between">
      {/* Image & Overlay */}
      <div 
        className="relative aspect-[3/4] overflow-hidden bg-[#1A1A1A] cursor-pointer" 
        onClick={() => onSelectProduct(product)}
      >
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out opacity-90 group-hover:opacity-100"
          loading="lazy"
        />

        {/* Live Beacon Indicator & Editorial Dynamic Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          <div className="flex items-center gap-1.5 bg-black/80 px-2 py-0.5 border border-[#C9A227]/40 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C9A227] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C9A227]"></span>
            </span>
            <span className="text-[8px] font-mono text-[#C9A227] uppercase tracking-widest">Handwoven Live</span>
          </div>

          {product.isNewArrival && (
            <span className="inline-block px-2.5 py-1 bg-[#C9A227] text-black text-[9px] font-bold uppercase tracking-tighter">
              Spring 2026 Couture
            </span>
          )}
          {product.discountPercentage && (
            <span className="inline-block px-2 py-0.5 bg-red-900/60 text-red-200 text-[9px] font-bold uppercase tracking-widest border border-red-700/50 backdrop-blur-sm">
              -{product.discountPercentage}% Off
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className="absolute top-3 right-3 p-2 rounded-full bg-black/70 text-white hover:bg-[#C9A227] hover:text-black transition-all duration-300 backdrop-blur-sm z-10 border border-white/10"
          aria-label="Wishlist"
        >
          <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
        </button>

        {/* Action Buttons on Hover */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 p-4 z-0 backdrop-blur-[2px]">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelectProduct(product);
            }}
            className="px-4 py-2 bg-white text-black text-[10px] font-bold uppercase tracking-widest hover:bg-[#C9A227] transition-colors"
            title="Quick View Details"
          >
            Details
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="px-4 py-2 bg-[#C9A227] text-black text-[10px] font-bold uppercase tracking-widest hover:bg-white transition-colors"
            title="Quick Add to Cart"
          >
            + Add
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="p-5 flex flex-col flex-grow justify-between border-t border-white/5">
        <div>
          <div className="flex items-center justify-between text-[10px] text-[#C9A227] uppercase tracking-widest mb-1 font-mono">
            <span>{product.itemCode ? `${product.itemCode} • ` : ''}{product.subCategory || product.category}</span>
            <div className="flex items-center gap-1 text-[#C9A227]">
              <Star className="w-3 h-3 fill-[#C9A227]" />
              <span className="text-white text-[10px] font-mono">{product.rating}</span>
            </div>
          </div>

          <h3 
            onClick={() => onSelectProduct(product)}
            className="font-serif text-lg font-bold text-white hover:text-[#C9A227] cursor-pointer transition-colors line-clamp-1 italic"
          >
            {product.name}
          </h3>

          {product.amharicName && (
            <p className="text-[11px] text-stone-400 font-sans tracking-wide mt-1 line-clamp-1 font-light">
              {product.amharicName}
            </p>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-serif font-bold tracking-tight text-[#C9A227]">
              {product.price.toLocaleString()} ETB
            </span>
            {product.originalPrice && (
              <span className="text-[10px] text-stone-500 line-through font-mono">
                {product.originalPrice.toLocaleString()} ETB
              </span>
            )}
          </div>
          <button
            onClick={() => onAddToCart(product)}
            className="text-[9px] uppercase font-bold tracking-widest text-[#E5E5E5] hover:text-[#C9A227] border-b border-[#C9A227] pb-0.5 transition-colors"
          >
            Add to Bag
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
