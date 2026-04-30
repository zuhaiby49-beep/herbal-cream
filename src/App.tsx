import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Leaf, Shield, Heart, ArrowRight, Instagram, Facebook, MessageCircle } from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-brand-cream/80 backdrop-blur-md border-b border-brand-forest/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 flex justify-between items-center relative">
        <div className="hidden lg:flex gap-10 text-[9px] uppercase tracking-[0.4em] font-black text-brand-forest/60">
          <a href="#" className="hover:text-brand-sage transition-colors">Home</a>
          <a href="#products" className="hover:text-brand-sage transition-colors">Products</a>
          <a href="#collections" className="hover:text-brand-sage transition-colors">Our Collection</a>
        </div>
        
        <div className="flex flex-col items-center cursor-pointer absolute left-1/2 -translate-x-1/2 group">
          <div className="flex items-center gap-2 mb-1">
             <Leaf className="w-5 h-5 text-brand-sage fill-brand-sage opacity-20" />
             <span className="text-xl md:text-2xl font-serif italic text-brand-forest tracking-tighter group-hover:scale-105 transition-transform duration-500 underline decoration-brand-sage/20 underline-offset-8">Humna Tahir</span>
          </div>
          <span className="text-[7px] uppercase tracking-[0.6em] text-brand-sage font-black opacity-60 group-hover:opacity-100 transition-opacity">Botanicals</span>
        </div>

        <div className="hidden lg:flex items-center gap-10 text-[9px] uppercase tracking-[0.4em] font-black text-brand-forest/60">
          <a href="#story" className="hover:text-brand-sage transition-colors">Our Story</a>
          <a href="#contact" className="hover:text-brand-sage transition-colors">Inquiries</a>
          <a href="#contact" className="bg-brand-forest text-brand-cream px-8 py-3 rounded-sm hover:bg-brand-sage transition-all shadow-lg hover:-translate-y-1">Store</a>
        </div>

        <button className="lg:hidden text-brand-forest p-2 ml-auto" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="lg:hidden absolute top-full left-0 w-full bg-brand-cream border-b border-brand-forest/5 p-12 flex flex-col gap-8 text-center text-[10px] uppercase tracking-[0.4em] font-black shadow-2xl"
            >
              <a href="#" onClick={() => setIsOpen(false)}>Home</a>
              <a href="#products" onClick={() => setIsOpen(false)}>Products</a>
              <a href="#collections" onClick={() => setIsOpen(false)}>Our Collection</a>
              <a href="#story" onClick={() => setIsOpen(false)}>Our Story</a>
              <a href="#contact" onClick={() => setIsOpen(false)}>Inquiries</a>
              <a href="#contact" className="bg-brand-forest text-brand-cream py-5 rounded-sm" onClick={() => setIsOpen(false)}>Order Ritual</a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center border-b border-brand-forest/10 overflow-hidden bg-brand-cream">
      {/* Background Motif */}
      <div className="absolute -top-20 -right-20 opacity-[0.03] pointer-events-none transform rotate-12">
        <svg width="800" height="800" viewBox="0 0 200 200">
          <path fill="var(--color-brand-sage)" d="M100,20 C110,50 150,60 170,100 C150,140 110,150 100,180 C90,150 50,140 30,100 C50,60 90,50 100,20" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-12 w-full h-full relative">
        <div className="col-span-12 lg:col-span-6 flex flex-col justify-center px-6 md:px-12 py-24 z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="flex items-center gap-4 mb-8">
               <div className="h-[1px] w-12 bg-brand-sage" />
               <span className="text-[10px] uppercase tracking-[0.6em] text-brand-sage font-bold">Artisanal Apothecary</span>
            </div>
            <h1 className="text-[72px] md:text-[110px] font-serif leading-[0.8] italic text-brand-forest mb-12 flex flex-col">
              <span>Herbal</span>
              <span className="ml-[10%] md:ml-[20%] text-brand-sage">Acne Cream</span>
            </h1>
            <p className="text-base md:text-lg leading-relaxed text-brand-forest/70 mb-12 max-w-sm font-light">
              Transcending traditional skincare. A potent botanical synthesis handcrafted by <span className="text-brand-forest font-medium italic">Humna Tahir</span> to harmonize your skin's natural intelligence.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-10">
              <button className="px-12 py-6 bg-brand-forest text-brand-cream text-[10px] uppercase tracking-[0.4em] font-black hover:bg-brand-sage hover:scale-105 transition-all duration-500 shadow-xl">
                The Ritual Store
              </button>
              <div className="flex flex-col">
                <span className="font-serif text-3xl italic text-brand-sage tracking-tighter">Rs. 3,500</span>
                <span className="text-[8px] uppercase tracking-widest opacity-40 font-bold">Certified Organic Batch</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="col-span-12 lg:col-span-6 relative h-[60vh] lg:h-auto flex items-center justify-center p-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative z-10"
          >
            {/* The Main Visual - High Fashion Style */}
            <div className="w-[280px] h-[400px] md:w-[380px] md:h-[540px] relative">
               <div className="absolute inset-0 border border-brand-sage/20 translate-x-10 translate-y-10 -z-10 rounded-sm" />
               <img 
                 src="https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=800" 
                 alt="Pure Clear Cream" 
                 className="w-full h-full object-cover shadow-2xl rounded-sm hover:scale-110 transition-all duration-1000"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute -bottom-10 -left-10 bg-white p-8 shadow-2xl max-w-[240px] hidden md:block">
                  <div className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-sage mb-2">Featured Yield</div>
                  <h3 className="font-serif text-xl border-t border-brand-sage/10 pt-4 mb-2">Pure Clear</h3>
                  <p className="text-[10px] text-brand-forest/60 leading-relaxed tracking-wider">Botanical synthesis for inflammatory balance and microbiome restoration.</p>
               </div>
            </div>
          </motion.div>
          
          {/* Floating Accents */}
          <div className="absolute top-[10%] right-[10%] text-vertical text-[9px] uppercase tracking-[0.8em] font-bold opacity-20 hidden lg:block">
             Ancestral Wisdom • Modern Science • Pure Luxury
          </div>
        </div>
      </div>
    </section>
  );
};

const Story = () => {
  return (
    <section id="story" className="py-40 relative overflow-hidden bg-brand-cream">
      <div className="max-w-7xl mx-auto px-12">
        <div className="grid md:grid-cols-12 gap-20 items-center">
            {/* Story Text */}
            <div className="md:col-span-12 lg:col-span-5 flex flex-col justify-center">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                >
                    <span className="text-[10px] uppercase tracking-[0.5em] text-brand-sage font-black block mb-6">The Legacy</span>
                    <h2 className="text-6xl md:text-7xl font-serif leading-[0.9] text-brand-forest mb-10 italic">Ancestral <br /> <span className="ml-[10%]">Healing</span></h2>
                    <p className="text-sm md:text-base leading-relaxed text-brand-forest/70 mb-10 font-light">
                        Humna Tahir’s vision was shaped by the desert’s resilience and the mountain’s calm. After a decade of observing how the earth repairs its own ecosystems, she distilled those same restorative principles into a living skincare ritual.
                    </p>
                    <div className="border-l border-brand-sage pl-8 py-2">
                        <p className="text-xl font-serif italic text-brand-forest mb-2">"True beauty is the outward reflection of a skin microbiome in perfect harmony with nature."</p>
                        <span className="text-[10px] uppercase tracking-widest font-black text-brand-sage">— Humna Tahir</span>
                    </div>
                </motion.div>
            </div>

            {/* Visual Mosaic */}
            <div className="md:col-span-12 lg:col-span-6 lg:col-start-7 overflow-hidden">
                <div className="grid grid-cols-12 gap-4">
                    <motion.div 
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.8 }}
                        className="col-span-7 aspect-[3/4] rounded-sm overflow-hidden shadow-2xl hover:scale-105 transition-all duration-1000"
                    >
                        <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800" alt="Botanicals" className="w-full h-full object-cover" />
                    </motion.div>
                    <motion.div 
                        initial={{ y: 50 }}
                        whileInView={{ y: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="col-span-5 flex flex-col gap-4"
                    >
                        <div className="aspect-square rounded-sm overflow-hidden shadow-xl hover:scale-105 transition-all duration-1000">
                            <img src="https://images.unsplash.com/photo-1512290923902-8a9f81dc2069?auto=format&fit=crop&q=80&w=400" alt="Ingredients" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 bg-brand-forest p-8 flex flex-col justify-end text-white rounded-sm">
                            <Leaf className="w-8 h-8 text-brand-sage mb-4" />
                            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-2 leading-tight">Small Batch Yields</h4>
                            <p className="text-[9px] opacity-60 tracking-widest leading-relaxed uppercase">Preserving molecular potency through cold-press extraction.</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

const Products = () => {
    const items = [
        { name: "Pure Clear", sub: "Herbal Acne Cream", price: "Rs. 3,500", img: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=800", size: "lg" },
        { name: "Santal Radiance", sub: "Sandalwood Night Cream", price: "Rs. 4,500", img: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=400" },
        { name: "Rose Dew", sub: "Hydrating Day Cream", price: "Rs. 3,800", img: "https://images.unsplash.com/photo-1598440445582-8bc100e5bb3c?auto=format&fit=crop&q=80&w=400" },
        { name: "Organic Neem", sub: "Purifying Solution", price: "Rs. 2,800", img: "https://images.unsplash.com/photo-1594488311340-9e3240be6d1b?auto=format&fit=crop&q=80&w=400" },
        { name: "Veda Balance", sub: "Ayurvedic Repair Cream", price: "Rs. 4,200", img: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=400" },
        { name: "Clay Calm", sub: "Detoxifying Mask", price: "Rs. 3,400", img: "https://images.unsplash.com/photo-1591130901020-ef93616f7696?auto=format&fit=crop&q=80&w=400" }
    ];

    return (
        <section id="products" className="py-40 bg-brand-cream border-b border-brand-forest/5">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid lg:grid-cols-12 gap-12 mb-32 items-end">
                  <div className="lg:col-span-7">
                    <span className="text-[10px] uppercase tracking-[0.5em] text-brand-sage font-black block mb-6">Discovery Archive</span>
                    <h2 className="text-6xl md:text-8xl font-serif italic text-brand-forest leading-[0.9]">The Purifying <br /> <span className="ml-[10%]">Essentials</span></h2>
                  </div>
                  <div className="lg:col-span-4 lg:col-start-9">
                    <p className="text-[11px] uppercase tracking-[0.3em] leading-relaxed text-brand-forest/40 font-bold">
                      A curated collection of botanical interventions. Each formula is cold-pressed in small batches to preserve enzymatic integrity.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
                    {items.map((item, idx) => (
                        <motion.div 
                          key={idx}
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: "-100px" }}
                          transition={{ duration: 0.8, delay: idx * 0.1 }}
                          className={`group cursor-pointer ${idx % 2 !== 0 ? 'md:translate-y-16' : ''}`}
                        >
                            <div className="relative aspect-[3/4] mb-8 overflow-hidden rounded-sm bg-brand-stone/50">
                                <img 
                                  src={item.img} 
                                  alt={item.name} 
                                  className="w-full h-full object-cover brightness-105 group-hover:scale-110 transition-all duration-1000 ease-out" 
                                />
                                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[8px] uppercase tracking-widest font-black text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                  View Details
                                </div>
                            </div>
                            <div className="flex justify-between items-start border-t border-brand-forest/10 pt-6">
                                <div>
                                    <h3 className="text-2xl font-serif italic text-brand-forest mb-1 transition-colors group-hover:text-brand-sage">{item.name}</h3>
                                    <p className="text-[9px] uppercase tracking-[0.3em] text-brand-forest/40 font-black">{item.sub}</p>
                                </div>
                                <span className="font-serif text-lg italic text-brand-sage">{item.price}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Collections = () => {
    return (
        <section id="collections" className="py-32 bg-brand-cream border-b border-brand-forest/10">
            <div className="max-w-7xl mx-auto px-12">
                <div className="mb-20 text-center">
                    <span className="text-[10px] uppercase tracking-[0.4em] text-brand-sage font-bold block mb-4">Curated Selections</span>
                    <h2 className="text-5xl md:text-6xl font-serif italic text-brand-forest">Our Collection</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-12">
                    <div className="relative group overflow-hidden bg-brand-stone rounded-sm aspect-video flex items-center justify-center">
                        <img 
                            src="https://images.unsplash.com/photo-1570172619661-89753c13936b?auto=format&fit=crop&q=80&w=800" 
                            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-1000"
                            referrerPolicy="no-referrer"
                        />
                        <div className="relative z-10 text-center text-brand-forest">
                            <h3 className="text-3xl font-serif italic mb-2">The Purifying Ritual</h3>
                            <button className="text-[10px] uppercase tracking-widest font-bold border-b border-brand-forest pb-1">Explore</button>
                        </div>
                    </div>
                    <div className="relative group overflow-hidden bg-brand-stone rounded-sm aspect-video flex items-center justify-center">
                        <img 
                            src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800" 
                            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-1000"
                            referrerPolicy="no-referrer"
                        />
                        <div className="relative z-10 text-center text-brand-forest">
                            <h3 className="text-3xl font-serif italic mb-2">Ancestral Healing</h3>
                            <button className="text-[10px] uppercase tracking-widest font-bold border-b border-brand-forest pb-1">Explore</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const InquiryForm = () => {
    const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');
        try {
            const res = await fetch('/api/inquiry', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (res.ok) setStatus('success');
        } catch (err) {
            console.error(err);
            setStatus('idle');
        }
    };

    return (
        <section id="contact" className="py-40 bg-brand-forest relative overflow-hidden">
            {/* Visual Separation Line */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-32 bg-white/10" />

            <div className="max-w-7xl mx-auto px-12 relative z-10">
                <div className="grid lg:grid-cols-12 gap-20 items-start">
                    <div className="lg:col-span-5 text-white">
                        <span className="text-[10px] uppercase tracking-[0.6em] text-brand-sage font-black block mb-6">Correspondence</span>
                        <h2 className="text-6xl md:text-8xl font-serif italic mb-12 flex flex-col">
                           <span>Begin Your</span>
                           <span className="ml-[10%] text-brand-sage">Dialogue</span>
                        </h2>
                        <p className="text-sm md:text-base leading-relaxed opacity-60 mb-12 max-w-sm font-light">
                            Personalized consultation for those seeking clarity. Our team of botanical experts helps you navigate the ritual that best suits your skin's unique signature.
                        </p>
                        <div className="flex gap-12 border-t border-white/5 pt-12">
                            {['IG', 'FB', 'WA'].map(social => (
                                <a key={social} href="#" className="font-serif italic text-xl opacity-40 hover:opacity-100 transition-opacity">{social}</a>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-6 lg:col-start-7">
                        <div className="bg-brand-cream p-12 md:p-20 relative shadow-2xl">
                          <div className="absolute top-0 right-0 p-8">
                             <div className="w-12 h-12 border border-brand-forest/10 rounded-full flex items-center justify-center opacity-20">
                                <Leaf className="w-5 h-5 text-brand-forest" />
                             </div>
                          </div>

                          {status === 'success' ? (
                              <div className="text-center py-20">
                                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="mb-8">
                                     <Heart className="w-20 h-20 text-brand-sage mx-auto" />
                                  </motion.div>
                                  <h3 className="font-serif italic text-4xl text-brand-forest mb-4">Gratitude</h3>
                                  <p className="text-[10px] uppercase tracking-[0.4em] text-brand-sage font-black">Humna will reach out soon.</p>
                              </div>
                          ) : (
                              <form onSubmit={handleSubmit} className="space-y-12">
                                  <div className="group border-b border-brand-forest/10 pb-4 focus-within:border-brand-sage transition-colors">
                                      <label className="text-[9px] uppercase tracking-[0.3em] font-black text-brand-forest/30 block mb-2 transition-opacity group-focus-within:text-brand-sage">Full Identification</label>
                                      <input 
                                          required
                                          placeholder="Enter Name"
                                          type="text" 
                                          className="w-full bg-transparent p-0 outline-none placeholder:text-brand-forest/10 text-brand-forest font-serif italic text-xl"
                                          value={formData.name}
                                          onChange={e => setFormData({...formData, name: e.target.value})}
                                      />
                                  </div>
                                  <div className="group border-b border-brand-forest/10 pb-4 focus-within:border-brand-sage transition-colors">
                                      <label className="text-[9px] uppercase tracking-[0.3em] font-black text-brand-forest/30 block mb-2 transition-opacity group-focus-within:text-brand-sage">Electronic Coordinate</label>
                                      <input 
                                          required
                                          placeholder="Email@Address.com"
                                          type="email" 
                                          className="w-full bg-transparent p-0 outline-none placeholder:text-brand-forest/10 text-brand-forest font-serif italic text-xl"
                                          value={formData.email}
                                          onChange={e => setFormData({...formData, email: e.target.value})}
                                      />
                                  </div>
                                  <div className="group border-b border-brand-forest/10 pb-4 focus-within:border-brand-sage transition-colors">
                                      <label className="text-[9px] uppercase tracking-[0.3em] font-black text-brand-forest/30 block mb-2 transition-opacity group-focus-within:text-brand-sage">Skin Narrative</label>
                                      <textarea 
                                          required
                                          placeholder="Tell us about your concerns..."
                                          rows={2}
                                          className="w-full bg-transparent p-0 outline-none placeholder:text-brand-forest/10 text-brand-forest font-serif italic text-xl resize-none"
                                          value={formData.message}
                                          onChange={e => setFormData({...formData, message: e.target.value})}
                                      />
                                  </div>
                                  <motion.button 
                                      whileHover={{ scale: 1.02 }}
                                      whileTap={{ scale: 0.98 }}
                                      disabled={status === 'loading'}
                                      className="w-full bg-brand-forest text-white py-6 text-[10px] uppercase tracking-[0.5em] font-black hover:bg-brand-sage transition-all shadow-xl disabled:opacity-50"
                                  >
                                      {status === 'loading' ? 'Sending Request...' : 'Apply for Access'}
                                  </motion.button>
                              </form>
                          )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Footer = () => {
  return (
    <footer className="py-32 bg-brand-cream border-t border-brand-forest/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
             <div className="flex flex-col gap-4">
                <span className="text-[14px] font-serif italic text-brand-forest tracking-tighter">Humna Tahir Botanicals</span>
                <p className="text-[10px] uppercase tracking-[0.4em] text-brand-forest/30 max-w-xs font-bold leading-relaxed">
                  Handcrafted ritual tools for the modern seeker. Sustainably harvested, intentionally formulated in small artisanal yields.
                </p>
             </div>
          </div>
          <div>
            <h4 className="text-[9px] uppercase tracking-widest font-black mb-6 text-brand-forest/40">Bureau</h4>
            <ul className="space-y-3">
              {[
                { name: 'Home', id: '' },
                { name: 'Products', id: 'products' },
                { name: 'Our Collection', id: 'collections' },
                { name: 'Our Story', id: 'story' }
              ].map(link => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="text-[11px] uppercase tracking-widest text-brand-forest/60 hover:text-brand-sage transition-colors">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[9px] uppercase tracking-widest font-black mb-6 text-brand-forest/40">Dialogue</h4>
            <p className="text-[11px] font-serif italic mb-4 text-brand-forest/80">Islamabad, Pakistan</p>
            <p className="text-[11px] text-brand-forest/40 tracking-widest uppercase">Ritual@HumnaTahir.com</p>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-brand-forest/5 text-[8px] uppercase tracking-[0.4em] font-black opacity-30 gap-6">
          <span>&copy; 2024 Humna Tahir • Botanical Archives</span>
          <div className="flex gap-8">
             <span>Terms of Ritual</span>
             <span>Privacy Ledger</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-sage selection:text-white">
      <Navbar />
      <Hero />
      <Products />
      <Collections />
      <Story />
      <InquiryForm />
      <Footer />
    </div>
  );
}
