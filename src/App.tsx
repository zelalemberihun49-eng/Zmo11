import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { LiveChatWidget } from './components/LiveChatWidget';
import { ContactPage } from './pages/ContactPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { LampLoginForm } from './components/LampLoginForm';
import { Background3DShowcase } from './components/Background3DShowcase';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { VendorPortal } from './pages/VendorPortal';
import { CustomerSupport } from './pages/CustomerSupport';
import { SAMPLE_PRODUCTS, initialProducts } from './data/products';
import { Product, CartItem, SellerProductSubmission } from './types';
import { Sparkles, ArrowRight, ShieldCheck, RefreshCw, Award, MapPin, Phone, Heart } from 'lucide-react';

export function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [products, setProducts] = useState<Product[]>(initialProducts || SAMPLE_PRODUCTS);

  // እቃ/ፎቶ ማጥፊያ Function
  const handleDeleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  // አዲስ እቃ መጨመሪያ Function
  const handleAddProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
  };
  const [vendorSubmissions, setVendorSubmissions] = useState<SellerProductSubmission[]>([
    {
      id: 'SUB-101',
      title: 'Wello Tibeb Royal Kemis',
      amharicTitle: 'የወሎ ጥልፍ ባህላዊ ቀሚስ',
      category: 'women',
      price: 22000,
      description: 'Authentic Wello pattern loomed with gold thread and red accents.',
      sizes: ['M', 'L'],
      colors: ['Gold', 'Red'],
      stockQuantity: 5,
      images: ['https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80'],
      vendorId: 'VEND-902',
      vendorStoreName: 'አበበ ባህላዊ ሱቅ (Abebe Culture Shop)',
      vendorPhone: '+251 91 122 3344',
      status: 'pending',
      submittedAt: 'Aug 1, 2026',
    },
    {
      id: 'SUB-102',
      title: 'Gojjam Handwoven Netela',
      amharicTitle: 'የጎጃም የባህል ነጠላ',
      category: 'accessories',
      price: 6500,
      description: 'Double layer fine cotton netela woven in Gojjam tradition.',
      sizes: ['Standard'],
      colors: ['White', 'Gold'],
      stockQuantity: 12,
      images: ['https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80'],
      vendorId: 'VEND-905',
      vendorStoreName: 'መብራት አልባሳት (Mebrat Textiles)',
      vendorPhone: '+251 91 555 7788',
      status: 'pending',
      submittedAt: 'Jul 31, 2026',
    }
  ]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleAddSubmission = (submission: SellerProductSubmission) => {
    setVendorSubmissions((prev) => [submission, ...prev]);
  };

  const handleApproveSubmission = (submissionId: string) => {
    const sub = vendorSubmissions.find((s) => s.id === submissionId);
    if (sub) {
      const newProd: Product = {
        id: `hls-${Date.now().toString().slice(-4)}`,
        name: sub.title,
        amharicName: sub.amharicTitle,
        description: sub.description,
        price: sub.price,
        category: sub.category,
        subCategory: 'Merchant Collection',
        images: sub.images,
        sizes: sub.sizes,
        colors: [{ name: 'Standard Gold', hex: '#C9A227' }],
        isNewArrival: true,
        inStock: true,
        stockCount: sub.stockQuantity,
        rating: 5.0,
        reviewCount: 1,
        fabric: 'Handwoven Shemma',
        embroideryType: 'Ethiopian Tibeb',
        vendorId: sub.vendorId,
        vendorStoreName: sub.vendorStoreName,
      };
      setProducts((prev) => [newProd, ...prev]);
      setVendorSubmissions((prev) => prev.filter((s) => s.id !== submissionId));
    }
  };

  const handleRejectSubmission = (submissionId: string) => {
    setVendorSubmissions((prev) => prev.filter((s) => s.id !== submissionId));
  };

  // Cart Management
  const handleAddToCart = (
    product: Product,
    size?: string,
    color?: string,
    quantity: number = 1
  ) => {
    const chosenSize = size || product.sizes[0] || 'M';
    const chosenColor = color || product.colors[0]?.name || 'Standard';

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === chosenSize
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [
        ...prev,
        {
          product,
          selectedSize: chosenSize,
          selectedColor: chosenColor,
          quantity,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, newQuantity: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const toggleWishlist = (product: Product) => {
    setWishlist((prev) =>
      prev.includes(product.id)
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id]
    );
  };

  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const getPageCategory = (page: string) => {
    if (['women', 'men', 'kids', 'wedding'].includes(page)) return page;
    return 'all';
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-white selection:bg-[#C9A227] selection:text-black font-sans">
      {/* Header Bar */}
      <Header
        cartCount={totalCartItems}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigate={(page) => {
          setCurrentPage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        currentPage={currentPage}
      />

      {/* Main Pages */}
      {currentPage === 'home' && (
        <main>
          {/* Hero Section - Editorial Split & High Fashion Typography */}
          <section className="relative min-h-[85vh] flex items-center justify-center pt-24 overflow-hidden bg-[#0A0A0A] border-b border-white/10">
            <div className="absolute inset-0 bg-gradient-to-tr from-black via-[#0F0F0F]/90 to-[#1A1A1A]/50 z-10" />
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-15 mix-blend-overlay scale-105" />

            {/* Editorial Background Motif */}
            <div className="absolute right-12 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none hidden lg:block">
              <svg width="450" height="450" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 0L60 40L100 50L60 60L50 100L40 60L0 50L40 40Z" fill="#C9A227"/>
              </svg>
            </div>

            <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 z-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-8 space-y-6">
                <span className="inline-block px-3 py-1 bg-[#C9A227] text-black text-[10px] font-bold uppercase tracking-tighter">
                  Spring 2026 Haute Couture
                </span>

                <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-bold leading-[0.9] italic text-white tracking-tight">
                  <span className="text-[#C9A227] not-italic block font-serif">The Shewa</span>
                  Royal Habesha Kemis
                </h1>

                <p className="max-w-xl text-stone-300 text-xs sm:text-sm leading-relaxed font-light">
                  Handwoven from pure Grade-A Ethiopian cotton (Shemma), featuring intricate gold and emerald hand-embroidered Tibeb borders. Crafted by master weavers in Shiro Meda, Addis Ababa.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                  <button
                    onClick={() => setCurrentPage('products')}
                    className="px-10 h-13 bg-white hover:bg-[#C9A227] text-black text-xs font-bold uppercase tracking-widest transition-colors duration-300 flex items-center justify-center gap-2"
                  >
                    Explore Catalog <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setCurrentPage('contact')}
                    className="px-8 h-13 border border-white/30 hover:border-[#C9A227] text-stone-200 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors"
                  >
                    Visit Shiro Meda Flagship
                  </button>
                </div>
              </div>

              {/* Editorial Feature Callout Card */}
              <div className="lg:col-span-4 bg-[#0F0F0F] border border-white/10 p-6 space-y-6 hidden lg:block backdrop-blur-md">
                <div className="flex justify-between items-start border-b border-white/10 pb-4">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.3em] text-[#C9A227] font-mono block">Featured Edition</span>
                    <h3 className="font-serif text-xl font-bold italic text-white">Sheba Royal Gold Kemis</h3>
                  </div>
                  <span className="text-[10px] font-mono text-[#C9A227] px-2 py-0.5 border border-[#C9A227]/30">In Stock</span>
                </div>
                <div className="aspect-[4/3] bg-stone-900 overflow-hidden relative border border-white/5">
                  <img
                    src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80"
                    alt="Featured Kemis"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 left-2 bg-black/80 px-2 py-1 text-[9px] uppercase font-mono text-[#C9A227]">
                    100% Shemma Loomed
                  </div>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase tracking-widest text-stone-500 font-mono">Collection Price</span>
                    <span className="text-xl font-serif font-bold text-[#C9A227]">38,500 ETB</span>
                  </div>
                  <button
                    onClick={() => setCurrentPage('products')}
                    className="text-[10px] uppercase font-bold tracking-widest border-b border-[#C9A227] text-white hover:text-[#C9A227] pb-1 transition-colors"
                  >
                    View Heritage
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Featured Collection Grid */}
          <section className="py-20 bg-[#0F0F0F]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-white/10 pb-6 mb-12 gap-4">
                <div>
                  <span className="text-[#C9A227] uppercase text-[10px] font-mono tracking-[0.3em] block mb-1">Handcrafted Excellence</span>
                  <h2 className="text-3xl sm:text-4xl font-serif font-bold italic text-white">Featured Traditional Collections</h2>
                </div>
                <button
                  onClick={() => setCurrentPage('products')}
                  className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#C9A227] hover:text-white border-b border-[#C9A227] pb-0.5 transition-colors"
                >
                  Shop All Collections ({products.length})
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={(p) => handleAddToCart(p)}
                    onToggleWishlist={toggleWishlist}
                    isWishlisted={wishlist.includes(product.id)}
                    onSelectProduct={(p) => setSelectedProduct(p)}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Brand Value Pillars */}
          <section className="py-16 bg-stone-950 border-y border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="p-8 space-y-3 border border-white/5 bg-[#0A0A0A] hover:border-[#C9A227]/40 transition-colors">
                <Award className="w-8 h-8 text-[#C9A227] mx-auto" />
                <h3 className="font-serif font-bold text-lg text-white italic">100% Authentic Shemma</h3>
                <p className="text-stone-400 text-xs font-light leading-relaxed">Directly hand-loomed at Shiro Meda market workshops in Addis Ababa with pure Ethiopian cotton.</p>
              </div>
              <div className="p-8 space-y-3 border border-white/5 bg-[#0A0A0A] hover:border-[#C9A227]/40 transition-colors">
                <ShieldCheck className="w-8 h-8 text-[#C9A227] mx-auto" />
                <h3 className="font-serif font-bold text-lg text-white italic">Telebirr & CBE Verified</h3>
                <p className="text-stone-400 text-xs font-light leading-relaxed">Seamless instant payment verification via CBE Birr, Bank of Abyssinia, Telebirr, and Cards.</p>
              </div>
              <div className="p-8 space-y-3 border border-white/5 bg-[#0A0A0A] hover:border-[#C9A227]/40 transition-colors">
                <RefreshCw className="w-8 h-8 text-[#C9A227] mx-auto" />
                <h3 className="font-serif font-bold text-lg text-white italic">Custom Tailoring Guarantee</h3>
                <p className="text-stone-400 text-xs font-light leading-relaxed">Bespoke sizing measurements for wedding parties, royal celebrations, and diaspora orders.</p>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* Category & Shop Routing */}
      {['products', 'women', 'men', 'kids', 'wedding'].includes(currentPage) && (
        <ProductsPage
          products={products}
          onAddToCart={(p) => handleAddToCart(p)}
          onToggleWishlist={toggleWishlist}
          wishlist={wishlist}
          onSelectProduct={(p) => setSelectedProduct(p)}
          initialCategory={getPageCategory(currentPage)}
        />
      )}

      {/* Wishlist Page */}
      {currentPage === 'wishlist' && (
        <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-serif font-bold text-[#C9A227] mb-8">My Saved Wishlist ({wishlist.length})</h1>
          {wishlist.length === 0 ? (
            <div className="text-center py-20 bg-stone-900/40 rounded-2xl border border-stone-800 space-y-3">
              <Heart className="w-12 h-12 text-stone-700 mx-auto" />
              <p className="text-stone-400 text-sm font-serif">You haven't added any products to your wishlist yet.</p>
              <button
                onClick={() => setCurrentPage('products')}
                className="text-xs uppercase font-bold text-[#C9A227] hover:underline"
              >
                Explore Collections
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products
                .filter((p) => wishlist.includes(p.id))
                .map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={(p) => handleAddToCart(p)}
                    onToggleWishlist={toggleWishlist}
                    isWishlisted={true}
                    onSelectProduct={(p) => setSelectedProduct(p)}
                  />
                ))}
            </div>
          )}
        </div>
      )}

      {/* Static & Portal Pages */}
      {currentPage === 'about' && <AboutPage />}
      {currentPage === 'contact' && <ContactPage />}
      {currentPage === 'support' && <CustomerSupport />}
      {currentPage === 'vendor' && (
        <VendorPortal onAddSubmission={handleAddSubmission} />
      )}
      {currentPage === 'login' && (
        <div className="relative">
          <Background3DShowcase />
          <LampLoginForm onLoginSuccess={() => setCurrentPage('admin')} />
        </div>
      )}
      {currentPage === 'admin' && (
        <AdminDashboard
          products={products}
          submissions={vendorSubmissions}
          onApproveSubmission={handleApproveSubmission}
          onRejectSubmission={handleRejectSubmission}
          onDeleteProduct={handleDeleteProduct}
          onAddRealProduct={handleAddProduct}
        />
      )}

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
      />

      {/* Step-by-Step Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cart}
        subtotal={cartSubtotal}
        onOrderSuccess={() => setCart([])}
      />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(product, size, color, qty) => handleAddToCart(product, size, color, qty)}
        onToggleWishlist={toggleWishlist}
        isWishlisted={selectedProduct ? wishlist.includes(selectedProduct.id) : false}
      />

      {/* Live Assistant Floating Chat */}
      <LiveChatWidget />

      {/* Global Luxury Editorial Footer */}
      <Footer onNavigate={(page) => setCurrentPage(page)} />
    </div>
  );
}

export default App;
