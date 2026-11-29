import { NextRequest, NextResponse } from 'next/server'
import { getDepartments, createDepartment } from '@/lib/gifts-service'

export async function GET() {
  try {
    const departments = await getDepartments()
    return NextResponse.json(departments)
  } catch (err) {
    console.error('Erro ao buscar departamentos:', err)
    return NextResponse.json({ error: 'Erro ao buscar departamentos' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, slug, description, imageUrl, icon, adminPassword } = body

    const expectedPassword = process.env.ADMIN_PASSWORD || 'natalviva2026'
    if (adminPassword !== expectedPassword) {
      return NextResponse.json({ error: 'Não autorizado. Senha incorreta.' }, { status: 401 })
    }

    if (!name) {
      return NextResponse.json({ error: 'Nome do departamento é obrigatório.' }, { status: 400 })
    }

    // Gera slug automático se não informado
    const cleanSlug = (slug || name)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '')

    const dept = await createDepartment({
      name,
      slug: cleanSlug,
      description,
      imageUrl,
      icon,
    })

    return NextResponse.json(dept, { status: 201 })
  } catch (err) {
    console.error('Erro ao criar departamento:', err)
    return NextResponse.json({ error: 'Erro ao criar departamento' }, { status: 500 })
  }
}
