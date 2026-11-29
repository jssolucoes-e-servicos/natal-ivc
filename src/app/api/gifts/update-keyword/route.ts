import { NextRequest, NextResponse } from 'next/server'
import { updateReservationDeliveryKeyword } from '@/lib/gifts-service'

export async function POST(req: NextRequest) {
  try {
    const { reservationId, phone, deliveryKeyword } = await req.json()

    if (!reservationId || !phone) {
      return NextResponse.json(
        { error: 'ID da reserva e telefone são obrigatórios.' },
        { status: 400 }
      )
    }

    const result = await updateReservationDeliveryKeyword(reservationId, phone, deliveryKeyword || '')

    if (!result.success) {
      return NextResponse.json({ error: result.message }, { status: 400 })
    }

    return NextResponse.json(result)
  } catch (err) {
    console.error('Erro na atualização da palavra-chave:', err)
    return NextResponse.json(
      { error: 'Não foi possível atualizar a palavra-chave.' },
      { status: 500 }
    )
  }
}
