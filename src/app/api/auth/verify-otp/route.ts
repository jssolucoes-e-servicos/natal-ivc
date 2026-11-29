import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import fs from 'fs'
import path from 'path'

const otpLocalPath = path.join(process.cwd(), 'data', 'otp-cache.json')
const usersLocalPath = path.join(process.cwd(), 'data', 'users.json')

function checkLocalOtp(phone: string, inputCode: string): boolean {
  try {
    if (fs.existsSync(otpLocalPath)) {
      const cache = JSON.parse(fs.readFileSync(otpLocalPath, 'utf8'))
      const item = cache[phone]
      if (item && item.code === inputCode.trim()) {
        const isExpired = new Date(item.expiresAt).getTime() < Date.now()
        return !isExpired
      }
    }
  } catch (err) {
    console.error('Erro ao ler OTP local:', err)
  }
  return false
}

function getOrCreateLocalUser(phone: string, name?: string) {
  try {
    let users: Array<{ id: string; name: string; phone: string }> = []
    if (fs.existsSync(usersLocalPath)) {
      users = JSON.parse(fs.readFileSync(usersLocalPath, 'utf8'))
    }
    let user = users.find((u) => u.phone === phone)
    if (!user) {
      user = {
        id: `user-${Date.now()}`,
        name: name || 'Irmão(ã) em Cristo',
        phone,
      }
      users.push(user)
      fs.writeFileSync(usersLocalPath, JSON.stringify(users, null, 2), 'utf8')
    } else if (name && user.name === 'Irmão(ã) em Cristo') {
      user.name = name
      fs.writeFileSync(usersLocalPath, JSON.stringify(users, null, 2), 'utf8')
    }
    return user
  } catch (err) {
    console.error('Erro ao gerenciar usuário local:', err)
    return { id: `user-${Date.now()}`, name: name || 'Membro', phone }
  }
}

export async function POST(req: NextRequest) {
  try {
    const { phone, code, name } = await req.json()

    if (!phone || !code) {
      return NextResponse.json(
        { error: 'Telefone e código são obrigatórios.' },
        { status: 400 }
      )
    }

    const cleanDigits = phone.replace(/\D/g, '')
    let isValid = false

    // 1. Tenta validar via Prisma
    try {
      const otpRecord = await prisma.otpCode.findFirst({
        where: {
          phone: cleanDigits,
          code: code.trim(),
          used: false,
          expiresAt: { gt: new Date() },
        },
        orderBy: { createdAt: 'desc' },
      })

      if (otpRecord) {
        isValid = true
        await prisma.otpCode.update({
          where: { id: otpRecord.id },
          data: { used: true },
        })
      }
    } catch {
      // Fallback
    }

    // 2. Se não validou pelo banco, tenta pelo cache local
    if (!isValid) {
      isValid = checkLocalOtp(cleanDigits, code)
    }

    if (!isValid) {
      return NextResponse.json(
        { error: 'Código inválido ou expirado. Solicite um novo código.' },
        { status: 401 }
      )
    }

    // Código válido! Cria ou recupera o usuário
    let user: { id: string; name: string; phone: string }

    try {
      const dbUser = await prisma.user.upsert({
        where: { phone: cleanDigits },
        update: {
          name: name ? name.trim() : undefined,
        },
        create: {
          phone: cleanDigits,
          name: name ? name.trim() : 'Membro da Igreja',
        },
      })
      user = { id: dbUser.id, name: dbUser.name, phone: dbUser.phone }
    } catch {
      user = getOrCreateLocalUser(cleanDigits, name)
    }

    return NextResponse.json({
      success: true,
      message: 'Acesso confirmado com sucesso!',
      user,
    })
  } catch (err) {
    console.error('Erro na validação do OTP:', err)
    return NextResponse.json(
      { error: 'Erro ao validar código.' },
      { status: 500 }
    )
  }
}
