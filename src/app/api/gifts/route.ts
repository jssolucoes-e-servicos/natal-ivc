import { NextRequest, NextResponse } from 'next/server'
import { getGifts, createGift } from '@/lib/gifts-service'

// GET: Retorna os presentes disponíveis ou todos
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const departmentId = searchParams.get('departmentId') || undefined
    const includeReserved = searchParams.get('includeReserved') === 'true'

    const gifts = await getGifts(departmentId, includeReserved)
    return NextResponse.json(gifts)
  } catch (err) {
    console.error('Erro ao buscar presentes:', err)
    return NextResponse.json({ error: 'Erro ao buscar presentes' }, { status: 500 })
  }
}

// POST: Cria um novo presente
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      title,
      description,
      price,
      imageUrl,
      externalUrl,
      quantity,
      departmentId,
      adminPassword,
    } = body

    const expectedPassword = process.env.ADMIN_PASSWORD || 'natalviva2026'
    if (adminPassword !== expectedPassword) {
      return NextResponse.json({ error: 'Não autorizado. Senha incorreta.' }, { status: 401 })
    }

    if (!title || !departmentId) {
      return NextResponse.json({ error: 'Título e Departamento são obrigatórios.' }, { status: 400 })
    }

    const newGift = await createGift({
      title,
      description,
      price: price ? parseFloat(price) : undefined,
      imageUrl,
      externalUrl,
      quantity: quantity ? parseInt(quantity, 10) : 1,
      departmentId,
    })

    return NextResponse.json(newGift, { status: 201 })
  } catch (err) {
    console.error('Erro ao criar presente:', err)
    return NextResponse.json({ error: 'Erro interno ao criar presente' }, { status: 500 })
  }
}
