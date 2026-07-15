import React from 'react';
import { Link } from 'wouter';
import { Plus } from 'lucide-react';
import { Product } from '@/data/products';
import { useToast } from '@/hooks/use-toast';

export const ProductCard = ({ product }: { product: Product }) => {
  const { toast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toast({
      title: "Added to cart!",
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <Link href={`/shop/${product.id}`} className="block group w-full" data-testid={`card-product-${product.id}`}>
      <div className="relative overflow-hidden aspect-[3/4] bg-[#ede9e3]">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Badge */}
        {product.badge && (
          <div className={`absolute top-0 left-0 px-3 py-1 font-serif text-[10px] uppercase tracking-[1px] z-10 ${
            product.badge === 'new' ? 'bg-[#1a1a18] text-white' : 'bg-[#d4af37] text-[#1a1a18]'
          }`}>
            {product.badge}
          </div>
        )}

        {/* Hover Add Button */}
        <button 
          onClick={handleAddToCart}
          className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-[#1a1a18] text-white flex items-center justify-center opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 z-20 hover:bg-[#d4af37]"
          aria-label="Add to cart"
        >
          <Plus size={20} strokeWidth={2} />
        </button>
      </div>

      <div className="bg-white p-4">
        <h3 className="font-serif text-[14px] text-[#1a1a18] group-hover:text-[#d4af37] transition-colors leading-tight mb-1 truncate">
          {product.name}
        </h3>
        <p className="font-sans text-[13px] text-[#1a1a18]">
          ₹{product.price.toLocaleString('en-IN')}
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;
