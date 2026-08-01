import React, { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

// በጀርባ የሚቀያየሩ የ 3D አልባሳት መረጃዎች
const CULTURAL_ITEMS_3D = [
  {
    id: 1,
    title: "የንግሥት የሀበሻ ቀሚስ",
    subtitle: "Royal Habesha Kemis",
    icon: "👗",
    glowColor: "rgba(201, 162, 39, 0.3)",
    tag: "Women Luxury"
  },
  {
    id: 2,
    title: "የጎንደር ባህላዊ ሱፍ",
    subtitle: "Gondar Royal Suit",
    icon: "👔",
    glowColor: "rgba(212, 175, 55, 0.3)",
    tag: "Men Collection"
  },
  {
    id: 3,
    title: "የወርቅ ጥልፍ ካባ",
    subtitle: "Golden Embroidered Kaba",
    icon: "🥻",
    glowColor: "rgba(255, 215, 0, 0.35)",
    tag: "Bridal Special"
  },
  {
    id: 4,
    title: "የህፃናት የባህል ልብስ",
    subtitle: "Kids Gondar Suit",
    icon: "👕",
    glowColor: "rgba(238, 186, 43, 0.25)",
    tag: "Kids Collection"
  }
];

interface Background3DProps {
  isFocusMode?: boolean; // ተጠቃሚው ፎርም ሲፅፍ ወይም ካርድ ሲነካ Background እንዲደበዝዝ ማድረጊያ
}

export const Background3DShowcase: React.FC<Background3DProps> = ({ isFocusMode = false }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // በየ 5 ሰከንዱ አልባሳቱ በራስ-ሰር እንዲቀያየሩ (Auto Change)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % CULTURAL_ITEMS_3D.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const activeItem = CULTURAL_ITEMS_3D[currentIndex];

  return (
    <div className={`fixed inset-0 pointer-events-none z-0 overflow-hidden transition-all duration-700 ${
      isFocusMode ? 'opacity-20 blur-md scale-95' : 'opacity-60 blur-0 scale-100'
    }`}>
      
      {/* 🌌 Ambient Gold/Dark Background Mesh */}
      <div 
        className="absolute inset-0 transition-all duration-1000"
        style={{
          background: `radial-gradient(circle at 70% 30%, ${activeItem.glowColor}, transparent 60%), radial-gradient(circle at 20% 80%, rgba(15,15,15,0.95), #050505)`,
        }}
      />

      {/* 🧊 3D Rotating Main Cloth Container (በስተቀኝ በኩል የሚሽከረከር) */}
      <div className="absolute right-5 sm:right-20 top-1/2 -translate-y-1/2 flex flex-col items-center">
        
        {/* 3D Floating Glass Ring */}
        <div className="relative w-64 h-64 sm:w-96 sm:h-96 flex items-center justify-center">
          
          {/* Rotating Outer Gold Ring */}
          <div className="absolute inset-0 border-2 border-dashed border-[#C9A227]/40 rounded-full animate-spin-slow" />
          <div className="absolute inset-4 border border-[#C9A227]/20 rounded-full animate-reverse-spin" />

          {/* 3D Center Glass Pedestal */}
          <div className="w-48 h-48 sm:w-72 sm:h-72 rounded-full bg-gradient-to-b from-[#1F190A]/80 via-black/90 to-stone-950/90 border border-[#C9A227]/50 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.9)] flex flex-col items-center justify-center p-6 text-center transform hover:rotate-6 transition-all duration-700 group pointer-events-auto cursor-pointer">
            
            {/* 3D Animated Clothes Emoji/Icon */}
            <div className="text-7xl sm:text-9xl animate-3d-rotate filter drop-shadow-[0_15px_25px_rgba(201,162,39,0.5)]">
              {activeItem.icon}
            </div>

            {/* Glowing Tag */}
            <div className="mt-3 bg-gradient-to-r from-[#C9A227] to-[#E5C158] text-black text-[10px] font-bold px-3 py-0.5 rounded-full uppercase tracking-wider shadow-lg flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> {activeItem.tag}
            </div>
          </div>

          {/* Floating 3D Sparkles Around Cloth */}
          <div className="absolute -top-4 left-1/4 text-2xl animate-float-3d">✨</div>
          <div className="absolute bottom-10 right-0 text-3xl animate-float-3d delay-500">💎</div>
          <div className="absolute top-1/2 -left-6 text-2xl animate-float-3d delay-700">👑</div>
        </div>

        {/* 3D Cloth Description Indicator */}
        <div className="mt-6 text-center space-y-1 bg-black/60 border border-stone-800/80 backdrop-blur-md px-5 py-2.5 rounded-2xl">
          <h4 className="text-sm font-serif font-bold text-[#C9A227] flex items-center gap-2 justify-center">
            {activeItem.title}
          </h4>
          <p className="text-[11px] text-stone-400 font-mono">{activeItem.subtitle}</p>
        </div>

      </div>

      {/* 🧊 Left Side Decorative 3D Floating Elements */}
      <div className="absolute left-10 top-1/4 hidden lg:flex flex-col gap-6 pointer-events-auto">
        {CULTURAL_ITEMS_3D.map((item, idx) => (
          <div 
            key={item.id}
            onClick={() => setCurrentIndex(idx)}
            className={`cursor-pointer p-3 rounded-2xl border transition-all duration-500 backdrop-blur-md flex items-center gap-3 ${
              currentIndex === idx 
                ? 'bg-[#C9A227]/20 border-[#C9A227] translate-x-3 shadow-[0_0_20px_rgba(201,162,39,0.3)]' 
                : 'bg-black/40 border-stone-800/60 opacity-50 hover:opacity-100'
            }`}
          >
            <span className="text-2xl">{item.icon}</span>
            <div>
              <p className="text-xs font-bold text-white">{item.title}</p>
              <p className="text-[10px] text-stone-400">{item.tag}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Background3DShowcase;
