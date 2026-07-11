import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4">
      {/* Abstract Background Blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-cyan/20 rounded-full mix-blend-screen filter blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-magenta/20 rounded-full mix-blend-screen filter blur-[100px] animate-pulse" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-orange/20 rounded-full mix-blend-screen filter blur-[100px] animate-pulse" style={{ animationDelay: '4s' }} />

      <motion.div 
        className="z-10 text-center max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div 
          className="mb-8 flex justify-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {/* Text Logo */}
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white uppercase italic drop-shadow-lg">
            Chelissa's <span className="text-gradient">Artstyle</span>
          </h1>
        </motion.div>
        
        <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Llevamos tu imaginación a la <span className="text-gradient">realidad.</span>
        </h2>
        
        <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto font-sans leading-relaxed">
          Arte y sublimación premium. Tazas, prendas exclusivas, calcetines y regalos únicos que cuentan tu historia.
        </p>

        <motion.a
          href="https://wa.me/50376173970?text=Hola,%20me%20gustaría%20cotizar%20una%20idea%20personalizada"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block relative group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-brand-cyan via-brand-magenta to-brand-orange rounded-full blur opacity-75 group-hover:opacity-100 transition duration-200"></div>
          <button className="relative px-8 py-4 bg-slate-900 rounded-full font-bold text-white uppercase tracking-wider text-sm transition-all flex items-center gap-2">
            Cotiza tu idea ahora
          </button>
        </motion.a>
      </motion.div>
    </section>
  );
}
