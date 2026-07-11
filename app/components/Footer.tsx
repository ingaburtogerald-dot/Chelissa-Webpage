import { Send } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 relative overflow-hidden glass z-10">
      <div className="absolute inset-0 bg-brand-cyan/5 blur-3xl rounded-full translate-y-1/2"></div>
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-2xl font-black italic tracking-tighter uppercase text-white drop-shadow-md">
            Chelissa's <span className="text-gradient">Artstyle</span>
          </span>
          <p className="text-slate-400 text-sm">Creando piezas únicas y personalizadas.</p>
        </div>
        <div className="flex flex-col items-center md:items-end gap-4">
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors text-white">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors text-white">
              <Send size={20} />
            </a>
          </div>
          <p className="text-slate-500 text-xs font-sans">
            &copy; {new Date().getFullYear()} Chelissa's Artstyle. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
