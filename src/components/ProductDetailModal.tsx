import React, { useState } from 'react';
import { X, Star, ShieldCheck, Truck, ShoppingCart, Heart, Minus, Plus, MapPin, Check, Sparkles } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (p: Product, qty: number) => void;
  onBuyNow: (p: Product, qty: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onBuyNow,
}) => {
  if (!product) return null;

  const [selectedImage, setSelectedImage] = useState(product.image);
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden my-8 border border-slate-100">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          {/* Left Column: Image Gallery */}
          <div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 mb-3 shadow-inner">
              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnail selector */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {[product.image, ...(product.images || [])].map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition ${
                    selectedImage === img ? 'border-blue-600 ring-2 ring-blue-100' : 'border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumb" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Seller Guarantee */}
            <div className="mt-4 p-3 bg-blue-50/50 rounded-xl border border-blue-100 flex items-center gap-3 text-xs text-blue-900">
              <ShieldCheck className="w-5 h-5 text-blue-700 shrink-0" />
              <div>
                <p className="font-bold">SmartShop Mall การันตี</p>
                <p className="text-slate-600 text-[11px]">ได้รับสินค้าแน่นอน หรือคืนเงินเต็มจำนวน 100%</p>
              </div>
            </div>
          </div>

          {/* Right Column: Product Info & Actions */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-blue-600 text-white font-extrabold text-[10px] px-2 py-0.5 rounded-md">
                  SmartMall
                </span>
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-slate-400" />
                  <span>จัดส่งจาก {product.location}</span>
                </span>
              </div>

              <h2 className="text-lg font-bold text-slate-900 leading-snug mb-3">
                {product.name}
              </h2>

              {/* Rating & Sold */}
              <div className="flex items-center gap-4 text-xs text-slate-600 mb-4 bg-slate-50 p-2.5 rounded-xl">
                <div className="flex items-center gap-1">
                  <span className="font-bold text-amber-600 text-sm">{product.rating}</span>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                </div>
                <span className="text-slate-300">|</span>
                <span>{product.reviewCount} รีวิว</span>
                <span className="text-slate-300">|</span>
                <span className="font-semibold text-slate-800">ขายแล้ว {product.soldCount} ชิ้น</span>
              </div>

              {/* Price Banner */}
              <div className="p-4 bg-gradient-to-r from-blue-50 via-indigo-50 to-blue-100/60 rounded-2xl border border-blue-100 mb-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-extrabold text-blue-700">
                    ฿{product.price.toLocaleString()}
                  </span>
                  {product.originalPrice > product.price && (
                    <>
                      <span className="text-sm text-slate-400 line-through">
                        ฿{product.originalPrice.toLocaleString()}
                      </span>
                      <span className="bg-yellow-400 text-slate-900 font-extrabold text-xs px-2 py-0.5 rounded-md">
                        ลด {product.discountPercent}%
                      </span>
                    </>
                  )}
                </div>
                <div className="mt-2 flex items-center gap-2 text-xs text-emerald-700 font-medium">
                  <Truck className="w-4 h-4 text-emerald-600" />
                  <span>โค้ดส่งฟรี 0 บาท เมื่อช้อปครบ 99 บาท</span>
                </div>
              </div>

              {/* Specs List */}
              {product.specs && (
                <div className="mb-4">
                  <h4 className="text-xs font-bold text-slate-700 mb-2">คุณสมบัติสินค้า</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {product.specs.map((sp, idx) => (
                      <div key={idx} className="bg-slate-50 p-2 rounded-lg">
                        <span className="text-slate-500 block text-[10px]">{sp.label}</span>
                        <span className="font-semibold text-slate-800">{sp.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-xs font-bold text-slate-700">จำนวน:</span>
                <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-slate-200 text-slate-600 transition"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-bold text-slate-800">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 hover:bg-slate-200 text-slate-600 transition"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-xs text-slate-400">มีสินค้าพร้อมส่งในสต็อก</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => {
                  onAddToCart(product, quantity);
                  onClose();
                }}
                className="flex-1 py-3 bg-blue-50 hover:bg-blue-100 text-blue-800 font-bold text-sm rounded-xl border border-blue-300 transition flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-4 h-4 text-blue-700" />
                <span>เพิ่มลงตะกร้า</span>
              </button>

              <button
                onClick={() => {
                  onBuyNow(product, quantity);
                  onClose();
                }}
                className="flex-1 py-3 bg-gradient-to-r from-blue-700 to-indigo-800 hover:from-blue-800 hover:to-indigo-900 text-white font-bold text-sm rounded-xl shadow-md transition flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>ซื้อสินค้าเลย</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
