import { Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-pepsi-black pt-32 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
             <div className="flex items-center gap-2 mb-8">
              <div className="w-12 h-12 rounded-full liquid-gradient flex items-center justify-center font-display font-bold text-2xl italic tracking-tighter">
                P
              </div>
              <span className="font-display font-black text-3xl tracking-tighter uppercase italic">Pepsi</span>
            </div>
            <p className="text-zinc-500 max-w-sm text-lg leading-relaxed">
              Stay connected with the latest news, events, and exclusive drops from the world of Pepsi.
            </p>
          </div>

          <div>
            <h5 className="font-bold uppercase tracking-widest text-xs mb-8 text-pepsi-bright">Company</h5>
            <ul className="space-y-4 text-zinc-400">
              <li><a href="#" className="hover:text-white">Contacts</a></li>
              <li><a href="#" className="hover:text-white">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Nutrition Info</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold uppercase tracking-widest text-xs mb-8 text-pepsi-bright">Join the Fizz</h5>
            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-pepsi-bright transition-all group">
                  <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-zinc-600 text-sm font-medium uppercase tracking-widest">
          <p>© 2026 PepsiCo, Inc. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#">EN</a>
            <a href="#">FR</a>
            <a href="#">ES</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
