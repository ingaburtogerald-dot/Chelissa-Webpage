import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'py-4 glass border-b border-white/5 shadow-lg' : 'py-6 bg-transparent'}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2">
          <span className="text-xl md:text-2xl font-black italic tracking-tighter uppercase text-white drop-shadow-md">
            Chelissa's <span className="text-gradient">Artstyle</span>
          </span>
        </a>
        <div className="hidden md:flex gap-8 items-center">
          <a href="#servicios" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Servicios</a>
          <a href="#portafolio" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Portafolio</a>
          <a href="#proceso" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Proceso</a>
        </div>
        <a 
          href="https://wa.me/50376173970?text=Hola,%20me%20gustaría%20cotizar%20una%20idea%20personalizada" 
          target="_blank" 
          rel="noopener noreferrer"
          className="px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-medium backdrop-blur-md border border-white/10 transition-all duration-300"
        >
          Contactar
        </a>
      </div>
    </motion.nav>
  );
}
