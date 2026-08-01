import React, { useState, useEffect } from 'react';
import { ShoppingBag, Heart, Menu, X, MapPin, Phone, Search, Store } from 'lucide-react';
import { CurrencySwitcher } from './CurrencySwitcher';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onNavigate: (page: string) => void;
  currentPage: string;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onNavigate,
  currentPage,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', page: 'home' },
    { name: 'Shop All', page: 'products' },
    { name: 'Women Kemis', page: 'women' },
    { name: 'Men Collection', page: 'men' },
    { name: 'Bridal & Kaba', page: 'wedding' },
    { name: 'Sell Garments', page: 'vendor' },
    { name: 'Our Heritage', page: 'about' },
    { name: 'Contact', page: 'contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Sleek Modern Top Bar */}
      <div className="bg-[#0A0A0A] text-stone-300 text-xs py-2 px-4 sm:px-6 lg:px-8 border-b border-[#C9A227]/20">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center gap-1.5 text-stone-300 font-sans tracking-wide text-xs">
              <MapPin className="w-3.5 h-3.5 text-[#C9A227]" /> 
              Shiro Meda Cultural Mall, Shop #98, Addis Ababa
            </span>
            <a href="tel:+251912172186" className="hidden md:flex items-center gap-1.5 hover:text-[#C9A227] transition-colors text-xs">
              <Phone className="w-3.5 h-3.5 text-[#C9A227]" /> +251 91 217 2186
            </a>
          </div>

          <div className="flex items-center space-x-4 sm:space-x-5">
            <CurrencySwitcher />
            <span className="text-stone-700">|</span>
            {/* Modern Vendor CTA */}
            <button
              onClick={() => onNavigate('vendor')}
              className="inline-flex items-center gap-1.5 text-[#C9A227] hover:text-white font-medium tracking-wider uppercase text-[11px] transition-colors"
            >
              <Store className="w-3.5 h-3.5" /> Sell on Helen
            </button>
            <span className="text-stone-700">|</span>
            <button
              onClick={() => onNavigate('admin')}
              className="text-stone-400 hover:text-[#C9A227] transition-colors text-[11px] font-mono"
            >
              Portal Login
            </button>
          </div>
        </div>
      </div>

      {/* Main Luxury Navigation */}
      <nav
        className={`transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0F0F0F]/95 backdrop-blur-md py-3 shadow-2xl border-b border-[#C9A227]/30'
            : 'bg-[#0F0F0F]/80 backdrop-blur-sm py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <div 
            onClick={() => onNavigate('home')} 
            className="cursor-pointer flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-full border border-[#C9A227] flex items-center justify-center bg-[#0F0F0F] group-hover:bg-[#C9A227] transition-all duration-300">
              <span className="text-[#C9A227] group-hover:text-black font-serif font-bold text-base tracking-widest">
                MO
              </span>
            </div>
            <div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-widest text-white block uppercase leading-none">
                Helen
              </span>
              <span className="text-[9px] tracking-[0.25em] text-[#C9A227] block mt-1 uppercase font-mono">
                Traditional Cloth
              </span>
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-7">
            {navLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => onNavigate(link.page)}
                className={`text-xs tracking-widest uppercase font-medium transition-colors relative py-1 ${
                  currentPage === link.page
                    ? 'text-[#C9A227]'
                    : 'text-stone-300 hover:text-[#C9A227]'
                }`}
              >
                {link.name}
                {currentPage === link.page && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C9A227] rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Action Icons */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => onNavigate('products')} 
              className="text-stone-300 hover:text-[#C9A227] transition-colors p-1"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            <button 
              onClick={() => onNavigate('wishlist')} 
              className="text-stone-300 hover:text-[#C9A227] transition-colors relative p-1"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#C9A227] text-black text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              onClick={onOpenCart}
              className="text-stone-300 hover:text-[#C9A227] transition-colors relative p-1"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#C9A227] text-black text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-white hover:text-[#C9A227] p-1"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0A0A0A] border-b border-[#C9A227]/20 px-6 py-6 space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => {
                  onNavigate(link.page);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left py-2 text-sm font-serif tracking-wider uppercase ${
                  currentPage === link.page ? 'text-[#C9A227]' : 'text-stone-200'
                }`}
              >
                {link.name}
              </button>
            ))}
            <div className="pt-4 border-t border-stone-800 flex justify-between items-center">
              <button
                onClick={() => {
                  onNavigate('vendor');
                  setMobileMenuOpen(false);
                }}
                className="text-[#C9A227] text-xs uppercase font-bold tracking-wider"
              >
                + Become a Merchant
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

