'use client';

import { useState } from 'react';
import Link from 'next/link';
import LoginForm from '../components/LoginForm';

export default function HomePage() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white font-sans relative bg-cover bg-center bg-no-repeat p-4 overflow-x-hidden"
      style={{ backgroundImage: `linear-gradient(rgba(10, 15, 25, 0.75), rgba(10, 15, 25, 0.85)), url('/byld.png')` }}
      dir="rtl"
    >
      {/* الحاوية المركزية بتصميم زجاجي متناسق */}
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 md:p-8 rounded-3xl shadow-2xl flex flex-col items-center max-w-xl w-full text-center">
        
        {/* أيقونة الشعار (تصغيرها قليلاً لتوفير المساحة) */}
        <div className="w-14 h-14 bg-emerald-600/85 backdrop-blur-md rounded-2xl flex items-center justify-center text-white shadow-xl mb-4 border border-emerald-400/40">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        </div>

        {/* العنوان والوصف الرئيسي */}
        <h1 className="text-2xl md:text-3xl font-extrabold mb-2 text-white drop-shadow-md">
          منصة توزيع السكنات
        </h1>
        <p className="text-xs md:text-sm text-emerald-300 font-medium mb-4 drop-shadow-sm">
          بوابتك الرقمية الأولى للشفافية وتسهيل الحصول على السكن الملائم
        </p>

        {/* فقرات توضيحية مصغرة لتفادي السكرول */}
        <div className="text-gray-200 text-xs md:text-sm leading-relaxed mb-6 max-w-md space-y-2">
          <p>
            نعمل على توفير بيئة رقمية متكاملة تضمن تكافؤ الفرص وسهولة متابعة الملفات بكل دقة ويسر.
          </p>
        </div>

        {/* إذا لم يتم الضغط على تسجيل الدخول، اعرض أزرار التنقل الرئيسية */}
        {!showLogin ? (
          <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
            <Link
              href="/register"
              className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white py-3 px-5 rounded-xl font-semibold transition shadow-lg border border-emerald-400/30 text-xs"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
              إنشاء حساب جديد
            </Link>
            
            <button
              onClick={() => setShowLogin(true)}
              className="flex-1 flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white py-3 px-5 rounded-xl font-semibold transition border border-white/20 backdrop-blur-md text-xs"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              تسجيل الدخول
            </button>
          </div>
        ) : (
          /* عند الضغط على تسجيل الدخول، تظهر الحقول مع زر للرجوع للخلف */
          <div className="w-full max-w-md animate-fadeIn">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/10">
              <span className="text-xs font-semibold text-emerald-300">تسجيل الدخول لمتابعة الطلب</span>
              <button
                onClick={() => setShowLogin(false)}
                className="text-xs text-gray-400 hover:text-white transition"
              >
                ← العودة
              </button>
            </div>
            
            <LoginForm />
          </div>
        )}

      </div>
    </div>
  );
}