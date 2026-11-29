import { NextRequest, NextResponse } from 'next/server'
import { cancelReservation } from '@/lib/gifts-service'

export async function POST(req: NextRequest) {
  try {
    const { reservationId, phone } = await req.json()

    if (!reservationId || !phone) {
      return NextResponse.json(
        { error: 'ID da reserva e telefone são obrigatórios.' },
        { status: 400 }
      )
    }

    const result = await cancelReservation(reservationId, phone)

    if (!result.success) {
      return NextResponse.json({ error: result.message }, { status: 400 })
    }

    return NextResponse.json(result)
  } catch (err) {
    console.error('Erro ao cancelar reserva:', err)
    return NextResponse.json(
      { error: 'Não foi possível cancelar a reserva.' },
      { status: 500 }
    )
  }
}
