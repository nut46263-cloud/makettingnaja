import React, { useState, useEffect } from 'react';
import { Truck, ShieldCheck, Zap, Sparkles, Gift, Flame, ChevronLeft, ChevronRight, Tag } from 'lucide-react';
import { CATEGORIES } from '../data/mockData';

interface HeroBannerProps {
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  onOpenAuth: () => void;
}

const BANNERS = [
  {
    id: 1,
    title: 'SmartShop Blue Mega Sale 8.8',
    subtitle: 'ขนกองทัพสินค้าลดกระหน่ำสูงสุด 80% + โค้ดส่งฟรี 0 บาท',
    badge: 'ดีลเด็ดประจำวัน',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&auto=format&fit=crop&q=80',
    color: 'from-blue-950/90 to-indigo-900/80',
  },
  {
    id: 2,
    title: 'Gadget & Tech Expo 2026',
    subtitle: 'มือถือ หูฟัง สมาร์ทวอทช์ ลำโพงบลูทูธ คุณภาพศูนย์ไทย การันตีของแท้ 100%',
    badge: 'ของแท้การันตี',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200&auto=format&fit=crop&q=80',
    color: 'from-slate-900/90 to-blue-900/80',
  },
  {
    id: 3,
    title: 'คูปองส่วนลดสมาชิกใหม่ ลด 50%',
    subtitle: 'สมัครสมาชิก SmartShop วันนี้ รับทันทีส่วนลดไม่มีขั้นต่ำ พร้อมส่งฟรี',
    badge: 'สิทธิพิเศษสมาชิก',
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200&auto=format&fit=crop&q=80',
    color: 'from-blue-900/90 to-indigo-800/80',
  },
];

export const HeroBanner: React.FC<HeroBannerProps> = ({
  selectedCategory,
  setSelectedCategory,
  onOpenAuth,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % BANNERS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % BANNERS.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + BANNERS.length) % BANNERS.length);

  return (
    <div className="bg-slate-50 pb-6 pt-4">
      <div className="max-w-7xl mx-auto px-4">
        {/* Main Banner Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Main Hero Slider */}
          <div className="lg:col-span-2 relative rounded-2xl overflow-hidden shadow-lg h-[240px] sm:h-[320px]">
            {BANNERS.map((banner, idx) => (
              <div
                key={banner.id}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
              >
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-r ${banner.color} flex flex-col justify-center p-6 sm:p-10 text-white`}>
                  <span className="self-start bg-yellow-400 text-slate-900 font-extrabold text-xs px-3 py-1 rounded-full uppercase tracking-wider mb-2 shadow-sm">
                    {banner.badge}
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight max-w-lg leading-tight drop-shadow-md">
                    {banner.title}
                  </h2>
                  <p className="text-sm sm:text-base text-blue-100 mt-2 max-w-md line-clamp-2">
                    {banner.subtitle}
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    <button
                      onClick={onOpenAuth}
                      className="bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-bold px-5 py-2 rounded-xl text-sm transition shadow-md"
                    >
                      รับคูปองส่วนลดเลย
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Slide Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition backdrop-blur-xs"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition backdrop-blur-xs"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Slide Dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-2">
              {BANNERS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === currentSlide ? 'w-6 bg-yellow-400' : 'w-2 bg-white/60'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Side Promo Cards */}
          <div className="hidden lg:flex flex-col gap-4">
            <div className="flex-1 bg-gradient-to-br from-blue-700 to-indigo-800 rounded-2xl p-5 text-white shadow-md relative overflow-hidden flex flex-col justify-between">
              <div>
                <span className="bg-white/20 text-xs font-bold px-2.5 py-0.5 rounded-full text-white">
                  โค้ดลับประจำวัน
                </span>
                <h3 className="text-xl font-bold mt-2">โค้ดส่งฟรี 0 บาท</h3>
                <p className="text-xs text-blue-100 mt-1">ใช้ได้กับสินค้าทุกชิ้น ไม่มีขั้นต่ำ</p>
              </div>
              <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/20">
                <span className="font-mono text-sm bg-black/20 px-2 py-1 rounded-md font-bold">
                  SMARTFREE
                </span>
                <span className="text-xs font-semibold text-yellow-300">กดเก็บโค้ดแล้ว</span>
              </div>
            </div>

            <div className="flex-1 bg-gradient-to-br from-indigo-800 to-blue-900 rounded-2xl p-5 text-white shadow-md relative overflow-hidden flex flex-col justify-between">
              <div>
                <span className="bg-yellow-400 text-slate-900 text-xs font-extrabold px-2.5 py-0.5 rounded-full">
                  SmartCoins
                </span>
                <h3 className="text-xl font-bold mt-2">รับเงินคืน 20% Coins</h3>
                <p className="text-xs text-blue-100 mt-1">สะสมใช้เป็นส่วนลดเงินสดในรอบถัดไป</p>
              </div>
              <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/20">
                <span className="font-mono text-sm bg-black/20 px-2 py-1 rounded-md font-bold">
                  SMART10
                </span>
                <span className="text-xs font-semibold text-yellow-300">กดรับสิทธิ์</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Highlights Bar */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-4 rounded-2xl shadow-xs border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0 font-bold">
              <Truck className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800">ส่งฟรีทั่วไทย</h4>
              <p className="text-[11px] text-slate-500">ขั้นต่ำ 0 บาท ทุกวัน</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 font-bold">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800">การันตีของแท้</h4>
              <p className="text-[11px] text-slate-500">รับประกันคืนเงิน 100%</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 font-bold">
              <Zap className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800">จัดส่งไวใน 24 ชม.</h4>
              <p className="text-[11px] text-slate-500">ติดตามสถานะได้เรียลไทม์</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0 font-bold">
              <Sparkles className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800">คืนสินค้าง่าย</h4>
              <p className="text-[11px] text-slate-500">ภายใน 15 วัน ฟรีไม่มีค่าใช้จ่าย</p>
            </div>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="mt-6 bg-white p-4 rounded-2xl shadow-xs border border-slate-100">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-extrabold text-slate-800 flex items-center gap-2">
              <Tag className="w-4 h-4 text-blue-600" />
              <span>หมวดหมู่สินค้ายอดนิยม</span>
            </h3>
            <span className="text-xs text-blue-700 font-medium">SmartShop Mall</span>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 text-center">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`group flex flex-col items-center p-2 rounded-xl transition-all ${
                    isSelected
                      ? 'bg-blue-50 border border-blue-400 text-blue-900 shadow-xs scale-105'
                      : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="w-12 h-12 rounded-2xl overflow-hidden mb-1.5 border border-slate-100 group-hover:scale-105 transition shadow-xs">
                    <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-xs font-semibold leading-tight line-clamp-1">{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
