import { NextRequest, NextResponse } from 'next/server'
import { updateDepartment } from '@/lib/gifts-service'

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await req.json()
    const { name, slug, description, imageUrl, icon, adminPassword } = body

    const expectedPassword = process.env.ADMIN_PASSWORD || 'natalviva2026'
    if (adminPassword !== expectedPassword) {
      return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 })
    }

    let cleanSlug = slug
    if (slug) {
      cleanSlug = slug
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '')
    }

    const updated = await updateDepartment(id, {
      name,
      slug: cleanSlug,
      description,
      imageUrl,
      icon,
    })

    if (!updated) {
      return NextResponse.json({ error: 'Departamento não encontrado.' }, { status: 404 })
    }

    return NextResponse.json(updated)
  } catch (err) {
    console.error('Erro ao atualizar departamento:', err)
    return NextResponse.json({ error: 'Erro ao atualizar departamento' }, { status: 500 })
  }
}
