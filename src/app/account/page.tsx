'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AccountPage() {
  const [citizen, setCitizen] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    const nin = localStorage.getItem('citizenNin');
    if (!nin) {
      router.push('/'); // إذا لم يكن مسجلاً يعود للرئيسية
      return;
    }

    // جلب بيانات المواطن عبر الـ API الخاص بالبحث برقم الـ NIN
    async function fetchCitizenData() {
      try {
        const res = await fetch(`/api/citizens?nin=${nin}`);
        const data = await res.json();
        
        if (res.ok) {
          setCitizen(data);
        } else {
          setError('لم يتم العثور على بيانات الحساب.');
        }
      } catch (err) {
      setError('حدث خطأ في الاتصال بالخادم.');
      } finally {
        setLoading(false);
      }
    }

    fetchCitizenData();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white" dir="rtl">
        <p className="text-sm">جاري تحميل بيانات الطلب...</p>
      </div>
    );
  }

  if (error || !citizen) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white" dir="rtl">
        <div className="text-center p-6 bg-black/40 rounded-2xl border border-red-500/30">
          <p className="text-red-400 mb-4">{error || 'حدث خطأ ما'}</p>
          <button 
            onClick={() => router.push('/')}
            className="px-4 py-2 bg-emerald-600 rounded-xl text-xs text-white"
          >
            العودة للرئيسية
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white p-6 md:p-12" dir="rtl">
      <div className="max-w-3xl mx-auto bg-black/60 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
        <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
          <h1 className="text-xl font-bold text-emerald-400">متابعة طلب السكن</h1>
          <button
            onClick={() => {
              localStorage.removeItem('citizenNin');
              router.push('/');
            }}
            className="px-4 py-2 bg-red-500/20 border border-red-500/30 hover:bg-red-500/30 text-red-300 rounded-xl text-xs transition"
          >
            تسجيل الخروج
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
            <span className="text-gray-400 block text-xs mb-1">الاسم الكامل</span>
            <span className="font-semibold text-base">{citizen.firstName} {citizen.lastName}</span>
          </div>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
            <span className="text-gray-400 block text-xs mb-1">رقم التعريف الوطني (NIN)</span>
            <span className="font-semibold text-base font-mono">{citizen.nin}</span>
          </div>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
            <span className="text-gray-400 block text-xs mb-1">رقم ملف السكن</span>
            <span className="font-semibold text-base font-mono">{citizen.housingFileNumber}</span>
          </div>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
            <span className="text-gray-400 block text-xs mb-1">رقم الهاتف</span>
            <span className="font-semibold text-base font-mono">{citizen.phoneNumber}</span>
          </div>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
            <span className="text-gray-400 block text-xs mb-1">الولاية / البلدية</span>
            <span className="font-semibold text-base">{citizen.state} - {citizen.municipality}</span>
          </div>

          <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/30">
            <span className="text-emerald-300 block text-xs mb-1">حالة الطلب الحالية</span>
            <span className="font-bold text-base text-emerald-400">{citizen.verificationStatus}</span>
          </div>
        </div>
      </div>
    </main>
  );
}