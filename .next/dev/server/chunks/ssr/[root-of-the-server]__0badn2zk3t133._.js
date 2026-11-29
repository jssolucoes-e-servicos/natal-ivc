module.exports = [
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/src/app/departamentos/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DepartamentosIndexPage,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.mjs [app-rsc] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-rsc] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$gift$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Gift$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/gift.mjs [app-rsc] (ecmascript) <export default as Gift>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$gifts$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/gifts-service.ts [app-rsc] (ecmascript)");
;
;
;
;
const dynamic = 'force-dynamic';
async function DepartamentosIndexPage() {
    const departments = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$gifts$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getDepartments"])();
    const allAvailableGifts = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$gifts$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getGifts"])(undefined, false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full max-w-6xl mx-auto px-4 py-8 md:py-14 flex flex-col gap-10",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center max-w-3xl mx-auto",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-950/70 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                className: "w-3.5 h-3.5 text-amber-400"
                            }, void 0, false, {
                                fileName: "[project]/src/app/departamentos/page.tsx",
                                lineNumber: 16,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Ministérios da Igreja Viva em Células"
                            }, void 0, false, {
                                fileName: "[project]/src/app/departamentos/page.tsx",
                                lineNumber: 17,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/departamentos/page.tsx",
                        lineNumber: 15,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4",
                        children: "Escolha um Departamento"
                    }, void 0, false, {
                        fileName: "[project]/src/app/departamentos/page.tsx",
                        lineNumber: 19,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-base sm:text-lg text-emerald-100/80 leading-relaxed",
                        children: "Cada ministério preparou uma lista especial de necessidades e presentes de Natal. Selecione o departamento que você deseja abençoar para abrir a lista exclusiva de itens!"
                    }, void 0, false, {
                        fileName: "[project]/src/app/departamentos/page.tsx",
                        lineNumber: 22,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/departamentos/page.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
                children: departments.map((dept)=>{
                    const deptGiftsCount = allAvailableGifts.filter((g)=>g.departmentId === dept.id).length;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                        href: `/departamentos/${dept.slug}`,
                        className: "group relative overflow-hidden rounded-3xl bg-emerald-950/70 border border-amber-500/20 hover:border-amber-400/60 transition-all duration-300 hover:-translate-y-1.5 shadow-xl hover:shadow-2xl hover:shadow-red-950/40 flex flex-col",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-52 w-full relative overflow-hidden bg-emerald-900",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: dept.imageUrl || 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80',
                                        alt: dept.name,
                                        className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/departamentos/page.tsx",
                                        lineNumber: 43,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/40 to-transparent"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/departamentos/page.tsx",
                                        lineNumber: 51,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute top-3 right-3",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: `px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md border ${deptGiftsCount > 0 ? 'bg-red-800/90 text-amber-200 border-amber-400/40 shadow-md' : 'bg-emerald-900/90 text-emerald-200 border-emerald-600/40'}`,
                                            children: deptGiftsCount > 0 ? `${deptGiftsCount} ${deptGiftsCount === 1 ? 'presente disponível' : 'presentes disponíveis'}` : 'Todos abençoados 🎉'
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/departamentos/page.tsx",
                                            lineNumber: 55,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/departamentos/page.tsx",
                                        lineNumber: 54,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute bottom-3 left-4 right-4",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-xl sm:text-2xl font-bold text-white drop-shadow",
                                            children: dept.name
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/departamentos/page.tsx",
                                            lineNumber: 69,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/departamentos/page.tsx",
                                        lineNumber: 68,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/departamentos/page.tsx",
                                lineNumber: 42,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-5 flex-1 flex flex-col justify-between gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs sm:text-sm text-emerald-100/80 line-clamp-3 leading-relaxed",
                                        children: dept.description || 'Lista de presentes preparados com amor pelos líderes do ministério.'
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/departamentos/page.tsx",
                                        lineNumber: 77,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "pt-3 border-t border-emerald-900/80 flex items-center justify-between text-sm font-bold text-amber-300 group-hover:text-amber-200",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "flex items-center gap-1.5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$gift$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Gift$3e$__["Gift"], {
                                                        className: "w-4 h-4 text-amber-400"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/departamentos/page.tsx",
                                                        lineNumber: 83,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "Ver Lista de Presentes"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/departamentos/page.tsx",
                                                        lineNumber: 84,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/departamentos/page.tsx",
                                                lineNumber: 82,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                className: "w-4 h-4 group-hover:translate-x-1 transition-transform"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/departamentos/page.tsx",
                                                lineNumber: 86,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/departamentos/page.tsx",
                                        lineNumber: 81,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/departamentos/page.tsx",
                                lineNumber: 76,
                                columnNumber: 15
                            }, this)
                        ]
                    }, dept.id, true, {
                        fileName: "[project]/src/app/departamentos/page.tsx",
                        lineNumber: 36,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/app/departamentos/page.tsx",
                lineNumber: 29,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/departamentos/page.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/departamentos/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/departamentos/page.tsx [app-rsc] (ecmascript)"));
}),
"[project]/src/lib/db.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "prisma",
    ()=>prisma
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs, [project]/node_modules/@prisma/client)");
;
const globalForPrisma = globalThis;
const prisma = globalForPrisma.prisma ?? new __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__["PrismaClient"]({
    log: ("TURBOPACK compile-time truthy", 1) ? [
        'warn',
        'error'
    ] : "TURBOPACK unreachable"
});
if ("TURBOPACK compile-time truthy", 1) globalForPrisma.prisma = prisma;
}),
"[project]/src/lib/gifts-service.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cancelReservation",
    ()=>cancelReservation,
    "confirmPurchase",
    ()=>confirmPurchase,
    "createGift",
    ()=>createGift,
    "deleteGift",
    ()=>deleteGift,
    "getDepartmentBySlug",
    ()=>getDepartmentBySlug,
    "getDepartments",
    ()=>getDepartments,
    "getGifts",
    ()=>getGifts,
    "getUserGifts",
    ()=>getUserGifts,
    "reserveGift",
    ()=>reserveGift
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs [external] (fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-rsc] (ecmascript)");
;
;
;
const dataFilePath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), 'data', 'gifts-data.json');
function readLocalData() {
    try {
        if (__TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].existsSync(dataFilePath)) {
            const content = __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].readFileSync(dataFilePath, 'utf8');
            return JSON.parse(content);
        }
    } catch (err) {
        console.error('Erro ao ler dados locais:', err);
    }
    return {
        departments: [],
        gifts: []
    };
}
function writeLocalData(data) {
    try {
        const dir = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].dirname(dataFilePath);
        if (!__TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].existsSync(dir)) {
            __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].mkdirSync(dir, {
                recursive: true
            });
        }
        __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].writeFileSync(dataFilePath, JSON.stringify(data, null, 2), 'utf8');
    } catch (err) {
        console.error('Erro ao gravar dados locais:', err);
    }
}
async function getDepartments() {
    try {
        const fromDb = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].department.findMany({
            orderBy: {
                name: 'asc'
            }
        });
        if (fromDb && fromDb.length > 0) return fromDb;
    } catch  {
    // Fallback para dados locais
    }
    return readLocalData().departments;
}
async function getDepartmentBySlug(slug) {
    try {
        const dept = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].department.findUnique({
            where: {
                slug
            }
        });
        if (dept) return dept;
    } catch  {
    // Fallback local
    }
    const local = readLocalData().departments;
    return local.find((d)=>d.slug === slug) || null;
}
async function getGifts(departmentId, includeReserved = false) {
    try {
        const whereClause = {};
        if (departmentId) whereClause.departmentId = departmentId;
        if (!includeReserved) whereClause.status = 'AVAILABLE';
        const fromDb = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].gift.findMany({
            where: whereClause,
            include: {
                department: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        });
        if (fromDb && fromDb.length > 0) {
            return fromDb.map((g)=>({
                    ...g,
                    status: g.status,
                    reservedAt: g.reservedAt ? g.reservedAt.toISOString() : null,
                    purchasedAt: g.purchasedAt ? g.purchasedAt.toISOString() : null
                }));
        }
    } catch  {
    // Fallback local
    }
    const local = readLocalData();
    return local.gifts.filter((g)=>{
        if (departmentId && g.departmentId !== departmentId) return false;
        if (!includeReserved && g.status !== 'AVAILABLE') return false;
        return true;
    }).map((g)=>({
            ...g,
            department: local.departments.find((d)=>d.id === g.departmentId)
        }));
}
async function getUserGifts(phone) {
    const cleanPhone = phone.replace(/\D/g, '');
    try {
        const fromDb = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].gift.findMany({
            where: {
                donorPhone: {
                    contains: cleanPhone
                },
                status: {
                    in: [
                        'RESERVED',
                        'PURCHASED'
                    ]
                }
            },
            include: {
                department: true
            },
            orderBy: {
                reservedAt: 'desc'
            }
        });
        if (fromDb && fromDb.length > 0) {
            return fromDb.map((g)=>({
                    ...g,
                    status: g.status,
                    reservedAt: g.reservedAt ? g.reservedAt.toISOString() : null,
                    purchasedAt: g.purchasedAt ? g.purchasedAt.toISOString() : null
                }));
        }
    } catch  {
    // Fallback local
    }
    const local = readLocalData();
    return local.gifts.filter((g)=>g.donorPhone && g.donorPhone.replace(/\D/g, '').includes(cleanPhone) && (g.status === 'RESERVED' || g.status === 'PURCHASED')).map((g)=>({
            ...g,
            department: local.departments.find((d)=>d.id === g.departmentId)
        }));
}
async function reserveGift(giftId, donorName, donorPhone) {
    const cleanPhone = donorPhone.replace(/\D/g, '');
    try {
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].gift.findUnique({
            where: {
                id: giftId
            }
        });
        if (existing) {
            if (existing.status !== 'AVAILABLE') {
                return {
                    success: false,
                    message: 'Este presente já foi reservado por outra pessoa!'
                };
            }
            // Procura ou cria usuário
            const user = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.upsert({
                where: {
                    phone: cleanPhone
                },
                update: {
                    name: donorName
                },
                create: {
                    phone: cleanPhone,
                    name: donorName
                }
            });
            const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].gift.update({
                where: {
                    id: giftId
                },
                data: {
                    status: 'RESERVED',
                    donorName,
                    donorPhone,
                    userId: user.id,
                    reservedAt: new Date()
                }
            });
            return {
                success: true,
                message: 'Muito obrigado! Seu presente foi reservado com sucesso.',
                gift: {
                    ...updated,
                    status: updated.status,
                    reservedAt: updated.reservedAt ? updated.reservedAt.toISOString() : null
                }
            };
        }
    } catch  {
    // Fallback local
    }
    // Atualização no arquivo local
    const data = readLocalData();
    const giftIndex = data.gifts.findIndex((g)=>g.id === giftId);
    if (giftIndex === -1) {
        return {
            success: false,
            message: 'Presente não encontrado.'
        };
    }
    if (data.gifts[giftIndex].status !== 'AVAILABLE') {
        return {
            success: false,
            message: 'Este presente já foi reservado por outra pessoa!'
        };
    }
    data.gifts[giftIndex].status = 'RESERVED';
    data.gifts[giftIndex].donorName = donorName;
    data.gifts[giftIndex].donorPhone = donorPhone;
    data.gifts[giftIndex].reservedAt = new Date().toISOString();
    writeLocalData(data);
    return {
        success: true,
        message: 'Muito obrigado! Seu presente foi reservado com sucesso.',
        gift: data.gifts[giftIndex]
    };
}
async function confirmPurchase(giftId, phone) {
    const cleanPhone = phone.replace(/\D/g, '');
    try {
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].gift.findUnique({
            where: {
                id: giftId
            }
        });
        if (existing) {
            if (existing.donorPhone && !existing.donorPhone.replace(/\D/g, '').includes(cleanPhone)) {
                return {
                    success: false,
                    message: 'Não autorizado para este presente.'
                };
            }
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].gift.update({
                where: {
                    id: giftId
                },
                data: {
                    status: 'PURCHASED',
                    purchasedAt: new Date()
                }
            });
            return {
                success: true,
                message: 'Compra confirmada com sucesso! Deus abençoe!'
            };
        }
    } catch  {
    // Fallback local
    }
    const data = readLocalData();
    const gift = data.gifts.find((g)=>g.id === giftId);
    if (!gift) return {
        success: false,
        message: 'Presente não encontrado.'
    };
    if (gift.donorPhone && !gift.donorPhone.replace(/\D/g, '').includes(cleanPhone)) {
        return {
            success: false,
            message: 'Não autorizado para este presente.'
        };
    }
    gift.status = 'PURCHASED';
    gift.purchasedAt = new Date().toISOString();
    writeLocalData(data);
    return {
        success: true,
        message: 'Compra confirmada com sucesso! Deus abençoe!'
    };
}
async function cancelReservation(giftId, phone) {
    const cleanPhone = phone.replace(/\D/g, '');
    try {
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].gift.findUnique({
            where: {
                id: giftId
            }
        });
        if (existing) {
            if (existing.donorPhone && !existing.donorPhone.replace(/\D/g, '').includes(cleanPhone)) {
                return {
                    success: false,
                    message: 'Não autorizado para este presente.'
                };
            }
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].gift.update({
                where: {
                    id: giftId
                },
                data: {
                    status: 'AVAILABLE',
                    donorName: null,
                    donorPhone: null,
                    userId: null,
                    reservedAt: null,
                    purchasedAt: null
                }
            });
            return {
                success: true,
                message: 'Reserva cancelada. O presente voltou para a lista pública.'
            };
        }
    } catch  {
    // Fallback local
    }
    const data = readLocalData();
    const gift = data.gifts.find((g)=>g.id === giftId);
    if (!gift) return {
        success: false,
        message: 'Presente não encontrado.'
    };
    if (gift.donorPhone && !gift.donorPhone.replace(/\D/g, '').includes(cleanPhone)) {
        return {
            success: false,
            message: 'Não autorizado para este presente.'
        };
    }
    gift.status = 'AVAILABLE';
    gift.donorName = null;
    gift.donorPhone = null;
    gift.reservedAt = null;
    gift.purchasedAt = null;
    writeLocalData(data);
    return {
        success: true,
        message: 'Reserva cancelada. O presente voltou para a lista pública.'
    };
}
async function createGift(giftData) {
    try {
        const created = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].gift.create({
            data: {
                title: giftData.title,
                description: giftData.description,
                price: giftData.price,
                imageUrl: giftData.imageUrl,
                externalUrl: giftData.externalUrl,
                departmentId: giftData.departmentId,
                status: 'AVAILABLE'
            },
            include: {
                department: true
            }
        });
        return {
            ...created,
            status: created.status,
            reservedAt: null,
            purchasedAt: null
        };
    } catch  {
    // Fallback local
    }
    const data = readLocalData();
    const newGift = {
        id: `gift-${Date.now()}`,
        title: giftData.title,
        description: giftData.description || null,
        price: giftData.price || null,
        imageUrl: giftData.imageUrl || null,
        externalUrl: giftData.externalUrl || null,
        departmentId: giftData.departmentId,
        status: 'AVAILABLE',
        donorName: null,
        donorPhone: null,
        reservedAt: null,
        purchasedAt: null,
        createdAt: new Date().toISOString()
    };
    data.gifts.unshift(newGift);
    writeLocalData(data);
    return newGift;
}
async function deleteGift(giftId) {
    try {
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].gift.delete({
            where: {
                id: giftId
            }
        });
        return true;
    } catch  {
    // Fallback local
    }
    const data = readLocalData();
    data.gifts = data.gifts.filter((g)=>g.id !== giftId);
    writeLocalData(data);
    return true;
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0badn2zk3t133._.js.map