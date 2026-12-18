module.exports = [
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[project]/src/app/api/citizens/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$src$2f$node_modules$2f40$prisma$2f$client$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs, [project]/src/node_modules/@prisma/client)");
;
;
const prisma = new __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$src$2f$node_modules$2f40$prisma$2f$client$29$__["PrismaClient"]();
async function POST(request) {
    try {
        const body = await request.json();
        const { nin, firstName, lastName, email, phoneNumber, gender, birthDate, birthPlace, maritalStatus, childrenCount, spouseNin, housingFileNumber, housingDepositDate, state, municipality } = body;
        // 1. الأمان الأساسي: التحقق من وجود الحقول الإجبارية في الخادم
        if (!nin || !firstName || !lastName || !phoneNumber || !housingFileNumber || !state || !municipality) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                message: 'خطأ أمني: بعض الحقول الإجبارية الناقصة لم يتم قبولها.'
            }, {
                status: 400
            });
        }
        // 2. التحقق من صحة طول رقم التعريف الوطني (NIN) - يجب أن يكون 18 رقماً بالضبط
        if (typeof nin !== 'string' || nin.length !== 18 || !/^\d+$/.test(nin)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                message: 'رقم التعريف الوطني (NIN) غير صالح (يجب أن يتكون من 18 رقماً).'
            }, {
                status: 400
            });
        }
        // 3. التحقق من رقم هاتف المواطن (يجب أن يتكون من أرقام فقط وفي النطاق الصحيح)
        if (!/^\d{9,10}$/.test(phoneNumber)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                message: 'رقم الهاتف غير صالح.'
            }, {
                status: 400
            });
        }
        // 4. التحقق من NIN الزوجة إذا كان متزوجاً
        if (maritalStatus && maritalStatus !== 'SINGLE') {
            if (!spouseNin || spouseNin.length !== 18 || !/^\d+$/.test(spouseNin)) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    success: false,
                    message: 'رقم التعريف الوطني للزوج/ة غير صالح.'
                }, {
                    status: 400
                });
            }
        }
        // 5. التحقق من عدم تكرار NIN أو رقم ملف السكن مسبقاً في قاعدة البيانات
        const existingCitizen = await prisma.citizenApplication.findFirst({
            where: {
                OR: [
                    {
                        nin: nin
                    },
                    {
                        housingFileNumber: housingFileNumber.trim()
                    }
                ]
            }
        });
        if (existingCitizen) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                message: 'رقم التعريف الوطني أو رقم الملف السكني مسجل مسبقاً في النظام.'
            }, {
                status: 409
            });
        }
        // 6. حفظ البيانات بأمان بعد اجتياز كافة اختبارات التحقق
        const newApplication = await prisma.citizenApplication.create({
            data: {
                nin,
                firstName: firstName.trim(),
                lastName: lastName.trim(),
                email: email ? email.trim() : null,
                phoneNumber: phoneNumber.trim(),
                gender: gender || 'ذكر',
                birthDate: birthDate ? new Date(birthDate) : null,
                birthPlace: birthPlace || null,
                maritalStatus: maritalStatus || 'SINGLE',
                childrenCount: childrenCount ? parseInt(childrenCount, 10) : 0,
                spouseNin: maritalStatus && maritalStatus !== 'SINGLE' ? spouseNin : null,
                housingFileNumber: housingFileNumber.trim(),
                housingDepositDate: housingDepositDate ? new Date(housingDepositDate) : null,
                state,
                municipality
            }
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            message: 'تم تسجيل طلب المواطن بنجاح وحفظه بأمان',
            data: newApplication
        }, {
            status: 201
        });
    } catch (error) {
        console.error('Security/Server Error during registration:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            message: 'حدث خطأ غير متوقع في الخادم.'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0xigqhv._.js.map