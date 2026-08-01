import React from 'react';
import { Award, ShieldCheck, Heart, Sparkles, MapPin } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-28 pb-20 bg-[#0F0F0F] text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 text-[#C9A227] uppercase text-xs font-mono tracking-widest px-3 py-1 rounded-full border border-[#C9A227]/30 bg-[#C9A227]/10 mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Shiro Meda Heritage
          </span>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white mb-6 leading-tight">
            Preserving 3,000 Years of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C9A227] via-amber-200 to-[#C9A227]">
              Ethiopian Craftsmanship
            </span>
          </h1>
          <p className="text-stone-300 text-sm leading-relaxed">
            At Helen Traditional Cloth Shop, located at the heart of Addis Ababa’s famous Shiro Meda weaver district, we craft royal Habesha garments using traditional handlooms, pure Ethiopian cotton, and gold zari embroidery.
          </p>
        </div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#C9A227]/30 shadow-2xl relative">
            <img
              src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1200&q=80"
              alt="Artisan weaving Shemma"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
            <div className="absolute bottom-4 left-4 right-4 p-4 bg-black/70 backdrop-blur-md rounded-xl border border-stone-800 text-xs">
              <span className="text-[#C9A227] font-bold block">Shiro Meda Master Weavers</span>
              <span className="text-stone-300">Hand-spinning Shemma cotton thread on wooden spindles.</span>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-serif font-bold text-white">The Art of the Shemma & Tibeb</h2>
            <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
              Every dress in our collection begins with raw organic Ethiopian cotton spun into fine yarn (Shemma). Our master weavers then spending up to three weeks constructing complex geometric woven borders (Tibeb) using ancient loom techniques passed down across generations.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-[#C9A227]/10 rounded-lg text-[#C9A227] mt-1">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-white">Grade-A Natural Ethiopian Cotton</h4>
                  <p className="text-stone-400 text-xs">Soft, breathable, and woven for lifetime durability.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-[#C9A227]/10 rounded-lg text-[#C9A227] mt-1">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-white">Ethical Artisan Support</h4>
                  <p className="text-stone-400 text-xs">Directly empowering over 40 weaver families in Shiro Meda.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-[#C9A227]/10 rounded-lg text-[#C9A227] mt-1">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-white">Custom Wedding & Ceremonial Tailoring</h4>
                  <p className="text-stone-400 text-xs">Personalized measurements for bridal parties and diaspora clients worldwide.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
