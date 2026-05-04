import { motion } from 'motion/react';

const products = [
  {
    id: 'original',
    name: 'Pepsi Original',
    desc: 'The timeless classic that started it all.',
    color: '#005CB9',
    img: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'zero',
    name: 'Zero Sugar',
    desc: 'Maximum taste, zero compromise.',
    color: '#000000',
    img: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'cherry',
    name: 'Wild Cherry',
    desc: 'A bold twist with a burst of flavor.',
    color: '#D10024',
    img: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?q=80&w=800&auto=format&fit=crop'
  }
];

export default function ProductGrid() {
  return (
    <section id="products" className="py-32 px-6 bg-pepsi-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <span className="text-pepsi-bright font-black tracking-widest uppercase text-sm mb-4 block">Our Collection</span>
            <h2 className="text-5xl md:text-8xl font-display font-black tracking-tighter uppercase italic">
              Choose Your <br/> <span className="text-pepsi-bright">Vibe</span>
            </h2>
          </div>
          <p className="max-w-md text-pepsi-silver/60 font-medium">
            From the original blue classic to the sleek black zero, find the perfect companion for your next moment.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden mb-8 bg-zinc-900 border border-white/5">
                <motion.img 
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  src={product.img} 
                  alt={product.name} 
                  className="w-full h-full object-cover brightness-75 group-hover:brightness-100 transition-all"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                
                <div className="absolute bottom-8 left-8">
                   <div style={{ backgroundColor: product.color }} className="w-12 h-2 rounded-full mb-4" />
                   <h3 className="text-4xl font-display font-black tracking-tighter uppercase italic">{product.name}</h3>
                </div>
              </div>
              
              <div className="flex justify-between items-start">
                <p className="text-pepsi-silver/80 font-medium max-w-[200px]">{product.desc}</p>
                <button className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                  +
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Decorative Text */}
      <h2 className="absolute -bottom-20 left-0 text-[20rem] font-black text-white/[0.02] whitespace-nowrap pointer-events-none select-none italic tracking-tighter uppercase">
        REFRESH REFRESH REFRESH
      </h2>
    </section>
  );
}
