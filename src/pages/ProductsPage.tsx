import React, { useState, useMemo } from 'react';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../types';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { GiftCardBanner } from '../components/GiftCardBanner';

interface ProductsPageProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlist: string[];
  onSelectProduct: (product: Product) => void;
  initialCategory?: string;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  products,
  onAddToCart,
  onToggleWishlist,
  wishlist,
  onSelectProduct,
  initialCategory = 'all',
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'low-high' | 'high-low' | 'rating'>('featured');

  const categories = [
    { id: 'all', label: 'All Collections' },
    { id: 'women', label: 'Women Kemis' },
    { id: 'men', label: 'Men Suits & Kaba' },
    { id: 'kids', label: 'Kids Attire' },
    { id: 'wedding', label: 'Royal Wedding' },
    { id: 'accessories', label: 'Scarves & Netela' },
  ];

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
        const matchesSearch =
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (p.amharicName && p.amharicName.includes(searchQuery)) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'low-high') return a.price - b.price;
        if (sortBy === 'high-low') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      });
  }, [products, selectedCategory, searchQuery, sortBy]);

  return (
    <div className="pt-28 pb-20 bg-[#0F0F0F] text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Banner */}
        <div className="mb-10 text-center sm:text-left border-b border-white/10 pb-6">
          <span className="text-[#C9A227] uppercase text-[10px] font-mono tracking-[0.3em] block mb-1">Handcrafted In Shiro Meda</span>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold italic text-white">Shop Ethiopian Couture</h1>
        </div>

        {/* Search & Filters Bar */}
        <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4 mb-10 bg-[#0A0A0A] p-4 border border-white/10">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#C9A227] text-black shadow-md'
                    : 'bg-black text-stone-400 border border-white/10 hover:text-white hover:border-white/30'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search & Sort Input Controls */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 absolute left-3.5 top-3 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Habesha Kemis..."
                className="w-full bg-black border border-white/10 px-9 py-2 text-xs text-white focus:border-[#C9A227] outline-none font-sans"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <SlidersHorizontal className="w-4 h-4 text-[#C9A227]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full sm:w-auto bg-black border border-white/10 px-3 py-2 text-xs text-stone-300 focus:border-[#C9A227] outline-none font-mono"
              >
                <option value="featured">Featured First</option>
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-[#0A0A0A] border border-white/10 space-y-3">
            <Filter className="w-10 h-10 text-stone-600 mx-auto" />
            <p className="text-stone-400 text-sm font-serif italic">No products match your filter criteria.</p>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="text-xs uppercase font-bold text-[#C9A227] hover:underline tracking-widest"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                isWishlisted={wishlist.includes(product.id)}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        )}

        {/* Gift Card Banner */}
        <GiftCardBanner />
      </div>
    </div>
  );
};

export default ProductsPage;
