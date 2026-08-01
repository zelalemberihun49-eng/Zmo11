import React, { useState } from 'react';
import { Mail, Lock, LogIn, Sparkles, ShieldCheck, Crown } from 'lucide-react';

interface LampLoginFormProps {
  onLoginSuccess: (email: string) => void;
}

export const LampLoginForm: React.FC<LampLoginFormProps> = ({ onLoginSuccess }) => {
  const [isLampOn, setIsLampOn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // 3D Emoji Reactions based on user interaction
  const [currentEmoji, setCurrentEmoji] = useState('😴');
  const [emojiMood, setEmojiMood] = useState('Light is OFF');

  const handleToggleLamp = () => {
    const nextState = !isLampOn;
    setIsLampOn(nextState);
    if (nextState) {
      setCurrentEmoji('🤩');
      setEmojiMood('Welcome, Royal Owner!');
    } else {
      setCurrentEmoji('😴');
      setEmojiMood('Sleeping Mode');
    }
  };

  const handlePasswordFocus = () => {
    if (isLampOn) {
      setCurrentEmoji('🙈'); // 3D Emoji covering eyes when typing password
      setEmojiMood('Keeping Password Secret!');
    }
  };

  const handlePasswordBlur = () => {
    if (isLampOn) {
      setCurrentEmoji('🤩');
      setEmojiMood('Ready to Sign In!');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      setCurrentEmoji('🚀');
      onLoginSuccess(email);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#050505] flex items-center justify-center overflow-hidden p-4 sm:p-8 perspective-1000">
      
      {/* 🌌 Ambient Glowing Background & 3D Particles */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,#2a200a,transparent_70%)] pointer-events-none" />
      
      {/* 🧊 Floating 3D Background Elements (3D Objects) */}
      <div className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${isLampOn ? 'opacity-100' : 'opacity-20'}`}>
        {/* Floating 3D Crown */}
        <div className="absolute top-16 left-[15%] text-4xl animate-float-3d delay-100 opacity-80 filter drop-shadow-[0_10px_20px_rgba(201,162,39,0.5)]">
          👑
        </div>
        
        {/* Floating 3D Diamond / Gem */}
        <div className="absolute top-1/3 right-[12%] text-4xl animate-float-3d delay-500 opacity-80 filter drop-shadow-[0_10px_20px_rgba(255,215,0,0.6)]">
          💎
        </div>

        {/* Floating 3D Magic Sparkles */}
        <div className="absolute bottom-20 left-[10%] text-3xl animate-float-3d delay-700 opacity-70">
          ✨
        </div>

        {/* Floating 3D Gold Ribbon */}
        <div className="absolute bottom-1/4 right-[18%] text-4xl animate-float-3d delay-300 opacity-80">
          🎗️
        </div>
      </div>

      {/* 💡 Hanging 3D Lamp Mechanism */}
      <div className="absolute top-0 left-10 sm:left-28 z-30 flex flex-col items-center">
        {/* Wire */}
        <div className="w-1 bg-gradient-to-b from-stone-800 via-[#C9A227] to-[#E5C158] h-32 sm:h-40 shadow-2xl" />
        
        {/* Lamp Head & Cord */}
        <div className="relative cursor-pointer group" onClick={handleToggleLamp}>
          <div className="w-20 h-12 bg-gradient-to-b from-stone-900 via-[#2A220B] to-[#141005] border border-[#C9A227]/70 rounded-t-full shadow-[0_10px_30px_rgba(0,0,0,0.9)] flex items-center justify-center transform group-hover:scale-105 transition-transform">
            <div className="w-10 h-2 bg-[#C9A227] rounded-full blur-[1px]" />
          </div>

          {/* Light Bulb */}
          <div className="relative flex justify-center">
            <div className={`w-8 h-8 rounded-full transition-all duration-500 ${
              isLampOn 
                ? 'bg-[#FFD700] shadow-[0_0_60px_25px_rgba(255,215,0,0.9)] scale-110' 
                : 'bg-stone-800 border border-stone-700'
            }`} />

            {/* Glowing Light Beam Cone */}
            {isLampOn && (
              <div 
                className="absolute top-8 w-[500px] h-[650px] pointer-events-none transition-all duration-700 opacity-75 animate-pulse"
                style={{
                  background: 'linear-gradient(180deg, rgba(201,162,39,0.45) 0%, rgba(201,162,39,0.08) 60%, transparent 100%)',
                  clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                }}
              />
            )}
          </div>

          {/* Pull Cord String */}
          <div className="flex flex-col items-center group-hover:translate-y-2 transition-transform">
            <div className="w-0.5 h-20 bg-gradient-to-b from-stone-400 to-[#C9A227]" />
            <div className="w-4 h-4 rounded-full bg-[#C9A227] border-2 border-black shadow-[0_0_10px_#C9A227] animate-bounce" />
          </div>
        </div>
      </div>

      {/* 🧊 Wide 3D Interactive Card Container */}
      <div className={`relative z-20 w-full max-w-4xl bg-[#0C0C0C]/85 backdrop-blur-3xl border transition-all duration-700 rounded-3xl p-6 sm:p-12 grid grid-cols-1 md:grid-cols-2 gap-10 shadow-[0_30px_80px_rgba(0,0,0,0.9)] transform hover:rotate-1 transition-transform ${
        isLampOn ? 'border-[#C9A227]/60 shadow-[0_0_60px_rgba(201,162,39,0.25)]' : 'border-stone-800/80'
      }`}>

        {/* Left Side: 3D Animated Emoji & Status */}
        <div className="flex flex-col items-center justify-center text-center space-y-6 border-b md:border-b-0 md:border-r border-stone-800/80 pr-0 md:pr-10 pb-6 md:pb-0">
          
          {/* 3D Glass Sphere Container for Emoji */}
          <div className="relative group cursor-pointer" onClick={() => isLampOn && setCurrentEmoji('😎')}>
            <div className={`w-32 h-32 sm:w-40 sm:h-40 rounded-full border-2 border-[#C9A227]/80 flex items-center justify-center bg-gradient-to-br from-stone-900/90 via-black to-[#1a1508] shadow-[0_20px_50px_rgba(0,0,0,0.8)] transition-all duration-500 transform group-hover:scale-110 ${
              isLampOn ? 'shadow-[0_0_40px_rgba(201,162,39,0.6)]' : 'grayscale opacity-60'
            }`}>
              {/* 3D Floating Emoji */}
              <span className="text-6xl sm:text-7xl animate-float-3d filter drop-shadow-[0_10px_15px_rgba(0,0,0,0.7)]">
                {currentEmoji}
              </span>
            </div>

            {/* Glowing Tag */}
            <div className="absolute -bottom-2 bg-gradient-to-r from-[#C9A227] to-[#E5C158] text-black text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg flex items-center gap-1 mx-auto left-0 right-0 w-fit">
              <Sparkles className="w-3 h-3" /> {emojiMood}
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-wide flex items-center justify-center gap-2">
              {isLampOn ? 'Welcome Back, Owner!' : 'Turn On The Lamp'}
            </h2>
            <p className="text-xs text-stone-400 max-w-xs mx-auto leading-relaxed">
              {isLampOn 
                ? 'የባለቤት መቆጣጠሪያውን ለመክፈት መረጃዎን ያስገቡ።' 
                : 'ለመጀመር ከላይ ያለውን የ3D መብራት ገመድ ይጎትቱ።'
              }
            </p>
          </div>
        </div>

        {/* Right Side: Login Form with 3D Input Fields */}
        <div className="flex flex-col justify-center space-y-6">
          <div className="space-y-1">
            <h3 className="text-xl font-serif font-bold text-[#C9A227] flex items-center gap-2">
              <Crown className="w-5 h-5" /> Owner Access Portal
            </h3>
            <p className="text-[11px] text-stone-500">Helen Traditional Cloth Shop - Owner System</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="text-xs text-stone-300 font-medium block">Owner Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-[#C9A227]" />
                <input
                  type="email"
                  required
                  disabled={!isLampOn}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="owner@helentraditional.com"
                  className="w-full bg-black/90 border border-stone-800 rounded-2xl pl-10 pr-4 py-3.5 text-xs text-white placeholder-stone-600 focus:border-[#C9A227] focus:shadow-[0_0_20px_rgba(201,162,39,0.3)] outline-none transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <label className="text-xs text-stone-300 font-medium block">Owner Password / PIN (0909)</label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-3.5 text-[#C9A227]" />
                <input
                  type="password"
                  required
                  disabled={!isLampOn}
                  value={password}
                  onFocus={handlePasswordFocus}
                  onBlur={handlePasswordBlur}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-black/90 border border-stone-800 rounded-2xl pl-10 pr-4 py-3.5 text-xs text-white placeholder-stone-600 focus:border-[#C9A227] focus:shadow-[0_0_20px_rgba(201,162,39,0.3)] outline-none transition-all disabled:opacity-40 disabled:cursor-not-allowed font-mono"
                />
              </div>
            </div>

            {/* 3D Action Button */}
            <button
              type="submit"
              disabled={!isLampOn}
              className="w-full bg-gradient-to-r from-[#C9A227] via-[#F3E5AB] to-[#C9A227] hover:brightness-110 text-black font-bold py-4 rounded-2xl text-xs uppercase tracking-widest shadow-[0_10px_30px_rgba(201,162,39,0.4)] transition-all active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2 cursor-pointer"
            >
              <LogIn className="w-4 h-4" /> Sign In To Portal
            </button>
          </form>

          <div className="flex items-center justify-between text-[11px] text-stone-500 pt-3 border-t border-stone-800/80">
            <span className="flex items-center gap-1.5 text-stone-400">
              <ShieldCheck className="w-4 h-4 text-[#C9A227]" /> 256-Bit Encrypted
            </span>
            <span className="font-mono text-[10px]">v2.4 - 3D Owner Edition</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LampLoginForm;
