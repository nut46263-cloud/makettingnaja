import React, { useState } from 'react';
import { X, User as UserIcon, Mail, Phone, MapPin, Sparkles, Ticket, ShieldCheck, Plus, Check } from 'lucide-react';
import { User } from '../types';
import { VOUCHERS } from '../data/mockData';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  onUpdateUser: (user: User) => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  user,
  onUpdateUser,
}) => {
  if (!isOpen || !user) return null;

  const [newAddress, setNewAddress] = useState('');
  const [showAddAddress, setShowAddAddress] = useState(false);

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddress.trim()) return;
    const updated = {
      ...user,
      addresses: [...user.addresses, newAddress.trim()],
    };
    onUpdateUser(updated);
    setNewAddress('');
    setShowAddAddress(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden my-8 border border-slate-100">
        
        {/* Header Profile Cover */}
        <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/10 text-white transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-white text-blue-900 font-black text-2xl flex items-center justify-center shadow-lg border-2 border-white/40">
              {user.fullName.charAt(0)}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-extrabold">{user.fullName}</h2>
                <span className="bg-yellow-400 text-slate-900 font-extrabold text-[10px] px-2 py-0.5 rounded-full uppercase">
                  VIP Member
                </span>
              </div>
              <p className="text-xs text-blue-100 mt-0.5">{user.email}</p>
              <p className="text-xs text-blue-200 mt-0.5">{user.phone}</p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-white/20 text-xs">
            <div className="bg-black/20 p-2.5 rounded-xl flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-yellow-300" />
              <div>
                <p className="text-[10px] text-blue-200">เหรียญสะสม</p>
                <p className="font-extrabold text-white text-sm">{user.coins} SmartCoins</p>
              </div>
            </div>

            <div className="bg-black/20 p-2.5 rounded-xl flex items-center gap-2">
              <Ticket className="w-5 h-5 text-yellow-300" />
              <div>
                <p className="text-[10px] text-blue-200">คูปองพร้อมใช้</p>
                <p className="font-extrabold text-white text-sm">{VOUCHERS.length} โค้ดส่วนลด</p>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Content */}
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-6">
          
          {/* Address Book */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-blue-600" />
                <span>สมุดที่อยู่จัดส่ง ({user.addresses.length})</span>
              </h4>
              <button
                onClick={() => setShowAddAddress(!showAddAddress)}
                className="text-xs font-bold text-blue-700 hover:underline flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>เพิ่มที่อยู่ใหม่</span>
              </button>
            </div>

            {showAddAddress && (
              <form onSubmit={handleAddAddress} className="mb-3 p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <textarea
                  value={newAddress}
                  onChange={(e) => setNewAddress(e.target.value)}
                  placeholder="กรอกบ้านเลขที่ ซอย ถนน แขวง/ตำบล เขต/อำเภอ จังหวัด รหัสไปรษณีย์"
                  className="w-full p-2 text-xs border border-slate-300 rounded-lg outline-none focus:border-blue-600 bg-white"
                  rows={2}
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddAddress(false)}
                    className="px-3 py-1 text-xs text-slate-500 hover:bg-slate-200 rounded-lg"
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="submit"
                    className="px-3 py-1 text-xs bg-blue-700 text-white font-bold rounded-lg shadow-xs"
                  >
                    บันทึกที่อยู่
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-2">
              {user.addresses.map((addr, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs flex justify-between items-start"
                >
                  <div>
                    <span className="font-bold text-slate-800 text-[11px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded-md mb-1 inline-block">
                      {idx === 0 ? 'ที่อยู่หลัก' : `ที่อยู่ ${idx + 1}`}
                    </span>
                    <p className="text-slate-700 leading-relaxed mt-1">{addr}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Saved Vouchers */}
          <div>
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Ticket className="w-4 h-4 text-blue-600" />
              <span>คูปองส่วนลดของฉัน</span>
            </h4>

            <div className="space-y-2">
              {VOUCHERS.map((v) => (
                <div
                  key={v.code}
                  className="p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200 text-xs flex justify-between items-center"
                >
                  <div>
                    <span className="font-mono font-bold text-blue-800 bg-white px-2 py-0.5 rounded border border-blue-300">
                      {v.code}
                    </span>
                    <h5 className="font-bold text-slate-800 mt-1">{v.title}</h5>
                    <p className="text-[11px] text-slate-500">{v.description}</p>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-1 rounded-full flex items-center gap-1">
                    <Check className="w-3 h-3" /> พร้อมใช้
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
