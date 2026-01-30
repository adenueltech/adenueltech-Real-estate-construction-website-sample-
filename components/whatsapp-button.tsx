'use client';

import { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';

export function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 200);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWhatsApp = () => {
    const message =
      "Hi! I'm interested in your construction and real estate services.";
    const encodedMessage = encodeURIComponent(message);
    window.open(
      `https://wa.me/1234567890?text=${encodedMessage}`,
      '_blank'
    );
  };

  return (
    <button
      onClick={handleWhatsApp}
      className={`fixed bottom-6 right-6 z-40 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group ${
        isVisible ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
      }`}
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle size={24} />
      <span className="absolute right-16 bg-foreground text-white px-3 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm font-medium">
        Chat with us
      </span>
    </button>
  );
}
