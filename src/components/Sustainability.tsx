import { motion } from 'motion/react';
import { Leaf, Droplets, Recycle } from 'lucide-react';

const initiatives = [
  {
    icon: <Recycle className="w-8 h-8 text-green-400" />,
    title: "Eco-Packaging",
    desc: "100% recyclable bottles by 2030. We are reinventing how we package the refresh you love."
  },
  {
    icon: <Droplets className="w-8 h-8 text-blue-400" />,
    title: "Water Positive",
    desc: "Replenishing more water than we use in high-risk areas through sustainable watershed management."
  },
  {
    icon: <Leaf className="w-8 h-8 text-emerald-500" />,
    title: "PepsiCo Positive",
    desc: "A strategic end-to-end transformation that puts sustainability at the center of how we create value."
  }
];

export default function Sustainability() {
  return (
    <section id="sustainability" className="py-32 px-6 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-green-400 font-black tracking-widest uppercase text-sm mb-4 block">Our Impact</span>
            <h2 className="text-5xl md:text-7xl font-display font-black tracking-tighter uppercase italic mb-8">
              Driving <br/> <span className="text-white drop-shadow-[0_0_15px_rgba(74,222,128,0.3)]">Positive Change</span>
            </h2>
            <p className="text-zinc-400 text-lg mb-12 max-w-xl">
              PepsiCo Positive (pep+) is how we'll transform our business to thrive within planetary boundaries and inspire positive change for the planet and people.
            </p>
            
            <div className="space-y-8">
              {initiatives.map((item, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <div className="mt-1 p-3 bg-white/5 rounded-xl border border-white/10">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                    <p className="text-zinc-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square rounded-[4rem] overflow-hidden group"
          >
            <img 
              src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1000&auto=format&fit=crop" 
              alt="Sustainability" 
              className="w-full h-full object-cover grayscale brightness-50 contrast-125 group-hover:grayscale-0 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-pepsi-blue/20 mix-blend-overlay" />
            <div className="absolute bottom-12 left-12 right-12 p-8 bg-black/40 backdrop-blur-md border border-white/10 rounded-3xl">
              <p className="text-2xl font-display font-black tracking-tight italic uppercase">
                "Our goal is a circular world where we never stop refreshing."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
