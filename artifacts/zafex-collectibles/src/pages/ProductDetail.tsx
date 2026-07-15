import React, { useState } from 'react';
import { useParams, Link } from 'wouter';
import { PRODUCTS } from '@/data/products';
import { Heart, ShieldCheck, Truck, RefreshCcw, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ProductDetail = () => {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === id);
  const { toast } = useToast();
  const [qty, setQty] = useState(1);
  const [mainImg, setMainImg] = useState(product?.image);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#f5f0e8] flex flex-col items-center justify-center">
        <h1 className="font-serif text-4xl mb-4 text-[#1a1a18]">Product Not Found</h1>
        <Link href="/shop" className="text-[#d4af37] font-serif uppercase tracking-[2px] hover:underline">Return to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    toast({
      title: "Added to cart!",
      description: `${qty}x ${product.name} has been added to your cart.`,
    });
  };

  return (
    <div className="min-h-screen bg-[#f5f0e8]">
      <div className="container mx-auto px-8 py-12">
        {/* Breadcrumb */}
        <div className="font-serif text-[11px] uppercase tracking-[2px] text-[#d4af37] mb-12 flex items-center gap-2">
          <Link href="/" className="hover:text-[#1a1a18] transition-colors">HOME</Link>
          <span className="text-[#d4cfc7]">/</span>
          <Link href="/shop" className="hover:text-[#1a1a18] transition-colors">SHOP</Link>
          <span className="text-[#d4cfc7]">/</span>
          <span className="text-[#1a1a18]">{product.name}</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left Column - Images */}
          <div className="w-full lg:w-1/2 flex flex-col gap-4">
            <div className="w-full aspect-square bg-[#ede9e3] relative">
              <img src={mainImg || product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex gap-4">
              {[product.image, product.image, product.image].map((img, i) => (
                <button 
                  key={i} 
                  onClick={() => setMainImg(img)}
                  className={`w-[80px] h-[80px] bg-[#ede9e3] border-2 transition-colors ${mainImg === img ? 'border-[#1a1a18]' : 'border-transparent hover:border-[#d4cfc7]'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column - Details */}
          <div className="w-full lg:w-1/2 lg:pl-10 flex flex-col">
            {product.badge && (
              <div className={`inline-flex self-start px-3 py-1 mb-4 font-serif text-[10px] uppercase tracking-[1px] ${
                product.badge === 'new' ? 'bg-[#1a1a18] text-white' : 'bg-[#d4af37] text-[#1a1a18]'
              }`}>
                {product.badge}
              </div>
            )}
            
            <h1 className="font-serif text-[36px] font-bold text-[#1a1a18] leading-tight mb-4">
              {product.name}
            </h1>
            
            <p className="font-sans text-[24px] text-[#d4af37] font-semibold mb-8">
              ₹{product.price.toLocaleString('en-IN')}
            </p>
            
            <p className="font-sans text-[14px] text-[#4a4a4a] leading-[1.8] mb-8">
              {product.desc || "An exquisite piece crafted with historical accuracy and premium materials. Meticulously detailed by our master artisans to withstand the rigors of display and light reenactment. Every piece carries the heritage of the past."}
            </p>

            <div className="flex flex-col gap-3 mb-10 py-6 border-y border-[#d4cfc7]">
              <div className="flex items-center gap-4">
                <span className="font-serif text-[12px] uppercase tracking-[1px] text-[#1a1a18] font-bold w-[100px]">Category:</span>
                <span className="font-sans text-[13px] text-[#4a4a4a] capitalize">{product.cat} / {product.sub.replace('-', ' ')}</span>
              </div>
              {product.tags && (
                <div className="flex items-center gap-4">
                  <span className="font-serif text-[12px] uppercase tracking-[1px] text-[#1a1a18] font-bold w-[100px]">Tags:</span>
                  <span className="font-sans text-[13px] text-[#4a4a4a]">{product.tags.join(', ')}</span>
                </div>
              )}
              <div className="flex items-center gap-4">
                <span className="font-serif text-[12px] uppercase tracking-[1px] text-[#1a1a18] font-bold w-[100px]">Availability:</span>
                <span className="font-sans text-[13px] text-green-700 font-medium">✓ In Stock</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-serif text-[12px] uppercase tracking-[1px] text-[#1a1a18] font-bold w-[100px]">Shipping:</span>
                <span className="font-sans text-[13px] text-[#4a4a4a]">Free above ₹5,000 · Worldwide</span>
              </div>
            </div>

            <div className="flex items-center gap-4 mb-10">
              <div className="flex h-[52px] border border-[#d4cfc7]">
                <button 
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-[40px] flex items-center justify-center font-serif text-[#1a1a18] hover:bg-black/5"
                >−</button>
                <div className="w-[40px] flex items-center justify-center font-sans text-[14px] text-[#1a1a18] border-x border-[#d4cfc7]">
                  {qty}
                </div>
                <button 
                  onClick={() => setQty(qty + 1)}
                  className="w-[40px] flex items-center justify-center font-serif text-[#1a1a18] hover:bg-black/5"
                >+</button>
              </div>
              
              <button 
                onClick={handleAddToCart}
                className="flex-1 h-[52px] bg-[#1a1a18] text-white font-serif text-[12px] uppercase font-bold tracking-[2px] hover:bg-[#d4af37] transition-colors"
              >
                + ADD TO CART
              </button>

              <button className="w-[52px] h-[52px] border border-[#d4cfc7] flex items-center justify-center text-[#1a1a18] hover:bg-[#d4af37] hover:border-[#d4af37] hover:text-white transition-all">
                <Heart size={20} strokeWidth={1.5} />
              </button>
            </div>

            {/* Trust Icons */}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              {[
                { icon: ShieldCheck, label: "Secure Payment" },
                { icon: Truck, label: "Fast Shipping" },
                { icon: CheckCircle2, label: "Authentic Quality" },
                { icon: RefreshCcw, label: "Easy Returns" }
              ].map((trust, i) => (
                <div key={i} className="flex items-center gap-2">
                  <trust.icon size={16} className="text-[#d4af37]" />
                  <span className="font-sans text-[12px] text-[#6b6b6b]">{trust.label}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
