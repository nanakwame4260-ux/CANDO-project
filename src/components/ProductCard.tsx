import React from 'react';
import { Heart, ShoppingBag, MessageCircle, ArrowUpRight, BatteryCharging } from 'lucide-react';
import { Product, buildWhatsAppUrl, formatGHC } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
  layout?: 'grid' | 'list';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, layout = 'grid' }) => {
  const { navigate, addToCart, isWishlisted, toggleWishlist } = useStore();
  const wishlisted = isWishlisted(product.id);

  const whatsappUrl = buildWhatsAppUrl(
    `Hello CANDO, I am interested in the ${product.name} (${product.defaultStorage}, ${product.defaultCondition}) listed at ${formatGHC(product.price)}. Please confirm availability.`
  );

  if (layout === 'list') {
    return (
      <article className="bg-pure-white rounded-xl border border-border-grey/80 p-4 sm:p-5 flex flex-col sm:flex-row gap-5 hover:shadow-md transition-all">
        <button
          type="button"
          onClick={() => navigate('/product', { productId: product.id })}
          className="w-full sm:w-52 aspect-[4/3] sm:aspect-square rounded-lg bg-surface-container-low overflow-hidden shrink-0 cursor-pointer"
        >
          <SafeImage
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </button>

        <div className="flex-1 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-muted-text">
                  {product.category} · {product.defaultCondition}
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/product', { productId: product.id })}
                  className="font-display text-lg font-bold text-on-surface hover:text-primary transition-colors text-left mt-0.5 cursor-pointer"
                >
                  {product.name}
                </button>
              </div>
              <button
                type="button"
                aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                onClick={() => toggleWishlist(product.id)}
                className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                  wishlisted
                    ? 'bg-error-container/50 border-error/30 text-error'
                    : 'bg-surface-container-low border-transparent text-on-surface-variant hover:text-error'
                }`}
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <p className="text-sm text-on-surface-variant mt-2 line-clamp-2">{product.shortDescription}</p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-3 text-xs font-medium text-on-surface-variant">
              <span>{product.defaultStorage}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-success-green font-semibold">
                <BatteryCharging className="w-3.5 h-3.5" />
                {product.batteryHealth}
              </span>
              <span aria-hidden="true">·</span>
              <span>{product.hubs[0]}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border-grey/60">
            <div>
              <span className="font-display text-xl font-extrabold text-primary tabular-nums">
                {formatGHC(product.price)}
              </span>
              {product.originalPrice && (
                <span className="ml-2 text-xs text-muted-text line-through tabular-nums">
                  {formatGHC(product.originalPrice)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => addToCart(product)}
                className="px-4 py-2.5 rounded-lg bg-primary-container hover:bg-blue-hover text-pure-white text-sm font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Bag</span>
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2.5 rounded-lg bg-whatsapp-green/12 hover:bg-whatsapp-green text-success-green hover:text-pure-white text-sm font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group bg-pure-white rounded-xl border border-border-grey/80 overflow-hidden flex flex-col justify-between hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
      <div>
        <div className="relative aspect-[4/3] bg-surface-container-low overflow-hidden">
          <button
            type="button"
            onClick={() => navigate('/product', { productId: product.id })}
            className="w-full h-full block cursor-pointer"
          >
            <SafeImage
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </button>
          <button
            type="button"
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            onClick={() => toggleWishlist(product.id)}
            className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-pure-white/95 shadow-sm flex items-center justify-center transition-colors cursor-pointer ${
              wishlisted ? 'text-error' : 'text-on-surface-variant hover:text-error'
            }`}
          >
            <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>

        <div className="p-4 pb-3">
          <p className="text-xs font-medium text-muted-text truncate">
            {product.category} · {product.defaultCondition} · {product.defaultStorage}
          </p>
          <button
            type="button"
            onClick={() => navigate('/product', { productId: product.id })}
            className="font-display text-base font-bold text-on-surface hover:text-primary transition-colors text-left mt-1 line-clamp-1 cursor-pointer flex items-center gap-1 w-full"
          >
            <span className="truncate">{product.name}</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-70 shrink-0 transition-opacity" />
          </button>
          <p className="text-xs font-semibold text-success-green mt-1.5 flex items-center gap-1 truncate">
            <BatteryCharging className="w-3.5 h-3.5 shrink-0" />
            <span>{product.batteryHealth}</span>
          </p>
        </div>
      </div>

      <div className="p-4 pt-2 flex flex-col gap-3">
        <div className="flex items-baseline justify-between gap-2">
          <div>
            <span className="font-display text-lg font-extrabold text-primary tabular-nums">
              {formatGHC(product.price)}
            </span>
            {product.originalPrice && (
              <span className="ml-1.5 text-xs text-muted-text line-through tabular-nums">
                {formatGHC(product.originalPrice)}
              </span>
            )}
          </div>
          <span className="text-[11px] font-semibold text-on-surface-variant">In Stock</span>
        </div>

        <div className="grid grid-cols-5 gap-2">
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="col-span-4 py-2.5 px-3 rounded-lg bg-primary-container hover:bg-blue-hover text-pure-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span>Add to Bag</span>
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire about ${product.name} on WhatsApp`}
            className="col-span-1 py-2.5 rounded-lg bg-whatsapp-green/12 hover:bg-whatsapp-green text-success-green hover:text-pure-white flex items-center justify-center transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
          </a>
        </div>
      </div>
    </article>
  );
};
