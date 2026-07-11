import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export function WhatsAppButton() {
  const whatsappUrl = "https://wa.me/50376173970?text=Hola,%20me%20gustaría%20cotizar%20una%20idea%20personalizada";

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-16 h-16 bg-brand-cyan rounded-full shadow-[0_0_20px_rgba(6,182,212,0.5)] text-white hover:scale-110 transition-transform duration-300 group"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <MessageCircle size={32} />
      <span className="absolute -top-10 right-0 bg-white text-slate-900 px-3 py-1 rounded-lg text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg pointer-events-none">
        ¡Cotiza tu idea!
      </span>
      {/* Pulse effect */}
      <span className="absolute w-full h-full rounded-full bg-brand-cyan opacity-50 animate-ping" style={{ animationDuration: '2s' }}></span>
    </motion.a>
  );
}
