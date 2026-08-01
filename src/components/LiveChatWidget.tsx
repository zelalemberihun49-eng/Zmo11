import React, { useState } from 'react';
import { MessageCircle, Send } from 'lucide-react';

export const LiveChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: '1',
      sender: 'bot',
      text: 'ሰላም! እንዴት ልረዳዎት እችላለሁ? ስለ ባህል አልባሳቱ ወይም በልክ ስለሚሰፉት ጥያቄ ካለዎት ይጻፉልኝ።',
    },
  ]);
  const [inputText, setInputText] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg = { id: Date.now().toString(), sender: 'user', text: inputText };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    setTimeout(() => {
      const replyMsg = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: 'እናመሰግናለን! ጥያቄዎ ደርሶናል። የHelen Traditional አስተናጋጅ በቅርቡ በስልክ/በቴሌግራም ያናግርዎታል።',
      };
      setMessages((prev) => [...prev, replyMsg]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-[#C9A227] text-black p-4 rounded-full shadow-2xl flex items-center justify-center animated-btn animate-gold-pulse cursor-pointer hover:bg-[#b08d20]"
          aria-label="Open Live Chat"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      ) : (
        <div className="bg-[#0F0F0F] border border-[#C9A227]/40 w-80 sm:w-88 rounded-2xl shadow-2xl overflow-hidden animate-slide-up">
          <div className="bg-[#C9A227] text-black p-3.5 flex justify-between items-center font-bold text-xs">
            <span className="flex items-center gap-1.5 font-serif">
              <MessageCircle className="w-4 h-4" /> Helen Live Assistant
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="w-6 h-6 rounded-full bg-black/20 hover:bg-black/40 flex items-center justify-center font-bold cursor-pointer"
            >
              ✕
            </button>
          </div>
          <div className="p-4 h-56 overflow-y-auto text-xs text-stone-300 space-y-3 font-sans">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`p-2.5 rounded-xl border text-xs max-w-[85%] ${
                  msg.sender === 'user'
                    ? 'bg-[#C9A227]/20 border-[#C9A227]/40 text-white ml-auto'
                    : 'bg-stone-900 border-stone-800 text-stone-200'
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>
          <form onSubmit={handleSendMessage} className="p-2 border-t border-stone-800 flex gap-1.5 bg-black">
            <input
              type="text"
              placeholder="ጥያቄዎን ይጻፉ..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="w-full bg-stone-900 text-xs p-2.5 text-white outline-none rounded-lg border border-stone-800 focus:border-[#C9A227]"
            />
            <button
              type="submit"
              className="bg-[#C9A227] text-black p-2.5 rounded-lg font-bold flex items-center justify-center hover:bg-[#b08d20] cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
