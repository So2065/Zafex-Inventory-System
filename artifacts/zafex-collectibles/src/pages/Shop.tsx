import Layout from '@/components/layout/Layout';
import { PRODUCTS, CATEGORIES, ProductCategory } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import { useLocation } from 'wouter';
import { useMemo, useState } from 'react';
import { Check } from 'lucide-react';

export default function Shop() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const initialCategory = searchParams.get('category') as ProductCategory | null;
  
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'All'>(initialCategory || 'All');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <Layout>
      <div className="bg-[hsl(var(--bg-deep))] py-16 border-b border-border">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white uppercase tracking-widest mb-4">
            The Armoury
          </h1>
          <p className="text-gray-400 font-sans max-w-2xl mx-auto">
            Browse our complete collection of museum-grade armor, weapons, and historical replicas.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 flex flex-col md:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 shrink-0">
          <div className="sticky top-24">
            <h3 className="font-serif font-bold text-lg tracking-widest uppercase mb-6 border-b border-border pb-4">Categories</h3>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => setActiveCategory('All')}
                  className={`w-full text-left flex items-center justify-between font-serif text-sm tracking-wide uppercase transition-colors py-1 ${activeCategory === 'All' ? 'text-primary font-bold' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  All Items
                  {activeCategory === 'All' && <Check size={16} className="text-primary" />}
                </button>
              </li>
              {CATEGORIES.map(category => (
                <li key={category}>
                  <button 
                    onClick={() => setActiveCategory(category)}
                    className={`w-full text-left flex items-center justify-between font-serif text-sm tracking-wide uppercase transition-colors py-1 ${activeCategory === category ? 'text-primary font-bold' : 'text-muted-foreground hover:text-foreground'}`}
                  >
                    {category}
                    {activeCategory === category && <Check size={16} className="text-primary" />}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-8 pb-4 border-b border-border">
            <span className="font-serif text-sm text-muted-foreground tracking-widest uppercase">
              Showing {filteredProducts.length} results
            </span>
          </div>
          
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="py-24 text-center">
              <h3 className="font-serif text-2xl text-muted-foreground uppercase tracking-widest mb-4">No artifacts found</h3>
              <p className="text-muted-foreground">Try selecting a different category.</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}