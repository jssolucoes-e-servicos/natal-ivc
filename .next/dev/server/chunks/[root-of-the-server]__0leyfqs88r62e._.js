module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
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
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/src/app/api/departments/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$gifts$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/gifts-service.ts [app-route] (ecmascript)");
;
;
async function GET() {
    try {
        const departments = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$gifts$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDepartments"])();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(departments);
    } catch (err) {
        console.error('Erro ao buscar departamentos:', err);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Erro ao buscar departamentos'
        }, {
            status: 500
        });
    }
}
}),
"[project]/src/lib/db.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/src/lib/gifts-service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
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
        const fromDb = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].department.findMany({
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
        const dept = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].department.findUnique({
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
        const fromDb = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].gift.findMany({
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
        const fromDb = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].gift.findMany({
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
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].gift.findUnique({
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
            const user = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].user.upsert({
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
            const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].gift.update({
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
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].gift.findUnique({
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
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].gift.update({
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
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].gift.findUnique({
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
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].gift.update({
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
        const created = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].gift.create({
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
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].gift.delete({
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

//# sourceMappingURL=%5Broot-of-the-server%5D__0leyfqs88r62e._.js.map