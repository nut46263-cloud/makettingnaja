import React, { useState, useEffect } from 'react';
import { Flame, Clock, Sparkles, ShoppingBag } from 'lucide-react';
import { Product } from '../types';

interface FlashSaleProps {
  products: Product[];
  onAddToCart: (p: Product) => void;
  onSelectProduct: (p: Product) => void;
}

export const FlashSale: React.FC<FlashSaleProps> = ({
  products,
  onAddToCart,
  onSelectProduct,
}) => {
  const flashProducts = products.filter((p) => p.isFlashSale);

  const [timeLeft, setTimeLeft] = useState({ hours: 3, minutes: 42, seconds: 15 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 5, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (flashProducts.length === 0) return null;

  return (
    <section className="bg-gradient-to-br from-blue-950 via-indigo-950 to-slate-900 py-6 text-white my-6 shadow-md relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Flash Sale Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-yellow-400 text-slate-900 px-3 py-1 rounded-full font-black text-sm tracking-wider uppercase shadow-md animate-pulse">
              <Flame className="w-5 h-5 text-amber-600 fill-amber-500" />
              <span>FLASH SALE</span>
            </div>
            <span className="text-xs text-blue-200 hidden md:inline font-medium">
              สินค้าลดราคาพิเศษจำกัดเวลา!
            </span>
          </div>

          {/* Countdown Clock */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-blue-100 font-medium flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-yellow-300" />
              <span>จบในอีก:</span>
            </span>
            <div className="flex items-center gap-1 font-mono font-bold text-sm text-slate-900">
              <span className="bg-yellow-300 px-2 py-0.5 rounded-md shadow-xs">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="text-yellow-300 font-bold">:</span>
              <span className="bg-yellow-300 px-2 py-0.5 rounded-md shadow-xs">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="text-yellow-300 font-bold">:</span>
              <span className="bg-yellow-300 px-2 py-0.5 rounded-md shadow-xs">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>

        {/* Flash Sale Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {flashProducts.map((product) => {
            const stock = product.flashSaleStock || 100;
            const sold = product.flashSaleSold || 80;
            const percentage = Math.round((sold / stock) * 100);

            return (
              <div
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className="bg-white rounded-2xl p-3 text-slate-800 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between relative group border border-blue-100/20"
              >
                <div className="absolute top-2 right-2 bg-yellow-400 text-slate-900 font-black text-xs px-2 py-0.5 rounded-md shadow-xs z-10">
                  -{product.discountPercent}%
                </div>

                <div>
                  <div className="relative aspect-square rounded-xl overflow-hidden mb-2.5 bg-slate-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  </div>

                  <h3 className="text-xs font-semibold text-slate-800 line-clamp-2 h-8 leading-tight mb-2">
                    {product.name}
                  </h3>
                </div>

                <div>
                  <div className="flex items-baseline gap-1.5 mb-2">
                    <span className="text-base font-extrabold text-blue-700">
                      ฿{product.price.toLocaleString()}
                    </span>
                    <span className="text-[11px] text-slate-400 line-through">
                      ฿{product.originalPrice.toLocaleString()}
                    </span>
                  </div>

                  {/* Stock Progress Bar */}
                  <div className="relative bg-blue-100 h-3.5 rounded-full overflow-hidden mb-2.5">
                    <div
                      className="bg-gradient-to-r from-blue-600 to-indigo-700 h-full rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    ></div>
                    <span className="absolute inset-0 text-[9px] font-extrabold text-slate-800 flex items-center justify-center tracking-tight">
                      {percentage >= 90 ? '🔥 ด่วน! จะหมดแล้ว' : `ขายแล้ว ${sold} ชิ้น`}
                    </span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToCart(product);
                    }}
                    className="w-full py-1.5 bg-gradient-to-r from-blue-700 to-indigo-800 hover:from-blue-800 hover:to-indigo-900 text-white font-bold text-xs rounded-xl transition shadow-xs flex items-center justify-center gap-1"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>ซื้อเลย</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
