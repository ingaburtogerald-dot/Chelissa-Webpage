import { motion } from 'framer-motion';

const items = [
  {
    title: "Tazas Personalizadas",
    desc: "Despierta con tu diseño favorito cada mañana.",
    colSpan: "col-span-1 md:col-span-2",
    rowSpan: "row-span-1",
    img: "/images/WhatsApp Image 2026-07-11 at 2.47.23 PM.jpeg",
    gradient: "from-brand-cyan/80 to-transparent"
  },
  {
    title: "Textil Premium",
    desc: "Camisas y suéteres que hablan por ti.",
    colSpan: "col-span-1 md:col-span-1",
    rowSpan: "row-span-2",
    img: "/images/WhatsApp Image 2026-07-11 at 2.51.06 PM.jpeg",
    gradient: "from-brand-magenta/80 to-transparent"
  },
  {
    title: "Calcetines",
    desc: "Pisa fuerte y con estilo.",
    colSpan: "col-span-1",
    rowSpan: "row-span-1",
    img: "/images/2.jpeg",
    gradient: "from-brand-orange/80 to-transparent"
  },
  {
    title: "Regalos Únicos",
    desc: "Detalles que marcan la diferencia.",
    colSpan: "col-span-1 md:col-span-1",
    rowSpan: "row-span-1",
    img: "/images/AASDASD.jpeg",
    gradient: "from-brand-indigo/80 to-transparent"
  }
];

export function BentoGrid() {
  return (
    <section id="servicios" className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Nuestra <span className="text-gradient">Magia</span></h2>
        <p className="text-slate-400 text-lg">Descubre todo lo que podemos crear para ti.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
        {items.map((item, i) => (
          <motion.div
            key={i}
            className={`${item.colSpan} ${item.rowSpan} glass rounded-3xl overflow-hidden relative group cursor-pointer`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover="hover"
          >
            <motion.div 
              className="absolute inset-0 bg-cover bg-center z-0"
              style={{ backgroundImage: `url('${item.img}')` }}
              variants={{
                hover: { scale: 1.1 }
              }}
              transition={{ duration: 0.4 }}
            />
            <div className={`absolute inset-0 bg-gradient-to-t ${item.gradient} z-10 opacity-80`} />
            <div className="absolute inset-0 bg-slate-900/40 z-10 group-hover:bg-slate-900/20 transition-colors duration-300" />
            
            <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
              <motion.h3 
                className="text-2xl font-bold text-white mb-2"
                variants={{
                  hover: { y: -5 }
                }}
              >
                {item.title}
              </motion.h3>
              <motion.p 
                className="text-slate-200 font-sans"
                variants={{
                  hover: { opacity: 1, y: 0 }
                }}
                initial={{ opacity: 0.8, y: 0 }}
              >
                {item.desc}
              </motion.p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
