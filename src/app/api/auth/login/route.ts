import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import { cookies } from 'next/headers';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { nin, housingFileNumber } = body;

    if (!nin || !housingFileNumber) {
      return NextResponse.json(
        { message: 'الرجاء إدخال رقم التعريف الوطني ورقم ملف السكن.' },
        { status: 400 }
      );
    }

    const application = await prisma.citizenApplication.findUnique({
      where: { nin },
    });

    if (!application || application.housingFileNumber !== housingFileNumber.trim()) {
      return NextResponse.json(
        { message: 'بيانات الدخول غير مطابقة لملف مسجل في النظام.' },
        { status: 401 }
      );
    }

    // الحل هنا: إضافة await قبل cookies()
    const cookieStore = await cookies();
    cookieStore.set({
      name: 'citizen_session',
      value: nin,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24, // 24 ساعة
      sameSite: 'strict',
    });

    return NextResponse.json(
      { message: 'تم تسجيل الدخول بنجاح' },
      { status: 200 }
    );

  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { message: 'حدث خطأ في الخادم أثناء محاولة تسجيل الدخول.' },
      { status: 500 }
    );
  }
}