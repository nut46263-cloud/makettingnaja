import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, AlertCircle, Eye, EyeOff, Lock, Mail, Phone, User as UserIcon, Check, Sparkles, ShieldAlert, UserCheck } from 'lucide-react';
import { RegisterFormData, RegisterFormErrors, RegisterFormTouched, User } from '../types';
import { GRACE_USER, INITIAL_USER } from '../data/mockData';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
  initialTab?: 'login' | 'register';
  isForced?: boolean;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
  initialTab = 'login',
  isForced = false,
}) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>(initialTab);

  // Login Form state
  const [loginEmail, setLoginEmail] = useState('grace@smartshop.th');
  const [loginPassword, setLoginPassword] = useState('pass1234');
  const [loginError, setLoginError] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Register Form state
  const [formData, setFormData] = useState<RegisterFormData>({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  });

  const [touched, setTouched] = useState<RegisterFormTouched>({});
  const [errors, setErrors] = useState<RegisterFormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Success Alert State
  const [successBanner, setSuccessBanner] = useState<string | null>(null);

  if (!isOpen) return null;

  // Validation function for individual field
  const validateField = (name: keyof RegisterFormData, value: any, currentFormData = formData): string | undefined => {
    switch (name) {
      case 'fullName': {
        const trimmed = typeof value === 'string' ? value.trim() : '';
        const words = trimmed.split(/\s+/).filter(Boolean);
        if (!trimmed) {
          return 'กรุณากรอกชื่อ-นามสกุล';
        }
        if (words.length < 2) {
          return 'ต้องกรอกทั้งชื่อและนามสกุล (อย่างน้อย 2 คำ เช่น "คุณเกรช ใจดี")';
        }
        return undefined;
      }
      case 'email': {
        if (!value) return 'กรุณากรอกอีเมล';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          return 'รูปแบบอีเมลไม่ถูกต้อง (เช่น name@domain.com)';
        }
        return undefined;
      }
      case 'phone': {
        if (!value) return 'กรุณากรอกเบอร์โทรศัพท์';
        const phoneRegex = /^0\d{9}$/;
        if (!phoneRegex.test(value)) {
          return 'เบอร์โทรต้องเป็นตัวเลข 10 หลัก และเริ่มต้นด้วย "0" เท่านั้น';
        }
        return undefined;
      }
      case 'password': {
        if (!value) return 'กรุณากรอกรหัสผ่าน';
        if (value.length < 8) {
          return 'รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร';
        }
        if (!/\d/.test(value)) {
          return 'รหัสผ่านต้องมีตัวเลขผสมอยู่อย่างน้อย 1 ตัว';
        }
        return undefined;
      }
      case 'confirmPassword': {
        if (!value) return 'กรุณายืนยันรหัสผ่าน';
        if (value !== currentFormData.password) {
          return 'รหัสผ่านไม่ตรงกัน';
        }
        return undefined;
      }
      case 'acceptTerms': {
        if (!value) return 'กรุณาทำเครื่องหมายยินยอมยอมรับเงื่อนไขก่อนลงทะเบียน';
        return undefined;
      }
      default:
        return undefined;
    }
  };

  // Validate entire registration form
  const validateAll = (data: RegisterFormData): RegisterFormErrors => {
    const newErrors: RegisterFormErrors = {};
    (Object.keys(data) as (keyof RegisterFormData)[]).forEach((key) => {
      const err = validateField(key, data[key], data);
      if (err) {
        newErrors[key] = err;
      }
    });
    return newErrors;
  };

  const handleInputChange = (field: keyof RegisterFormData, value: any) => {
    const updatedData = { ...formData, [field]: value };
    setFormData(updatedData);

    // Mark field as touched
    setTouched((prev) => ({ ...prev, [field]: true }));

    // Re-validate field
    const fieldError = validateField(field, value, updatedData);
    setErrors((prev) => {
      const next = { ...prev };
      if (fieldError) {
        next[field] = fieldError;
      } else {
        delete next[field];
      }
      return next;
    });

    if (field === 'password' && (formData.confirmPassword || touched.confirmPassword)) {
      const confirmErr = validateField('confirmPassword', formData.confirmPassword, updatedData);
      setErrors((prev) => {
        const next = { ...prev };
        if (confirmErr) {
          next.confirmPassword = confirmErr;
        } else {
          delete next.confirmPassword;
        }
        return next;
      });
    }

    if (successBanner) {
      setSuccessBanner(null);
    }
  };

  const handleBlur = (field: keyof RegisterFormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, formData[field], formData);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const getFieldStatusClass = (field: keyof RegisterFormData) => {
    const isTouched = touched[field];
    const hasError = !!errors[field];
    const value = formData[field];

    if (!isTouched && !value) {
      return 'border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 bg-white';
    }

    if (hasError) {
      return 'border-red-500 bg-red-50/30 text-red-900 ring-1 ring-red-300 focus:border-red-600 focus:ring-red-200';
    }

    return 'border-emerald-500 bg-emerald-50/20 text-slate-900 ring-1 ring-emerald-400 focus:border-emerald-600 focus:ring-emerald-200';
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const allTouched: RegisterFormTouched = {
      fullName: true,
      email: true,
      phone: true,
      password: true,
      confirmPassword: true,
      acceptTerms: true,
    };
    setTouched(allTouched);

    const validationResult = validateAll(formData);
    setErrors(validationResult);

    if (Object.keys(validationResult).length > 0) {
      return;
    }

    setSuccessBanner(`ลงทะเบียนสำเร็จเรียบร้อย! ยินดีต้อนรับคุณ ${formData.fullName.split(' ')[0]} เข้าสู่ SmartShop`);

    setFormData({
      fullName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false,
    });
    setTouched({});
    setErrors({});

    const modalBody = document.getElementById('auth-modal-content');
    if (modalBody) {
      modalBody.scrollTop = 0;
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      setLoginError('กรุณากรอกอีเมลและรหัสผ่าน');
      return;
    }

    const matchedUser: User = loginEmail.includes('grace')
      ? GRACE_USER
      : loginEmail.includes('somchai')
      ? INITIAL_USER
      : {
          fullName: 'ลูกค้า SmartShop',
          email: loginEmail,
          phone: '0812345678',
          coins: 250,
          addresses: ['123/45 ถนนสุขุมวิท เขตคลองเตย กรุงเทพฯ 10110'],
        };

    onLoginSuccess(matchedUser);
    onClose();
  };

  const handleSelectAccount = (userToSelect: User) => {
    onLoginSuccess(userToSelect);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden my-8 border border-blue-100"
      >
        {/* Modal Header */}
        <div className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white p-6 pb-5">
          {!isForced && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-blue-600/60 text-white text-xs font-bold px-2.5 py-0.5 rounded-full tracking-wider uppercase border border-blue-400/30">
              SmartShop
            </span>
            {isForced ? (
              <span className="bg-amber-500/30 text-amber-200 text-xs font-medium px-2 py-0.5 rounded-full flex items-center gap-1">
                <ShieldAlert className="w-3 h-3 text-amber-300" />
                กรุณาเข้าสู่ระบบก่อนเข้าใช้งาน
              </span>
            ) : (
              <span className="text-blue-200 text-xs">ช้อปปิ้งออนไลน์โทนสีน้ำเงิน</span>
            )}
          </div>

          <h2 className="text-2xl font-bold">
            {activeTab === 'login' ? 'เข้าสู่ระบบ SmartShop' : 'ลงทะเบียนสมาชิกใหม่'}
          </h2>
          <p className="text-blue-100 text-xs sm:text-sm mt-1">
            {isForced
              ? 'ระบบบังคับให้เข้าสู่ระบบก่อน เพื่อเข้าถึงร้านค้า คูปองส่วนลด และสินค้าทั้งหมด'
              : activeTab === 'login'
              ? 'เลือกบัญชีทดสอบหรือกรอกอีเมลเพื่อเข้าใช้งาน'
              : 'กรอกข้อมูลส่วนตัวเพื่อสร้างบัญชี SmartShop'}
          </p>

          {/* Navigation Tabs */}
          <div className="flex gap-2 mt-5 bg-black/20 p-1 rounded-xl">
            <button
              onClick={() => {
                setActiveTab('login');
                setSuccessBanner(null);
              }}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
                activeTab === 'login'
                  ? 'bg-white text-blue-900 shadow-sm'
                  : 'text-white/80 hover:bg-white/10'
              }`}
            >
              เข้าสู่ระบบ / เลือกบัญชี
            </button>
            <button
              onClick={() => {
                setActiveTab('register');
                setSuccessBanner(null);
              }}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
                activeTab === 'register'
                  ? 'bg-white text-blue-900 shadow-sm'
                  : 'text-white/80 hover:bg-white/10'
              }`}
            >
              สมัครสมาชิก
            </button>
          </div>
        </div>

        {/* Modal Body Container */}
        <div id="auth-modal-content" className="p-6 max-h-[75vh] overflow-y-auto">
          <AnimatePresence>
            {successBanner && (
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-6 p-4 rounded-xl bg-emerald-500 text-white shadow-lg border-2 border-emerald-400 flex items-start gap-3"
              >
                <div className="p-2 bg-white/20 rounded-full shrink-0 mt-0.5">
                  <CheckCircle className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-bold tracking-tight">ลงทะเบียนสำเร็จ!</h4>
                  <p className="text-sm text-emerald-50 mt-0.5 font-medium leading-relaxed">
                    {successBanner}
                  </p>
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveTab('login')}
                      className="text-xs bg-white text-emerald-800 font-bold px-3 py-1.5 rounded-md hover:bg-emerald-50 transition shadow-xs"
                    >
                      ไปที่หน้าเข้าสู่ระบบทันที
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {activeTab === 'login' ? (
            <div className="space-y-5">
              {/* SELECT GRACE ACCOUNT / QUICK LOGIN SECTION */}
              <div className="p-4 bg-gradient-to-br from-blue-50 via-indigo-50/50 to-blue-100/60 rounded-2xl border-2 border-blue-300/80 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-blue-700" />
                    <span className="text-xs font-bold text-blue-900 uppercase tracking-wider">
                      เลือกบัญชีผู้ใช้เข้าใช้งาน
                    </span>
                  </div>
                  <span className="bg-blue-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-xs">
                    บัญชีเกรชแนะนำ ⭐
                  </span>
                </div>

                <div className="space-y-2.5">
                  {/* Grace Account Card */}
                  <button
                    type="button"
                    onClick={() => handleSelectAccount(GRACE_USER)}
                    className="w-full text-left p-3.5 bg-white hover:bg-blue-50/80 rounded-xl border-2 border-blue-600/80 shadow-md transition-all group flex items-center justify-between relative overflow-hidden"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 text-white font-black text-lg flex items-center justify-center shadow-md">
                        ก
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="font-bold text-slate-900 text-sm group-hover:text-blue-700 transition">
                            คุณเกรช (Grace)
                          </h4>
                          <span className="bg-blue-100 text-blue-800 text-[10px] font-extrabold px-1.5 py-0.2 rounded">
                            Grace Account
                          </span>
                        </div>
                        <p className="text-xs text-slate-500">{GRACE_USER.email}</p>
                        <p className="text-[11px] text-blue-700 font-semibold mt-0.5">
                          เหรียญสะสม {GRACE_USER.coins} Coins • สมาชิก VIP
                        </p>
                      </div>
                    </div>
                    <div className="bg-blue-600 text-white p-2 rounded-lg group-hover:scale-105 transition shadow-xs flex items-center gap-1 text-xs font-bold shrink-0">
                      <UserCheck className="w-4 h-4" />
                      <span>เลือกเกรช</span>
                    </div>
                  </button>

                  {/* Somchai Account Card */}
                  <button
                    type="button"
                    onClick={() => handleSelectAccount(INITIAL_USER)}
                    className="w-full text-left p-3 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 transition-all group flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-slate-200 text-slate-700 font-bold text-sm flex items-center justify-center">
                        ส
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 text-xs sm:text-sm">
                          {INITIAL_USER.fullName}
                        </h4>
                        <p className="text-xs text-slate-500">{INITIAL_USER.email}</p>
                      </div>
                    </div>
                    <span className="text-xs text-slate-600 font-semibold group-hover:text-blue-700">
                      เลือกบัญชีนี้ &rarr;
                    </span>
                  </button>
                </div>
              </div>

              <div className="relative my-4 text-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200"></div>
                </div>
                <span className="relative px-3 bg-white text-xs text-slate-400 font-medium">
                  หรือเข้าสู่ระบบด้วยรหัสผ่าน
                </span>
              </div>

              {/* MANUAL LOGIN FORM */}
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                {loginError && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                    <span>{loginError}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    อีเมล
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="grace@smartshop.th"
                      className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    รหัสผ่าน
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type={showLoginPassword ? 'text' : 'password'}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-9 pr-10 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword(!showLoginPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex justify-between items-center text-xs text-slate-500">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded text-blue-600 focus:ring-blue-500" />
                    <span>จดจำการเข้าสู่ระบบ</span>
                  </label>
                  <a href="#forgot" onClick={(e) => e.preventDefault()} className="text-blue-600 hover:underline">
                    ลืมรหัสผ่าน?
                  </a>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-blue-700 to-indigo-800 hover:from-blue-800 hover:to-indigo-900 text-white font-bold rounded-xl shadow-md shadow-blue-700/20 transition active:scale-[0.99]"
                >
                  เข้าสู่ระบบ SmartShop
                </button>
              </form>
            </div>
          ) : (
            /* REGISTER FORM */
            <form onSubmit={handleRegisterSubmit} className="space-y-4" noValidate>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                    <span>ชื่อ-นามสกุล</span>
                    <span className="text-red-500">*</span>
                  </label>
                  {touched.fullName && !errors.fullName && formData.fullName && (
                    <span className="text-[11px] font-semibold text-emerald-600 flex items-center gap-0.5">
                      <Check className="w-3.5 h-3.5" /> ถูกต้อง
                    </span>
                  )}
                </div>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                    onBlur={() => handleBlur('fullName')}
                    placeholder="เช่น คุณเกรช ใจดี (ต้องระบุทั้งชื่อและนามสกุล)"
                    className={`w-full pl-9 pr-9 py-2.5 text-sm rounded-xl outline-none transition ${getFieldStatusClass(
                      'fullName'
                    )}`}
                  />
                  {touched.fullName && !errors.fullName && formData.fullName && (
                    <CheckCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
                  )}
                </div>
                {touched.fullName && errors.fullName && (
                  <p className="mt-1 text-xs text-red-600 font-medium flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                    <span>อีเมล</span>
                    <span className="text-red-500">*</span>
                  </label>
                  {touched.email && !errors.email && formData.email && (
                    <span className="text-[11px] font-semibold text-emerald-600 flex items-center gap-0.5">
                      <Check className="w-3.5 h-3.5" /> ถูกต้อง
                    </span>
                  )}
                </div>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                    placeholder="grace@domain.com"
                    className={`w-full pl-9 pr-9 py-2.5 text-sm rounded-xl outline-none transition ${getFieldStatusClass(
                      'email'
                    )}`}
                  />
                  {touched.email && !errors.email && formData.email && (
                    <CheckCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
                  )}
                </div>
                {touched.email && errors.email && (
                  <p className="mt-1 text-xs text-red-600 font-medium flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                    <span>เบอร์โทรศัพท์</span>
                    <span className="text-red-500">*</span>
                  </label>
                  {touched.phone && !errors.phone && formData.phone && (
                    <span className="text-[11px] font-semibold text-emerald-600 flex items-center gap-0.5">
                      <Check className="w-3.5 h-3.5" /> ถูกต้อง (10 หลัก)
                    </span>
                  )}
                </div>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="tel"
                    maxLength={10}
                    value={formData.phone}
                    onChange={(e) => {
                      const digitsOnly = e.target.value.replace(/\D/g, '');
                      handleInputChange('phone', digitsOnly);
                    }}
                    onBlur={() => handleBlur('phone')}
                    placeholder="0898765432 (ขึ้นต้นด้วย 0 และมี 10 หลัก)"
                    className={`w-full pl-9 pr-9 py-2.5 text-sm rounded-xl outline-none transition ${getFieldStatusClass(
                      'phone'
                    )}`}
                  />
                  {touched.phone && !errors.phone && formData.phone && (
                    <CheckCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
                  )}
                </div>
                {touched.phone && errors.phone && (
                  <p className="mt-1 text-xs text-red-600 font-medium flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                    <span>รหัสผ่าน</span>
                    <span className="text-red-500">*</span>
                  </label>
                  {touched.password && !errors.password && formData.password && (
                    <span className="text-[11px] font-semibold text-emerald-600 flex items-center gap-0.5">
                      <Check className="w-3.5 h-3.5" /> ปลอดภัย
                    </span>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    onBlur={() => handleBlur('password')}
                    placeholder="อย่างน้อย 8 ตัวอักษร และมีตัวเลขผสม"
                    className={`w-full pl-9 pr-10 py-2.5 text-sm rounded-xl outline-none transition ${getFieldStatusClass(
                      'password'
                    )}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {touched.password && errors.password && (
                  <p className="mt-1 text-xs text-red-600 font-medium flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.password}</span>
                  </p>
                )}
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                    <span>ยืนยันรหัสผ่าน</span>
                    <span className="text-red-500">*</span>
                  </label>
                  {touched.confirmPassword && !errors.confirmPassword && formData.confirmPassword && (
                    <span className="text-[11px] font-semibold text-emerald-600 flex items-center gap-0.5">
                      <Check className="w-3.5 h-3.5" /> ตรงกัน
                    </span>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    onBlur={() => handleBlur('confirmPassword')}
                    placeholder="กรอกรหัสผ่านซ้ำอีกครั้ง"
                    className={`w-full pl-9 pr-10 py-2.5 text-sm rounded-xl outline-none transition ${getFieldStatusClass(
                      'confirmPassword'
                    )}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {touched.confirmPassword && errors.confirmPassword && (
                  <p className="mt-1 text-xs text-red-600 font-medium flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.confirmPassword}</span>
                  </p>
                )}
              </div>

              <div className="pt-2">
                <label className="flex items-start gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={formData.acceptTerms}
                    onChange={(e) => handleInputChange('acceptTerms', e.target.checked)}
                    className="mt-1 w-4 h-4 rounded text-blue-600 focus:ring-blue-500 accent-blue-600 cursor-pointer"
                  />
                  <span className="text-xs text-slate-600 leading-tight">
                    ฉันอ่านและยอมรับ <span className="text-blue-700 font-semibold underline">ข้อตกลงและเงื่อนไขการใช้งาน</span> และ <span className="text-blue-700 font-semibold underline">นโยบายความเป็นส่วนตัว</span> ของ SmartShop
                  </span>
                </label>
                {touched.acceptTerms && errors.acceptTerms && (
                  <p className="mt-1.5 text-xs text-red-600 font-medium flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.acceptTerms}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3 bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 hover:from-blue-800 hover:to-indigo-900 text-white font-bold rounded-xl shadow-lg shadow-blue-700/25 transition active:scale-[0.99] flex items-center justify-center gap-2"
              >
                <span>ลงทะเบียนสมาชิก SmartShop</span>
              </button>

              <p className="text-center text-xs text-slate-500 mt-2">
                มีบัญชีแล้วใช่ไหม?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('login');
                    setSuccessBanner(null);
                  }}
                  className="text-blue-700 font-bold hover:underline"
                >
                  เข้าสู่ระบบที่นี่
                </button>
              </p>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
};
