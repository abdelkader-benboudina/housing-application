module.exports = [
"[project]/src/app/register/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>RegisterPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$algeriaRegions$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/algeriaRegions.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
'use client';
;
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
        spouseNin: '',
        housingFileNumber: '',
        housingDepositDate: '',
        state: '',
        municipality: ''
    });
    const [statusMessage, setStatusMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const currentMunicipalities = formData.state ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$algeriaRegions$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["algeria69Regions"][formData.state] || [] : [];
    const handleNinChange = (e)=>{
        const value = e.target.value.replace(/\D/g, '').slice(0, 18);
        setFormData({
            ...formData,
            nin: value
        });
    };
    const handleSpouseNinChange = (e)=>{
        const value = e.target.value.replace(/\D/g, '').slice(0, 18);
        setFormData({
            ...formData,
            spouseNin: value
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
    const handleHousingFileChange = (e)=>{
        const value = e.target.value.replace(/\D/g, '');
        setFormData({
            ...formData,
            housingFileNumber: value
        });
    };
    const handleChange = (e)=>{
        const { name, value } = e.target;
        if (name === 'state') {
            setFormData({
                ...formData,
                state: value,
                municipality: ''
            });
        } else if (name === 'maritalStatus' && value === 'SINGLE') {
            // إذا أصبح أعزب، نقوم بتصفير عدد الأولاد و NIN الزوج/ة تلقائياً
            setFormData({
                ...formData,
                maritalStatus: value,
                childrenCount: '0',
                spouseNin: ''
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
        for (const [key, value] of Object.entries(formData)){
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
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen w-full flex items-center justify-center bg-gray-900 text-white font-sans relative bg-cover bg-center bg-no-repeat p-4 overflow-x-hidden",
        style: {
            backgroundImage: `linear-gradient(rgba(10, 15, 25, 0.75), rgba(10, 15, 25, 0.85)), url('/byld.png')`
        },
        dir: "rtl",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "max-w-6xl w-full bg-white/10 backdrop-blur-xl border border-white/20 p-6 md:p-8 rounded-3xl shadow-2xl",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between mb-5 pb-3 border-b border-white/10",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "text-xl md:text-2xl font-bold text-white drop-shadow-sm",
                                    children: "تسجيل طلب سكن جديد"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/register/page.tsx",
                                    lineNumber: 145,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-gray-300 mt-0.5",
                                    children: "الرجاء إدخال المعلومات الشخصية بدقة عالية"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/register/page.tsx",
                                    lineNumber: 146,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/register/page.tsx",
                            lineNumber: 144,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/",
                            className: "text-xs bg-white/10 hover:bg-white/20 text-gray-200 px-3 py-1.5 rounded-xl transition border border-white/25 shrink-0",
                            children: "الرئيسية"
                        }, void 0, false, {
                            fileName: "[project]/src/app/register/page.tsx",
                            lineNumber: 148,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/register/page.tsx",
                    lineNumber: 143,
                    columnNumber: 9
                }, this),
                statusMessage && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: `p-3 mb-4 text-xs text-center rounded-xl border backdrop-blur-md ${statusMessage.includes('بنجاح') ? 'bg-emerald-500/20 text-emerald-200 border-emerald-500/30' : 'bg-red-500/20 text-red-200 border-red-500/30'}`,
                    children: statusMessage
                }, void 0, false, {
                    fileName: "[project]/src/app/register/page.tsx",
                    lineNumber: 157,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                    onSubmit: handleSubmit,
                    className: "space-y-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-1 md:grid-cols-3 gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block text-xs font-medium text-gray-200 mb-1",
                                            children: "رقم التعريف الوطني (NIN)"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 167,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "text",
                                            name: "nin",
                                            value: formData.nin,
                                            onChange: handleNinChange,
                                            maxLength: 18,
                                            className: "w-full p-2.5 bg-black/40 border border-white/15 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition text-xs",
                                            placeholder: "أدخل 18 رقماً"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 168,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/register/page.tsx",
                                    lineNumber: 166,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block text-xs font-medium text-gray-200 mb-1",
                                            children: "الاسم الأول"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 181,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "text",
                                            name: "firstName",
                                            value: formData.firstName,
                                            onChange: handleChange,
                                            className: "w-full p-2.5 bg-black/40 border border-white/15 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition text-xs",
                                            placeholder: "الاسم الأول"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 182,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/register/page.tsx",
                                    lineNumber: 180,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block text-xs font-medium text-gray-200 mb-1",
                                            children: "اسم العائلة"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 194,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "text",
                                            name: "lastName",
                                            value: formData.lastName,
                                            onChange: handleChange,
                                            className: "w-full p-2.5 bg-black/40 border border-white/15 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition text-xs",
                                            placeholder: "اسم العائلة"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 195,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/register/page.tsx",
                                    lineNumber: 193,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block text-xs font-medium text-gray-200 mb-1",
                                            children: "الولاية"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 207,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            name: "state",
                                            value: formData.state,
                                            onChange: handleChange,
                                            className: "w-full p-2.5 bg-gray-900/90 border border-white/15 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition text-xs",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "",
                                                    className: "bg-gray-900",
                                                    children: "اختر الولاية"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/register/page.tsx",
                                                    lineNumber: 214,
                                                    columnNumber: 17
                                                }, this),
                                                Object.keys(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$algeriaRegions$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["algeria69Regions"]).map((st)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: st,
                                                        className: "bg-gray-900",
                                                        children: st
                                                    }, st, false, {
                                                        fileName: "[project]/src/app/register/page.tsx",
                                                        lineNumber: 216,
                                                        columnNumber: 19
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 208,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/register/page.tsx",
                                    lineNumber: 206,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block text-xs font-medium text-gray-200 mb-1",
                                            children: "البلدية"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 225,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            name: "municipality",
                                            value: formData.municipality,
                                            onChange: handleChange,
                                            className: "w-full p-2.5 bg-gray-900/90 border border-white/15 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition text-xs disabled:opacity-50",
                                            disabled: !formData.state,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "",
                                                    className: "bg-gray-900",
                                                    children: "اختر البلدية"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/register/page.tsx",
                                                    lineNumber: 233,
                                                    columnNumber: 17
                                                }, this),
                                                currentMunicipalities.map((mun)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: mun,
                                                        className: "bg-gray-900",
                                                        children: mun
                                                    }, mun, false, {
                                                        fileName: "[project]/src/app/register/page.tsx",
                                                        lineNumber: 235,
                                                        columnNumber: 19
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 226,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/register/page.tsx",
                                    lineNumber: 224,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block text-xs font-medium text-gray-200 mb-1",
                                            children: "الجنس"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 244,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            name: "gender",
                                            value: formData.gender,
                                            onChange: handleChange,
                                            className: "w-full p-2.5 bg-gray-900/90 border border-white/15 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition text-xs",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "",
                                                    className: "bg-gray-900",
                                                    children: "اختر الجنس"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/register/page.tsx",
                                                    lineNumber: 251,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "ذكر",
                                                    className: "bg-gray-900",
                                                    children: "ذكر"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/register/page.tsx",
                                                    lineNumber: 252,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "أنثى",
                                                    className: "bg-gray-900",
                                                    children: "أنثى"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/register/page.tsx",
                                                    lineNumber: 253,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 245,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/register/page.tsx",
                                    lineNumber: 243,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block text-xs font-medium text-gray-200 mb-1",
                                            children: "رقم الهاتف"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 259,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "text",
                                            name: "phoneNumber",
                                            value: formData.phoneNumber,
                                            onChange: handlePhoneChange,
                                            className: "w-full p-2.5 bg-black/40 border border-white/15 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition text-xs",
                                            placeholder: "0xxxxxxxxx",
                                            maxLength: 10
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 260,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/register/page.tsx",
                                    lineNumber: 258,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block text-xs font-medium text-gray-200 mb-1",
                                            children: "البريد الإلكتروني"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 273,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "email",
                                            name: "email",
                                            value: formData.email,
                                            onChange: handleChange,
                                            className: "w-full p-2.5 bg-black/40 border border-white/15 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition text-xs",
                                            placeholder: "example@domain.com"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 274,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/register/page.tsx",
                                    lineNumber: 272,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block text-xs font-medium text-gray-200 mb-1",
                                            children: "تاريخ الميلاد"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 286,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "date",
                                            name: "birthDate",
                                            value: formData.birthDate,
                                            onChange: handleChange,
                                            className: "w-full p-2.5 bg-black/40 border border-white/15 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition text-xs [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 287,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/register/page.tsx",
                                    lineNumber: 285,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block text-xs font-medium text-gray-200 mb-1",
                                            children: "مكان الميلاد"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 298,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            name: "birthPlace",
                                            value: formData.birthPlace,
                                            onChange: handleChange,
                                            className: "w-full p-2.5 bg-gray-900/90 border border-white/15 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition text-xs",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "",
                                                    className: "bg-gray-900",
                                                    children: "اختر ولاية الميلاد"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/register/page.tsx",
                                                    lineNumber: 305,
                                                    columnNumber: 17
                                                }, this),
                                                Object.keys(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$algeriaRegions$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["algeria69Regions"]).map((st)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: st,
                                                        className: "bg-gray-900",
                                                        children: st
                                                    }, st, false, {
                                                        fileName: "[project]/src/app/register/page.tsx",
                                                        lineNumber: 307,
                                                        columnNumber: 19
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 299,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/register/page.tsx",
                                    lineNumber: 297,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block text-xs font-medium text-gray-200 mb-1",
                                            children: "الحالة الاجتماعية"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 317,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            name: "maritalStatus",
                                            value: formData.maritalStatus,
                                            onChange: handleChange,
                                            className: "w-full p-2.5 bg-gray-900/90 border border-white/15 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition text-xs",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "",
                                                    className: "bg-gray-900",
                                                    children: "اختر الحالة الاجتماعية"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/register/page.tsx",
                                                    lineNumber: 324,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "SINGLE",
                                                    className: "bg-gray-900",
                                                    children: "أعزب"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/register/page.tsx",
                                                    lineNumber: 325,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "MARRIED",
                                                    className: "bg-gray-900",
                                                    children: "متزوج"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/register/page.tsx",
                                                    lineNumber: 326,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "WIDOWED",
                                                    className: "bg-gray-900",
                                                    children: "أرمل"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/register/page.tsx",
                                                    lineNumber: 327,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "DIVORCED",
                                                    className: "bg-gray-900",
                                                    children: "مطلق"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/register/page.tsx",
                                                    lineNumber: 328,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 318,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/register/page.tsx",
                                    lineNumber: 316,
                                    columnNumber: 13
                                }, this),
                                formData.maritalStatus && formData.maritalStatus !== 'SINGLE' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block text-xs font-medium text-gray-200 mb-1",
                                            children: "عدد الأولاد"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 335,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "text",
                                            name: "childrenCount",
                                            value: formData.childrenCount,
                                            onChange: handleChildrenChange,
                                            className: "w-full p-2.5 bg-black/40 border border-white/15 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition text-xs",
                                            placeholder: "أدخل عدد الأولاد"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 336,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/register/page.tsx",
                                    lineNumber: 334,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {}, void 0, false, {
                                    fileName: "[project]/src/app/register/page.tsx",
                                    lineNumber: 346,
                                    columnNumber: 15
                                }, this),
                                formData.maritalStatus && formData.maritalStatus !== 'SINGLE' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block text-xs font-medium text-gray-200 mb-1",
                                            children: "رقم التعريف الوطني (NIN) للزوج/ة"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 352,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "text",
                                            name: "spouseNin",
                                            value: formData.spouseNin,
                                            onChange: handleSpouseNinChange,
                                            maxLength: 18,
                                            className: "w-full p-2.5 bg-black/40 border border-white/15 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition text-xs",
                                            placeholder: "أدخل 18 رقماً للزوج/ة"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 353,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/register/page.tsx",
                                    lineNumber: 351,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {}, void 0, false, {
                                    fileName: "[project]/src/app/register/page.tsx",
                                    lineNumber: 364,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block text-xs font-medium text-gray-200 mb-1",
                                            children: "رقم ملف السكن"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 369,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "text",
                                            name: "housingFileNumber",
                                            value: formData.housingFileNumber,
                                            onChange: handleHousingFileChange,
                                            className: "w-full p-2.5 bg-black/40 border border-white/15 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition text-xs",
                                            placeholder: "أدخل رقم الملف "
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 370,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/register/page.tsx",
                                    lineNumber: 368,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block text-xs font-medium text-gray-200 mb-1",
                                            children: "تاريخ إيداع ملف السكن"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 382,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "date",
                                            name: "housingDepositDate",
                                            value: formData.housingDepositDate,
                                            onChange: handleChange,
                                            className: "w-full p-2.5 bg-black/40 border border-white/15 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition text-xs [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/register/page.tsx",
                                            lineNumber: 383,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/register/page.tsx",
                                    lineNumber: 381,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/register/page.tsx",
                            lineNumber: 163,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "submit",
                            disabled: loading,
                            className: "w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl transition shadow-lg border border-emerald-400/30 mt-4 disabled:opacity-50 text-xs md:text-sm",
                            children: loading ? 'جاري الإرسال...' : 'إرسال الطلب'
                        }, void 0, false, {
                            fileName: "[project]/src/app/register/page.tsx",
                            lineNumber: 395,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/register/page.tsx",
                    lineNumber: 162,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/register/page.tsx",
            lineNumber: 140,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/register/page.tsx",
        lineNumber: 135,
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

//# sourceMappingURL=src_1vyhnqg._.js.map