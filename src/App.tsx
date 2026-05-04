/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Sustainability from './components/Sustainability';
import Footer from './components/Footer';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen bg-pepsi-black selection:bg-pepsi-bright selection:text-white">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-pepsi-bright z-[60] origin-left"
        style={{ scaleX }}
      />
      
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Ad Banner - Short & Impactful */}
        <div className="py-12 bg-pepsi-blue relative overflow-hidden">
          <div className="flex gap-12 animate-marquee whitespace-nowrap font-display font-black text-4xl italic tracking-tighter opacity-20 uppercase">
             {Array(10).fill("PEPSI — LIVE FOR NOW — CHOOSE YOUR VIBE — REFRESH YOUR WORLD —").map((t, i) => (
               <span key={i}>{t}</span>
             ))}
          </div>
        </div>

        <ProductGrid />
        
        <Sustainability />

        {/* Global Shop Locator CTA */}
        <section id="shop" className="py-32 px-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-7xl mx-auto rounded-[3rem] liquid-gradient p-12 md:p-24 text-center relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
            <div className="relative z-10">
              <h2 className="text-5xl md:text-8xl font-display font-black tracking-tighter uppercase italic mb-8 mb-12">
                Find Your <br/> <span className="text-white">Nearest Refresh</span>
              </h2>
              <p className="text-xl md:text-2xl font-medium mb-12 max-w-2xl mx-auto text-white/80">
                Ready to dive in? Use our store locator to find Pepsi products near you. 
                From stadiums to your local store.
              </p>
              <button className="bg-black text-white px-12 py-5 rounded-full font-black uppercase tracking-tighter hover:bg-zinc-900 transition-all hover:scale-110 active:scale-95 shadow-2xl">
                Open Store Locator
              </button>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />

      {/* Global CSS for Marquee - usually I'd put this in index.css but I'll add it to a style tag or index.css next if needed */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
}
