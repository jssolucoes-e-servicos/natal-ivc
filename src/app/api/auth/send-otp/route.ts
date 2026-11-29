import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { sendWhatsAppOtp, normalizePhoneForWhatsApp } from '@/lib/whatsapp-evolution'
import fs from 'fs'
import path from 'path'

// Cache em memória para OTPs como fallback caso o PostgreSQL ainda não esteja sincronizado
const otpLocalPath = path.join(process.cwd(), 'data', 'otp-cache.json')

function saveLocalOtp(phone: string, code: string, expiresAt: Date) {
  try {
    let cache: Record<string, { code: string; expiresAt: string }> = {}
    if (fs.existsSync(otpLocalPath)) {
      cache = JSON.parse(fs.readFileSync(otpLocalPath, 'utf8'))
    }
    cache[phone] = { code, expiresAt: expiresAt.toISOString() }
    fs.writeFileSync(otpLocalPath, JSON.stringify(cache, null, 2), 'utf8')
  } catch (err) {
    console.error('Erro ao salvar OTP local:', err)
  }
}

export async function POST(req: NextRequest) {
  try {
    const { phone } = await req.json()

    if (!phone) {
      return NextResponse.json({ error: 'Telefone é obrigatório.' }, { status: 400 })
    }

    const cleanDigits = phone.replace(/\D/g, '')
    if (cleanDigits.length < 10) {
      return NextResponse.json(
        { error: 'Por favor, informe um número de WhatsApp válido com DDD.' },
        { status: 400 }
      )
    }

    // Gera código numérico de 6 dígitos
    const code = Math.floor(100000 + Math.random() * 900000).toString()
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000) // 10 minutos

    // Salva no banco de dados via Prisma se disponível
    try {
      await prisma.otpCode.create({
        data: {
          phone: cleanDigits,
          code,
          expiresAt,
          used: false,
        },
      })
    } catch {
      // Salva localmente caso o PostgreSQL da VPS não esteja conectado
      saveLocalOtp(cleanDigits, code, expiresAt)
    }

    // Dispara via Evolution API
    const whatsappResult = await sendWhatsAppOtp(phone, code)

    return NextResponse.json({
      success: true,
      message: whatsappResult.message,
      // Se estiver em modo de teste ou a VPS estiver sem chave, devolve o código para teste
      devCode: whatsappResult.devMode ? code : undefined,
    })
  } catch (err) {
    console.error('Erro na rota send-otp:', err)
    return NextResponse.json(
      { error: 'Erro ao gerar código de acesso.' },
      { status: 500 }
    )
  }
}
