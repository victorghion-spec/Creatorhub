import type { Metadata } from 'next'
import './globals.css'
import CookieConsent from '@/components/CookieConsent'

export const metadata: Metadata = {
  title: 'Cione - Streaming de Filmes, Séries e Jogos',
  description: 'Assista filmes, séries e jogue com apenas R$ 10,00/mês. Teste grátis por 30 dias!',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <CookieConsent />
      </body>
    </html>
  )
}

