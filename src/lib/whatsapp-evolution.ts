/**
 * Módulo de integração com a Evolution API v2 (v2.3.7) para envio de WhatsApp
 */

export function normalizePhoneForWhatsApp(phone: string): string {
  let digits = phone.replace(/\D/g, '')

  // Se for celular brasileiro sem o DDI (55), adiciona
  if (!digits.startsWith('55') && (digits.length === 10 || digits.length === 11)) {
    digits = `55${digits}`
  }

  return digits
}

/**
 * Envia uma mensagem de texto simples via Evolution API v2.3.7
 */
export async function sendEvolutionTextMessage(
  phone: string,
  text: string
): Promise<{ success: boolean; message: string; devMode?: boolean }> {
  const apiUrl = process.env.EVOLUTION_API_URL
  const apiKey = process.env.EVOLUTION_API_KEY
  const instanceName = process.env.EVOLUTION_INSTANCE_NAME || 'IgrejaVivaEmCelulas'

  const formattedPhone = normalizePhoneForWhatsApp(phone)

  if (!apiUrl || !apiKey) {
    console.warn(`[Evolution WhatsApp DEV] Para ${formattedPhone}: ${text}`)
    return {
      success: true,
      message: 'Mensagem simulada em modo de demonstração (sem chave de API).',
      devMode: true,
    }
  }

  try {
    const endpoint = `${apiUrl.replace(/\/$/, '')}/message/sendText/${instanceName}`

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': apiKey,
      },
      body: JSON.stringify({
        number: formattedPhone,
        text: text,
      }),
    })

    const data = await res.json().catch(() => ({}))

    if (!res.ok) {
      console.error('[Evolution API v2 Error]:', data)
      return {
        success: false,
        message: 'Erro ao enviar mensagem pelo WhatsApp.',
      }
    }

    return {
      success: true,
      message: 'Mensagem enviada com sucesso pelo WhatsApp!',
    }
  } catch (error) {
    console.error('Falha de conexão com a Evolution API:', error)
    return {
      success: false,
      message: 'Falha de conexão com a Evolution API.',
    }
  }
}

/**
 * Envia o código OTP para acesso ao painel do doador ("Meus Presentes")
 */
export async function sendWhatsAppOtp(
  phone: string,
  code: string
): Promise<{ success: boolean; message: string; devMode?: boolean }> {
  const text = `🎄 *Igreja Viva em Células — Campanha de Natal*\n\nSeu código de acesso para gerenciar seus presentes é:\n\n*${code}*\n\n_Válido por 10 minutos. Não compartilhe com ninguém._`
  return sendEvolutionTextMessage(phone, text)
}

/**
 * Envia notificação ao doador assim que ele reserva um presente
 */
export async function sendGiftReservationNotification(params: {
  phone: string
  donorName: string
  giftTitle: string
  departmentName: string
  price?: number | null
  externalUrl?: string | null
}): Promise<{ success: boolean; message: string }> {
  const { phone, donorName, giftTitle, departmentName, price, externalUrl } = params

  const deliveryAddress = process.env.NEXT_PUBLIC_DELIVERY_ADDRESS || 'Rua Tobago, 710'
  const deliveryRef = process.env.NEXT_PUBLIC_DELIVERY_REFERENCE || 'SILK PRINT GRÁFICA  - A/C Jackson'
  const deliveryCity = process.env.NEXT_PUBLIC_DELIVERY_CITY || 'Porto Alegre - RS'
  const deliveryCep = process.env.NEXT_PUBLIC_DELIVERY_CEP || '91790-530'
  const deliveryPhone = process.env.NEXT_PUBLIC_DELIVERY_PHONE || '(51) 98248-8374'

  const formattedPrice = price
    ? `\n💰 *Valor Estimado:* R$ ${price.toFixed(2).replace('.', ',')}`
    : ''

  const linkText = externalUrl
    ? `\n\n🛒 *Link de Compra Sugerido:*\n${externalUrl}`
    : ''

  const messageText = 
`🎄 *Igreja Viva em Células — Árvore de Gratidão*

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

Deus abençoe ricamente a sua vida e seu coração generoso! ❤️`

  return sendEvolutionTextMessage(phone, messageText)
}
