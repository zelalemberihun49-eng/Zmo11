import React, { useState } from 'react';
import { X, Star, Heart, ShoppingBag, ShieldCheck, Truck, Sparkles, Check, Ruler, Send, MessageSquare } from 'lucide-react';
import { Product } from '../types';
import { CustomTailoringModal } from './CustomTailoringModal';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string, quantity: number) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}) => {
  if (!product) return null;

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');
  const [quantity, setQuantity] = useState(1);
  const [isTailoringOpen, setIsTailoringOpen] = useState(false);

  const [reviews, setReviews] = useState([
    {
      id: '1',
      name: 'እየሩሳሌም ተስፋዬ',
      rating: 5,
      comment: 'ቀሚሱ በጣም ያምራል! ጥራቱ ሽሮ ሜዳ ሄጄ ከምገዛው በላይ ነው የሆነልኝ። አመሰግናለሁ!',
      userPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      date: 'ትላንት የተለጠፈ',
    },
  ]);

  const [newComment, setNewComment] = useState('');
  const [newName, setNewName] = useState('');

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment || !newName) return;

    const reviewObj = {
      id: Date.now().toString(),
      name: newName,
      rating: 5,
      comment: newComment,
      userPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
      date: 'አሁን የተለጠፈ',
    };

    setReviews([reviewObj, ...reviews]);
    setNewComment('');
    setNewName('');
  };

  const sendTelegramOrder = () => {
    const text = `ሰላም! ይህንን አልባሳት ማዘዝ እፈልጋለሁ፡\n\n📌 ምርት: ${product.name}\n💰 ዋጋ: ${product.price.toLocaleString()} ETB\n📏 መጠን: ${selectedSize}\n🎨 ከለር: ${selectedColor || 'Standard'}\n🔢 ብዛት: ${quantity}\n🔗 link: ${window.location.href}`;
    window.open(`https://t.me/helentraditional?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleAddToCart = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#0A0A0A] border border-white/10 w-full max-w-4xl overflow-hidden shadow-2xl text-white relative my-8 rounded-3xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-black/80 text-white hover:bg-[#C9A227] hover:text-black transition-colors border border-white/10 rounded-full"
          aria-label="Close detail modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 md:p-8 max-h-[85vh] overflow-y-auto space-y-8">
          {/* Main Product Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Gallery Column */}
            <div className="space-y-4">
              <div className="aspect-[3/4] overflow-hidden bg-[#1A1A1A] border border-white/10 rounded-2xl">
                <img
                  src={product.images[selectedImage] || product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`w-16 h-20 overflow-hidden border rounded-lg transition-all ${
                        selectedImage === idx ? 'border-[#C9A227]' : 'border-white/10 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Fabric Specifications Card */}
              <div className="p-4 bg-[#0F0F0F] border border-white/10 rounded-xl text-xs space-y-2 font-mono">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-stone-400">Handwoven Fabric:</span>
                  <span className="font-semibold text-white">{product.fabric}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Embroidery Technique:</span>
                  <span className="font-semibold text-[#C9A227]">{product.embroideryType}</span>
                </div>
              </div>
            </div>

            {/* Details Column */}
            <div className="flex flex-col justify-between space-y-6">
              <div>
                {/* Category & Ratings */}
                <div className="flex items-center justify-between text-[10px] text-[#C9A227] font-mono mb-2">
                  <span className="uppercase tracking-[0.2em]">{product.itemCode ? `${product.itemCode} • ` : ''}{product.subCategory || product.category}</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-[#C9A227] text-[#C9A227]" />
                    <span className="text-white font-bold">{product.rating}</span>
                    <span className="text-stone-400">({product.reviewCount + reviews.length - 1} reviews)</span>
                  </div>
                </div>

                {/* Title & Amharic */}
                <h1 className="text-3xl font-serif font-bold italic text-white mb-1">{product.name}</h1>
                {product.amharicName && (
                  <p className="text-xs text-[#C9A227] font-sans tracking-wide mb-4 font-light">{product.amharicName}</p>
                )}

                {/* Price */}
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="text-2xl font-serif font-bold text-[#C9A227]">
                    {product.price.toLocaleString()} ETB
                  </span>
                  {product.originalPrice && (
                    <span className="text-xs text-stone-500 line-through font-mono">
                      {product.originalPrice.toLocaleString()} ETB
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-stone-300 text-xs leading-relaxed mb-6 font-light">{product.description}</p>

                {/* Size Selection */}
                <div className="mb-5">
                  <div className="flex justify-between items-center mb-2 font-mono text-[10px]">
                    <label className="uppercase tracking-widest text-stone-300">Select Size</label>
                    <button
                      type="button"
                      onClick={() => setIsTailoringOpen(true)}
                      className="text-[#C9A227] hover:underline flex items-center gap-1 font-bold"
                    >
                      <Ruler className="w-3 h-3 text-[#C9A227]" /> የልክ ስፌት (Custom Fitting Spec)
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`px-3 py-1.5 text-xs font-mono font-bold border rounded-lg transition-all ${
                          selectedSize === sz
                            ? 'border-[#C9A227] bg-[#C9A227] text-black'
                            : 'border-white/10 bg-black text-white hover:border-white/30'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color Selection */}
                {product.colors.length > 0 && (
                  <div className="mb-5">
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-stone-300 mb-2">
                      Color: <span className="text-[#C9A227]">{selectedColor}</span>
                    </label>
                    <div className="flex gap-3">
                      {product.colors.map((clr) => (
                        <button
                          key={clr.name}
                          onClick={() => setSelectedColor(clr.name)}
                          className={`w-7 h-7 rounded-full border flex items-center justify-center transition-all ${
                            selectedColor === clr.name ? 'border-[#C9A227] scale-110' : 'border-stone-700'
                          }`}
                          style={{ backgroundColor: clr.hex }}
                          title={clr.name}
                        >
                          {selectedColor === clr.name && (
                            <Check className={`w-3.5 h-3.5 ${clr.hex === '#FFFFFF' ? 'text-black' : 'text-white'}`} />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity Counter */}
                <div className="mb-6 flex items-center gap-4">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-stone-300">Quantity:</label>
                  <div className="flex items-center border border-white/20 bg-black font-mono rounded-lg overflow-hidden">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-1 text-stone-400 hover:text-white font-bold"
                    >
                      -
                    </button>
                    <span className="px-3 py-1 text-xs font-bold text-white">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-1 text-stone-400 hover:text-white font-bold"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400">{product.stockCount} Available in Shiro Meda</span>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3 pt-4 border-t border-white/10">
                <div className="flex gap-3">
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-white hover:bg-[#C9A227] text-black font-bold uppercase tracking-widest py-3.5 px-6 flex items-center justify-center gap-2 transition-colors text-xs rounded-xl"
                  >
                    <ShoppingBag className="w-4 h-4" /> Add to Shopping Bag
                  </button>
                  <button
                    onClick={() => onToggleWishlist(product)}
                    className={`p-3.5 border border-white/10 rounded-xl transition-colors ${
                      isWishlisted ? 'bg-red-950/40 border-red-800 text-red-500' : 'hover:border-[#C9A227] text-white'
                    }`}
                    title="Wishlist"
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500' : ''}`} />
                  </button>
                </div>

                {/* Direct Telegram Order Button */}
                <button
                  type="button"
                  onClick={sendTelegramOrder}
                  className="w-full bg-[#229ED9] hover:bg-[#1f8ebd] text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 animated-btn shadow-lg shadow-[#229ED9]/20 cursor-pointer"
                >
                  <Send className="w-4 h-4" /> በ Telegram አሁኑኑ እዘዝ (Direct Order)
                </button>

                <div className="flex items-center justify-between text-[10px] text-stone-400 font-mono pt-2">
                  <span className="flex items-center gap-1"><Truck className="w-3.5 h-3.5 text-[#C9A227]" /> Same-Day Delivery</span>
                  <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-[#C9A227]" /> Telebirr & CBE Verified</span>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Reviews & Post Section */}
          <div className="border-t border-stone-800 pt-8">
            <h3 className="text-lg font-serif font-bold text-white mb-6 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#C9A227]" /> የደንበኞች አስተያየቶችና ፎቶዎች ({reviews.length})
            </h3>

            {/* Add Post Form */}
            <form onSubmit={handleAddReview} className="bg-black/60 border border-stone-800 p-4 rounded-2xl mb-8 space-y-3">
              <h4 className="text-xs font-bold text-[#C9A227] uppercase">የእርስዎን አስተያየት ወይም ፎቶ ያጋሩ (Post)</h4>
              <input
                type="text"
                required
                placeholder="ስምዎ..."
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full bg-stone-900 border border-stone-800 rounded-lg p-2.5 text-xs text-white focus:border-[#C9A227] outline-none"
              />
              <textarea
                required
                rows={2}
                placeholder="ስለ ልብሱ ጥራት ወይም ስፌት ያላችሁን አስተያየት ይጻፉ..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="w-full bg-stone-900 border border-stone-800 rounded-lg p-2.5 text-xs text-white focus:border-[#C9A227] outline-none"
              />
              <button type="submit" className="bg-[#C9A227] text-black font-bold px-5 py-2 rounded-lg text-xs uppercase animated-btn cursor-pointer hover:bg-[#b08d20]">
                Post አድርግ
              </button>
            </form>

            {/* Posted List */}
            <div className="space-y-4">
              {reviews.map((rev) => (
                <div key={rev.id} className="bg-stone-900/60 border border-stone-800 p-4 rounded-xl flex gap-3">
                  <img src={rev.userPhoto} alt="" className="w-10 h-10 rounded-full object-cover shrink-0 border border-[#C9A227]" />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-white">{rev.name}</span>
                      <span className="text-[10px] text-stone-500">{rev.date}</span>
                    </div>
                    <div className="flex text-[#C9A227]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-current" />
                      ))}
                    </div>
                    <p className="text-xs text-stone-300">{rev.comment}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <CustomTailoringModal
        isOpen={isTailoringOpen}
        onClose={() => setIsTailoringOpen(false)}
        productName={product.name}
      />
    </div>
  );
};
export default ProductDetailModal;

