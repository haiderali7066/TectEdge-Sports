'use client'

import { FaWhatsapp } from 'react-icons/fa'
import { COMPANY } from '@/lib/constants'

export default function WhatsAppButton() {
  const phoneNumber = COMPANY.whatsapp.replace(/\D/g, '')
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=Hi%20Tectedge%20Sports,%20I%20would%20like%20to%20ask%20about%20a%20product.`

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-5 z-40 flex size-14 items-center justify-center rounded-full bg-whatsapp text-background shadow-lg transition-transform hover:scale-105 md:bottom-8 md:left-8 md:size-16"
      aria-label="Contact us on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <FaWhatsapp size={30} aria-hidden="true" />
    </a>
  );
}
