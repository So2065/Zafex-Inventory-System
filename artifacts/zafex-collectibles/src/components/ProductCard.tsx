import { Link } from 'wouter';
import { Product } from '@/data/products';
import { useToast } from '@/hooks/use-toast';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { toast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    toast({
      title: "Added to Cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(product.price);

  return (
    <Link href={`/shop`} className="group flex flex-col bg-card border border-border shadow-sm hover:shadow-md transition-all duration-300 h-full hover:border-primary/50 relative overflow-hidden">
      {/* Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {product.isNew && (
          <span className="bg-secondary text-[hsl(var(--bg-deep))] text-[10px] font-serif font-bold uppercase tracking-widest py-1 px-2">
            New Arrival
          </span>
        )}
        {product.isFeatured && (
          <span className="bg-primary text-white text-[10px] font-serif font-bold uppercase tracking-widest py-1 px-2">
            Featured
          </span>
        )}
      </div>

      {/* Image Container */}
      <div className="relative aspect-[4/5] bg-muted overflow-hidden flex items-center justify-center p-6">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/10 z-0"></div>
        {product.image ? (
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500 relative z-10 drop-shadow-xl"
            onError={(e) => {
              // Fallback to placeholder if image not found
              (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHZpZXdCb3g9IjAgMCA4MDAgODAwIj48cmVjdCBmaWxsPSIjZWRlOWUzIiB3aWR0aD0iODAwIiBoZWlnaHQ9IjgwMCIvPjwvc3ZnPg==';
            }}
          />
        ) : (
          <div className="w-full h-full bg-input flex items-center justify-center text-muted-foreground relative z-10 font-serif tracking-widest text-sm uppercase">
            Image Pending
          </div>
        )}
        
        {/* Quick Add Button - Appears on hover */}
        <div className="absolute bottom-4 left-4 right-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-20">
          <button 
            onClick={handleAddToCart}
            className="w-full bg-primary hover:bg-primary/90 text-white font-serif font-bold tracking-widest text-xs uppercase py-3 flex items-center justify-center gap-2 transition-colors"
          >
            <ShoppingCart size={16} />
            Quick Add
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="text-[10px] text-muted-foreground font-serif uppercase tracking-[2px] mb-2">
          {product.category}
        </div>
        <h3 className="font-serif font-bold text-base text-foreground leading-snug mb-4 group-hover:text-primary transition-colors line-clamp-2">
          {product.name}
        </h3>
        <div className="mt-auto">
          <div className="font-sans font-medium text-lg text-foreground">
            {formattedPrice}
          </div>
        </div>
      </div>
    </Link>
  );
}