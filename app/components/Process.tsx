import { motion } from 'framer-motion';
import { MessageSquare, PenTool, Gift } from 'lucide-react';

const steps = [
  {
    icon: <MessageSquare size={32} className="text-brand-cyan" />,
    title: "1. Cuéntanos tu idea",
    desc: "Escríbenos por WhatsApp y dinos qué tienes en mente. Si tienes imágenes de referencia, ¡envíalas!"
  },
  {
    icon: <PenTool size={32} className="text-brand-magenta" />,
    title: "2. Diseñamos y estampamos",
    desc: "Nos encargamos de preparar el diseño perfecto y aplicamos la técnica de sublimación con máxima calidad."
  },
  {
    icon: <Gift size={32} className="text-brand-orange" />,
    title: "3. Recibe tu producto",
    desc: "Te entregamos una pieza única, lista para usar o regalar. ¡Prepárate para sorprender!"
  }
];

export function Process() {
  return (
    <section id="proceso" className="py-24 px-4 bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Cómo <span className="text-gradient">Funciona</span></h2>
          <p className="text-slate-400 text-lg">Tu idea hecha realidad en 3 simples pasos.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line for desktop */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-brand-cyan via-brand-magenta to-brand-orange opacity-20 z-0" />

          {steps.map((step, i) => (
            <motion.div
              key={i}
              className="relative z-10 flex flex-col items-center text-center glass p-8 rounded-3xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
            >
              <div className="w-24 h-24 rounded-full bg-slate-800 flex items-center justify-center mb-6 border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-slate-300 font-sans">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
