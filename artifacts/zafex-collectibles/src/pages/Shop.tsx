import React, { useState, useMemo } from 'react';
import { Link, useLocation } from 'wouter';
import { ChevronDown, Grid2X2, Grid3X3, List } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import ProductCard from '@/components/ProductCard';

const Shop = () => {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const catParam = searchParams.get('cat');
  const subParam = searchParams.get('sub');
  const badgeParam = searchParams.get('badge');

  const [view, setView] = useState<'grid-3' | 'grid-2' | 'list'>('grid-3');

  // Filter products based on URL params
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      if (catParam && p.cat !== catParam) return false;
      if (subParam && p.sub !== subParam) return false;
      if (badgeParam && p.badge !== badgeParam) return false;
      return true;
    });
  }, [catParam, subParam, badgeParam]);

  return (
    <div className="flex flex-col w-full min-h-[100dvh] bg-[#f5f0e8]">
      {/* Hero Banner */}
      <section className="relative w-full h-[280px] bg-[#1a1a18] overflow-hidden flex flex-col items-center justify-center text-center px-4">
        <div className="absolute inset-0 bg-[#000]/60 z-10"></div>
        <img src="/images/swords.png" alt="Shop Hero" className="absolute inset-0 w-full h-full object-cover opacity-50" />
        
        <div className="relative z-20">
          <div className="font-serif text-[11px] uppercase tracking-[2px] text-[#d4af37] mb-4 flex items-center justify-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">HOME</Link>
            <span className="text-white/50">/</span>
            <span className="text-white">SHOP</span>
          </div>
          <h1 className="font-serif text-[64px] font-bold text-white uppercase leading-none mb-4">
            {catParam ? catParam : 'ALL PRODUCTS'}
          </h1>
          <p className="font-sans text-[14px] text-white/80">
            Browse our complete collection of premium LARP gear & historical replicas
          </p>
        </div>
      </section>

      {/* Main Shop Area */}
      <section className="container mx-auto px-8 py-[64px] flex flex-col lg:flex-row gap-12 border-t border-[#d4cfc7]">
        
        {/* LEFT Sidebar */}
        <aside className="w-full lg:w-[220px] flex-shrink-0 flex flex-col gap-8">
          
          {/* Categories */}
          <div>
            <div className="flex justify-between items-center mb-4 cursor-pointer">
              <h3 className="font-serif text-[11px] font-bold uppercase tracking-[2px] text-[#1a1a18]">CATEGORY</h3>
              <ChevronDown size={16} className="text-[#6b6b6b]" />
            </div>
            <div className="flex flex-col gap-3 font-sans text-[14px] text-[#4a4a4a]">
              {[
                { label: 'Weaponry', count: 6, cat: 'weaponry' },
                { label: 'Armour', count: 5, cat: 'armour' },
                { label: 'Clothing', count: 3, cat: 'clothing' },
                { label: 'Accessories', count: 5, cat: 'accessories' }
              ].map(item => (
                <label key={item.label} className="flex items-center gap-3 cursor-pointer group">
                  <div className={`w-[16px] h-[16px] border flex items-center justify-center transition-colors ${
                    catParam === item.cat ? 'bg-[#1a1a18] border-[#1a1a18]' : 'bg-white border-[#d4cfc7] group-hover:border-[#1a1a18]'
                  }`}>
                    {catParam === item.cat && <div className="w-[8px] h-[8px] bg-white"></div>}
                  </div>
                  <Link href={`/shop?cat=${item.cat}`} className={`flex-1 hover:text-[#1a1a18] ${catParam === item.cat ? 'text-[#1a1a18] font-semibold' : ''}`}>
                    {item.label}
                  </Link>
                  <span className="text-[12px] text-[#6b6b6b]">({item.count})</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <div className="flex justify-between items-center mb-4 cursor-pointer">
              <h3 className="font-serif text-[11px] font-bold uppercase tracking-[2px] text-[#1a1a18]">PRICE RANGE</h3>
              <ChevronDown size={16} className="text-[#6b6b6b]" />
            </div>
            <div className="flex flex-col gap-3 font-sans text-[14px] text-[#4a4a4a]">
              {['Under ₹2,000', '₹2,000 – ₹5,000', '₹5,000 – ₹15,000', 'Above ₹15,000'].map(label => (
                <label key={label} className="flex items-center gap-3 cursor-pointer group">
                  <div className="w-[16px] h-[16px] border border-[#d4cfc7] bg-white group-hover:border-[#1a1a18] transition-colors flex items-center justify-center">
                  </div>
                  <span className="flex-1 hover:text-[#1a1a18]">{label}</span>
                </label>
              ))}
            </div>
          </div>

        </aside>

        {/* RIGHT Product Area */}
        <div className="flex-1 flex flex-col">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between pb-6 mb-8 border-b border-[#d4cfc7] gap-4">
            <div className="font-sans text-[14px] text-[#6b6b6b]">
              <span className="text-[#1a1a18] font-semibold">{filteredProducts.length}</span> PRODUCTS
            </div>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <button onClick={() => setView('grid-3')} className={`p-1 ${view === 'grid-3' ? 'text-[#1a1a18]' : 'text-[#a39f97] hover:text-[#1a1a18]'}`}>
                  <Grid3X3 size={20} />
                </button>
                <button onClick={() => setView('grid-2')} className={`p-1 ${view === 'grid-2' ? 'text-[#1a1a18]' : 'text-[#a39f97] hover:text-[#1a1a18]'}`}>
                  <Grid2X2 size={20} />
                </button>
                <button onClick={() => setView('list')} className={`p-1 ${view === 'list' ? 'text-[#1a1a18]' : 'text-[#a39f97] hover:text-[#1a1a18]'}`}>
                  <List size={20} />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-serif text-[11px] font-bold uppercase tracking-[1px] text-[#6b6b6b]">SORT BY:</span>
                <select className="bg-transparent font-sans text-[14px] text-[#1a1a18] focus:outline-none cursor-pointer border-b border-transparent hover:border-[#1a1a18] pb-1">
                  <option>FEATURED</option>
                  <option>PRICE: LOW TO HIGH</option>
                  <option>PRICE: HIGH TO LOW</option>
                  <option>NEWEST</option>
                </select>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className={`grid gap-6 ${
            view === 'grid-3' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 
            view === 'grid-2' ? 'grid-cols-1 md:grid-cols-2' : 
            'grid-cols-1 gap-y-8'
          }`}>
            {filteredProducts.map(product => (
              view === 'list' ? (
                <Link key={product.id} href={`/shop/${product.id}`} className="flex flex-col md:flex-row gap-6 group hover:bg-white p-4 transition-colors">
                  <div className="w-[200px] shrink-0 bg-[#ede9e3] relative overflow-hidden aspect-[4/5]">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    {product.badge && (
                      <div className={`absolute top-0 left-0 px-3 py-1 font-serif text-[10px] uppercase tracking-[1px] z-10 ${
                        product.badge === 'new' ? 'bg-[#1a1a18] text-white' : 'bg-[#d4af37] text-[#1a1a18]'
                      }`}>
                        {product.badge}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 py-4">
                    <span className="font-serif text-[10px] text-[#6b6b6b] uppercase tracking-[1px] mb-2 block">{product.cat}</span>
                    <h3 className="font-serif text-[20px] font-bold text-[#1a1a18] group-hover:text-[#d4af37] transition-colors leading-tight mb-2">
                      {product.name}
                    </h3>
                    <p className="font-sans text-[18px] text-[#d4af37] font-semibold mb-4">
                      ₹{product.price.toLocaleString('en-IN')}
                    </p>
                    <p className="font-sans text-[14px] text-[#4a4a4a] leading-relaxed mb-6">
                      {product.desc || "An exquisite piece crafted with historical accuracy and premium materials. Ideal for collectors and reenactment."}
                    </p>
                    <button className="bg-[#1a1a18] text-white font-serif text-[12px] uppercase font-bold tracking-[2px] px-8 py-3 hover:bg-[#d4af37] transition-colors">
                      + ADD TO CART
                    </button>
                  </div>
                </Link>
              ) : (
                <ProductCard key={product.id} product={product} />
              )
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <h3 className="font-serif text-[24px] text-[#1a1a18] mb-4">No products found</h3>
              <p className="font-sans text-[#6b6b6b] mb-8">Try adjusting your filters or browse all categories.</p>
              <Link href="/shop" className="bg-[#1a1a18] text-white font-serif text-[12px] uppercase font-bold tracking-[2px] px-8 py-4 hover:bg-[#d4af37] transition-colors">
                VIEW ALL PRODUCTS
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Shop;
