import { NextRequest, NextResponse } from 'next/server'
import { updateGift, deleteGift } from '@/lib/gifts-service'

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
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
      return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 })
    }

    const updated = await updateGift(id, {
      title,
      description,
      price: price !== undefined ? (price ? parseFloat(price) : undefined) : undefined,
      imageUrl,
      externalUrl,
      quantity: quantity !== undefined ? parseInt(quantity, 10) : undefined,
      departmentId,
    })

    if (!updated) {
      return NextResponse.json({ error: 'Presente não encontrado.' }, { status: 404 })
    }

    return NextResponse.json(updated)
  } catch (err) {
    console.error('Erro ao atualizar presente:', err)
    return NextResponse.json({ error: 'Erro ao atualizar presente' }, { status: 500 })
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const authHeader = req.headers.get('x-admin-password')
    const expectedPassword = process.env.ADMIN_PASSWORD || 'natalviva2026'

    if (authHeader !== expectedPassword) {
      return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 })
    }

    const success = await deleteGift(id)
    return NextResponse.json({ success })
  } catch (err) {
    console.error('Erro ao deletar presente:', err)
    return NextResponse.json({ error: 'Erro ao deletar presente' }, { status: 500 })
  }
}
