import React, { useState } from 'react';
import { Search, ShoppingCart, User as UserIcon, Bell, Ticket, Package, Sparkles, LogOut, Heart, HelpCircle, Flame } from 'lucide-react';
import { User, CartItem } from '../types';

interface HeaderProps {
  user: User | null;
  cartItems: CartItem[];
  onOpenAuth: (tab?: 'login' | 'register') => void;
  onOpenCart: () => void;
  onOpenOrders: () => void;
  onOpenProfile: () => void;
  onLogout: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  cartItems,
  onOpenAuth,
  onOpenCart,
  onOpenOrders,
  onOpenProfile,
  onLogout,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
}) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white shadow-lg">
      {/* Top Utility Bar */}
      <div className="border-b border-white/10 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-blue-100">
          <div className="flex items-center gap-4">
            <span className="hover:text-white cursor-pointer transition">ศูนย์ผู้ขาย SmartShop</span>
            <span className="hidden sm:inline hover:text-white cursor-pointer transition">เริ่มขายสินค้า</span>
            <span className="hidden md:inline hover:text-white cursor-pointer transition">ดาวน์โหลดแอปพลิเคชัน</span>
            <span className="flex items-center gap-1 text-yellow-300 font-semibold bg-white/10 px-2 py-0.5 rounded-full">
              <Sparkles className="w-3 h-3 text-yellow-300" />
              <span>ส่งฟรี 0 บาท ทั้งแอป</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1 hover:text-white transition">
              <Bell className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">การแจ้งเตือน</span>
            </button>
            <button className="flex items-center gap-1 hover:text-white transition">
              <HelpCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">ช่วยเหลือ</span>
            </button>

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center gap-1.5 hover:text-white font-medium bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded-full transition"
                >
                  <div className="w-4.5 h-4.5 rounded-full bg-blue-400 text-blue-950 font-black flex items-center justify-center text-[10px]">
                    {user.fullName.charAt(0)}
                  </div>
                  <span className="max-w-[120px] truncate">{user.fullName}</span>
                </button>

                {/* Profile Dropdown */}
                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white text-slate-800 rounded-xl shadow-xl py-2 z-50 border border-slate-100">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="font-bold text-sm text-slate-900 truncate">{user.fullName}</p>
                      <p className="text-xs text-slate-500 truncate">{user.email}</p>
                      <div className="mt-1 flex items-center gap-1 text-xs text-amber-600 font-semibold">
                        <Sparkles className="w-3 h-3 text-amber-500" />
                        <span>{user.coins} SmartCoins</span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setShowProfileMenu(false);
                        onOpenProfile();
                      }}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-blue-50 hover:text-blue-700 flex items-center gap-2 font-medium"
                    >
                      <UserIcon className="w-4 h-4 text-blue-600" />
                      บัญชีของฉัน
                    </button>

                    <button
                      onClick={() => {
                        setShowProfileMenu(false);
                        onOpenOrders();
                      }}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-blue-50 hover:text-blue-700 flex items-center gap-2 font-medium"
                    >
                      <Package className="w-4 h-4 text-blue-600" />
                      คำสั่งซื้อของฉัน
                    </button>

                    <div className="border-t border-slate-100 my-1"></div>

                    <button
                      onClick={() => {
                        setShowProfileMenu(false);
                        onLogout();
                      }}
                      className="w-full text-left px-4 py-2 text-xs text-red-600 hover:bg-red-50 flex items-center gap-2 font-medium"
                    >
                      <LogOut className="w-4 h-4 text-red-500" />
                      ออกจากระบบ
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onOpenAuth('register')}
                  className="font-semibold text-white hover:text-yellow-200 transition"
                >
                  สมัครสมาชิก
                </button>
                <span className="text-white/40">|</span>
                <button
                  onClick={() => onOpenAuth('login')}
                  className="bg-white text-blue-900 font-bold px-3 py-0.5 rounded-full hover:bg-blue-50 transition shadow-xs"
                >
                  เข้าสู่ระบบ
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Search Bar & Branding */}
      <div className="max-w-7xl mx-auto px-4 py-3.5 flex items-center gap-4 sm:gap-8">
        {/* Brand Logo */}
        <div
          onClick={() => {
            setSelectedCategory('all');
            setSearchQuery('');
          }}
          className="cursor-pointer flex items-center gap-2 group shrink-0"
        >
          <div className="w-10 h-10 rounded-xl bg-white text-blue-800 flex items-center justify-center font-black text-xl shadow-md group-hover:scale-105 transition">
            S
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight leading-none text-white flex items-center gap-1">
              Smart<span className="text-yellow-300">Shop</span>
            </h1>
            <p className="text-[10px] text-blue-200 font-medium tracking-widest uppercase">
              Blue Edition
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl relative">
          <div className="relative flex items-center">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาสินค้า เช่น หูฟัง, หูฟังไร้สาย, แก้วเก็บความเย็น..."
              className="w-full pl-4 pr-12 py-2.5 rounded-xl text-slate-800 text-sm bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-yellow-300 shadow-md"
            />
            <button
              onClick={() => {}}
              className="absolute right-1.5 p-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg transition"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Hot Keywords */}
          <div className="hidden md:flex gap-3 text-[11px] text-blue-100 mt-1.5 overflow-hidden font-medium">
            <span className="opacity-75">คำค้นฮิต:</span>
            {['หูฟัง ANC', 'Smart Watch', 'กล้องวงจรปิด', 'แก้วเก็บความเย็น', 'สกินแคร์'].map((kw) => (
              <button
                key={kw}
                onClick={() => setSearchQuery(kw)}
                className="hover:text-yellow-200 transition"
              >
                {kw}
              </button>
            ))}
          </div>
        </div>

        {/* Action Icons: Orders & Cart */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenOrders}
            className="p-2.5 rounded-xl hover:bg-white/10 text-white transition flex flex-col items-center relative"
            title="รายการสั่งซื้อ"
          >
            <Package className="w-6 h-6" />
            <span className="text-[10px] hidden sm:block mt-0.5">คำสั่งซื้อ</span>
          </button>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="relative p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition flex items-center gap-2 border border-white/20"
          >
            <ShoppingCart className="w-6 h-6 text-yellow-300" />
            <div className="hidden sm:block text-left pr-1">
              <p className="text-[10px] text-blue-200 font-medium">ตะกร้าสินค้า</p>
              <p className="text-xs font-bold text-white leading-tight">{totalCartCount} ชิ้น</p>
            </div>
            {totalCartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-yellow-400 text-slate-900 font-extrabold text-xs w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce">
                {totalCartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
