module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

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
"[project]/src/app/api/scrape-link/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
async function POST(req) {
    try {
        const { url } = await req.json();
        if (!url || typeof url !== 'string') {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'URL inválida'
            }, {
                status: 400
            });
        }
        let parsedUrl;
        try {
            parsedUrl = new URL(url.trim());
        } catch  {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Formato de link inválido'
            }, {
                status: 400
            });
        }
        // Para o Mercado Livre e Shopee, o User-Agent de bot de redes sociais (Facebook/WhatsApp)
        // garante acesso aos metadados OpenGraph sem cair em verificação de conta/antibot.
        const isMercadoLivre = parsedUrl.hostname.includes('mercadolivre');
        const isShopee = parsedUrl.hostname.includes('shopee');
        const userAgent = isMercadoLivre || isShopee ? 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)' : 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';
        const response = await fetch(parsedUrl.toString(), {
            headers: {
                'User-Agent': userAgent,
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7'
            },
            next: {
                revalidate: 3600
            },
            redirect: 'follow'
        });
        if (!response.ok) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                title: '',
                description: '',
                price: null,
                imageUrl: '',
                externalUrl: parsedUrl.toString(),
                message: 'Não foi possível ler automaticamente, preencha manualmente os campos.'
            });
        }
        const html = await response.text();
        // Helper para extrair metadados OpenGraph ou padrão
        const getMetaContent = (propertyOrName)=>{
            const regex1 = new RegExp(`<meta[^>]+(?:property|name)=["'](?:og:)?${propertyOrName}["'][^>]+content=["']([^"']*)["']`, 'i');
            const match1 = html.match(regex1);
            if (match1 && match1[1]) return match1[1].trim();
            const regex2 = new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]+(?:property|name)=["'](?:og:)?${propertyOrName}["']`, 'i');
            const match2 = html.match(regex2);
            if (match2 && match2[1]) return match2[1].trim();
            return '';
        };
        // Título
        let title = getMetaContent('title');
        if (!title) {
            const titleTagMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
            if (titleTagMatch && titleTagMatch[1]) {
                title = titleTagMatch[1].trim();
            }
        }
        // Remove sufixos comuns de marcas
        title = title.replace(/\s*\|\s*Mercado\s*Livre.*$/i, '').replace(/\s*\|\s*Shopee.*$/i, '').replace(/\s*-\s*Shopee.*$/i, '').trim();
        // Imagem
        let imageUrl = getMetaContent('image');
        if (!imageUrl) {
            const twitterImage = getMetaContent('twitter:image');
            if (twitterImage) imageUrl = twitterImage;
        }
        // Descrição
        let description = getMetaContent('description');
        if (description) {
            description = description.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/<[^>]+>/g, '').trim();
        }
        // Preço
        let price = null;
        // 1. Meta tags de preço
        const priceMeta = getMetaContent('product:price:amount') || getMetaContent('price') || getMetaContent('product:price');
        if (priceMeta) {
            const parsed = parseFloat(priceMeta.replace(',', '.'));
            if (!isNaN(parsed) && parsed > 0) price = parsed;
        }
        // 2. Schema.org JSON-LD
        if (!price) {
            const jsonLdMatches = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi);
            if (jsonLdMatches) {
                for (const match of jsonLdMatches){
                    try {
                        const jsonText = match.replace(/<\/?script[^>]*>/gi, '');
                        const data = JSON.parse(jsonText);
                        const offers = data.offers || Array.isArray(data['@graph']) && data['@graph'].find((item)=>item.offers)?.offers;
                        if (offers) {
                            const offerPrice = Array.isArray(offers) ? offers[0]?.price : offers?.price;
                            if (offerPrice) {
                                const parsed = parseFloat(String(offerPrice).replace(',', '.'));
                                if (!isNaN(parsed) && parsed > 0) {
                                    price = parsed;
                                    break;
                                }
                            }
                        }
                    } catch  {
                    // Continua
                    }
                }
            }
        }
        // 3. Padrão Mercado Livre: andes-money-amount__fraction
        if (!price && isMercadoLivre) {
            const mlPriceMatch = html.match(/class="[^"]*andes-money-amount__fraction[^"]*">([\d.]+)</i);
            if (mlPriceMatch && mlPriceMatch[1]) {
                const cleanPrice = mlPriceMatch[1].replace(/\./g, '');
                const centsMatch = html.match(/class="[^"]*andes-money-amount__cents[^"]*">(\d{2})</i);
                const fullPrice = centsMatch && centsMatch[1] ? `${cleanPrice}.${centsMatch[1]}` : cleanPrice;
                const parsed = parseFloat(fullPrice);
                if (!isNaN(parsed)) price = parsed;
            }
        }
        // 4. Procura padrão "R$ 1.234,56"
        if (!price) {
            const rsMatch = html.match(/R\$\s*([\d\.]+,\d{2})/i);
            if (rsMatch && rsMatch[1]) {
                const clean = rsMatch[1].replace(/\./g, '').replace(',', '.');
                const parsed = parseFloat(clean);
                if (!isNaN(parsed) && parsed > 0) price = parsed;
            }
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            title: title || '',
            description: description || '',
            price: price ? Number(price.toFixed(2)) : null,
            imageUrl: imageUrl || '',
            externalUrl: parsedUrl.toString()
        });
    } catch (error) {
        console.error('Erro no scraper de link:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Não foi possível obter dados do link informado.'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__217xfpknsdt2p._.js.map