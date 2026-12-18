'use client';

import { useState } from 'react';
import { algeria69Regions as algeriaRegions } from '../../data/algeriaRegions';
import Link from 'next/link';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    nin: '',
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    gender: '',
    birthDate: '',
    birthPlace: '',
    maritalStatus: '',
    childrenCount: '',
    spouseNin: '', // حقل NIN الزوجة الجديد
    housingFileNumber: '',
    housingDepositDate: '',
    state: '',
    municipality: '',
  });

  const [statusMessage, setStatusMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const currentMunicipalities = formData.state ? algeriaRegions[formData.state] || [] : [];

  const handleNinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 18);
    setFormData({ ...formData, nin: value });
  };

  const handleSpouseNinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 18);
    setFormData({ ...formData, spouseNin: value });
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    setFormData({ ...formData, phoneNumber: value });
  };

  const handleChildrenChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    setFormData({ ...formData, childrenCount: value });
  };

  
  const handleHousingFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    setFormData({ ...formData, housingFileNumber: value });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    if (name === 'state') {
      setFormData({ ...formData, state: value, municipality: '' });
    } else if (name === 'maritalStatus' && value === 'SINGLE') {
      // إذا أصبح أعزب، نقوم بتصفير عدد الأولاد و NIN الزوج/ة تلقائياً
      setFormData({ ...formData, maritalStatus: value, childrenCount: '0', spouseNin: '' });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    for (const [key, value] of Object.entries(formData)) {
      if (key === 'childrenCount' && formData.maritalStatus === 'SINGLE') continue;
      if (key === 'spouseNin' && formData.maritalStatus === 'SINGLE') continue;
      
      if (!value || value.trim() === '') {
        setStatusMessage('يرجى ملء جميع الحقول المطلوبة قبل الإرسال.');
        return;
      }
    }

    if (formData.nin.length !== 18) {
      setStatusMessage('رقم التعريف الوطني (NIN) يجب أن يتكون من 18 رقماً بالضبط.');
      return;
    }

    if (formData.maritalStatus && formData.maritalStatus !== 'SINGLE' && formData.spouseNin.length !== 18) {
      setStatusMessage('رقم التعريف الوطني (NIN) للزوجة يجب أن يتكون من 18 رقماً بالضبط.');
      return;
    }

    setLoading(true);
    setStatusMessage('');

    try {
      const response = await fetch('/api/citizens', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        setStatusMessage('تم تسجيل الطلب بنجاح وفي انتظار المطابقة.');
        setFormData({
          nin: '',
          firstName: '',
          lastName: '',
          email: '',
          phoneNumber: '',
          gender: '',
          birthDate: '',
          birthPlace: '',
          maritalStatus: '',
          childrenCount: '',
          spouseNin: '',
          housingFileNumber: '',
          housingDepositDate: '',
          state: '',
          municipality: '',
        });
      } else {
        setStatusMessage(result.message || 'حدث خطأ أثناء الإرسال.');
      }
    } catch (error) {
      setStatusMessage('تعذر الاتصال بالخادم.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen w-full flex items-center justify-center bg-gray-900 text-white font-sans relative bg-cover bg-center bg-no-repeat p-4 overflow-x-hidden"
      style={{ backgroundImage: `linear-gradient(rgba(10, 15, 25, 0.75), rgba(10, 15, 25, 0.85)), url('/byld.png')` }}
      dir="rtl"
    >
      <main className="max-w-6xl w-full bg-white/10 backdrop-blur-xl border border-white/20 p-6 md:p-8 rounded-3xl shadow-2xl">
        
        {/* رأس الصفحة */}
        <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/10">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-white drop-shadow-sm">تسجيل طلب سكن جديد</h1>
            <p className="text-xs text-gray-300 mt-0.5">الرجاء إدخال المعلومات الشخصية بدقة عالية</p>
          </div>
          <Link 
            href="/"
            className="text-xs bg-white/10 hover:bg-white/20 text-gray-200 px-3 py-1.5 rounded-xl transition border border-white/25 shrink-0"
          >
            الرئيسية
          </Link>
        </div>

        {statusMessage && (
          <div className={`p-3 mb-4 text-xs text-center rounded-xl border backdrop-blur-md ${statusMessage.includes('بنجاح') ? 'bg-emerald-500/20 text-emerald-200 border-emerald-500/30' : 'bg-red-500/20 text-red-200 border-red-500/30'}`}>
            {statusMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            
            {/* 1. رقم التعريف الوطني */}
            <div>
              <label className="block text-xs font-medium text-gray-200 mb-1">رقم التعريف الوطني (NIN)</label>
              <input
                type="text"
                name="nin"
                value={formData.nin}
                onChange={handleNinChange}
                maxLength={18}
                className="w-full p-2.5 bg-black/40 border border-white/15 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition text-xs"
                placeholder="أدخل 18 رقماً"
              />
            </div>

            {/* 2. الاسم الأول */}
            <div>
              <label className="block text-xs font-medium text-gray-200 mb-1">الاسم الأول</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full p-2.5 bg-black/40 border border-white/15 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition text-xs"
                placeholder="الاسم الأول"
              />
            </div>

            {/* 3. اسم العائلة */}
            <div>
              <label className="block text-xs font-medium text-gray-200 mb-1">اسم العائلة</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full p-2.5 bg-black/40 border border-white/15 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition text-xs"
                placeholder="اسم العائلة"
              />
            </div>

            {/* 4. الولاية */}
            <div>
              <label className="block text-xs font-medium text-gray-200 mb-1">الولاية</label>
              <select
                name="state"
                value={formData.state}
                onChange={handleChange}
                className="w-full p-2.5 bg-gray-900/90 border border-white/15 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition text-xs"
              >
                <option value="" className="bg-gray-900">اختر الولاية</option>
                {Object.keys(algeriaRegions).map((st) => (
                  <option key={st} value={st} className="bg-gray-900">
                    {st}
                  </option>
                ))}
              </select>
            </div>

            {/* 5. البلدية */}
            <div>
              <label className="block text-xs font-medium text-gray-200 mb-1">البلدية</label>
              <select
                name="municipality"
                value={formData.municipality}
                onChange={handleChange}
                className="w-full p-2.5 bg-gray-900/90 border border-white/15 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition text-xs disabled:opacity-50"
                disabled={!formData.state}
              >
                <option value="" className="bg-gray-900">اختر البلدية</option>
                {currentMunicipalities.map((mun) => (
                  <option key={mun} value={mun} className="bg-gray-900">
                    {mun}
                  </option>
                ))}
              </select>
            </div>

            {/* 6. الجنس */}
            <div>
              <label className="block text-xs font-medium text-gray-200 mb-1">الجنس</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full p-2.5 bg-gray-900/90 border border-white/15 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition text-xs"
              >
                <option value="" className="bg-gray-900">اختر الجنس</option>
                <option value="ذكر" className="bg-gray-900">ذكر</option>
                <option value="أنثى" className="bg-gray-900">أنثى</option>
              </select>
            </div>

            {/* 7. رقم الهاتف */}
            <div>
              <label className="block text-xs font-medium text-gray-200 mb-1">رقم الهاتف</label>
              <input
                type="text"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handlePhoneChange}
                className="w-full p-2.5 bg-black/40 border border-white/15 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition text-xs"
                placeholder="0xxxxxxxxx"
                maxLength={10}
              />
            </div>

            {/* 8. البريد الإلكتروني */}
            <div>
              <label className="block text-xs font-medium text-gray-200 mb-1">البريد الإلكتروني</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-2.5 bg-black/40 border border-white/15 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition text-xs"
                placeholder="example@domain.com"
              />
            </div>

            {/* 9. تاريخ الميلاد */}
            <div>
              <label className="block text-xs font-medium text-gray-200 mb-1">تاريخ الميلاد</label>
              <input
                type="date"
                name="birthDate"
                value={formData.birthDate}
                onChange={handleChange}
                className="w-full p-2.5 bg-black/40 border border-white/15 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition text-xs [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert"
              />
            </div>

            {/* 10. مكان الميلاد */}
            <div>
              <label className="block text-xs font-medium text-gray-200 mb-1">مكان الميلاد</label>
              <select
                name="birthPlace"
                value={formData.birthPlace}
                onChange={handleChange}
                className="w-full p-2.5 bg-gray-900/90 border border-white/15 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition text-xs"
              >
                <option value="" className="bg-gray-900">اختر ولاية الميلاد</option>
                {Object.keys(algeriaRegions).map((st) => (
                  <option key={st} value={st} className="bg-gray-900">
                    {st}
                  </option>
                ))}
              </select>

            </div>

            {/* 11. الحالة الاجتماعية */}
            <div>
              <label className="block text-xs font-medium text-gray-200 mb-1">الحالة الاجتماعية</label>
              <select
                name="maritalStatus"
                value={formData.maritalStatus}
                onChange={handleChange}
                className="w-full p-2.5 bg-gray-900/90 border border-white/15 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition text-xs"
              >
                <option value="" className="bg-gray-900">اختر الحالة الاجتماعية</option>
                <option value="SINGLE" className="bg-gray-900">أعزب</option>
                <option value="MARRIED" className="bg-gray-900">متزوج</option>
                <option value="WIDOWED" className="bg-gray-900">أرمل</option>
                <option value="DIVORCED" className="bg-gray-900">مطلق</option>
              </select>
            </div>

            {/* 12. عدد الأولاد (يظهر فقط إذا لم يكن أعزب) */}
            {formData.maritalStatus && formData.maritalStatus !== 'SINGLE' ? (
              <div>
                <label className="block text-xs font-medium text-gray-200 mb-1">عدد الأولاد</label>
                <input
                  type="text"
                  name="childrenCount"
                  value={formData.childrenCount}
                  onChange={handleChildrenChange}
                  className="w-full p-2.5 bg-black/40 border border-white/15 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition text-xs"
                  placeholder="أدخل عدد الأولاد"
                />
              </div>
            ) : (
              <div></div>
            )}

            {/* 13. رقم التعريف الوطني (NIN) للزوجة (يظهر فقط إذا لم يكن أعزب) */}
            {formData.maritalStatus && formData.maritalStatus !== 'SINGLE' ? (
              <div>
                <label className="block text-xs font-medium text-gray-200 mb-1">رقم التعريف الوطني (NIN) للزوج/ة</label>
                <input
                  type="text"
                  name="spouseNin"
                  value={formData.spouseNin}
                  onChange={handleSpouseNinChange}
                  maxLength={18}
                  className="w-full p-2.5 bg-black/40 border border-white/15 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition text-xs"
                  placeholder="أدخل 18 رقماً للزوج/ة"
                />
              </div>
            ) : (
              <div></div>
            )}

            {/* 14. رقم ملف السكن */}
          <div>
              <label className="block text-xs font-medium text-gray-200 mb-1">رقم ملف السكن</label>
              <input
                type="text"
                name="housingFileNumber"
                value={formData.housingFileNumber}
                onChange={handleHousingFileChange} // <-- التعديل هنا
                className="w-full p-2.5 bg-black/40 border border-white/15 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition text-xs"
                placeholder="أدخل رقم الملف "
              />
            </div>

            {/* 15. تاريخ إيداع ملف السكن */}
            <div>
              <label className="block text-xs font-medium text-gray-200 mb-1">تاريخ إيداع ملف السكن</label>
              <input
                type="date"
                name="housingDepositDate"
                value={formData.housingDepositDate}
                onChange={handleChange}
                className="w-full p-2.5 bg-black/40 border border-white/15 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition text-xs [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert"
              />
            </div>

          </div>

          {/* زر الإرسال */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl transition shadow-lg border border-emerald-400/30 mt-4 disabled:opacity-50 text-xs md:text-sm"
          >
            {loading ? 'جاري الإرسال...' : 'إرسال الطلب'}
          </button>
        </form>
      </main>
    </div>
  );
}