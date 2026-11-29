import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { url } = await req.json()

    if (!url || typeof url !== 'string') {
      return NextResponse.json({ error: 'URL inválida' }, { status: 400 })
    }

    let parsedUrl: URL
    try {
      parsedUrl = new URL(url.trim())
    } catch {
      return NextResponse.json({ error: 'Formato de link inválido' }, { status: 400 })
    }

    // Para o Mercado Livre e Shopee, o User-Agent de bot de redes sociais (Facebook/WhatsApp)
    // garante acesso aos metadados OpenGraph sem cair em verificação de conta/antibot.
    const isMercadoLivre = parsedUrl.hostname.includes('mercadolivre')
    const isShopee = parsedUrl.hostname.includes('shopee')

    const userAgent = isMercadoLivre || isShopee
      ? 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)'
      : 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'

    const response = await fetch(parsedUrl.toString(), {
      headers: {
        'User-Agent': userAgent,
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7',
      },
      next: { revalidate: 3600 },
      redirect: 'follow',
    })

    if (!response.ok) {
      return NextResponse.json({
        title: '',
        description: '',
        price: null,
        imageUrl: '',
        externalUrl: parsedUrl.toString(),
        message: 'Não foi possível ler automaticamente, preencha manualmente os campos.',
      })
    }

    const html = await response.text()

    // Helper para extrair metadados OpenGraph ou padrão
    const getMetaContent = (propertyOrName: string): string => {
      const regex1 = new RegExp(
        `<meta[^>]+(?:property|name)=["'](?:og:)?${propertyOrName}["'][^>]+content=["']([^"']*)["']`,
        'i'
      )
      const match1 = html.match(regex1)
      if (match1 && match1[1]) return match1[1].trim()

      const regex2 = new RegExp(
        `<meta[^>]+content=["']([^"']*)["'][^>]+(?:property|name)=["'](?:og:)?${propertyOrName}["']`,
        'i'
      )
      const match2 = html.match(regex2)
      if (match2 && match2[1]) return match2[1].trim()

      return ''
    }

    // Título
    let title = getMetaContent('title')
    if (!title) {
      const titleTagMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i)
      if (titleTagMatch && titleTagMatch[1]) {
        title = titleTagMatch[1].trim()
      }
    }
    // Remove sufixos comuns de marcas
    title = title
      .replace(/\s*\|\s*Mercado\s*Livre.*$/i, '')
      .replace(/\s*\|\s*Shopee.*$/i, '')
      .replace(/\s*-\s*Shopee.*$/i, '')
      .trim()

    // Imagem
    let imageUrl = getMetaContent('image')
    if (!imageUrl) {
      const twitterImage = getMetaContent('twitter:image')
      if (twitterImage) imageUrl = twitterImage
    }

    // Descrição
    let description = getMetaContent('description')
    if (description) {
      description = description
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/<[^>]+>/g, '')
        .trim()
    }

    // Preço
    let price: number | null = null

    // 1. Meta tags de preço
    const priceMeta =
      getMetaContent('product:price:amount') ||
      getMetaContent('price') ||
      getMetaContent('product:price')

    if (priceMeta) {
      const parsed = parseFloat(priceMeta.replace(',', '.'))
      if (!isNaN(parsed) && parsed > 0) price = parsed
    }

    // 2. Schema.org JSON-LD
    if (!price) {
      const jsonLdMatches = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)
      if (jsonLdMatches) {
        for (const match of jsonLdMatches) {
          try {
            const jsonText = match.replace(/<\/?script[^>]*>/gi, '')
            const data = JSON.parse(jsonText)
            const offers = data.offers || (Array.isArray(data['@graph']) && data['@graph'].find((item: any) => item.offers)?.offers)
            if (offers) {
              const offerPrice = Array.isArray(offers) ? offers[0]?.price : offers?.price
              if (offerPrice) {
                const parsed = parseFloat(String(offerPrice).replace(',', '.'))
                if (!isNaN(parsed) && parsed > 0) {
                  price = parsed
                  break
                }
              }
            }
          } catch {
            // Continua
          }
        }
      }
    }

    // 3. Padrão Mercado Livre: andes-money-amount__fraction
    if (!price && isMercadoLivre) {
      const mlPriceMatch = html.match(/class="[^"]*andes-money-amount__fraction[^"]*">([\d.]+)</i)
      if (mlPriceMatch && mlPriceMatch[1]) {
        const cleanPrice = mlPriceMatch[1].replace(/\./g, '')
        const centsMatch = html.match(/class="[^"]*andes-money-amount__cents[^"]*">(\d{2})</i)
        const fullPrice = centsMatch && centsMatch[1] ? `${cleanPrice}.${centsMatch[1]}` : cleanPrice
        const parsed = parseFloat(fullPrice)
        if (!isNaN(parsed)) price = parsed
      }
    }

    // 4. Procura padrão "R$ 1.234,56"
    if (!price) {
      const rsMatch = html.match(/R\$\s*([\d\.]+,\d{2})/i)
      if (rsMatch && rsMatch[1]) {
        const clean = rsMatch[1].replace(/\./g, '').replace(',', '.')
        const parsed = parseFloat(clean)
        if (!isNaN(parsed) && parsed > 0) price = parsed
      }
    }

    return NextResponse.json({
      title: title || '',
      description: description || '',
      price: price ? Number(price.toFixed(2)) : null,
      imageUrl: imageUrl || '',
      externalUrl: parsedUrl.toString(),
    })
  } catch (error) {
    console.error('Erro no scraper de link:', error)
    return NextResponse.json(
      { error: 'Não foi possível obter dados do link informado.' },
      { status: 500 }
    )
  }
}
