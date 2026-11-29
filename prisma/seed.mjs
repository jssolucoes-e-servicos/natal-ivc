import { PrismaClient } from '@prisma/client'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const prisma = new PrismaClient()

async function main() {
  console.log('Populando banco MongoDB Atlas (NatalViva26)...')

  const jsonPath = path.join(__dirname, '..', 'data', 'gifts-data.json')
  const content = fs.readFileSync(jsonPath, 'utf8')
  const data = JSON.parse(content)

  const deptMap = new Map()

  // 1. Cria ou atualiza departamentos
  for (const dept of data.departments) {
    const existing = await prisma.department.findUnique({
      where: { slug: dept.slug },
    })

    if (!existing) {
      const created = await prisma.department.create({
        data: {
          name: dept.name,
          slug: dept.slug,
          description: dept.description,
          imageUrl: dept.imageUrl,
          icon: dept.icon,
        },
      })
      deptMap.set(dept.id, created.id)
      console.log(`[+] Departamento criado: ${created.name}`)
    } else {
      deptMap.set(dept.id, existing.id)
      console.log(`[=] Departamento existente: ${existing.name}`)
    }
  }

  // 2. Cria presentes iniciais
  for (const gift of data.gifts) {
    const realDeptId = deptMap.get(gift.departmentId)
    if (!realDeptId) continue

    const existingGift = await prisma.gift.findFirst({
      where: {
        title: gift.title,
        departmentId: realDeptId,
      },
    })

    if (!existingGift) {
      await prisma.gift.create({
        data: {
          title: gift.title,
          description: gift.description,
          price: gift.price,
          imageUrl: gift.imageUrl,
          externalUrl: gift.externalUrl,
          departmentId: realDeptId,
          status: 'AVAILABLE',
        },
      })
      console.log(`[+] Presente adicionado: ${gift.title}`)
    }
  }

  console.log('Seed no MongoDB Atlas finalizado com sucesso!')
}

main()
  .catch((e) => {
    console.error('Erro no seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
