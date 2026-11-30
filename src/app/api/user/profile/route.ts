import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import fs from 'fs'
import path from 'path'

const usersLocalPath = path.join(process.cwd(), 'data', 'users.json')

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const phone = searchParams.get('phone')

    if (!phone) {
      return NextResponse.json({ error: 'Telefone é obrigatório.' }, { status: 400 })
    }

    const cleanPhone = phone.replace(/\D/g, '')

    // 1. Busca no Prisma
    try {
      const user = await prisma.user.findFirst({
        where: { phone: cleanPhone },
      })
      if (user) {
        return NextResponse.json({
          id: user.id,
          name: user.name,
          phone: user.phone,
        })
      }
    } catch {
      // Fallback
    }

    // 2. Busca no cache local
    if (fs.existsSync(usersLocalPath)) {
      try {
        const users = JSON.parse(fs.readFileSync(usersLocalPath, 'utf8'))
        const localUser = users.find((u: any) => u.phone.replace(/\D/g, '') === cleanPhone)
        if (localUser) {
          return NextResponse.json(localUser)
        }
      } catch (err) {
        console.error('Erro ao ler users.json:', err)
      }
    }

    return NextResponse.json({
      name: 'Irmão(ã) em Cristo',
      phone: cleanPhone,
    })
  } catch (err) {
    console.error('Erro ao buscar perfil do usuário:', err)
    return NextResponse.json({ error: 'Erro interno ao buscar perfil.' }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  try {
    const { phone, name } = await req.json()

    if (!phone || !name || !name.trim()) {
      return NextResponse.json(
        { error: 'Telefone e nome são obrigatórios.' },
        { status: 400 }
      )
    }

    const cleanPhone = phone.replace(/\D/g, '')
    const trimmedName = name.trim()

    // 1. Atualiza no Prisma
    try {
      const updatedUser = await prisma.user.upsert({
        where: { phone: cleanPhone },
        update: { name: trimmedName },
        create: { phone: cleanPhone, name: trimmedName },
      })

      // Atualiza também nas reservas feitas por este telefone
      await prisma.reservation.updateMany({
        where: {
          OR: [
            { userId: updatedUser.id },
            { donorPhone: phone },
            { donorPhone: cleanPhone },
          ],
        },
        data: {
          donorName: trimmedName,
          userId: updatedUser.id,
        },
      })

      return NextResponse.json({
        success: true,
        message: 'Nome atualizado com sucesso!',
        user: {
          id: updatedUser.id,
          name: updatedUser.name,
          phone: updatedUser.phone,
        },
      })
    } catch (err) {
      console.error('Erro ao atualizar usuário no Prisma:', err)
    }

    // 2. Fallback no arquivo local
    try {
      let users: Array<{ id: string; name: string; phone: string }> = []
      if (fs.existsSync(usersLocalPath)) {
        users = JSON.parse(fs.readFileSync(usersLocalPath, 'utf8'))
      }
      const existingIndex = users.findIndex((u) => u.phone.replace(/\D/g, '') === cleanPhone)
      if (existingIndex >= 0) {
        users[existingIndex].name = trimmedName
      } else {
        users.push({
          id: `user-${Date.now()}`,
          name: trimmedName,
          phone: cleanPhone,
        })
      }
      fs.writeFileSync(usersLocalPath, JSON.stringify(users, null, 2), 'utf8')
    } catch (localErr) {
      console.error('Erro ao gravar user local:', localErr)
    }

    return NextResponse.json({
      success: true,
      message: 'Nome atualizado com sucesso!',
      user: {
        name: trimmedName,
        phone: cleanPhone,
      },
    })
  } catch (err) {
    console.error('Erro na atualização do perfil:', err)
    return NextResponse.json(
      { error: 'Erro ao atualizar dados da conta.' },
      { status: 500 }
    )
  }
}
