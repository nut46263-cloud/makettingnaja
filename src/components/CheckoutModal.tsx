import React, { useState } from 'react';
import { X, MapPin, CreditCard, QrCode, Truck, ShieldCheck, CheckCircle2, Sparkles, ArrowLeft } from 'lucide-react';
import { CartItem, User, Voucher, Order } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  user: User | null;
  appliedVoucher: Voucher | null;
  onCompleteOrder: (order: Order) => void;
  onOpenAuth: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  user,
  appliedVoucher,
  onCompleteOrder,
  onOpenAuth,
}) => {
  if (!isOpen) return null;

  const [selectedAddressIndex, setSelectedAddressIndex] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<'promptpay' | 'card' | 'cod'>('promptpay');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<Order | null>(null);

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  let discountAmount = 0;
  let shippingFee = subtotal > 0 ? 40 : 0;

  if (appliedVoucher) {
    if (appliedVoucher.discountType === 'shipping') {
      shippingFee = Math.max(0, shippingFee - appliedVoucher.discountValue);
    } else if (appliedVoucher.discountType === 'percent') {
      discountAmount = Math.round((subtotal * appliedVoucher.discountValue) / 100);
    } else if (appliedVoucher.discountType === 'fixed') {
      discountAmount = appliedVoucher.discountValue;
    }
  }

  const finalAmount = Math.max(0, subtotal - discountAmount + shippingFee);

  const handlePlaceOrder = () => {
    if (!user) {
      onOpenAuth();
      return;
    }

    setIsPlacingOrder(true);

    setTimeout(() => {
      const newOrder: Order = {
        id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toLocaleDateString('th-TH', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        items: [...cartItems],
        totalAmount: subtotal,
        shippingFee,
        discountAmount,
        finalAmount,
        status: 'shipping',
        paymentMethod:
          paymentMethod === 'promptpay'
            ? 'พร้อมเพย์ QR Code'
            : paymentMethod === 'card'
            ? 'บัตรเครดิต/เดบิต'
            : 'เก็บเงินปลายทาง (COD)',
        shippingAddress: user.addresses[selectedAddressIndex] || user.addresses[0],
        trackingNumber: `TH${Math.floor(80000000 + Math.random() * 10000000)}`,
      };

      setIsPlacingOrder(false);
      setOrderSuccess(newOrder);
      onCompleteOrder(newOrder);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden my-8 border border-slate-100">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 p-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Truck className="w-6 h-6 text-yellow-300" />
            <div>
              <h3 className="font-bold text-lg">ชำระเงินและยืนยันการสั่งซื้อ</h3>
              <p className="text-xs text-blue-100">SmartShop Checkout System</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/10 text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {orderSuccess ? (
          /* SUCCESS SCREEN */
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="text-2xl font-black text-slate-800">การสั่งซื้อสำเร็จแล้ว!</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              หมายเลขออเดอร์ <span className="font-mono font-bold text-blue-700">{orderSuccess.id}</span>
              <br />
              สินค้าของคุณกำลังเข้าสู่ขั้นตอนเตรียมจัดส่ง หมายเลขพัสดุ: <span className="font-mono font-bold">{orderSuccess.trackingNumber}</span>
            </p>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs text-slate-700 text-left max-w-md mx-auto space-y-2">
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span>ที่อยู่จัดส่ง:</span>
                <span className="font-medium text-slate-900 max-w-[200px] truncate">
                  {orderSuccess.shippingAddress}
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span>วิธีชำระเงิน:</span>
                <span className="font-medium text-slate-900">{orderSuccess.paymentMethod}</span>
              </div>
              <div className="flex justify-between font-bold text-sm text-blue-800 pt-1">
                <span>ยอดชำระทั้งสิ้น:</span>
                <span>฿{orderSuccess.finalAmount.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="px-6 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs rounded-xl transition shadow-md"
            >
              กลับสู่หน้าหลัก
            </button>
          </div>
        ) : (
          /* CHECKOUT FORM */
          <div className="p-6 max-h-[75vh] overflow-y-auto space-y-6">
            {!user ? (
              <div className="p-4 bg-blue-50 border border-blue-200 text-blue-900 rounded-2xl flex items-center justify-between text-xs">
                <span>กรุณาเข้าสู่ระบบก่อนทำการสั่งซื้อสินค้า</span>
                <button
                  onClick={onOpenAuth}
                  className="px-3 py-1.5 bg-blue-700 text-white font-bold rounded-lg"
                >
                  เข้าสู่ระบบ
                </button>
              </div>
            ) : (
              <>
                {/* 1. Shipping Address */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-blue-600" />
                    <span>ที่อยู่ในการจัดส่ง</span>
                  </h4>

                  <div className="space-y-2">
                    {user.addresses.map((addr, idx) => (
                      <label
                        key={idx}
                        className={`flex items-start gap-3 p-3 rounded-xl border text-xs cursor-pointer transition ${
                          selectedAddressIndex === idx
                            ? 'border-blue-600 bg-blue-50/50 ring-1 ring-blue-200'
                            : 'border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="address"
                          checked={selectedAddressIndex === idx}
                          onChange={() => setSelectedAddressIndex(idx)}
                          className="mt-0.5 accent-blue-600"
                        />
                        <div>
                          <p className="font-bold text-slate-900">
                            {user.fullName} ({user.phone})
                          </p>
                          <p className="text-slate-600 mt-0.5">{addr}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* 2. Items List */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                    รายการสินค้าที่สั่งซื้อ ({cartItems.length})
                  </h4>

                  <div className="space-y-2 max-h-40 overflow-y-auto p-1">
                    {cartItems.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex items-center justify-between text-xs p-2 bg-slate-50 rounded-xl"
                      >
                        <div className="flex items-center gap-2">
                          <img
                            src={item.product.image}
                            alt=""
                            className="w-10 h-10 rounded-lg object-cover"
                          />
                          <div>
                            <p className="font-semibold text-slate-800 line-clamp-1 max-w-[220px]">
                              {item.product.name}
                            </p>
                            <p className="text-slate-400">x{item.quantity}</p>
                          </div>
                        </div>
                        <span className="font-bold text-slate-900">
                          ฿{(item.product.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. Payment Method */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                    <CreditCard className="w-4 h-4 text-blue-600" />
                    <span>เลือกช่องทางชำระเงิน</span>
                  </h4>

                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('promptpay')}
                      className={`p-3 rounded-xl border flex flex-col items-center gap-1 transition ${
                        paymentMethod === 'promptpay'
                          ? 'border-blue-600 bg-blue-50 text-blue-900 font-bold'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <QrCode className="w-5 h-5 text-blue-600" />
                      <span>พร้อมเพย์ QR Code</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`p-3 rounded-xl border flex flex-col items-center gap-1 transition ${
                        paymentMethod === 'card'
                          ? 'border-blue-600 bg-blue-50 text-blue-900 font-bold'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <CreditCard className="w-5 h-5 text-blue-600" />
                      <span>บัตรเครดิต / เดบิต</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('cod')}
                      className={`p-3 rounded-xl border flex flex-col items-center gap-1 transition ${
                        paymentMethod === 'cod'
                          ? 'border-blue-600 bg-blue-50 text-blue-900 font-bold'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <Truck className="w-5 h-5 text-blue-600" />
                      <span>เก็บเงินปลายทาง</span>
                    </button>
                  </div>
                </div>

                {/* PromptPay QR Code Mock */}
                {paymentMethod === 'promptpay' && (
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-center space-y-2">
                    <p className="text-xs font-bold text-slate-800">
                      สแกน QR Code พร้อมเพย์ ชำระเงินสุทธิ ฿{finalAmount.toLocaleString()}
                    </p>
                    <div className="w-32 h-32 bg-white border border-slate-300 mx-auto rounded-xl p-2 flex items-center justify-center">
                      <QrCode className="w-24 h-24 text-blue-900" />
                    </div>
                    <p className="text-[10px] text-slate-400">ระบบตรวจสอบยอดชำระอัตโนมัติภายใน 5 วินาที</p>
                  </div>
                )}

                {/* Payment Breakdown */}
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-1">
                  <div className="flex justify-between text-slate-600">
                    <span>ยอดรวมสินค้า:</span>
                    <span>฿{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>ค่าจัดส่ง:</span>
                    <span>{shippingFee === 0 ? 'ฟรี ฿0' : `฿${shippingFee}`}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-600">
                      <span>ส่วนลดคูปอง:</span>
                      <span>-฿{discountAmount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-black text-slate-900 border-t border-slate-200 pt-2">
                    <span>ยอดชำระสุทธิทั้งสิ้น:</span>
                    <span className="text-blue-700 text-lg">฿{finalAmount.toLocaleString()}</span>
                  </div>
                </div>

                {/* Submit Order Button */}
                <button
                  disabled={isPlacingOrder}
                  onClick={handlePlaceOrder}
                  className="w-full py-3 bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 hover:from-blue-800 hover:to-indigo-900 text-white font-bold text-sm rounded-xl shadow-lg transition flex items-center justify-center gap-2 active:scale-[0.99]"
                >
                  {isPlacingOrder ? (
                    <span>กำลังดำเนินการชำระเงิน...</span>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>ยืนยันการสั่งซื้อสินค้า</span>
                    </>
                  )}
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
