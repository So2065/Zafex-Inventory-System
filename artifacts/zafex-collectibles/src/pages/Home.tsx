import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { PRODUCTS } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import { Shield, Globe, Lock, Hammer } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const { toast } = useToast();
  
  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Subscribed successfully",
      description: "Welcome to the Zafex armoury newsletter.",
    });
  };

  const newArrivals = PRODUCTS.slice(0, 4);
  const featured = PRODUCTS.filter(p => p.isFeatured).slice(0, 4);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[hsl(var(--bg-deep))]">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-screen"
          >
            <source src="/images/hero-video.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--bg-deep))] via-transparent to-[hsl(var(--bg-deep))/80]" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <span className="font-serif text-secondary tracking-[5px] uppercase text-sm md:text-base font-bold block mb-6 drop-shadow-md">
            Handcrafted in Meerut, India
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-serif text-white uppercase tracking-[4px] leading-tight mb-8 drop-shadow-xl max-w-4xl mx-auto">
            Museum-Grade <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary via-white to-secondary">Medieval Armour</span>
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto mb-10 text-lg md:text-xl font-sans leading-relaxed">
            Precise craftsmanship with the weight of real history behind it. Replicas, leather goods, and camp gear for collectors, reenactors, and film.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link href="/shop" className="w-full sm:w-auto px-10 py-4 bg-primary hover:bg-primary/90 text-white font-serif font-bold tracking-[2px] uppercase transition-all duration-300 border border-primary hover:shadow-[0_0_20px_rgba(156,28,28,0.5)]">
              Explore Catalog
            </Link>
            <Link href="/custom-forging" className="w-full sm:w-auto px-10 py-4 bg-transparent hover:bg-white/10 text-white border border-white font-serif font-bold tracking-[2px] uppercase transition-all duration-300">
              Commission Custom Armor
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-card border-b border-border py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Hammer, title: "Handcrafted", desc: "Forged by master artisans" },
              { icon: Globe, title: "Worldwide Shipping", desc: "From our workshop to you" },
              { icon: Shield, title: "Museum Grade", desc: "Historically accurate replicas" },
              { icon: Lock, title: "Secure Payment", desc: "Safe & reliable checkout" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-3">
                <item.icon className="w-8 h-8 text-primary" />
                <div>
                  <h3 className="font-serif font-bold uppercase tracking-widest text-sm mb-1">{item.title}</h3>
                  <p className="text-muted-foreground text-xs">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <span className="text-primary font-serif font-bold tracking-[3px] uppercase text-sm mb-2 block">Latest Forgings</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold tracking-wider uppercase text-foreground">New Arrivals</h2>
            </div>
            <Link href="/shop" className="font-serif font-bold text-sm tracking-widest uppercase border-b-2 border-secondary pb-1 hover:text-primary hover:border-primary transition-colors">
              View All Items
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-24 bg-[hsl(var(--bg-deep))] relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/aged-paper.png')] mix-blend-overlay"></div>
        <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white uppercase tracking-wider leading-tight mb-6">
              The Gothic High Knight Collection
            </h2>
            <p className="text-gray-400 font-sans text-lg mb-8 max-w-xl">
              Our master armorers have painstakingly recreated one of the most iconic full plate harnesses in history. Functional, articulate, and breathtaking.
            </p>
            <Link href="/shop?category=Armor+Sets" className="inline-block px-10 py-4 bg-secondary text-[hsl(var(--bg-deep))] font-serif font-bold tracking-[2px] uppercase transition-all duration-300 hover:bg-white">
              Discover The Set
            </Link>
          </div>
          <div className="flex-1 flex justify-center">
            <img src="/images/full-body-armor.png" alt="Gothic Armor" className="max-h-[500px] object-contain drop-shadow-2xl" />
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold tracking-wider uppercase text-foreground">Explore The Armoury</h2>
            <div className="w-24 h-1 bg-primary mx-auto mt-6"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Plate Armor', img: '/images/breastplates.png' },
              { name: 'Weapons', img: '/images/sword.png' },
              { name: 'Chainmail', img: '/images/chainmail-shirt.png' },
            ].map((cat, i) => (
              <Link key={i} href={`/shop?category=${encodeURIComponent(cat.name)}`} className="group relative h-[400px] overflow-hidden bg-muted flex items-center justify-center border border-border">
                <img src={cat.img} alt={cat.name} className="w-3/4 h-3/4 object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-700 relative z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-20 flex flex-col justify-end p-8">
                  <h3 className="text-white font-serif font-bold text-2xl tracking-widest uppercase mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{cat.name}</h3>
                  <span className="text-secondary font-serif text-sm tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">Shop Collection →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured / Best Sellers */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-primary font-serif font-bold tracking-[3px] uppercase text-sm mb-2 block">Curated Selection</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold tracking-wider uppercase text-foreground">Editor's Picks</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Two Col Content: About & Blog */}
      <section className="bg-card border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
          <div className="p-12 md:p-24 flex flex-col justify-center items-center text-center">
            <h3 className="font-serif font-bold text-2xl tracking-widest uppercase mb-6">Our Craft</h3>
            <p className="text-muted-foreground mb-8 max-w-md">
              Located in Meerut, India, Zafex Enterprises preserves ancient metalworking techniques to bring history to life for modern collectors and re-enactors.
            </p>
            <Link href="/about" className="font-serif font-bold text-sm tracking-widest uppercase border border-foreground px-8 py-3 hover:bg-foreground hover:text-background transition-colors">
              Read Our Story
            </Link>
          </div>
          <div className="p-12 md:p-24 flex flex-col justify-center items-center text-center bg-muted/50">
            <h3 className="font-serif font-bold text-2xl tracking-widest uppercase mb-6">The Armoury Blog</h3>
            <p className="text-muted-foreground mb-8 max-w-md">
              Explore articles on armor care, historical analyses, and guides on preparing your kit for your next LARP or medieval event.
            </p>
            <Link href="/blog" className="font-serif font-bold text-sm tracking-widest uppercase border border-foreground px-8 py-3 hover:bg-foreground hover:text-background transition-colors">
              Read Articles
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-[hsl(var(--bg-deep))] border-t-[4px] border-primary">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h2 className="text-3xl font-serif font-bold text-white tracking-widest uppercase mb-4">Join The Guild</h2>
          <p className="text-gray-400 mb-8 font-sans">Subscribe for updates on new forgings, special events, and exclusive collections.</p>
          <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-4">
            <Input 
              type="email" 
              placeholder="YOUR EMAIL ADDRESS" 
              required
              className="bg-transparent border-gray-600 text-white placeholder:text-gray-500 rounded-none h-12 font-serif text-sm tracking-widest"
            />
            <Button type="submit" className="rounded-none h-12 px-8 font-serif font-bold tracking-widest uppercase bg-primary hover:bg-primary/90 text-white">
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </Layout>
  );
}