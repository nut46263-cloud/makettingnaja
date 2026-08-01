import React from 'react';
import { Star, ShoppingCart, MapPin, Truck } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  onSelectProduct: (p: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onSelectProduct,
}) => {
  return (
    <div
      onClick={() => onSelectProduct(product)}
      className="bg-white rounded-2xl p-3 shadow-xs hover:shadow-lg transition-all duration-200 border border-slate-100 hover:border-blue-300 cursor-pointer flex flex-col justify-between group relative"
    >
      {/* Top Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
        {product.freeShipping && (
          <span className="bg-emerald-600 text-white font-bold text-[10px] px-2 py-0.5 rounded-md shadow-xs flex items-center gap-1">
            <Truck className="w-3 h-3" />
            <span>ส่งฟรี</span>
          </span>
        )}
      </div>

      {product.discountPercent > 0 && (
        <div className="absolute top-3 right-3 z-10 bg-yellow-400 text-slate-900 font-extrabold text-[11px] px-1.5 py-0.5 rounded-md shadow-xs">
          -{product.discountPercent}%
        </div>
      )}

      <div>
        {/* Product Image */}
        <div className="relative aspect-square rounded-xl overflow-hidden mb-3 bg-slate-50">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
        </div>

        {/* Product Title */}
        <h3 className="text-xs font-semibold text-slate-800 line-clamp-2 leading-relaxed mb-2 group-hover:text-blue-700 transition">
          {product.name}
        </h3>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-2">
          {product.tags?.map((tag, i) => (
            <span
              key={i}
              className="text-[10px] bg-blue-50 text-blue-800 border border-blue-200 font-medium px-1.5 py-0.2 rounded"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div>
        {/* Rating & Sold count */}
        <div className="flex items-center justify-between text-[11px] text-slate-500 mb-2">
          <div className="flex items-center gap-1 text-amber-500">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            <span className="font-bold text-slate-700">{product.rating}</span>
            <span className="text-slate-400">({product.reviewCount})</span>
          </div>
          <span>ขายแล้ว {product.soldCount > 1000 ? `${(product.soldCount / 1000).toFixed(1)}พัน` : product.soldCount}</span>
        </div>

        {/* Price & Location */}
        <div className="flex items-end justify-between border-t border-slate-100 pt-2.5 mt-1">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-extrabold text-blue-700">
                ฿{product.price.toLocaleString()}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-[11px] text-slate-400 line-through">
                  ฿{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
            <p className="text-[10px] text-slate-400 flex items-center gap-0.5 mt-0.5">
              <MapPin className="w-2.5 h-2.5 text-slate-400" />
              <span>{product.location}</span>
            </p>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="p-2 bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white rounded-xl transition border border-blue-200 hover:border-blue-600 shadow-xs active:scale-95"
            title="เพิ่มลงตะกร้า"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
