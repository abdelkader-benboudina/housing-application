module.exports = [
"[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].ReactJsxDevRuntime;
}),
"[project]/src/app/register/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>RegisterPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$algeriaRegions$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/algeriaRegions.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
function RegisterPage() {
    const [formData, setFormData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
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
        monthlyIncome: '',
        housingFileNumber: '',
        housingDepositDate: '',
        state: '',
        municipality: ''
    });
    const [statusMessage, setStatusMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    // جلب البلديات بناءً على الولاية المختارة، أو مصفوفة فارغة إذا لم يتم اختيار ولاية بعد
    const currentMunicipalities = formData.state ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$algeriaRegions$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["algeria69Regions"][formData.state] || [] : [];
    const handleNinChange = (e)=>{
        const value = e.target.value.replace(/\D/g, '').slice(0, 18);
        setFormData({
            ...formData,
            nin: value
        });
    };
    const handlePhoneChange = (e)=>{
        const value = e.target.value.replace(/\D/g, '');
        setFormData({
            ...formData,
            phoneNumber: value
        });
    };
    const handleChildrenChange = (e)=>{
        const value = e.target.value.replace(/\D/g, '');
        setFormData({
            ...formData,
            childrenCount: value
        });
    };
    const handleChange = (e)=>{
        const { name, value } = e.target;
        if (name === 'state') {
            // عند تغيير الولاية، نقوم بتفريغ البلدية أو اختيار أول بلدية تابعة لها
            setFormData({
                ...formData,
                state: value,
                municipality: ''
            });
        } else if (name === 'maritalStatus' && value === 'SINGLE') {
            setFormData({
                ...formData,
                maritalStatus: value,
                childrenCount: '0'
            });
        } else {
            setFormData({
                ...formData,
                [name]: value
            });
        }
    };
    const handleSubmit = async (e)=>{
        e.preventDefault();
        // التحقق اليدوي من أن كل الحقول الأساسية ممتلئة لتنبيه المستخدم عند النسيان
        for (const [key, value] of Object.entries(formData)){
            // استثناء عدد الأولاد إذا كان الشخص أعزب
            if (key === 'childrenCount' && formData.maritalStatus === 'SINGLE') continue;
            if (!value || value.trim() === '') {
                setStatusMessage('يرجى ملء جميع الحقول المطلوبة قبل الإرسال.');
                return;
            }
        }
        if (formData.nin.length !== 18) {
            setStatusMessage('رقم التعريف الوطني (NIN) يجب أن يتكون من 18 رقماً بالضبط.');
            return;
        }
        setLoading(true);
        setStatusMessage('');
        try {
            const response = await fetch('/api/citizens', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
            const result = await response.json();
            if (response.ok) {
                setStatusMessage('تم تسجيل الطلب بنجاح وفي انتظار المطابقة.');
                // إعادة تفريغ الحقول بعد النجاح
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
                    monthlyIncome: '',
                    housingFileNumber: '',
                    housingDepositDate: '',
                    state: '',
                    municipality: ''
                });
            } else {
                setStatusMessage(result.message || 'حدث خطأ أثناء الإرسال.');
            }
        } catch (error) {
            setStatusMessage('تعذر الاتصال بالخادم.');
        } finally{
            setLoading(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "max-w-xl mx-auto p-6 bg-white rounded-lg shadow-md mt-10 mb-10",
        dir: "rtl",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "text-2xl font-bold mb-6 text-center text-gray-800",
                children: "تسجيل طلب سكن جديد"
            }, void 0, false, {
                fileName: "[project]/src/app/register/page.tsx",
                lineNumber: 122,
                columnNumber: 7
            }, this),
            statusMessage && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-4 mb-4 text-sm text-center rounded bg-red-50 text-red-700 border border-red-200",
                children: statusMessage
            }, void 0, false, {
                fileName: "[project]/src/app/register/page.tsx",
                lineNumber: 125,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                onSubmit: handleSubmit,
                className: "space-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "block text-sm font-medium text-gray-700",
                                children: "رقم التعريف الوطني (NIN)"
                            }, void 0, false, {
                                fileName: "[project]/src/app/register/page.tsx",
                                lineNumber: 133,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                name: "nin",
                                value: formData.nin,
                                onChange: handleNinChange,
                                maxLength: 18,
                                className: "w-full mt-1 p-2 border border-gray-300 rounded-md",
                                placeholder: "أدخل 18 رقماً"
                            }, void 0, false, {
                                fileName: "[project]/src/app/register/page.tsx",
                                lineNumber: 134,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/register/page.tsx",
                        lineNumber: 132,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-2 gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block text-sm font-medium text-gray-700",
                                        children: "الاسم الأول"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/register/page.tsx",
                                        lineNumber: 148,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        name: "firstName",
                                        value: formData.firstName,
                                        onChange: handleChange,
                                        className: "w-full mt-1 p-2 border border-gray-300 rounded-md",
                                        placeholder: "الاسم الأول"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/register/page.tsx",
                                        lineNumber: 149,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/register/page.tsx",
                                lineNumber: 147,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block text-sm font-medium text-gray-700",
                                        children: "اسم العائلة"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/register/page.tsx",
                                        lineNumber: 159,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        name: "lastName",
                                        value: formData.lastName,
                                        onChange: handleChange,
                                        className: "w-full mt-1 p-2 border border-gray-300 rounded-md",
                                        placeholder: "اسم العائلة"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/register/page.tsx",
                                        lineNumber: 160,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/register/page.tsx",
                                lineNumber: 158,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/register/page.tsx",
                        lineNumber: 146,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-2 gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block text-sm font-medium text-gray-700",
                                        children: "الولاية"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/register/page.tsx",
                                        lineNumber: 174,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        name: "state",
                                        value: formData.state,
                                        onChange: handleChange,
                                        className: "w-full mt-1 p-2 border border-gray-300 rounded-md",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "",
                                                children: "اختر الولاية"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/register/page.tsx",
                                                lineNumber: 181,
                                                columnNumber: 15
                                            }, this),
                                            Object.keys(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$algeriaRegions$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["algeria69Regions"]).map((st)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: st,
                                                    children: st
                                                }, st, false, {
                                                    fileName: "[project]/src/app/register/page.tsx",
                                                    lineNumber: 183,
                                                    columnNumber: 17
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/register/page.tsx",
                                        lineNumber: 175,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/register/page.tsx",
                                lineNumber: 173,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block text-sm font-medium text-gray-700",
                                        children: "البلدية"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/register/page.tsx",
                                        lineNumber: 190,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        name: "municipality",
                                        value: formData.municipality,
                                        onChange: handleChange,
                                        className: "w-full mt-1 p-2 border border-gray-300 rounded-md",
                                        disabled: !formData.state,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "",
                                                children: "اختر البلدية"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/register/page.tsx",
                                                lineNumber: 198,
                                                columnNumber: 15
                                            }, this),
                                            currentMunicipalities.map((mun)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: mun,
                                                    children: mun
                                                }, mun, false, {
                                                    fileName: "[project]/src/app/register/page.tsx",
                                                    lineNumber: 200,
                                                    columnNumber: 17
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/register/page.tsx",
                                        lineNumber: 191,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/register/page.tsx",
                                lineNumber: 189,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/register/page.tsx",
                        lineNumber: 172,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-2 gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block text-sm font-medium text-gray-700",
                                        children: "الجنس"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/register/page.tsx",
                                        lineNumber: 211,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        name: "gender",
                                        value: formData.gender,
                                        onChange: handleChange,
                                        className: "w-full mt-1 p-2 border border-gray-300 rounded-md",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "",
                                                children: "اختر الجنس"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/register/page.tsx",
                                                lineNumber: 218,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "ذكر",
                                                children: "ذكر"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/register/page.tsx",
                                                lineNumber: 219,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "أنثى",
                                                children: "أنثى"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/register/page.tsx",
                                                lineNumber: 220,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/register/page.tsx",
                                        lineNumber: 212,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/register/page.tsx",
                                lineNumber: 210,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block text-sm font-medium text-gray-700",
                                        children: "رقم الهاتف"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/register/page.tsx",
                                        lineNumber: 224,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        name: "phoneNumber",
                                        value: formData.phoneNumber,
                                        onChange: handlePhoneChange,
                                        className: "w-full mt-1 p-2 border border-gray-300 rounded-md",
                                        placeholder: "0xxxxxxxxx",
                                        maxLength: 10
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/register/page.tsx",
                                        lineNumber: 225,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/register/page.tsx",
                                lineNumber: 223,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/register/page.tsx",
                        lineNumber: 209,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "block text-sm font-medium text-gray-700",
                                children: "البريد الإلكتروني"
                            }, void 0, false, {
                                fileName: "[project]/src/app/register/page.tsx",
                                lineNumber: 239,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "email",
                                name: "email",
                                value: formData.email,
                                onChange: handleChange,
                                className: "w-full mt-1 p-2 border border-gray-300 rounded-md",
                                placeholder: "example@domain.com"
                            }, void 0, false, {
                                fileName: "[project]/src/app/register/page.tsx",
                                lineNumber: 240,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/register/page.tsx",
                        lineNumber: 238,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-2 gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block text-sm font-medium text-gray-700",
                                        children: "تاريخ الميلاد"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/register/page.tsx",
                                        lineNumber: 253,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "date",
                                        name: "birthDate",
                                        value: formData.birthDate,
                                        onChange: handleChange,
                                        className: "w-full mt-1 p-2 border border-gray-300 rounded-md"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/register/page.tsx",
                                        lineNumber: 254,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/register/page.tsx",
                                lineNumber: 252,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block text-sm font-medium text-gray-700",
                                        children: "مكان الميلاد"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/register/page.tsx",
                                        lineNumber: 263,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        name: "birthPlace",
                                        value: formData.birthPlace,
                                        onChange: handleChange,
                                        className: "w-full mt-1 p-2 border border-gray-300 rounded-md",
                                        placeholder: "أدخل مكان الميلاد"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/register/page.tsx",
                                        lineNumber: 264,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/register/page.tsx",
                                lineNumber: 262,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/register/page.tsx",
                        lineNumber: 251,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "block text-sm font-medium text-gray-700",
                                children: "الحالة الاجتماعية"
                            }, void 0, false, {
                                fileName: "[project]/src/app/register/page.tsx",
                                lineNumber: 277,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                name: "maritalStatus",
                                value: formData.maritalStatus,
                                onChange: handleChange,
                                className: "w-full mt-1 p-2 border border-gray-300 rounded-md",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "",
                                        children: "اختر الحالة الاجتماعية"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/register/page.tsx",
                                        lineNumber: 284,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "SINGLE",
                                        children: "أعزب"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/register/page.tsx",
                                        lineNumber: 285,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "MARRIED",
                                        children: "متزوج"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/register/page.tsx",
                                        lineNumber: 286,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "WIDOWED",
                                        children: "أرمل"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/register/page.tsx",
                                        lineNumber: 287,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "DIVORCED",
                                        children: "مطلق"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/register/page.tsx",
                                        lineNumber: 288,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/register/page.tsx",
                                lineNumber: 278,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/register/page.tsx",
                        lineNumber: 276,
                        columnNumber: 9
                    }, this),
                    formData.maritalStatus && formData.maritalStatus !== 'SINGLE' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "block text-sm font-medium text-gray-700",
                                children: "عدد الأولاد"
                            }, void 0, false, {
                                fileName: "[project]/src/app/register/page.tsx",
                                lineNumber: 295,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                name: "childrenCount",
                                value: formData.childrenCount,
                                onChange: handleChildrenChange,
                                className: "w-full mt-1 p-2 border border-gray-300 rounded-md",
                                placeholder: "أدخل عدد الأولاد"
                            }, void 0, false, {
                                fileName: "[project]/src/app/register/page.tsx",
                                lineNumber: 296,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/register/page.tsx",
                        lineNumber: 294,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-2 gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block text-sm font-medium text-gray-700",
                                        children: "الدخل الشهري"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/register/page.tsx",
                                        lineNumber: 310,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "number",
                                        step: "0.01",
                                        name: "monthlyIncome",
                                        value: formData.monthlyIncome,
                                        onChange: handleChange,
                                        className: "w-full mt-1 p-2 border border-gray-300 rounded-md",
                                        placeholder: "الدخل الشهري"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/register/page.tsx",
                                        lineNumber: 311,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/register/page.tsx",
                                lineNumber: 309,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block text-sm font-medium text-gray-700",
                                        children: "رقم ملف السكن"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/register/page.tsx",
                                        lineNumber: 322,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        name: "housingFileNumber",
                                        value: formData.housingFileNumber,
                                        onChange: handleChange,
                                        className: "w-full mt-1 p-2 border border-gray-300 rounded-md",
                                        placeholder: "رقم الملف"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/register/page.tsx",
                                        lineNumber: 323,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/register/page.tsx",
                                lineNumber: 321,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/register/page.tsx",
                        lineNumber: 308,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "block text-sm font-medium text-gray-700",
                                children: "تاريخ إيداع ملف السكن"
                            }, void 0, false, {
                                fileName: "[project]/src/app/register/page.tsx",
                                lineNumber: 336,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "date",
                                name: "housingDepositDate",
                                value: formData.housingDepositDate,
                                onChange: handleChange,
                                className: "w-full mt-1 p-2 border border-gray-300 rounded-md"
                            }, void 0, false, {
                                fileName: "[project]/src/app/register/page.tsx",
                                lineNumber: 337,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/register/page.tsx",
                        lineNumber: 335,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "submit",
                        disabled: loading,
                        className: "w-full py-2 px-4 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition",
                        children: loading ? 'جاري الإرسال...' : 'إرسال الطلب'
                    }, void 0, false, {
                        fileName: "[project]/src/app/register/page.tsx",
                        lineNumber: 347,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/register/page.tsx",
                lineNumber: 130,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/register/page.tsx",
        lineNumber: 121,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/data/algeriaRegions.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "algeria69Regions",
    ()=>algeria69Regions
]);
const algeria69Regions = {
    "01 - أدرار": [
        "أدرار",
        "تسابيت",
        "بودة",
        "أوقروت",
        "فنوة",
        "تامنطيت",
        "أنزجم",
        "تيمياوين"
    ],
    "02 - الشلف": [
        "الشلف",
        "تنس",
        "بوقادير",
        "أبو الحسن",
        "الزبدية",
        "الشطية",
        "سيدي عكاشة",
        "بني حواء",
        "المرسى"
    ],
    "03 - الأغواط": [
        "الأغواط",
        "قصر الحيران",
        "حاسي الرمل",
        "عين مضور",
        "البريج",
        "سيدي بوزيد",
        "بريدة"
    ],
    "04 - أم البواقي": [
        "أم البواقي",
        "عين البيضاء",
        "عين مليلة",
        "فكيرينة",
        "مسكيانة",
        "عين كرشة",
        "عين الزيتون",
        "بريش"
    ],
    "05 - باتنة": [
        "باتنة",
        "تيمقاد",
        "أريس",
        "معافة",
        "سقاننة",
        "عين جاسر",
        "مروانة",
        "نقاوس",
        "سريانة",
        "عين التوتة"
    ],
    "06 - بجاية": [
        "بجاية",
        "أقبو",
        "أدكار",
        "سيدي عيش",
        "وقاس",
        "برباشة",
        "خراطة",
        "أميزور",
        "تيشي",
        "سوق الربع"
    ],
    "07 - بسكرة": [
        "بسكرة (مقر الولاية)",
        "طولقة",
        "سيدي عقبة",
        "الوطاية",
        "أوماش",
        "أورلال",
        "جمورة",
        "فوغالة",
        "زريبة الوادي",
        "الحاجب",
        "ليشانة",
        "برج بن عزوز",
        "مليليح",
        "سيدي حنيش",
        "سيدي مرزوق",
        "عين النصول",
        "الغروس"
    ],
    "08 - بشار": [
        "بشار",
        "عبادلة",
        "تغيت",
        "القنادسة",
        "مهارة",
        "بن زرقين",
        "تامترت"
    ],
    "09 - البليدة": [
        "البليدة",
        "بوفاريك",
        "الأربعاء",
        "مفتاح",
        "الصومعة",
        "بني مراد",
        "العفرون",
        "حمام الصالحين",
        "وادي العلايق",
        "الشفة"
    ],
    "10 - البويرة": [
        "البويرة",
        "الأخضرية",
        "سور الغزلان",
        "عين بسام",
        "بشلول",
        "حضرية",
        "الأشراف",
        "معالة"
    ],
    "11 - تمنراست": [
        "تمنراست",
        "أبالسة",
        "تين زواتين",
        "إدلس",
        "تاهيفيت"
    ],
    "12 - تبسة": [
        "تبسة",
        "الشريعة",
        "العوينات",
        "المريج",
        "الكويفات",
        "بئر الدهب",
        "الماء الأبيض"
    ],
    "13 - تلمسان": [
        "تلمسان",
        "المنصورة",
        "مغنية",
        "صبرة",
        "ندرومة",
        "الغزوات",
        "سبدو",
        "شتفان",
        "الحناية"
    ],
    "14 - تيارت": [
        "تيارت",
        "فرندة",
        "الدحموني",
        "رحوية",
        "مغيلة",
        "عين كرمس",
        "مداح",
        "السوقر"
    ],
    "15 - تيزي وزو": [
        "تيزي وزو",
        "عذار",
        "ذراع المتاع",
        "أزفون",
        "واسيف",
        "عين الحمام",
        "بوغني",
        "عزازقة",
        "تادمايت",
        "فريحة"
    ],
    "16 - الجزائر العاصمة": [
        "الجزائر الوسطى",
        "سيدي امحمد",
        "المدنية",
        "باب الوادي",
        "بولوغين",
        "رايس حميدو",
        "المرادية",
        "حسين داي",
        "القبة",
        "بير مراد رايس",
        "بئر خادم",
        "البيار",
        "بن عكنون",
        "دالي إبراهيم",
        "الشراقة",
        "باولو",
        "بوزريعة",
        "باب الزوار",
        "الحراش",
        "الدار البيضاء",
        "براقي",
        "رغاية",
        "سيدي موسى",
        "الدويرة",
        "درارية",
        "بئر توتة",
        "حيدرة"
    ],
    "17 - الجلفة": [
        "الجلفة",
        "حاسي بحبح",
        "دار الشيوخ",
        "الإدريسية",
        "التعمريات",
        "بنهار",
        "حاسي فطيس"
    ],
    "18 - جيجل": [
        "جيجل",
        "الطاهير",
        "العوانة",
        "الميلية",
        "سيدي عبد العزيز",
        "جيملة",
        "البرج",
        "زيامة منصورية"
    ],
    "19 - سطيف": [
        "سطيف",
        "العلمة",
        "عين أرنات",
        "عين الحجر",
        "جميلة",
        "بوعروة",
        "بئر العبد",
        "صالح باي",
        "بوقاعة",
        "عمي موسى"
    ],
    "20 - سعيدة": [
        "سعيدة",
        "الحساسنة",
        "عين الحجر",
        "معمورة",
        "سيدي أحمد",
        "أولاد براهم",
        "يوسفية"
    ],
    "21 - سكيكدة": [
        "سكيكدة",
        "الکول",
        "عزابة",
        "تمالوس",
        "الحروش",
        "أم الطوب",
        "رمضان جمال",
        "سيدي مزغيش",
        "الحدائق"
    ],
    "22 - سيدي بلعباس": [
        "سيدي بلعباس",
        "سيدي لحسن",
        "تسالة",
        "بن باديس",
        "سفيزف",
        "رأس الماء",
        "المريجة",
        "سيدي خالد",
        "بدبدو"
    ],
    "23 - عنابة": [
        "عنابة",
        "البوني",
        "الحجار",
        "برحال",
        "سيدي عمار",
        "الشرايع",
        "العلمة",
        "شطايبي",
        "سرايدي"
    ],
    "24 - قالمة": [
        "قالمة",
        "بوهمدان",
        "هيليوبوليس",
        "عين مخلوف",
        "حمام دباغ",
        "بوشقوف",
        "رأس العقبة",
        "هواري بومدين"
    ],
    "25 - قسنطينة": [
        "قسنطينة",
        "الخوروب",
        "حامة بوزيان",
        "عين عبيد",
        "إبن باديس",
        "ديدوش مراد",
        "مسعود بوجريو",
        "الديدوش",
        "عين السياحة"
    ],
    "26 - المدية": [
        "المدية",
        "برواقية",
        "العوينات",
        "عنكري",
        "الحمدانية",
        "بني سليمان"
    ],
    "27 - مستغانم": [
        "مستغانم",
        "سيدي علي",
        "عين تادلس",
        "ماسرة",
        "حاسي ماماش",
        "ماسينيسا",
        "صيادة",
        "خير الدين"
    ],
    "28 - المسيلة": [
        "المسيلة",
        "برهوم",
        "مقرة",
        "سيدي عيسى",
        "عين الحجل",
        "الولجة",
        "حمام الضلعة",
        "الخبانة"
    ],
    "29 - معسكر": [
        "معسكر",
        "تيغنيف",
        "محمدية",
        "غروس",
        "بوحنيفية",
        "السيق",
        "عقاز",
        "المامونية",
        "واد السقان"
    ],
    "30 - ورقلة": [
        "ورقلة",
        "رويسات",
        "البرمة",
        "المقارين",
        "سيدي خويلد",
        "حاسي مسعود",
        "عين البيضاء"
    ],
    "31 - وهران": [
        "وهران",
        "السانية",
        "أرزيو",
        "بطيوة",
        "بئر الجير",
        "عين الترك",
        "المرسى الكبير",
        "بوتليليس",
        "سيدي الشحمي",
        "مسرغين",
        "بوسفر"
    ],
    "32 - البيض": [
        "البيض",
        "بوقطب",
        "بريزينة",
        "بوعلام",
        "رقاصة",
        "الكرمة"
    ],
    "33 - إليزي": [
        "إليزي",
        "إن أميناس",
        "دبداب"
    ],
    "34 - برج بوعريريج": [
        "برج بوعريريج",
        "رأس الوادي",
        "المجاص",
        "برج الغدير",
        "المنصورة",
        "بن داود",
        "بليمور",
        "الحمادية"
    ],
    "35 - بومرداس": [
        "بومرداس",
        "دلس",
        "الثنية",
        "بومرداس البحرية",
        "برج منايل",
        "نصري",
        "بوزقزة",
        "زموري",
        "سيدي داود"
    ],
    "36 - الطارف": [
        "الطارف",
        "القالة",
        "بن مهيدي",
        "بوثلجة",
        "العيون",
        "بسباس",
        "الشط",
        "حمام بني صالح"
    ],
    "37 - تندوف": [
        "تندوف",
        "أم العسل"
    ],
    "38 - تيسمسيلت": [
        "تيسمسيلت",
        "ثنية الحد",
        "رجاص",
        "الأعوات",
        "لرجام",
        "برج بونعامة",
        "سيدي لعمري"
    ],
    "39 - الوادي": [
        "الوادي",
        "الدبيلة",
        "حاسي خليفة",
        "النخلة",
        "كويارين",
        "رغائبة",
        "الطريفاوي"
    ],
    "40 - خنشلة": [
        "خنشلة",
        "ششار",
        "قايس",
        "بابار",
        "بوحمامة",
        "انسيغسة",
        "المحمل",
        "عين الطويلة"
    ],
    "41 - سوق أهراس": [
        "سوق أهراس",
        "سدروات",
        "تاورة",
        "مراهنة",
        "الخضارة",
        "أم لعظايم",
        "سدراتة"
    ],
    "42 - تيبازة": [
        "تيبازة",
        "شرشال",
        "بواسماعيل",
        "القليعة",
        "حطاطبة",
        "فوكة",
        "سيدي غيلاس",
        "بني سليمان",
        "مراد"
    ],
    "43 - ميلة": [
        "ميلة",
        "فرجيوة",
        "شلغوم العيد",
        "تاجنانت",
        "الرادي",
        "ترعي باينان",
        "سيدي خليفة",
        "وادي العثمانية",
        "القرارية"
    ],
    "44 - عين الدفلى": [
        "عين الدفلى",
        "خميس مليانة",
        "العطاف",
        "مليانة",
        "حامارية",
        "العامرية",
        "الجباحية",
        "بومدفع",
        "سيدي عياد"
    ],
    "45 - النعامة": [
        "النعامة",
        "مشرية",
        "عين الصفراء",
        "بيوض",
        "مغرار",
        "عسلة",
        "سفيسيفة"
    ],
    "46 - عين تموشنت": [
        "عين تموشنت",
        "بني صاف",
        "المالحة",
        "الحساسنة",
        "الملاح",
        "العامرية",
        "ولهاصة",
        "سيدي بن عدة"
    ],
    "47 - غرداية": [
        "غرداية",
        "متليلي",
        "بريان",
        "القرارة",
        "بن ناصر",
        "ضاية بن ضحوة",
        "زلفانة"
    ],
    "48 - غليزان": [
        "غليزان",
        "مازونة",
        "وادي رهيو",
        "سيدي امحمد بن عودة",
        "حمادي كروما",
        "منداس",
        "المطمر",
        "سيدي سعادة",
        "يلل"
    ],
    "49 - تيميمون": [
        "تيميمون",
        "أوقروت",
        "تطليتس",
        "شروين",
        "الكاتور",
        "أولاد عيسى",
        "أولاد سعيد"
    ],
    "50 - برج باجي مختار": [
        "برج باجي مختار",
        "تيمياوين"
    ],
    "51 - أولاد جلال": [
        "أولاد جلال",
        "سيدي خالد",
        "الدوسن",
        "البسباس",
        "الشعيبة",
        "راس الميعاد"
    ],
    "52 - بني عباس": [
        "بني عباس",
        "القصابي",
        "تامترت",
        "واته",
        "أقابيلي"
    ],
    "53 - عين صالح": [
        "عين صالح",
        "فقارة الزاوية",
        "إينغر"
    ],
    "54 - عين قزام": [
        "عين قزام",
        "تين زواتين"
    ],
    "55 - تقرت": [
        "تقرت",
        "الطيبات",
        "تارماست",
        "سيدي سليمان",
        "المقارين",
        "المنقر",
        "المناقرة"
    ],
    "56 - جانت": [
        "جانت",
        "برج الحواس"
    ],
    "57 - المغير": [
        "المغير",
        "جامعة",
        "سيدي خليل",
        "أم الطيور",
        "استن",
        "سيدي عمران",
        "سطيل"
    ],
    "58 - المنيعة": [
        "المنيعة",
        "حاسي لفحل",
        "الظاية",
        "حاسي الغارة"
    ],
    "59 - آفلو": [
        "آفلو",
        "سبقاق",
        "سيدي بوزيد"
    ],
    "60 - بريكة": [
        "بريكة",
        "بيبان",
        "الجزار"
    ],
    "61 - القنطرة": [
        "القنطرة",
        "آت سليمان"
    ],
    "62 - بئر العاتر": [
        "بئر العاتر",
        "الماء الأبيض",
        "أم الكماكم"
    ],
    "63 - العريشة": [
        "العريشة",
        "موسى بن علي"
    ],
    "64 - قصر الشلالة": [
        "قصر الشلالة",
        "عين الذهب"
    ],
    "65 - عين وسارة": [
        "عين وسارة",
        "بوغار"
    ],
    "66 - مسعد": [
        "مسعد",
        "سلمانة",
        "دلدول"
    ],
    "67 - قصر البخاري": [
        "قصر البخاري",
        "الشهبونية",
        "سيدي الحرمي"
    ],
    "68 - بوسعادة": [
        "بوسعادة",
        "الهامل",
        "العليقة"
    ],
    "69 - الأبيض سيدي الشيخ": [
        "الأبيض سيدي الشيخ",
        "بوسمغون"
    ]
};
}),
];

//# sourceMappingURL=_0zu9yrm._.js.map