import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, Ticket, ShoppingBag, ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { CartItem, Voucher } from '../types';
import { VOUCHERS } from '../data/mockData';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: (appliedVoucher: Voucher | null) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  const [voucherCode, setVoucherCode] = useState('');
  const [appliedVoucher, setAppliedVoucher] = useState<Voucher | null>(VOUCHERS[0]);
  const [voucherError, setVoucherError] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  let discountValue = 0;
  let shippingFee = subtotal > 0 ? 40 : 0;

  if (appliedVoucher) {
    if (appliedVoucher.discountType === 'shipping') {
      shippingFee = Math.max(0, shippingFee - appliedVoucher.discountValue);
    } else if (appliedVoucher.discountType === 'percent') {
      discountValue = Math.round((subtotal * appliedVoucher.discountValue) / 100);
    } else if (appliedVoucher.discountType === 'fixed') {
      discountValue = appliedVoucher.discountValue;
    }
  }

  const finalTotal = Math.max(0, subtotal - discountValue + shippingFee);

  const handleApplyVoucher = () => {
    setVoucherError('');
    const code = voucherCode.trim().toUpperCase();
    const found = VOUCHERS.find((v) => v.code === code);
    if (!found) {
      setVoucherError('ไม่พบโค้ดส่วนลดนี้ หรือหมดอายุแล้ว');
      return;
    }
    if (subtotal < found.minSpend) {
      setVoucherError(`ขั้นต่ำการใช้โค้ดนี้คือ ฿${found.minSpend}`);
      return;
    }
    setAppliedVoucher(found);
    setVoucherCode('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-xs flex justify-end">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between relative animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-blue-900 to-indigo-900 text-white flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-yellow-300" />
            <h3 className="font-bold text-base">ตะกร้าสินค้าของคุณ ({cartItems.length})</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/10 text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free shipping banner */}
        <div className="bg-amber-50 p-3 border-b border-amber-200 text-xs text-amber-900 flex items-center justify-between">
          <span>
            {subtotal >= 99
              ? '🎉 คุณได้รับสิทธิ์ส่งฟรี 0 บาท เรียบร้อยแล้ว!'
              : `ช้อปอีก ฿${99 - subtotal} เพื่อรับสิทธิ์โค้ดส่งฟรี 0 บาท`}
          </span>
          <span className="font-bold text-amber-700 shrink-0">SmartFree</span>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400">
              <ShoppingBag className="w-16 h-16 text-slate-200 mb-3" />
              <p className="font-bold text-slate-600 text-sm">ยังไม่มีสินค้าในตะกร้า</p>
              <p className="text-xs text-slate-400 mt-1">เลือกซื้อสินค้าโปรโมชั่นสุดคุ้มได้เลย</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.product.id}
                className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100 relative group"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-semibold text-slate-800 truncate">
                    {item.product.name}
                  </h4>
                  <p className="text-xs font-extrabold text-blue-700 mt-0.5">
                    ฿{item.product.price.toLocaleString()}
                  </p>

                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center border border-slate-200 rounded-lg bg-white">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, -1)}
                        className="p-1 text-slate-500 hover:bg-slate-100 rounded-l-lg"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-bold text-slate-800">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, 1)}
                        className="p-1 text-slate-500 hover:bg-slate-100 rounded-r-lg"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="text-red-500 hover:text-red-700 p-1 text-xs"
                      title="ลบออก"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Vouchers & Checkout Footer */}
        {cartItems.length > 0 && (
          <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                <Ticket className="w-3.5 h-3.5 text-blue-600" />
                <span>โค้ดส่วนลด / คูปอง</span>
              </label>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={voucherCode}
                  onChange={(e) => setVoucherCode(e.target.value)}
                  placeholder="เช่น SMARTFREE, SMART10"
                  className="flex-1 px-3 py-1.5 text-xs border border-slate-300 rounded-xl outline-none focus:border-blue-600 uppercase font-mono"
                />
                <button
                  onClick={handleApplyVoucher}
                  className="px-3 py-1.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded-xl transition"
                >
                  ใช้งาน
                </button>
              </div>

              {voucherError && <p className="text-[11px] text-red-600 font-medium">{voucherError}</p>}

              {appliedVoucher && (
                <div className="flex items-center justify-between text-xs bg-emerald-50 text-emerald-800 p-2 rounded-xl border border-emerald-200 mt-1">
                  <div className="flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="font-bold">{appliedVoucher.code}</span>
                    <span className="text-[11px] text-emerald-700">({appliedVoucher.title})</span>
                  </div>
                  <button
                    onClick={() => setAppliedVoucher(null)}
                    className="text-[10px] text-slate-400 hover:text-red-600 underline"
                  >
                    ยกเลิก
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-1 text-xs text-slate-600 border-t border-slate-200 pt-2">
              <div className="flex justify-between">
                <span>ราคารวมสินค้า:</span>
                <span className="font-bold text-slate-800">฿{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>ค่าจัดส่ง:</span>
                <span className={shippingFee === 0 ? 'text-emerald-600 font-bold' : 'text-slate-800'}>
                  {shippingFee === 0 ? 'ฟรี ฿0' : `฿${shippingFee}`}
                </span>
              </div>
              {discountValue > 0 && (
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>ส่วนลดพิเศษ:</span>
                  <span>-฿{discountValue.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-extrabold text-slate-900 border-t border-slate-200 pt-2">
                <span>ยอดชำระสุทธิ:</span>
                <span className="text-blue-700 text-lg">฿{finalTotal.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={() => onProceedToCheckout(appliedVoucher)}
              className="w-full py-3 bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 hover:from-blue-800 hover:to-indigo-900 text-white font-bold rounded-xl shadow-lg transition flex items-center justify-center gap-2 active:scale-[0.99]"
            >
              <span>ดำเนินการสั่งซื้อสินค้า</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
