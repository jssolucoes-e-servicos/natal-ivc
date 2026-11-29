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
"[project]/src/app/api/auth/send-otp/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$whatsapp$2d$evolution$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/whatsapp-evolution.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs [external] (fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
;
;
;
;
;
// Cache em memória para OTPs como fallback caso o PostgreSQL ainda não esteja sincronizado
const otpLocalPath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), 'data', 'otp-cache.json');
function saveLocalOtp(phone, code, expiresAt) {
    try {
        let cache = {};
        if (__TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].existsSync(otpLocalPath)) {
            cache = JSON.parse(__TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].readFileSync(otpLocalPath, 'utf8'));
        }
        cache[phone] = {
            code,
            expiresAt: expiresAt.toISOString()
        };
        __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].writeFileSync(otpLocalPath, JSON.stringify(cache, null, 2), 'utf8');
    } catch (err) {
        console.error('Erro ao salvar OTP local:', err);
    }
}
async function POST(req) {
    try {
        const { phone } = await req.json();
        if (!phone) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Telefone é obrigatório.'
            }, {
                status: 400
            });
        }
        const cleanDigits = phone.replace(/\D/g, '');
        if (cleanDigits.length < 10) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Por favor, informe um número de WhatsApp válido com DDD.'
            }, {
                status: 400
            });
        }
        // Gera código numérico de 6 dígitos
        const code = Math.floor(100000 + Math.random() * 900000).toString();
        const expiresAt = new Date(Date.now() + 10 * 60 * 1000) // 10 minutos
        ;
        // Salva no banco de dados via Prisma se disponível
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].otpCode.create({
                data: {
                    phone: cleanDigits,
                    code,
                    expiresAt,
                    used: false
                }
            });
        } catch  {
            // Salva localmente caso o PostgreSQL da VPS não esteja conectado
            saveLocalOtp(cleanDigits, code, expiresAt);
        }
        // Dispara via Evolution API
        const whatsappResult = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$whatsapp$2d$evolution$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendWhatsAppOtp"])(phone, code);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            message: whatsappResult.message,
            // Se estiver em modo de teste ou a VPS estiver sem chave, devolve o código para teste
            devCode: whatsappResult.devMode ? code : undefined
        });
    } catch (err) {
        console.error('Erro na rota send-otp:', err);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Erro ao gerar código de acesso.'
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
"[project]/src/lib/whatsapp-evolution.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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

//# sourceMappingURL=%5Broot-of-the-server%5D__1kl9bvl57z_qm._.js.map