module.exports=[63021,(e,r,a)=>{r.exports=e.x("@prisma/client-2c3a283f134fdcb6",()=>require("@prisma/client-2c3a283f134fdcb6"))},54799,(e,r,a)=>{r.exports=e.x("crypto",()=>require("crypto"))},22734,(e,r,a)=>{r.exports=e.x("fs",()=>require("fs"))},70406,(e,r,a)=>{r.exports=e.x("next/dist/compiled/@opentelemetry/api",()=>require("next/dist/compiled/@opentelemetry/api"))},18622,(e,r,a)=>{r.exports=e.x("next/dist/compiled/next-server/app-page-turbo.runtime.prod.js",()=>require("next/dist/compiled/next-server/app-page-turbo.runtime.prod.js"))},20635,(e,r,a)=>{r.exports=e.x("next/dist/server/app-render/action-async-storage.external.js",()=>require("next/dist/server/app-render/action-async-storage.external.js"))},24725,(e,r,a)=>{r.exports=e.x("next/dist/server/app-render/after-task-async-storage.external.js",()=>require("next/dist/server/app-render/after-task-async-storage.external.js"))},56704,(e,r,a)=>{r.exports=e.x("next/dist/server/app-render/work-async-storage.external.js",()=>require("next/dist/server/app-render/work-async-storage.external.js"))},32319,(e,r,a)=>{r.exports=e.x("next/dist/server/app-render/work-unit-async-storage.external.js",()=>require("next/dist/server/app-render/work-unit-async-storage.external.js"))},59043,(e,r,a)=>{r.exports=e.x("next/dist/server/runtime-reacts.external.js",()=>require("next/dist/server/runtime-reacts.external.js"))},93695,(e,r,a)=>{r.exports=e.x("next/dist/shared/lib/no-fallback-error.external.js",()=>require("next/dist/shared/lib/no-fallback-error.external.js"))},81111,(e,r,a)=>{r.exports=e.x("node:stream",()=>require("node:stream"))},14747,(e,r,a)=>{r.exports=e.x("path",()=>require("path"))},43793,e=>{"use strict";var r=e.i(63021);let a=globalThis.prisma??new r.PrismaClient({log:["error"]});e.s(["f",0,a])},42775,e=>{"use strict";async function r(e,r){let a,s=process.env.EVOLUTION_API_URL,t=process.env.EVOLUTION_API_KEY,o=process.env.EVOLUTION_INSTANCE_NAME||"IgrejaVivaEmCelulas",n=((a=e.replace(/\D/g,"")).startsWith("55")||10!==a.length&&11!==a.length||(a=`55${a}`),a);if(!s||!t)return console.warn(`[Evolution WhatsApp DEV] Para ${n}: ${r}`),{success:!0,message:"Mensagem simulada em modo de demonstração (sem chave de API).",devMode:!0};try{let e=`${s.replace(/\/$/,"")}/message/sendText/${o}`,a=await fetch(e,{method:"POST",headers:{"Content-Type":"application/json",apikey:t},body:JSON.stringify({number:n,text:r})}),i=await a.json().catch(()=>({}));if(!a.ok)return console.error("[Evolution API v2 Error]:",i),{success:!1,message:"Erro ao enviar mensagem pelo WhatsApp."};return{success:!0,message:"Mensagem enviada com sucesso pelo WhatsApp!"}}catch(e){return console.error("Falha de conexão com a Evolution API:",e),{success:!1,message:"Falha de conexão com a Evolution API."}}}async function a(e,a){return r(e,`🎄 *Igreja Viva em C\xe9lulas — Campanha de Natal*

Seu c\xf3digo de acesso para gerenciar seus presentes \xe9:

*${a}*

_V\xe1lido por 10 minutos. N\xe3o compartilhe com ningu\xe9m._`)}async function s(e){let{phone:a,donorName:s,giftTitle:t,departmentName:o,price:n,externalUrl:i}=e,p=n?`
💰 *Valor Estimado:* R$ ${n.toFixed(2).replace(".",",")}`:"",c=i?`

🛒 *Link de Compra Sugerido:*
${i}`:"";return r(a,`🎄 *Igreja Viva em C\xe9lulas — \xc1rvore de Gratid\xe3o*

Paz do Senhor, *${s}*! Que alegria e b\xean\xe7\xe3o! 🙏
Voc\xea acabou de reservar um presente especial na nossa campanha de Natal:

🎁 *Presente:* ${t}
🏢 *Departamento:* ${o}${p}${c}

📍 *Endere\xe7o para Entrega dos Itens:*
Rua Tobago, 710
SILK PRINT GR\xc1FICA  - A/C Jackson
Porto Alegre - RS • CEP: 91790-530
Contato/WhatsApp: (51) 98248-8374

⚠️ *IMPORTANTE:*
Assim que voc\xea efetuar a compra na loja online ou pessoalmente:
1. Acesse o site e clique em *Meus Presentes* no topo.
2. Clique no bot\xe3o *J\xe1 Comprei / Confirmar Compra*.
3. Caso a transportadora ou o Mercado Livre gere uma *palavra-chave / c\xf3digo de entrega*, voc\xea poder\xe1 inform\xe1-la l\xe1 para podermos receber a sua encomenda!

Deus aben\xe7oe ricamente a sua vida e seu cora\xe7\xe3o generoso! ❤️`)}e.s(["r",0,s,"n",0,a])}];

//# sourceMappingURL=%5Broot-of-the-server%5D__1_ahd8pcoxq10._.js.map