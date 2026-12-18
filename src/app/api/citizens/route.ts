import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma'; // استخدام ملف الاتصال الموحد

// دالة لاستقبال طلبات التسجيل (POST) مع التحقق الأمني المتقدم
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
      birthPlace,
      maritalStatus,
      childrenCount,
      spouseNin,
      housingFileNumber,
      housingDepositDate,
      state,
      municipality,
    } = body;

    // 1. التحقق الصارم من وجود الحقول الإجبارية الأساسية
    if (
      !nin ||
      !firstName ||
      !lastName ||
      !email ||
      !phoneNumber ||
      !birthDate ||
      !birthPlace ||
      !maritalStatus ||
      !housingFileNumber ||
      !housingDepositDate ||
      !state ||
      !municipality
    ) {
      return NextResponse.json(
        { message: 'الرجاء ملء جميع الحقول الإجبارية بدقة.' },
        { status: 400 }
      );
    }

    // 2. التحقق الأمني من رقم التعريف الوطني (NIN): يجب أن يكون 18 رقماً بالضبط ومن أرقام فقط
    if (typeof nin !== 'string' || !/^\d{18}$/.test(nin)) {
      return NextResponse.json(
        { message: 'رقم التعريف الوطني (NIN) غير صالح (يجب أن يتكون من 18 رقماً بالأرقام فقط).' },
        { status: 400 }
      );
    }

    // 3. التحقق من صحة رقم الهاتف (أرقام فقط ويتكون من 9 إلى 10 أرقام)
    if (typeof phoneNumber !== 'string' || !/^\d{9,10}$/.test(phoneNumber)) {
      return NextResponse.json(
        { message: 'رقم الهاتف غير صالح.' },
        { status: 400 }
      );
    }

    // 4. التحقق من حالة الزواج وNIN الزوج/ة إذا لم يكن أعزب
    const isSingle = maritalStatus === 'SINGLE' || maritalStatus === 'أعزب';
    if (!isSingle) {
      if (!spouseNin || typeof spouseNin !== 'string' || !/^\d{18}$/.test(spouseNin)) {
        return NextResponse.json(
          { message: 'رقم التعريف الوطني (NIN) للزوج/ة إجباري ويجب أن يتكون من 18 رقماً.' },
          { status: 400 }
        );
      }
    }

    // 5. التحقق من صحة عدد الأولاد وتجنب إدخال قيم نصية خبيثة
    let parsedChildrenCount = 0;
    if (childrenCount !== '' && childrenCount !== null && childrenCount !== undefined) {
      parsedChildrenCount = parseInt(childrenCount, 10);
      if (isNaN(parsedChildrenCount) || parsedChildrenCount < 0) {
        return NextResponse.json(
          { message: 'عدد الأولاد غير صالح.' },
          { status: 400 }
        );
      }
    }

    // 6. إدخال البيانات في قاعدة البيانات بأمان مع تنظيف النصوص (Trimming)
    const newApplication = await prisma.citizenApplication.create({
      data: {
        nin: nin.trim(),
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        phoneNumber: phoneNumber.trim(),
        gender: gender || 'ذكر',
        birthDate: new Date(birthDate),
        birthPlace: birthPlace.trim(),
        maritalStatus,
        childrenCount: parsedChildrenCount,
        spouseNin: !isSingle ? spouseNin.trim() : null,
        housingFileNumber: housingFileNumber.trim(),
        housingDepositDate: new Date(housingDepositDate),
        state: state.trim(),
        municipality: municipality.trim(),
        verificationStatus: 'PENDING',
      },
    });

    return NextResponse.json(
      { message: 'تم تسجيل الطلب بنجاح وحفظه بأمان', data: newApplication },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating application:', error);
    
    // معالجة خطأ التكرار في قاعدة البيانات (Unique Constraint Violation)
    if (error.code === 'P2002') {
      return NextResponse.json(
        { message: 'رقم التعريف الوطني، البريد الإلكتروني، أو رقم ملف السكن مسجل مسبقاً.' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { message: 'حدث خطأ في الخادم أثناء تسجيل الطلب.' },
      { status: 500 }
    );
  }
}

// دالة لجلب كل الطلبات أو البحث برقم التعريف (GET) مع التحقق الأمني
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const nin = searchParams.get('nin');

    if (nin) {
      // التحقق من صحة الـ NIN حتى عند عملية البحث لحمايتها من الـ Injection
      if (typeof nin !== 'string' || !/^\d{18}$/.test(nin)) {
        return NextResponse.json({ message: 'رقم التعريف الوطني للبحث غير صالح.' }, { status: 400 });
      }

      const application = await prisma.citizenApplication.findUnique({
        where: { nin },
      });
      if (!application) {
        return NextResponse.json({ message: 'لم يتم العثور على الطلب بهذا الرقم.' }, { status: 404 });
      }
      return NextResponse.json(application, { status: 200 });
    }

    const applications = await prisma.citizenApplication.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(applications, { status: 200 });
  } catch (error) {
    console.error('Error fetching applications:', error);
    return NextResponse.json({ message: 'فشل في جلب البيانات.' }, { status: 500 });
  }
}