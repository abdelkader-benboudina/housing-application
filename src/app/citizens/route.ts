import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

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

    // 2. التحقق من عدم تكرار رقم التعريف الوطني (NIN) أو رقم الملف السكني مسبقاً
    const existingCitizen = await prisma.citizenApplication.findFirst({
      where: {
        OR: [
          { nin: nin },
          { housingFileNumber: housingFileNumber }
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

    // 3. حفظ البيانات كاملة في قاعدة البيانات عبر بريزما
    const newApplication = await prisma.citizenApplication.create({
      data: {
        nin,
        firstName,
        lastName,
        email,
        phoneNumber,
        gender: gender || 'ذكر',
        birthDate: birthDate ? new Date(birthDate) : null,
        maritalStatus: maritalStatus || 'أعزب',
        childrenCount: childrenCount ? parseInt(childrenCount, 10) : 0,
        monthlyIncome: monthlyIncome ? parseFloat(monthlyIncome) : 0.0,
        housingFileNumber,
        housingDepositDate: housingDepositDate ? new Date(housingDepositDate) : null,
      },
    });

    return NextResponse.json(
      { 
        success: true, 
        message: 'تم تسجيل طلب المواطن بنجاح', 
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