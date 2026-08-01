import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { FlashSale } from './components/FlashSale';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderHistoryModal } from './components/OrderHistoryModal';
import { UserProfileModal } from './components/UserProfileModal';
import { AuthModal } from './components/AuthModal';
import { NotificationToast } from './components/NotificationToast';
import { PRODUCTS, GRACE_USER, VOUCHERS } from './data/mockData';
import { Product, CartItem, User, Order, Voucher } from './types';
import { Flame, Sparkles, Filter, ShieldCheck, Heart, ArrowUp, RefreshCw } from 'lucide-react';

export default function App() {
  // Application States - Force login initially (user is null, auth modal open)
  const [user, setUser] = useState<User | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { product: PRODUCTS[0], quantity: 1 },
    { product: PRODUCTS[4], quantity: 2 },
  ]);

  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'ORD-892104',
      date: '28 ก.ค. 2026',
      items: [{ product: PRODUCTS[1], quantity: 1 }],
      totalAmount: 990,
      shippingFee: 0,
      discountAmount: 100,
      finalAmount: 890,
      status: 'completed',
      paymentMethod: 'พร้อมเพย์ QR Code',
      shippingAddress: GRACE_USER.addresses[0],
      trackingNumber: 'TH98230192',
    },
  ]);

  // Modal Control States - Initial forced auth modal open
  const [isAuthOpen, setIsAuthOpen] = useState(true);
  const [authInitialTab, setAuthInitialTab] = useState<'login' | 'register'>('login');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [appliedVoucher, setAppliedVoucher] = useState<Voucher | null>(VOUCHERS[0]);

  // Toast Notification State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeFilter, setActiveFilter] = useState<'all' | 'popular' | 'price-low' | 'price-high'>('all');

  // Add to Cart
  const handleAddToCart = (product: Product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    showToast(`เพิ่ม "${product.name.slice(0, 20)}..." ลงในตะกร้าแล้ว`);
  };

  // Buy Now
  const handleBuyNow = (product: Product, quantity = 1) => {
    handleAddToCart(product, quantity);
    setIsCartOpen(true);
  };

  // Cart quantity changes
  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  // Remove from cart
  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
    showToast('ลบสินค้าออกจากตะกร้าแล้ว');
  };

  // Proceed to Checkout
  const handleProceedToCheckout = (voucher: Voucher | null) => {
    setAppliedVoucher(voucher);
    setIsCartOpen(false);
    if (!user) {
      setAuthInitialTab('login');
      setIsAuthOpen(true);
    } else {
      setIsCheckoutOpen(true);
    }
  };

  // Complete Order
  const handleCompleteOrder = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
    showToast('สั่งซื้อสินค้าสำเร็จแล้ว!');
  };

  // Filtered Products
  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (activeFilter === 'popular') return b.soldCount - a.soldCount;
    if (activeFilter === 'price-low') return a.price - b.price;
    if (activeFilter === 'price-high') return b.price - a.price;
    return 0;
  });

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900 flex flex-col justify-between">
      {/* Header */}
      <Header
        user={user}
        cartItems={cartItems}
        onOpenAuth={(tab) => {
          setAuthInitialTab(tab || 'register');
          setIsAuthOpen(true);
        }}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenOrders={() => setIsOrdersOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
        onLogout={() => {
          setUser(null);
          setIsAuthOpen(true);
          showToast('ออกจากระบบเรียบร้อยแล้ว');
        }}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {/* Main Content Body */}
      <main className="flex-1 pb-16">
        {/* Banner Carousel & Highlight Features */}
        <HeroBanner
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          onOpenAuth={() => {
            setAuthInitialTab('register');
            setIsAuthOpen(true);
          }}
        />

        {/* Flash Sale Section */}
        <FlashSale
          products={PRODUCTS}
          onAddToCart={(p) => handleAddToCart(p, 1)}
          onSelectProduct={(p) => setSelectedProduct(p)}
        />

        {/* Recommended Products Feed */}
        <section className="max-w-7xl mx-auto px-4 mt-6">
          {/* Feed Header & Filters */}
          <div className="bg-white p-4 rounded-2xl shadow-xs border border-slate-200 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-black text-slate-900">สินค้าแนะนำสำหรับคุณ</h2>
              <span className="text-xs text-slate-400 font-medium hidden sm:inline">
                ({filteredProducts.length} รายการ)
              </span>
            </div>

            {/* Sorting Tabs */}
            <div className="flex items-center gap-2 text-xs font-bold overflow-x-auto pb-1 sm:pb-0">
              <span className="text-slate-400 font-normal shrink-0">เรียงตาม:</span>
              {[
                { id: 'all', label: 'ทั้งหมด' },
                { id: 'popular', label: 'ขายดีสุด' },
                { id: 'price-low', label: 'ราคาต่ำ - สูง' },
                { id: 'price-high', label: 'ราคาสูง - ต่ำ' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id as any)}
                  className={`px-3 py-1.5 rounded-xl transition shrink-0 ${
                    activeFilter === tab.id
                      ? 'bg-blue-700 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Product Cards Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white p-12 rounded-2xl text-center border border-slate-200 my-8">
              <p className="font-bold text-slate-700 text-base">ไม่พบสินค้าที่คุณค้นหา</p>
              <p className="text-xs text-slate-400 mt-1">ลองเปลี่ยนคำค้นหา หรือเลือกหมวดใหม่อีกครั้ง</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="mt-4 px-4 py-2 bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs"
              >
                ล้างการค้นหา
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={(p) => handleAddToCart(p, 1)}
                  onSelectProduct={(p) => setSelectedProduct(p)}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Shopee Style Footer */}
      <footer className="bg-slate-900 text-slate-300 text-xs border-t border-slate-800 pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-black text-white text-sm mb-3 uppercase tracking-wider flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-blue-600 text-white font-extrabold text-xs flex items-center justify-center">
                S
              </div>
              <span>ศูนย์ช่วยเหลือ SmartShop</span>
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li>สั่งซื้ออย่างไรให้คุ้มค่า</li>
              <li>การรับประกันและคืนสินค้า</li>
              <li>ติดตามสถานะพัสดุ</li>
              <li>การชำระเงินและความปลอดภัย</li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-white text-sm mb-3 uppercase tracking-wider">เกี่ยวกับ SmartShop</h4>
            <ul className="space-y-2 text-slate-400">
              <li>เกี่ยวกับเรา (SmartShop Thailand)</li>
              <li>ร่วมงานกับเรา</li>
              <li>นโยบายความเป็นส่วนตัว</li>
              <li>ข้อกำหนดและเงื่อนไข</li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-white text-sm mb-3 uppercase tracking-wider">วิธีการชำระเงิน</h4>
            <div className="flex flex-wrap gap-2 text-[10px] font-bold text-slate-800">
              <span className="bg-white px-2.5 py-1 rounded-md">พร้อมเพย์ QR</span>
              <span className="bg-white px-2.5 py-1 rounded-md">Visa / Mastercard</span>
              <span className="bg-white px-2.5 py-1 rounded-md">เก็บเงินปลายทาง</span>
              <span className="bg-white px-2.5 py-1 rounded-md">SmartCoins</span>
            </div>
          </div>

          <div>
            <h4 className="font-black text-white text-sm mb-3 uppercase tracking-wider">การันตีความปลอดภัย</h4>
            <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 flex items-center gap-3">
              <ShieldCheck className="w-8 h-8 text-blue-400 shrink-0" />
              <div>
                <p className="font-bold text-white text-xs">Shopee-Style Guaranteed</p>
                <p className="text-[11px] text-slate-400 mt-0.5">ช้อปปลอดภัย 100% คืนเงินทันทีเมื่อไม่ได้สินค้า</p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 pt-6 border-t border-slate-800 text-center text-slate-500 text-[11px]">
          <p>© 2026 SmartShop Online Shopping Platform. All rights reserved. โทนสีน้ำเงิน สไตล์ Shopee</p>
        </div>
      </footer>

      {/* ALL MODALS & DRAWERS */}
      <AuthModal
        isOpen={isAuthOpen}
        isForced={!user}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={(loggedInUser) => {
          setUser(loggedInUser);
          setIsAuthOpen(false);
          showToast(`เข้าสู่ระบบในชื่อ ${loggedInUser.fullName} แล้ว`);
        }}
        initialTab={authInitialTab}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(p, qty) => handleAddToCart(p, qty)}
        onBuyNow={(p, qty) => handleBuyNow(p, qty)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        user={user}
        appliedVoucher={appliedVoucher}
        onCompleteOrder={handleCompleteOrder}
        onOpenAuth={() => {
          setIsCheckoutOpen(false);
          setAuthInitialTab('login');
          setIsAuthOpen(true);
        }}
      />

      <OrderHistoryModal
        isOpen={isOrdersOpen}
        onClose={() => setIsOrdersOpen(false)}
        orders={orders}
        onReorder={(order) => {
          order.items.forEach((item) => handleAddToCart(item.product, item.quantity));
          setIsOrdersOpen(false);
          setIsCartOpen(true);
        }}
      />

      <UserProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        user={user}
        onUpdateUser={(updatedUser) => {
          setUser(updatedUser);
          showToast('อัปเดตข้อมูลส่วนตัวแล้ว');
        }}
      />

      <NotificationToast message={toastMessage} onClose={() => setToastMessage(null)} />
    </div>
  );
}
