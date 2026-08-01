import React, { useState } from 'react';
import { Store, Upload, CheckCircle2, Sparkles, Plus, ShieldCheck, MapPin, Phone, Award } from 'lucide-react';
import { SellerProductSubmission } from '../types';

interface VendorPortalProps {
  onAddSubmission?: (submission: SellerProductSubmission) => void;
}

export const VendorPortal: React.FC<VendorPortalProps> = ({ onAddSubmission }) => {
  const [isRegistered, setIsRegistered] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Vendor Registration State
  const [vendorInfo, setVendorInfo] = useState({
    storeName: '',
    ownerName: '',
    phone: '',
    location: 'Shiro Meda',
    tinNumber: '',
  });

  // Product Submission State
  const [product, setProduct] = useState({
    title: '',
    amharicTitle: '',
    category: 'women' as 'women' | 'men' | 'kids' | 'wedding' | 'accessories',
    price: '',
    description: '',
    sizes: ['M', 'L'],
    stock: '1',
    imageUrl: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80',
  });

  const handleRegisterVendor = (e: React.FormEvent) => {
    e.preventDefault();
    if (vendorInfo.storeName && vendorInfo.phone) {
      setIsRegistered(true);
    }
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const newSubmission: SellerProductSubmission = {
      id: `SUB-${Date.now()}`,
      title: product.title || 'Custom Habesha Kemis',
      amharicTitle: product.amharicTitle || 'የባህላዊ አልባሳት',
      category: product.category,
      price: parseFloat(product.price) || 15000,
      description: product.description || 'Authentic loomed Shemma product submitted by seller.',
      sizes: product.sizes,
      colors: ['Gold', 'White'],
      stockQuantity: parseInt(product.stock) || 1,
      images: [product.imageUrl],
      vendorId: `VEND-${Date.now().toString().slice(-4)}`,
      vendorStoreName: vendorInfo.storeName || 'Shiro Meda Merchant',
      vendorPhone: vendorInfo.phone || '+251 91 100 0000',
      status: 'pending',
      submittedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };

    if (onAddSubmission) {
      onAddSubmission(newSubmission);
    }
    setSubmitted(true);
  };

  return (
    <div className="pt-28 pb-20 bg-[#0F0F0F] text-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12 border-b border-white/10 pb-8">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#C9A227]/40 bg-[#C9A227]/10 text-[#C9A227] text-[10px] font-mono uppercase tracking-[0.2em] mb-4">
            <Store className="w-4 h-4" /> Multi-Vendor Merchant Portal
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold italic text-white leading-tight">
            በ <span className="text-[#C9A227] not-italic font-serif">Helen Store</span> ላይ ይሽጡ
          </h1>
          <p className="text-stone-400 text-xs sm:text-sm mt-3 max-w-2xl mx-auto font-light leading-relaxed">
            የእርስዎን የባህላዊ አልባሳት ምርቶች በመላው ኢትዮጵያ እና በዓለም ዙሪያ ለሚገኙ ደንበኞች ያቅርቡ። (Sell authentic Ethiopian traditional garments directly to buyers nationwide and diaspora communities).
          </p>
        </div>

        {/* Step 1: Register as Vendor */}
        {!isRegistered ? (
          <div className="bg-[#0A0A0A] border border-white/10 p-8 sm:p-10 shadow-2xl">
            <h2 className="text-xl font-serif font-bold italic text-[#C9A227] mb-6 flex items-center gap-2 border-b border-white/10 pb-4">
              <Sparkles className="w-5 h-5" /> የነጋዴ/የፋብሪካ መለያ ይክፈቱ (Merchant Account Registration)
            </h2>

            <form onSubmit={handleRegisterVendor} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-widest text-stone-300 mb-2">የሱቅ / ድርጅት ስም (Store Name) *</label>
                  <input
                    type="text"
                    required
                    value={vendorInfo.storeName}
                    onChange={(e) => setVendorInfo({ ...vendorInfo, storeName: e.target.value })}
                    placeholder="ምሳሌ፡ አበበ ባህላዊ አልባሳት (Abebe Traditional Store)"
                    className="w-full bg-black border border-white/10 px-4 py-3 text-xs focus:border-[#C9A227] outline-none text-white font-sans"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-widest text-stone-300 mb-2">የባለቤቱ ሙሉ ስም (Owner Full Name) *</label>
                  <input
                    type="text"
                    required
                    value={vendorInfo.ownerName}
                    onChange={(e) => setVendorInfo({ ...vendorInfo, ownerName: e.target.value })}
                    placeholder="እከሌ ተስፋዬ (Ekele Tesfaye)"
                    className="w-full bg-black border border-white/10 px-4 py-3 text-xs focus:border-[#C9A227] outline-none text-white font-sans"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-widest text-stone-300 mb-2">ስልክ ቁጥር (Telebirr Registered Phone) *</label>
                  <input
                    type="tel"
                    required
                    value={vendorInfo.phone}
                    onChange={(e) => setVendorInfo({ ...vendorInfo, phone: e.target.value })}
                    placeholder="+251 91 100 0000"
                    className="w-full bg-black border border-white/10 px-4 py-3 text-xs focus:border-[#C9A227] outline-none text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-widest text-stone-300 mb-2">የሱቅ አድራሻ / አካባቢ (Location) *</label>
                  <input
                    type="text"
                    required
                    value={vendorInfo.location}
                    onChange={(e) => setVendorInfo({ ...vendorInfo, location: e.target.value })}
                    placeholder="ሽሮ ሜዳ / ካዛንቺስ (Shiro Meda, Addis Ababa)"
                    className="w-full bg-black border border-white/10 px-4 py-3 text-xs focus:border-[#C9A227] outline-none text-white font-sans"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-white hover:bg-[#C9A227] text-black font-bold uppercase tracking-widest py-4 transition-colors font-mono text-xs flex items-center justify-center gap-2"
                >
                  እንደ ነጋዴ ይመዝገቡ (Register Merchant Account) &rarr;
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10 text-[10px] text-stone-400 font-mono">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C9A227]" /> Direct Telebirr Payouts
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#C9A227]" /> Shiro Meda Hub Verification
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#C9A227]" /> Zero Setup Commissions
                </div>
              </div>
            </form>
          </div>
        ) : (
          /* Step 2: Add Product */
          <div className="bg-[#0A0A0A] border border-white/10 p-8 sm:p-10 shadow-2xl">
            {submitted ? (
              <div className="text-center py-12 space-y-5">
                <CheckCircle2 className="w-16 h-16 text-[#C9A227] mx-auto animate-bounce" />
                <h3 className="text-3xl font-serif font-bold italic text-white">ምርቱ በስኬት ገብቷል! (Product Submitted)</h3>
                <p className="text-stone-300 text-xs sm:text-sm max-w-md mx-auto font-light leading-relaxed">
                  የላኩት አልባሳት በ <span className="text-[#C9A227] font-semibold">Helen Quality Team</span> ከተረጋገጠ በኋላ ወዲያውኑ በኦፊሴላዊው ካታሎግ ላይ ይታያል።
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setProduct({
                        title: '',
                        amharicTitle: '',
                        category: 'women',
                        price: '',
                        description: '',
                        sizes: ['M', 'L'],
                        stock: '1',
                        imageUrl: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80',
                      });
                    }}
                    className="bg-white hover:bg-[#C9A227] text-black font-bold px-8 py-3 text-xs uppercase tracking-widest transition-colors"
                  >
                    + ሌላ ተጨማሪ እቃ ያስገቡ (Add Another Item)
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleAddProduct} className="space-y-6">
                <div className="flex justify-between items-center border-b border-white/10 pb-4">
                  <div>
                    <h2 className="text-xl font-serif font-bold italic text-[#C9A227]">አዲስ የባህል እቃ ወደ ሱቅ ይጨምሩ (Submit New Garment)</h2>
                    <p className="text-xs text-stone-400 font-mono mt-0.5">Merchant: {vendorInfo.storeName} ({vendorInfo.phone})</p>
                  </div>
                  <span className="bg-[#C9A227]/10 text-[#C9A227] text-[10px] font-mono font-bold uppercase px-3 py-1 border border-[#C9A227]/30">
                    Verified Merchant
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase font-mono tracking-widest text-stone-300 mb-2">የምርት ስም (English Title) *</label>
                    <input
                      type="text"
                      required
                      placeholder="Royal Gondar Handwoven Kemis"
                      value={product.title}
                      onChange={(e) => setProduct({ ...product, title: e.target.value })}
                      className="w-full bg-black border border-white/10 px-4 py-3 text-xs focus:border-[#C9A227] outline-none text-white font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-mono tracking-widest text-stone-300 mb-2">የምርት ስም (በአማርኛ Title) *</label>
                    <input
                      type="text"
                      required
                      placeholder="የጎንደር ባህላዊ የሐር ቀሚስ"
                      value={product.amharicTitle}
                      onChange={(e) => setProduct({ ...product, amharicTitle: e.target.value })}
                      className="w-full bg-black border border-white/10 px-4 py-3 text-xs focus:border-[#C9A227] outline-none text-white font-sans"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase font-mono tracking-widest text-stone-300 mb-2">ምድብ (Category) *</label>
                    <select
                      value={product.category}
                      onChange={(e) => setProduct({ ...product, category: e.target.value as any })}
                      className="w-full bg-black border border-white/10 px-4 py-3 text-xs focus:border-[#C9A227] outline-none text-white font-mono"
                    >
                      <option value="women">የሴቶች ቀሚስ (Habesha Kemis)</option>
                      <option value="men">የወንዶች ልብስ (Men's Suit)</option>
                      <option value="kids">የህፃናት (Kids Attire)</option>
                      <option value="wedding">የሰርግና የክብር (Bridal & Kaba)</option>
                      <option value="accessories">አክሰሰሪዎች (Netela & Scarf)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-mono tracking-widest text-[#C9A227] mb-2">ዋጋ (Price in ETB) *</label>
                    <input
                      type="number"
                      required
                      placeholder="25000"
                      value={product.price}
                      onChange={(e) => setProduct({ ...product, price: e.target.value })}
                      className="w-full bg-black border border-[#C9A227]/50 px-4 py-3 text-xs focus:border-[#C9A227] outline-none text-white font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-mono tracking-widest text-stone-300 mb-2">ብዛት (Stock Quantity) *</label>
                    <input
                      type="number"
                      required
                      value={product.stock}
                      onChange={(e) => setProduct({ ...product, stock: e.target.value })}
                      className="w-full bg-black border border-white/10 px-4 py-3 text-xs focus:border-[#C9A227] outline-none text-white font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-widest text-stone-300 mb-2">ስለ እቃው ማብራሪያ (Garment Description)</label>
                  <textarea
                    rows={3}
                    placeholder="ስለ ጥልፉ ሁኔታ፣ የጥጥ ዓይነት እና የሚመጥን የሰውነት መጠን ያብራሩ..."
                    value={product.description}
                    onChange={(e) => setProduct({ ...product, description: e.target.value })}
                    className="w-full bg-black border border-white/10 px-4 py-3 text-xs focus:border-[#C9A227] outline-none text-white font-sans"
                  />
                </div>

                {/* Photo Upload Dropzone */}
                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-widest text-stone-300 mb-2">የእቃው ፎቶ (Garment Photo URL or Upload)</label>
                  <div className="border border-dashed border-white/20 bg-black p-6 text-center cursor-pointer hover:border-[#C9A227] transition-all space-y-2">
                    <Upload className="w-8 h-8 text-[#C9A227] mx-auto" />
                    <p className="text-xs text-stone-300">ፎቶዎችን እዚህ ይጎትቱ ወይም <span className="text-[#C9A227] font-bold">ፋይል ይምረጡ</span></p>
                    <p className="text-[10px] text-stone-500 font-mono">Shiro Meda High-Res Garment Photo Standard</p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#C9A227] hover:bg-white text-black font-bold uppercase tracking-widest py-4 transition-colors text-xs flex items-center justify-center gap-2 font-mono"
                >
                  <Plus className="w-4 h-4" /> እቃውን ወደ ሱቅ አስገባ (Publish Item)
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
