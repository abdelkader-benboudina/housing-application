'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginForm() {
  const [nin, setNin] = useState('');
  const [housingFileNumber, setHousingFileNumber] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (nin.length !== 18) {
      setError('رقم التعريف الوطني يجب أن يتكون من 18 رقماً.');
      return;
    }
    if (!housingFileNumber.trim()) {
      setError('يرجى إدخال رقم ملف السكن الخاص بك.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nin, housingFileNumber }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('citizenNin', nin);
        router.push('/account');
      } else {
        setError(data.message || 'بيانات الدخول غير مطابقة لملف مسجل.');
      }
    } catch (err) {
      setError('حدث خطأ أثناء الاتصال بالخادم.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full text-right" dir="rtl">
      {error && (
        <div className="p-3 mb-4 text-xs bg-red-500/20 border border-red-500/30 text-red-200 rounded-xl text-center backdrop-blur-md">
          {error}
        </div>
      )}
      
      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block text-xs font-medium mb-1 text-gray-200">رقم التعريف الوطني (NIN)</label>
          <input
            type="text"
            value={nin}
            onChange={(e) => setNin(e.target.value.replace(/\D/g, '').slice(0, 18))}
            placeholder="أدخل 18 رقماً"
            className="w-full p-3 bg-black/40 border border-white/15 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 text-xs transition"
          />
        </div>

        <div>
          <label className="block text-xs font-medium mb-1 text-gray-200">رقم ملف السكن</label>
          <input
            type="text"
            value={housingFileNumber}
            onChange={(e) => setHousingFileNumber(e.target.value)}
            placeholder="أدخل رقم الملف"
            className="w-full p-3 bg-black/40 border border-white/15 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 text-xs transition"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl transition text-xs shadow-lg border border-emerald-400/30 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          {loading ? 'جاري التحقق من الملف...' : 'تسجيل الدخول للاطلاع على الحالة'}
        </button>
      </form>
    </div>
  );
}