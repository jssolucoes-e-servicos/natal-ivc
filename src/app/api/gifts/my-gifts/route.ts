import { NextRequest, NextResponse } from 'next/server'
import { getUserReservations } from '@/lib/gifts-service'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const phone = searchParams.get('phone')

    if (!phone) {
      return NextResponse.json({ error: 'Telefone é obrigatório.' }, { status: 400 })
    }

    const reservations = await getUserReservations(phone)
    return NextResponse.json(reservations)
  } catch (err) {
    console.error('Erro ao buscar reservas do usuário:', err)
    return NextResponse.json({ error: 'Erro ao buscar suas reservas.' }, { status: 500 })
  }
}
