import React, { useState } from 'react';
import { Link } from 'wouter';
import { ChevronLeft, ChevronRight, CheckCircle2, Globe, RefreshCcw, ShieldCheck, Camera } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import ProductCard from '@/components/ProductCard';

const Home = () => {
  const newArrivals = PRODUCTS.filter(p => p.badge === 'new').slice(0, 4);

  return (
    <div className="flex flex-col w-full min-h-[100dvh] bg-[#f5f0e8]">
      {/* SECTION 1 - HERO */}
      <section className="relative w-full h-[100vh] bg-[#111] overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-[#000]/60 z-10"></div>
        {/* Placeholder video or dark bg */}
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/images/hero-video.mp4" type="video/mp4" />
        </video>
        
        <div className="relative z-20 flex flex-col items-center justify-center text-center px-4">
          <h1 className="font-script text-[clamp(48px,8vw,96px)] text-[#d4af37] leading-none mb-0">
            Zafex Collectibles
          </h1>
          <h2 className="font-script text-[clamp(32px,5vw,64px)] text-[#d4af37] leading-none mb-12 italic">
            & Zafs
          </h2>
          <Link 
            href="/shop" 
            className="border-2 border-[#f5f0e8] text-white bg-transparent font-serif uppercase text-[14px] tracking-[3px] py-[14px] px-[44px] font-semibold hover:bg-white hover:text-[#1a1a18] transition-colors duration-300"
          >
            SHOP NOW
          </Link>
        </div>
        
        <button className="absolute left-8 top-1/2 -translate-y-1/2 z-20 w-[40px] h-[40px] rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
          <ChevronLeft size={24} />
        </button>
        <button className="absolute right-8 top-1/2 -translate-y-1/2 z-20 w-[40px] h-[40px] rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
          <ChevronRight size={24} />
        </button>
      </section>

      {/* SECTION 2 - NEW ARRIVALS */}
      <section className="py-[80px] bg-[#f5f0e8]">
        <div className="container mx-auto px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="font-serif text-[11px] text-[#d4af37] tracking-[3px] uppercase block">JUST LANDED</span>
              <h2 className="font-serif text-[48px] font-bold text-[#1a1a18] mt-2 uppercase leading-none">NEW ARRIVALS</h2>
              <div className="w-[40px] h-[3px] bg-[#9c1c1c] mt-4 mb-3"></div>
              <p className="font-sans text-[14px] text-[#6b6b6b]">The latest additions to the Zafex vaults</p>
            </div>
            <div className="flex gap-2">
              <button className="w-[40px] h-[40px] rounded-full bg-[#1a1a18] text-white flex items-center justify-center hover:bg-[#d4af37] transition-colors">
                <ChevronLeft size={20} />
              </button>
              <button className="w-[40px] h-[40px] rounded-full bg-[#1a1a18] text-white flex items-center justify-center hover:bg-[#d4af37] transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
            {newArrivals.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 - CATEGORY BANNERS */}
      <section className="grid grid-cols-1 md:grid-cols-4 w-full bg-[#1a1a18]">
        {[
          { name: 'WEAPONRY', sub: 'Swords, Axes, Bows & Daggers', img: '/images/swords.png', link: '/shop?cat=weaponry' },
          { name: 'ARMOUR', sub: 'Breastplates, Helms & Chainmail', img: '/images/full-body-armor.png', link: '/shop?cat=armour' },
          { name: 'CLOTHING', sub: 'Tabards, Tunics & Cloaks', img: '/images/viking-tunic.png', link: '/shop?cat=clothing' },
          { name: 'ACCESSORIES', sub: 'Belts, Pouches & Jewellery', img: '/images/leather-belt.png', link: '/shop?cat=accessories' },
        ].map((cat, i) => (
          <Link key={i} href={cat.link} className="relative h-[400px] group block overflow-hidden">
            <img src={cat.img} alt={cat.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-colors"></div>
            <div className="absolute bottom-0 left-0 p-6 z-10 w-full">
              <h3 className="font-serif font-bold text-[20px] text-white uppercase tracking-[1.5px]">{cat.name}</h3>
              <p className="font-sans text-[12px] text-white/80 mt-1">{cat.sub}</p>
            </div>
          </Link>
        ))}
      </section>

      {/* SECTION 4 - SHOP THE LOOK */}
      <section className="py-[80px] bg-[#f5f0e8]">
        <div className="container mx-auto px-8">
          <div className="mb-12 text-center">
            <span className="font-serif text-[11px] text-[#d4af37] tracking-[3px] uppercase block">COMPLETE THE SET</span>
            <h2 className="font-serif text-[42px] font-bold text-[#1a1a18] mt-2 uppercase leading-none">SHOP THE LOOK</h2>
            <div className="w-[40px] h-[3px] bg-[#9c1c1c] mx-auto mt-4 mb-3"></div>
            <p className="font-sans text-[14px] text-[#6b6b6b]">Get the complete warrior's kit assembled by our LARP and reenactment specialists</p>
          </div>

          <div className="flex flex-col lg:flex-row shadow-xl">
            {/* Left Image */}
            <div className="lg:w-[55%] relative bg-[#222]">
              <img src="/images/full-body-armor.png" alt="Gothic Knight Look" className="w-full h-[600px] lg:h-full object-cover object-center" />
              {/* Hotspots */}
              <div className="absolute top-[20%] left-[45%] w-[24px] h-[24px] rounded-full border-2 border-[#9c1c1c] bg-[#9c1c1c]/30 flex items-center justify-center cursor-pointer hover:bg-[#9c1c1c]/60 transition-colors animate-pulse"></div>
              <div className="absolute top-[40%] left-[30%] w-[24px] h-[24px] rounded-full border-2 border-[#9c1c1c] bg-[#9c1c1c]/30 flex items-center justify-center cursor-pointer hover:bg-[#9c1c1c]/60 transition-colors animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              <div className="absolute top-[60%] left-[40%] w-[24px] h-[24px] rounded-full border-2 border-[#9c1c1c] bg-[#9c1c1c]/30 flex items-center justify-center cursor-pointer hover:bg-[#9c1c1c]/60 transition-colors animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

            {/* Right Panel */}
            <div className="lg:w-[45%] bg-[#f5f0e8] p-8 flex flex-col justify-center border-l-0 lg:border-l border-[#d4cfc7]">
              <span className="font-serif text-[11px] text-[#d4af37] tracking-[2px] uppercase block mb-2">FEATURED ATTIRE</span>
              <h3 className="font-serif text-[28px] font-bold text-[#1a1a18] uppercase leading-tight mb-4">The Gothic Knight Commander</h3>
              <p className="font-sans text-[14px] text-[#4a4a4a] mb-8 leading-relaxed">
                A formidable compilation of hand-crafted steel, chainmail, and supple leather, built to project authority and withstand the demands of reenactment and display. Every piece tells a story of medieval craftsmanship.
              </p>
              
              <div className="flex flex-col gap-4">
                {[
                  { name: "Gothic Steel Breastplate", price: 18500, img: "/images/breastplates.png", link: "/shop/bp-1" },
                  { name: "Knight's Great Helm", price: 9800, img: "/images/gladitor-helmet.png", link: "/shop/hm-2" },
                  { name: "Steel Pauldrons – Crusader", price: 8500, img: "/images/shoulder-armor.png", link: "/shop/bp-1" },
                  { name: "Leather Sword Belt", price: 1800, img: "/images/leather-belt.png", link: "/shop/ac-4" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 bg-white p-2 group hover:shadow-md transition-shadow">
                    <img src={item.img} alt={item.name} className="w-[64px] h-[64px] object-cover bg-[#ede9e3]" />
                    <div className="flex-1">
                      <Link href={item.link} className="font-serif text-[13px] text-[#1a1a18] font-bold block mb-1 group-hover:text-[#d4af37] transition-colors">{item.name}</Link>
                      <span className="font-sans text-[12px] text-[#d4af37] font-semibold">₹{item.price.toLocaleString('en-IN')}</span>
                    </div>
                    <button className="bg-[#1a1a18] text-white font-serif text-[10px] uppercase tracking-[1px] px-4 py-2 hover:bg-[#d4af37] transition-colors">
                      + ADD TO CART
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 - ABOUT US */}
      <section className="py-[100px] bg-[#1a0d00] text-center px-4">
        <span className="font-serif text-[11px] text-[#d4af37] tracking-[4px] uppercase block">OUR STORY</span>
        <h2 className="font-script text-[72px] text-[#d4af37] leading-none mt-2">About Us</h2>
        <div className="w-[80px] border-t border-[#d4af37] mx-auto my-6"></div>
        <h3 className="font-serif text-[12px] text-[#f5f0e8]/70 tracking-[3px] uppercase mb-8">
          EVERY PIECE TELLS A STORY OF CRAFT AND COURAGE
        </h3>
        <p className="font-sans text-[15px] text-[#f5f0e8]/80 max-w-[640px] mx-auto leading-[1.8] mb-8">
          Welcome to Zafex Enterprises, home of the Zafex Collectibles & Zafs brand. Based in Meerut, India, we specialise in premium LARP weapons, historical armour replicas, medieval clothing, and collector's accessories. Our skilled artisans combine traditional craftsmanship with modern quality standards to create authentic pieces for collectors, reenactors, cosplayers, and enthusiasts worldwide.
        </p>
        <Link 
          href="/about" 
          className="inline-block border-2 border-[#d4af37] text-[#d4af37] bg-transparent font-serif uppercase text-[12px] font-bold tracking-[2px] py-[14px] px-[40px] hover:bg-[#d4af37] hover:text-[#1a0d00] transition-colors mt-4"
        >
          OUR HERITAGE
        </Link>
      </section>

      {/* SECTION 6 - TRUST STRIP */}
      <section className="py-[48px] bg-white border-y border-[#d4cfc7]">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#d4cfc7]">
            {[
              { icon: RefreshCcw, title: "NO ORDER BACKLOG", desc: "We dispatch active stock immediately. No long waiting queues." },
              { icon: Globe, title: "WORLDWIDE SHIPPING", desc: "Expedited courier services right to your doorstep, globally." },
              { icon: CheckCircle2, title: "100% SATISFIED", desc: "Easy size returns and refunds if your order doesn't fit or impress." },
              { icon: ShieldCheck, title: "SECURE PAYMENTS", desc: "Pay via Payoneer, PayPal or direct bank transfer – safe and encrypted." }
            ].map((trust, i) => (
              <div key={i} className="flex flex-col items-center text-center px-6 py-6 md:py-0">
                <trust.icon size={28} className="text-[#d4af37] mb-4" strokeWidth={1.5} />
                <h4 className="font-serif text-[13px] font-bold text-[#1a1a18] uppercase tracking-[2px] mb-2">{trust.title}</h4>
                <p className="font-sans text-[13px] text-[#6b6b6b] leading-relaxed">{trust.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 - SOCIAL */}
      <section className="py-[80px] bg-[#f5f0e8] overflow-hidden">
        <div className="container mx-auto px-8 mb-8">
          <div className="flex items-end justify-between">
            <div>
              <span className="font-serif text-[11px] text-[#d4af37] tracking-[3px] uppercase block">SOCIAL</span>
              <h2 className="font-serif text-[42px] font-bold text-[#1a1a18] mt-2 uppercase leading-none">FOLLOW US ON INSTAGRAM</h2>
              <div className="w-[40px] h-[3px] bg-[#9c1c1c] mt-4 mb-3"></div>
            </div>
            <div className="flex gap-2">
              <button className="w-[40px] h-[40px] rounded-full bg-[#1a1a18] text-white flex items-center justify-center hover:bg-[#d4af37] transition-colors">
                <ChevronLeft size={20} />
              </button>
              <button className="w-[40px] h-[40px] rounded-full bg-[#1a1a18] text-white flex items-center justify-center hover:bg-[#d4af37] transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
        
        <div className="flex w-full overflow-hidden">
          {[
            "/images/1781973338799_chainmail_and_armour_.jpeg",
            "/images/leather-bracer.png",
            "/images/1781973392758_gown.jpeg",
            "/images/1781973407807_armor.jpeg",
            "/images/1781973429891_tent.jpeg",
            "/images/drinking-horn.png",
            "/images/1781973365216_chainmail.jpeg"
          ].map((img, i) => (
            <a href="#" key={i} className="block relative group min-w-[200px] w-full aspect-square bg-[#ddd]">
              <img src={img} alt="Instagram Post" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-[#1a0d00]/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Camera className="text-white w-8 h-8" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* SECTION 8 - NEWSLETTER */}
      <section className="py-[80px] bg-[#f5f0e8] border-t border-[#d4cfc7]">
        <div className="container mx-auto px-4 max-w-[600px] text-center">
          <span className="font-serif text-[11px] text-[#d4af37] tracking-[3px] uppercase block">STAY UPDATED</span>
          <h2 className="font-serif text-[42px] font-bold text-[#1a1a18] mt-2 uppercase leading-none mb-6">JOIN THE ZAFEX CIRCLE</h2>
          <p className="font-sans text-[14px] text-[#6b6b6b] mb-8">
            Subscribe for early access to new arrivals, exclusive collector's discounts, and stories from the world of historical armour and LARP.
          </p>
          <form className="flex w-full shadow-sm" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 h-[48px] bg-white border border-[#d4cfc7] border-r-0 px-4 font-sans text-[14px] text-[#1a1a18] focus:outline-none focus:border-[#d4af37]"
              required
            />
            <button 
              type="submit" 
              className="h-[48px] bg-[#1a1a18] text-white font-serif text-[12px] uppercase font-bold tracking-[2px] px-8 hover:bg-[#d4af37] transition-colors whitespace-nowrap"
            >
              SUBSCRIBE
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
