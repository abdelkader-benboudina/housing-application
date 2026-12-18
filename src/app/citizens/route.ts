import { NextResponse } from 'next/server';
import { prisma } from '../../lib/prisma'; // استخدام ملف الاتصال الموحد الآمن

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { 
      nin, 
      firstName, 
      lastName, 
      email, 
      phoneNumber, 
      gender, 
      birthDate, 
      maritalStatus, 
      childrenCount, 
      monthlyIncome, 
      housingFileNumber, 
      housingDepositDate 
    } = body;

    // 1. التحقق من الحقول الأساسية الإجبارية
    if (!nin || !firstName || !lastName || !phoneNumber || !housingFileNumber) {
      return NextResponse.json(
        { success: false, message: 'جميع الحقول الإجبارية مطلوبة' },
        { status: 400 }
      );
    }

    // 2. [أمني]: التحقق الصارم من أن الـ NIN يتكون من 18 رقماً بالضبط (أرقام فقط)
    if (typeof nin !== 'string' || !/^\d{18}$/.test(nin)) {
      return NextResponse.json(
        { success: false, message: 'رقم التعريف الوطني (NIN) غير صالح (يجب أن يكون 18 رقماً)' },
        { status: 400 }
      );
    }

    // 3. [أمني]: التحقق من صحة رقم الهاتف (أرقام فقط وطول معقول)
    if (typeof phoneNumber !== 'string' || !/^\d{9,10}$/.test(phoneNumber)) {
      return NextResponse.json(
        { success: false, message: 'رقم الهاتف غير صالح' },
        { status: 400 }
      );
    }

    const cleanNin = nin.trim();
    const cleanFileNumber = housingFileNumber.trim();

    // 4. التحقق من عدم تكرار رقم التعريف الوطني (NIN) أو رقم الملف السكني مسبقاً
    const existingCitizen = await prisma.citizenApplication.findFirst({
      where: {
        OR: [
          { nin: cleanNin },
          { housingFileNumber: cleanFileNumber }
        ]
      }
    });

    if (existingCitizen) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'رقم التعريف الوطني (NIN) أو رقم الملف السكني مسجل مسبقاً في النظام' 
        },
        { status: 409 }
      );
    }

    // 5. التحقق الآمن من الأعداد والقيم الرقمية وتجنب القيم السلبية
    let parsedChildren = 0;
    if (childrenCount !== undefined && childrenCount !== null && childrenCount !== '') {
      parsedChildren = parseInt(childrenCount, 10);
      if (isNaN(parsedChildren) || parsedChildren < 0) {
        return NextResponse.json({ success: false, message: 'عدد الأولاد غير صالح' }, { status: 400 });
      }
    }

    let parsedIncome = 0.0;
    if (monthlyIncome !== undefined && monthlyIncome !== null && monthlyIncome !== '') {
      parsedIncome = parseFloat(monthlyIncome);
      if (isNaN(parsedIncome) || parsedIncome < 0) {
        return NextResponse.json({ success: false, message: 'الدخل الشهري غير صالح' }, { status: 400 });
      }
    }

    // 6. حفظ البيانات بأمان تام بعد اجتياز الفحص الأمني
    const newApplication = await prisma.citizenApplication.create({
      data: {
        nin: cleanNin,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email ? email.trim() : null,
        phoneNumber: phoneNumber.trim(),
        gender: gender || 'ذكر',
        ...(birthDate && { birthDate: new Date(birthDate) }),
        maritalStatus: maritalStatus || 'SINGLE',
        childrenCount: parsedChildren,
        monthlyIncome: parsedIncome,
        housingFileNumber: cleanFileNumber,
        ...(housingDepositDate && { housingDepositDate: new Date(housingDepositDate) }),
      },
    });

    return NextResponse.json(
      { 
        success: true, 
        message: 'تم تسجيل طلب المواطن بنجاح وحفظه بأمان', 
        data: newApplication 
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Registration Error:', error);
    return NextResponse.json(
      { success: false, message: 'حدث خطأ في الخادم أثناء معالجة الطلب' },
      { status: 500 }
    );
  }
}