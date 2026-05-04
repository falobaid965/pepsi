import { motion } from 'motion/react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/20 backdrop-blur-lg border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-10 h-10 rounded-full liquid-gradient flex items-center justify-center font-display font-bold text-xl italic tracking-tighter">
            P
          </div>
          <span className="font-display font-black text-2xl tracking-tighter uppercase italic">Pepsi</span>
        </motion.div>

        <div className="hidden md:flex items-center gap-8 text-sm font-semibold uppercase tracking-widest">
          {['Products', 'Campaigns', 'Sustainability', 'Shop'].map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="hover:text-pepsi-bright transition-colors"
            >
              {item}
            </motion.a>
          ))}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-pepsi-bright px-6 py-2 rounded-full text-white font-bold tracking-tight hover:shadow-[0_0_20px_rgba(0,101,255,0.4)] transition-all flex items-center gap-2"
          >
            BUY NOW <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-pepsi-black p-6 flex flex-col gap-4 border-b border-white/10"
        >
          {['Products', 'Campaigns', 'Sustainability', 'Shop'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-xl font-bold uppercase tracking-tighter" onClick={() => setIsOpen(false)}>
              {item}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
