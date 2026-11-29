import type { Metadata } from 'next'
import './globals.css'
import { ChristmasLights } from '@/components/christmas-lights'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
  title: 'Campanha de Presentes de Natal | Igreja Viva em Células',
  description: 'Participe da nossa campanha de Natal e abençoe um departamento ou ministério da Igreja Viva em Células.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen flex flex-col bg-gradient-to-b from-[#041a10] via-[#052216] to-[#03150c] text-slate-100 snow-bg selection:bg-amber-500 selection:text-slate-950">
        <ChristmasLights />
        <Navbar />
        <main className="flex-1 flex flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
