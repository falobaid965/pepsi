import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Splash */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1629203851122-3726ecdf080e?q=80&w=2000&auto=format&fit=crop" 
          alt="Soda Splash" 
          className="w-full h-full object-cover brightness-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pepsi-black/20 to-pepsi-black" />
      </motion.div>

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          <span className="inline-block px-4 py-1 bg-pepsi-red text-xs font-black tracking-[0.3em] uppercase mb-6 rounded-sm">
            Thirsty for More
          </span>
          <h1 className="text-7xl md:text-[10rem] font-display font-black leading-[0.8] tracking-tighter uppercase italic flex flex-col">
            <span className="text-white">REFRESH</span>
            <span className="text-pepsi-bright text-stroke drop-shadow-2xl">YOUR WORLD</span>
          </h1>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-lg md:text-2xl font-medium max-w-2xl mx-auto text-pepsi-silver/80 mb-12"
        >
          Dynamic taste. Unstoppable energy. Dive into the world of Pepsi and experience the ultimate fizz.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap justify-center gap-6"
        >
          <button className="bg-white text-pepsi-blue px-10 py-4 rounded-full font-black uppercase tracking-tighter hover:bg-pepsi-silver transition-all hover:scale-105 active:scale-95 shadow-xl">
            Explore Flavors
          </button>
          <button className="border-2 border-white/20 backdrop-blur-md px-10 py-4 rounded-full font-black uppercase tracking-tighter hover:border-white transition-all hover:scale-105 active:scale-95">
            Watch Film
          </button>
        </motion.div>
      </div>

      {/* Floating Elements / Fizz */}
      <div className="absolute inset-0 pointer-events-none fizz-bg opacity-30" />
      
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-20 right-20 hidden lg:block w-32 h-32 opacity-20 border-4 border-pepsi-bright rounded-full"
      />
    </section>
  );
}
