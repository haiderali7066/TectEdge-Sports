'use client';

import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const phoneNumber = '+923111234567'; // Tectedge WhatsApp number
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=Hi%20Tectedge%20Sports,%20I%20would%20like%20to%20inquire%20about%20your%20products.`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-40 flex items-center justify-center w-16 h-16 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full shadow-lg animate-pulse-glow transition-all duration-300 hover:scale-110"
      aria-label="Contact us on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  );
}
