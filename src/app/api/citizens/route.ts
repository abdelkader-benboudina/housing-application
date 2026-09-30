import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma'; // استخدام ملف الاتصال الموحد

// دالة لاستقبال طلبات التسجيل (POST)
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

    // التحقق الصارم من جميع الحقول الإجبارية الأساسية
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

    // إذا لم يكن أعزب، يجب التأكد من إدخال نين الزوج/ة
    if (maritalStatus !== 'SINGLE' && maritalStatus !== 'أعزب' && !spouseNin) {
      return NextResponse.json(
        { message: 'رقم التعريف الوطني (NIN) للزوج/ة إجباري للحالات غير الأعزب.' },
        { status: 400 }
      );
    }

    // إدخال البيانات في قاعدة البيانات (بما أن التتواريخ إجبارية، يتم تمريرها مباشرة كـ Date مؤكد)
    const newApplication = await prisma.citizenApplication.create({
      data: {
        nin,
        firstName,
        lastName,
        email,
        phoneNumber,
        gender: gender || 'ذكر',
        birthDate: new Date(birthDate), // تاريخ ميلاد مؤكد وغير فارغ
        birthPlace,
        maritalStatus,
        childrenCount: childrenCount !== '' && childrenCount !== null ? parseInt(childrenCount, 10) : 0,
        spouseNin: maritalStatus !== 'SINGLE' && maritalStatus !== 'أعزب' ? spouseNin : null,
        housingFileNumber,
        housingDepositDate: new Date(housingDepositDate), // تاريخ إيداع مؤكد وغير فارغ
        state,
        municipality,
        verificationStatus: 'PENDING',
      },
    });

    return NextResponse.json(
      { message: 'تم تسجيل الطلب بنجاح', data: newApplication },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating application:', error);
    
    // التحقق إذا كان رقم التعريف الوطني أو رقم الملف أو البريد مسجلاً مسبقاً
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

// دالة لجلب كل الطلبات أو البحث برقم التعريف (GET)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const nin = searchParams.get('nin');

    if (nin) {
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