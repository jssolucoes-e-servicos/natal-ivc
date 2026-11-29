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
    // Filtrar apenas departamentos que possuem presentes disponíveis
    const activeDepartments = departments.map((dept)=>{
        const availableGifts = allAvailableGifts.filter((g)=>g.departmentId === dept.id);
        const totalUnits = availableGifts.reduce((acc, g)=>acc + g.availableQuantity, 0);
        return {
            ...dept,
            availableGiftsCount: availableGifts.length,
            totalAvailableUnits: totalUnits
        };
    }).filter((dept)=>dept.availableGiftsCount > 0);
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
                                lineNumber: 29,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Ministérios da Igreja Viva em Células"
                            }, void 0, false, {
                                fileName: "[project]/src/app/departamentos/page.tsx",
                                lineNumber: 30,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/departamentos/page.tsx",
                        lineNumber: 28,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4",
                        children: "Escolha um Departamento"
                    }, void 0, false, {
                        fileName: "[project]/src/app/departamentos/page.tsx",
                        lineNumber: 32,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-base sm:text-lg text-emerald-100/80 leading-relaxed",
                        children: "Cada ministério preparou uma lista especial de necessidades e presentes de Natal. Selecione o departamento que você deseja abençoar para abrir a lista exclusiva de itens!"
                    }, void 0, false, {
                        fileName: "[project]/src/app/departamentos/page.tsx",
                        lineNumber: 35,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/departamentos/page.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, this),
            activeDepartments.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center py-16 px-6 rounded-3xl bg-emerald-950/60 border border-amber-500/30",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$gift$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Gift$3e$__["Gift"], {
                        className: "w-14 h-14 text-amber-400 mx-auto mb-4"
                    }, void 0, false, {
                        fileName: "[project]/src/app/departamentos/page.tsx",
                        lineNumber: 44,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-2xl font-bold text-white mb-2",
                        children: "Todos os presentes já foram abençoados!"
                    }, void 0, false, {
                        fileName: "[project]/src/app/departamentos/page.tsx",
                        lineNumber: 45,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-emerald-100/80 text-base max-w-lg mx-auto",
                        children: "Agradecemos a todos que participaram da nossa Árvore de Gratidão. Não há mais itens pendentes para apadrinhar no momento."
                    }, void 0, false, {
                        fileName: "[project]/src/app/departamentos/page.tsx",
                        lineNumber: 46,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/departamentos/page.tsx",
                lineNumber: 43,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
                children: activeDepartments.map((dept)=>{
                    const deptGiftsCount = dept.totalAvailableUnits;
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
                                        lineNumber: 63,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/40 to-transparent"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/departamentos/page.tsx",
                                        lineNumber: 71,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute top-3 right-3",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md border bg-red-800/90 text-amber-200 border-amber-400/40 shadow-md",
                                            children: [
                                                deptGiftsCount,
                                                " ",
                                                deptGiftsCount === 1 ? 'presente disponível' : 'presentes disponíveis'
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/departamentos/page.tsx",
                                            lineNumber: 75,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/departamentos/page.tsx",
                                        lineNumber: 74,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute bottom-3 left-4 right-4",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-xl sm:text-2xl font-bold text-white drop-shadow",
                                            children: dept.name
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/departamentos/page.tsx",
                                            lineNumber: 81,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/departamentos/page.tsx",
                                        lineNumber: 80,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/departamentos/page.tsx",
                                lineNumber: 62,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-5 flex-1 flex flex-col justify-between gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs sm:text-sm text-emerald-100/80 line-clamp-3 leading-relaxed",
                                        children: dept.description || 'Lista de presentes preparados com amor pelos líderes do ministério.'
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/departamentos/page.tsx",
                                        lineNumber: 89,
                                        columnNumber: 19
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
                                                        lineNumber: 95,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: [
                                                            "Ver ",
                                                            dept.availableGiftsCount,
                                                            " ",
                                                            dept.availableGiftsCount === 1 ? 'item' : 'itens'
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/departamentos/page.tsx",
                                                        lineNumber: 96,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/departamentos/page.tsx",
                                                lineNumber: 94,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                className: "w-4 h-4 group-hover:translate-x-1 transition-transform"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/departamentos/page.tsx",
                                                lineNumber: 98,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/departamentos/page.tsx",
                                        lineNumber: 93,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/departamentos/page.tsx",
                                lineNumber: 88,
                                columnNumber: 17
                            }, this)
                        ]
                    }, dept.id, true, {
                        fileName: "[project]/src/app/departamentos/page.tsx",
                        lineNumber: 56,
                        columnNumber: 15
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/app/departamentos/page.tsx",
                lineNumber: 51,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/departamentos/page.tsx",
        lineNumber: 25,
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
    "confirmReservationPurchase",
    ()=>confirmReservationPurchase,
    "createDepartment",
    ()=>createDepartment,
    "createGift",
    ()=>createGift,
    "deleteGift",
    ()=>deleteGift,
    "formatGiftWithQuantities",
    ()=>formatGiftWithQuantities,
    "getDepartmentBySlug",
    ()=>getDepartmentBySlug,
    "getDepartments",
    ()=>getDepartments,
    "getGifts",
    ()=>getGifts,
    "getUserReservations",
    ()=>getUserReservations,
    "reserveGift",
    ()=>reserveGift,
    "updateDepartment",
    ()=>updateDepartment,
    "updateGift",
    ()=>updateGift,
    "updateReservationDeliveryKeyword",
    ()=>updateReservationDeliveryKeyword
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs [external] (fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$whatsapp$2d$evolution$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/whatsapp-evolution.ts [app-rsc] (ecmascript)");
;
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
        gifts: [],
        reservations: []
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
function formatGiftWithQuantities(gift) {
    const totalQty = gift.quantity || 1;
    const reservations = (gift.reservations || []).map((r)=>({
            id: r.id,
            giftId: r.giftId,
            donorName: r.donorName,
            donorPhone: r.donorPhone,
            quantity: r.quantity || 1,
            status: r.status,
            deliveryKeyword: r.deliveryKeyword || null,
            reservedAt: r.reservedAt ? new Date(r.reservedAt).toISOString() : new Date().toISOString(),
            purchasedAt: r.purchasedAt ? new Date(r.purchasedAt).toISOString() : null
        }));
    const reservedQty = reservations.reduce((sum, r)=>sum + (r.quantity || 1), 0);
    const availableQty = Math.max(0, totalQty - reservedQty);
    return {
        id: gift.id,
        departmentId: gift.departmentId,
        title: gift.title,
        description: gift.description || null,
        price: gift.price || null,
        imageUrl: gift.imageUrl || null,
        externalUrl: gift.externalUrl || null,
        quantity: totalQty,
        reservedQuantity: reservedQty,
        availableQuantity: availableQty,
        isFullyReserved: availableQty === 0,
        createdAt: gift.createdAt ? new Date(gift.createdAt).toISOString() : undefined,
        department: gift.department,
        reservations
    };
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
async function createDepartment(data) {
    try {
        const created = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].department.create({
            data: {
                name: data.name,
                slug: data.slug,
                description: data.description,
                imageUrl: data.imageUrl,
                icon: data.icon
            }
        });
        return created;
    } catch  {
    // Fallback local
    }
    const local = readLocalData();
    const newDept = {
        id: `dept-${Date.now()}`,
        name: data.name,
        slug: data.slug,
        description: data.description || null,
        imageUrl: data.imageUrl || null,
        icon: data.icon || null
    };
    local.departments.push(newDept);
    writeLocalData(local);
    return newDept;
}
async function updateDepartment(id, data) {
    try {
        const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].department.update({
            where: {
                id
            },
            data
        });
        return updated;
    } catch  {
    // Fallback local
    }
    const local = readLocalData();
    const index = local.departments.findIndex((d)=>d.id === id);
    if (index === -1) return null;
    local.departments[index] = {
        ...local.departments[index],
        ...data
    };
    writeLocalData(local);
    return local.departments[index];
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
        const fromDb = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].gift.findMany({
            where: whereClause,
            include: {
                department: true,
                reservations: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        });
        if (fromDb && fromDb.length > 0) {
            const formatted = fromDb.map(formatGiftWithQuantities);
            if (!includeReserved) {
                return formatted.filter((g)=>g.availableQuantity > 0);
            }
            return formatted;
        }
    } catch  {
    // Fallback local
    }
    const local = readLocalData();
    const localReservations = local.reservations || [];
    const formatted = local.gifts.filter((g)=>departmentId ? g.departmentId === departmentId : true).map((g)=>{
        const resList = localReservations.filter((r)=>r.giftId === g.id);
        const dept = local.departments.find((d)=>d.id === g.departmentId);
        return formatGiftWithQuantities({
            ...g,
            department: dept,
            reservations: resList
        });
    });
    if (!includeReserved) {
        return formatted.filter((g)=>g.availableQuantity > 0);
    }
    return formatted;
}
async function getUserReservations(phone) {
    const cleanPhone = phone.replace(/\D/g, '');
    try {
        const fromDb = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].reservation.findMany({
            where: {
                donorPhone: {
                    contains: cleanPhone
                }
            },
            include: {
                gift: {
                    include: {
                        department: true
                    }
                }
            },
            orderBy: {
                reservedAt: 'desc'
            }
        });
        if (fromDb && fromDb.length > 0) {
            return fromDb.map((r)=>({
                    id: r.id,
                    giftId: r.giftId,
                    donorName: r.donorName,
                    donorPhone: r.donorPhone,
                    quantity: r.quantity,
                    status: r.status,
                    deliveryKeyword: r.deliveryKeyword || null,
                    reservedAt: r.reservedAt.toISOString(),
                    purchasedAt: r.purchasedAt ? r.purchasedAt.toISOString() : null,
                    gift: r.gift ? formatGiftWithQuantities(r.gift) : undefined
                }));
        }
    } catch  {
    // Fallback local
    }
    const local = readLocalData();
    const localReservations = local.reservations || [];
    return localReservations.filter((r)=>r.donorPhone.replace(/\D/g, '').includes(cleanPhone)).map((r)=>{
        const g = local.gifts.find((item)=>item.id === r.giftId);
        const dept = g ? local.departments.find((d)=>d.id === g.departmentId) : undefined;
        return {
            ...r,
            status: r.status,
            gift: g ? formatGiftWithQuantities({
                ...g,
                department: dept
            }) : undefined
        };
    });
}
async function reserveGift(giftId, donorName, donorPhone, quantity = 1) {
    const cleanPhone = donorPhone.replace(/\D/g, '');
    const reqQty = Math.max(1, quantity);
    try {
        const gift = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].gift.findUnique({
            where: {
                id: giftId
            },
            include: {
                department: true,
                reservations: true
            }
        });
        if (gift) {
            const formatted = formatGiftWithQuantities(gift);
            if (formatted.availableQuantity < reqQty) {
                return {
                    success: false,
                    message: formatted.availableQuantity === 0 ? 'Todas as unidades deste presente já foram reservadas!' : `Apenas ${formatted.availableQuantity} unidade(s) disponível(is) para reserva.`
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
            const newReservation = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].reservation.create({
                data: {
                    giftId,
                    donorName,
                    donorPhone,
                    quantity: reqQty,
                    status: 'RESERVED',
                    userId: user.id
                }
            });
            // Envia notificação via Evolution WhatsApp
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$whatsapp$2d$evolution$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sendGiftReservationNotification"])({
                phone: donorPhone,
                donorName,
                giftTitle: `${gift.title} (${reqQty}x)`,
                departmentName: gift.department.name,
                price: gift.price ? gift.price * reqQty : null,
                externalUrl: gift.externalUrl
            }).catch((err)=>console.error('Erro ao enviar WhatsApp pós-reserva:', err));
            return {
                success: true,
                message: 'Muito obrigado! Sua reserva foi confirmada com sucesso.',
                reservation: {
                    id: newReservation.id,
                    giftId: newReservation.giftId,
                    donorName: newReservation.donorName,
                    donorPhone: newReservation.donorPhone,
                    quantity: newReservation.quantity,
                    status: newReservation.status,
                    deliveryKeyword: newReservation.deliveryKeyword,
                    reservedAt: newReservation.reservedAt.toISOString(),
                    purchasedAt: null
                }
            };
        }
    } catch (err) {
        console.error('Erro ao reservar no Prisma:', err);
    }
    // Fallback local
    const data = readLocalData();
    const gift = data.gifts.find((g)=>g.id === giftId);
    if (!gift) return {
        success: false,
        message: 'Presente não encontrado.'
    };
    if (!data.reservations) data.reservations = [];
    const existingRes = data.reservations.filter((r)=>r.giftId === giftId);
    const curReserved = existingRes.reduce((acc, r)=>acc + (r.quantity || 1), 0);
    const curAvailable = Math.max(0, (gift.quantity || 1) - curReserved);
    if (curAvailable < reqQty) {
        return {
            success: false,
            message: curAvailable === 0 ? 'Todas as unidades deste presente já foram reservadas!' : `Apenas ${curAvailable} unidade(s) disponível(is) para reserva.`
        };
    }
    const newRes = {
        id: `res-${Date.now()}`,
        giftId,
        donorName,
        donorPhone,
        quantity: reqQty,
        status: 'RESERVED',
        deliveryKeyword: null,
        reservedAt: new Date().toISOString(),
        purchasedAt: null
    };
    data.reservations.push(newRes);
    writeLocalData(data);
    const dept = data.departments.find((d)=>d.id === gift.departmentId);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$whatsapp$2d$evolution$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sendGiftReservationNotification"])({
        phone: donorPhone,
        donorName,
        giftTitle: `${gift.title} (${reqQty}x)`,
        departmentName: dept?.name || 'Igreja Viva em Células',
        price: gift.price ? gift.price * reqQty : null,
        externalUrl: gift.externalUrl
    }).catch((err)=>console.error('Erro ao enviar WhatsApp pós-reserva local:', err));
    return {
        success: true,
        message: 'Muito obrigado! Sua reserva foi confirmada com sucesso.',
        reservation: newRes
    };
}
async function confirmReservationPurchase(reservationId, phone, deliveryKeyword) {
    const cleanPhone = phone.replace(/\D/g, '');
    try {
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].reservation.findUnique({
            where: {
                id: reservationId
            }
        });
        if (existing) {
            if (!existing.donorPhone.replace(/\D/g, '').includes(cleanPhone)) {
                return {
                    success: false,
                    message: 'Não autorizado para esta reserva.'
                };
            }
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].reservation.update({
                where: {
                    id: reservationId
                },
                data: {
                    status: 'PURCHASED',
                    purchasedAt: new Date(),
                    deliveryKeyword: deliveryKeyword ? deliveryKeyword.trim() : existing.deliveryKeyword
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
    const res = (data.reservations || []).find((r)=>r.id === reservationId);
    if (!res) return {
        success: false,
        message: 'Reserva não encontrada.'
    };
    if (!res.donorPhone.replace(/\D/g, '').includes(cleanPhone)) {
        return {
            success: false,
            message: 'Não autorizado para esta reserva.'
        };
    }
    res.status = 'PURCHASED';
    res.purchasedAt = new Date().toISOString();
    if (deliveryKeyword) res.deliveryKeyword = deliveryKeyword.trim();
    writeLocalData(data);
    return {
        success: true,
        message: 'Compra confirmada com sucesso! Deus abençoe!'
    };
}
async function updateReservationDeliveryKeyword(reservationId, phone, deliveryKeyword) {
    const cleanPhone = phone.replace(/\D/g, '');
    try {
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].reservation.findUnique({
            where: {
                id: reservationId
            }
        });
        if (existing) {
            if (!existing.donorPhone.replace(/\D/g, '').includes(cleanPhone)) {
                return {
                    success: false,
                    message: 'Não autorizado.'
                };
            }
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].reservation.update({
                where: {
                    id: reservationId
                },
                data: {
                    deliveryKeyword: deliveryKeyword ? deliveryKeyword.trim() : null
                }
            });
            return {
                success: true,
                message: 'Palavra-chave de entrega atualizada com sucesso!'
            };
        }
    } catch  {
    // Fallback local
    }
    const data = readLocalData();
    const res = (data.reservations || []).find((r)=>r.id === reservationId);
    if (!res) return {
        success: false,
        message: 'Reserva não encontrada.'
    };
    if (!res.donorPhone.replace(/\D/g, '').includes(cleanPhone)) {
        return {
            success: false,
            message: 'Não autorizado.'
        };
    }
    res.deliveryKeyword = deliveryKeyword ? deliveryKeyword.trim() : null;
    writeLocalData(data);
    return {
        success: true,
        message: 'Palavra-chave de entrega atualizada com sucesso!'
    };
}
async function cancelReservation(reservationId, phone) {
    const cleanPhone = phone.replace(/\D/g, '');
    try {
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].reservation.findUnique({
            where: {
                id: reservationId
            }
        });
        if (existing) {
            if (!existing.donorPhone.replace(/\D/g, '').includes(cleanPhone)) {
                return {
                    success: false,
                    message: 'Não autorizado para cancelar esta reserva.'
                };
            }
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].reservation.delete({
                where: {
                    id: reservationId
                }
            });
            return {
                success: true,
                message: 'Reserva cancelada. A quantidade voltou para a lista pública.'
            };
        }
    } catch  {
    // Fallback local
    }
    const data = readLocalData();
    const idx = (data.reservations || []).findIndex((r)=>r.id === reservationId);
    if (idx === -1) return {
        success: false,
        message: 'Reserva não encontrada.'
    };
    if (!data.reservations[idx].donorPhone.replace(/\D/g, '').includes(cleanPhone)) {
        return {
            success: false,
            message: 'Não autorizado.'
        };
    }
    data.reservations.splice(idx, 1);
    writeLocalData(data);
    return {
        success: true,
        message: 'Reserva cancelada. A quantidade voltou para a lista pública.'
    };
}
async function createGift(giftData) {
    const qty = Math.max(1, giftData.quantity || 1);
    try {
        const created = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].gift.create({
            data: {
                title: giftData.title,
                description: giftData.description,
                price: giftData.price,
                imageUrl: giftData.imageUrl,
                externalUrl: giftData.externalUrl,
                quantity: qty,
                departmentId: giftData.departmentId
            },
            include: {
                department: true,
                reservations: true
            }
        });
        return formatGiftWithQuantities(created);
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
        quantity: qty,
        departmentId: giftData.departmentId,
        createdAt: new Date().toISOString()
    };
    data.gifts.unshift(newGift);
    writeLocalData(data);
    const dept = data.departments.find((d)=>d.id === giftData.departmentId);
    return formatGiftWithQuantities({
        ...newGift,
        department: dept,
        reservations: []
    });
}
async function updateGift(giftId, data) {
    try {
        const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].gift.update({
            where: {
                id: giftId
            },
            data: {
                ...data,
                quantity: data.quantity !== undefined ? Math.max(1, data.quantity) : undefined
            },
            include: {
                department: true,
                reservations: true
            }
        });
        return formatGiftWithQuantities(updated);
    } catch  {
    // Fallback local
    }
    const local = readLocalData();
    const idx = local.gifts.findIndex((g)=>g.id === giftId);
    if (idx === -1) return null;
    local.gifts[idx] = {
        ...local.gifts[idx],
        ...data,
        quantity: data.quantity !== undefined ? Math.max(1, data.quantity) : local.gifts[idx].quantity || 1
    };
    writeLocalData(local);
    const dept = local.departments.find((d)=>d.id === local.gifts[idx].departmentId);
    const resList = (local.reservations || []).filter((r)=>r.giftId === giftId);
    return formatGiftWithQuantities({
        ...local.gifts[idx],
        department: dept,
        reservations: resList
    });
}
async function deleteGift(giftId) {
    try {
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].reservation.deleteMany({
            where: {
                giftId
            }
        });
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
    if (data.reservations) {
        data.reservations = data.reservations.filter((r)=>r.giftId !== giftId);
    }
    writeLocalData(data);
    return true;
}
}),
"[project]/src/lib/whatsapp-evolution.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Módulo de integração com a Evolution API v2 (v2.3.7) para envio de WhatsApp
 */ __turbopack_context__.s([
    "normalizePhoneForWhatsApp",
    ()=>normalizePhoneForWhatsApp,
    "sendEvolutionTextMessage",
    ()=>sendEvolutionTextMessage,
    "sendGiftReservationNotification",
    ()=>sendGiftReservationNotification,
    "sendWhatsAppOtp",
    ()=>sendWhatsAppOtp
]);
function normalizePhoneForWhatsApp(phone) {
    let digits = phone.replace(/\D/g, '');
    // Se for celular brasileiro sem o DDI (55), adiciona
    if (!digits.startsWith('55') && (digits.length === 10 || digits.length === 11)) {
        digits = `55${digits}`;
    }
    return digits;
}
async function sendEvolutionTextMessage(phone, text) {
    const apiUrl = process.env.EVOLUTION_API_URL;
    const apiKey = process.env.EVOLUTION_API_KEY;
    const instanceName = process.env.EVOLUTION_INSTANCE_NAME || 'IgrejaVivaEmCelulas';
    const formattedPhone = normalizePhoneForWhatsApp(phone);
    if (!apiUrl || !apiKey) {
        console.warn(`[Evolution WhatsApp DEV] Para ${formattedPhone}: ${text}`);
        return {
            success: true,
            message: 'Mensagem simulada em modo de demonstração (sem chave de API).',
            devMode: true
        };
    }
    try {
        const endpoint = `${apiUrl.replace(/\/$/, '')}/message/sendText/${instanceName}`;
        const res = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'apikey': apiKey
            },
            body: JSON.stringify({
                number: formattedPhone,
                text: text
            })
        });
        const data = await res.json().catch(()=>({}));
        if (!res.ok) {
            console.error('[Evolution API v2 Error]:', data);
            return {
                success: false,
                message: 'Erro ao enviar mensagem pelo WhatsApp.'
            };
        }
        return {
            success: true,
            message: 'Mensagem enviada com sucesso pelo WhatsApp!'
        };
    } catch (error) {
        console.error('Falha de conexão com a Evolution API:', error);
        return {
            success: false,
            message: 'Falha de conexão com a Evolution API.'
        };
    }
}
async function sendWhatsAppOtp(phone, code) {
    const text = `🎄 *Igreja Viva em Células — Campanha de Natal*\n\nSeu código de acesso para gerenciar seus presentes é:\n\n*${code}*\n\n_Válido por 10 minutos. Não compartilhe com ninguém._`;
    return sendEvolutionTextMessage(phone, text);
}
async function sendGiftReservationNotification(params) {
    const { phone, donorName, giftTitle, departmentName, price, externalUrl } = params;
    const deliveryAddress = ("TURBOPACK compile-time value", "Rua Tobago, 710") || 'Rua Tobago, 710';
    const deliveryRef = ("TURBOPACK compile-time value", "SILK PRINT GRÁFICA  - A/C Jackson") || 'SILK PRINT GRÁFICA  - A/C Jackson';
    const deliveryCity = ("TURBOPACK compile-time value", "Porto Alegre - RS") || 'Porto Alegre - RS';
    const deliveryCep = ("TURBOPACK compile-time value", "91790-530") || '91790-530';
    const deliveryPhone = ("TURBOPACK compile-time value", "(51) 98248-8374") || '(51) 98248-8374';
    const formattedPrice = price ? `\n💰 *Valor Estimado:* R$ ${price.toFixed(2).replace('.', ',')}` : '';
    const linkText = externalUrl ? `\n\n🛒 *Link de Compra Sugerido:*\n${externalUrl}` : '';
    const messageText = `🎄 *Igreja Viva em Células — Árvore de Gratidão*

Paz do Senhor, *${donorName}*! Que alegria e bênção! 🙏
Você acabou de reservar um presente especial na nossa campanha de Natal:

🎁 *Presente:* ${giftTitle}
🏢 *Departamento:* ${departmentName}${formattedPrice}${linkText}

📍 *Endereço para Entrega dos Itens:*
${deliveryAddress}
${deliveryRef}
${deliveryCity} • CEP: ${deliveryCep}
Contato/WhatsApp: ${deliveryPhone}

⚠️ *IMPORTANTE:*
Assim que você efetuar a compra na loja online ou pessoalmente:
1. Acesse o site e clique em *Meus Presentes* no topo.
2. Clique no botão *Já Comprei / Confirmar Compra*.
3. Caso a transportadora ou o Mercado Livre gere uma *palavra-chave / código de entrega*, você poderá informá-la lá para podermos receber a sua encomenda!

Deus abençoe ricamente a sua vida e seu coração generoso! ❤️`;
    return sendEvolutionTextMessage(phone, messageText);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0977_a8fu05ij._.js.map