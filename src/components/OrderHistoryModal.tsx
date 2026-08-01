import React, { useState } from 'react';
import { X, Package, Truck, CheckCircle2, Clock, MapPin, ChevronRight, RefreshCw } from 'lucide-react';
import { Order } from '../types';

interface OrderHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  onReorder: (order: Order) => void;
}

export const OrderHistoryModal: React.FC<OrderHistoryModalProps> = ({
  isOpen,
  onClose,
  orders,
  onReorder,
}) => {
  const [selectedTab, setSelectedTab] = useState<'all' | 'shipping' | 'completed'>('all');

  if (!isOpen) return null;

  const filteredOrders = orders.filter((o) => {
    if (selectedTab === 'shipping') return o.status === 'shipping';
    if (selectedTab === 'completed') return o.status === 'completed';
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden my-8 border border-slate-100">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 p-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Package className="w-6 h-6 text-yellow-300" />
            <div>
              <h3 className="font-bold text-lg">คำสั่งซื้อของฉัน</h3>
              <p className="text-xs text-blue-100">ติดตามสถานะพัสดุและประวัติการช้อปปิ้ง</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/10 text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-600">
          <button
            onClick={() => setSelectedTab('all')}
            className={`flex-1 py-3 text-center border-b-2 transition ${
              selectedTab === 'all'
                ? 'border-blue-600 text-blue-700 bg-white'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            ทั้งหมด ({orders.length})
          </button>
          <button
            onClick={() => setSelectedTab('shipping')}
            className={`flex-1 py-3 text-center border-b-2 transition ${
              selectedTab === 'shipping'
                ? 'border-blue-600 text-blue-700 bg-white'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            กำลังจัดส่ง ({orders.filter((o) => o.status === 'shipping').length})
          </button>
          <button
            onClick={() => setSelectedTab('completed')}
            className={`flex-1 py-3 text-center border-b-2 transition ${
              selectedTab === 'completed'
                ? 'border-blue-600 text-blue-700 bg-white'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            สำเร็จแล้ว ({orders.filter((o) => o.status === 'completed').length})
          </button>
        </div>

        {/* Orders List */}
        <div className="p-4 max-h-[65vh] overflow-y-auto space-y-4">
          {filteredOrders.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <Package className="w-12 h-12 text-slate-200 mx-auto mb-2" />
              <p className="text-xs font-bold text-slate-600">ไม่พบคำสั่งซื้อในหมวดนี้</p>
            </div>
          ) : (
            filteredOrders.map((order) => (
              <div
                key={order.id}
                className="bg-slate-50 rounded-2xl p-4 border border-slate-200 text-xs space-y-3"
              >
                <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-slate-900">{order.id}</span>
                    <span className="text-slate-400">({order.date})</span>
                  </div>
                  <span
                    className={`font-bold px-2.5 py-0.5 rounded-full text-[11px] flex items-center gap-1 ${
                      order.status === 'shipping'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    <Truck className="w-3 h-3" />
                    <span>{order.status === 'shipping' ? 'กำลังจัดส่ง' : 'สำเร็จแล้ว'}</span>
                  </span>
                </div>

                {/* Items preview */}
                <div className="space-y-2">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between bg-white p-2 rounded-xl">
                      <div className="flex items-center gap-2">
                        <img
                          src={item.product.image}
                          alt=""
                          className="w-10 h-10 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-bold text-slate-800 line-clamp-1 max-w-[240px]">
                            {item.product.name}
                          </p>
                          <p className="text-slate-400">จำนวน: x{item.quantity}</p>
                        </div>
                      </div>
                      <span className="font-bold text-slate-900">
                        ฿{(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center pt-2 border-t border-slate-200">
                  <div>
                    <p className="text-[11px] text-slate-500">
                      พัสดุ: <span className="font-mono font-bold text-slate-800">{order.trackingNumber}</span>
                    </p>
                    <p className="text-[11px] text-slate-500">
                      ชำระเงินโดย: <span className="font-bold text-slate-800">{order.paymentMethod}</span>
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-[10px] text-slate-400">ยอดชำระสุทธิ</p>
                    <p className="text-base font-black text-blue-700">
                      ฿{order.finalAmount.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    onClick={() => onReorder(order)}
                    className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-800 font-bold rounded-lg transition flex items-center gap-1 border border-blue-200"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>สั่งซื้ออีกครั้ง</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
