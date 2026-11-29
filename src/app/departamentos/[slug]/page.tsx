import { notFound } from 'next/navigation'
import { getDepartmentBySlug, getGifts } from '@/lib/gifts-service'
import { DepartmentGiftsView } from '@/components/department-gifts-view'

export const dynamic = 'force-dynamic'

export default async function DepartmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const department = await getDepartmentBySlug(slug)

  if (!department) {
    notFound()
  }

  // Busca apenas os presentes disponíveis deste departamento
  const gifts = await getGifts(department.id, false)

  return (
    <DepartmentGiftsView
      department={department}
      initialGifts={gifts}
    />
  )
}
