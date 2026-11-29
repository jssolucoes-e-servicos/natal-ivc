import { NextRequest, NextResponse } from 'next/server'
import { reserveGift } from '@/lib/gifts-service'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { giftId, donorName, donorPhone, quantity } = body

    if (!giftId || !donorName || !donorPhone) {
      return NextResponse.json(
        { error: 'Por favor, preencha seu nome e telefone para confirmar a reserva.' },
        { status: 400 }
      )
    }

    const cleanPhone = donorPhone.replace(/\D/g, '')
    if (cleanPhone.length < 10) {
      return NextResponse.json(
        { error: 'Por favor, informe um telefone válido com DDD (ex: 51 98888-7777).' },
        { status: 400 }
      )
    }

    const qty = quantity ? parseInt(quantity, 10) : 1
    const result = await reserveGift(giftId, donorName.trim(), donorPhone.trim(), qty)

    if (!result.success) {
      return NextResponse.json({ error: result.message }, { status: 409 })
    }

    return NextResponse.json(result)
  } catch (err) {
    console.error('Erro na rota de reserva:', err)
    return NextResponse.json(
      { error: 'Não foi possível concluir a reserva no momento. Tente novamente.' },
      { status: 500 }
    )
  }
}
