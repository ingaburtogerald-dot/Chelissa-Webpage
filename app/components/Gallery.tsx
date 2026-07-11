import { motion } from 'framer-motion';

const images = [
  "/images/WhatsApp Image 2026-07-11 at 2.41.36 PM.jpeg",
  "/images/WhatsApp Image 2026-07-11 at 2.43.10 PM.jpeg",
  "/images/WhatsApp Image 2026-07-11 at 2.44.27 PM.jpeg",
  "/images/WhatsApp Image 2026-07-11 at 2.47.22 PM.jpeg",
  "/images/EFWSedfswedfwef.jpeg",
  "/images/FSDFSDFWSEFWEFWE.jpeg",
  "/images/SDFASDFSDFSD.jpeg",
  "/images/WFEWFDWEFWE.jpeg",
  "/images/2222222qwedasdfASD.jpeg",
  "/images/SQEDWQEFWEFWE.jpeg",
];

export function Gallery() {
  return (
    <section id="portafolio" className="py-24 overflow-hidden relative">
      <div className="text-center mb-16 px-4">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Nuestro <span className="text-gradient">Portafolio</span></h2>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">Inspírate con algunos de nuestros trabajos recientes. Cada pieza está hecha con dedicación y detalle.</p>
      </div>

      <div className="relative w-full flex overflow-x-hidden group">
        {/* Gradients for smooth fade on edges */}
        <div className="absolute top-0 left-0 w-16 md:w-64 h-full bg-gradient-to-r from-slate-900 to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-16 md:w-64 h-full bg-gradient-to-l from-slate-900 to-transparent z-10 pointer-events-none" />
        
        <motion.div 
          className="flex gap-6 px-4 min-w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ 
            ease: "linear",
            duration: 40,
            repeat: Infinity,
          }}
        >
          {/* We render the images twice to ensure a seamless loop */}
          {[...images, ...images].map((img, i) => (
            <div key={i} className="w-[280px] md:w-[400px] h-[350px] md:h-[500px] rounded-3xl overflow-hidden glass p-2 flex-shrink-0 relative group/item cursor-pointer">
              <div 
                className="w-full h-full rounded-2xl bg-cover bg-center transition-transform duration-700 group-hover/item:scale-110"
                style={{ backgroundImage: `url('${img}')` }}
              />
              <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover/item:opacity-100 transition-opacity duration-300 rounded-3xl flex items-center justify-center">
                <span className="px-6 py-2 bg-white/10 backdrop-blur-md rounded-full text-white font-medium border border-white/20 shadow-xl translate-y-4 group-hover/item:translate-y-0 transition-transform duration-300">
                  Ver Detalles
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
