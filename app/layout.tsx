import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Montserrat } from 'next/font/google'
import './globals.css'

const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat', display: 'swap' })

export const metadata: Metadata = {
  title: 'Master Desing Innova | Diseño, impresión y soluciones digitales',
  description: 'Diseño gráfico, desarrollo web, gigantografía y estampado DTF. Creamos soluciones visuales que hacen crecer tu marca.',
  applicationName: 'Master Desing Innova',
  keywords: ['diseño gráfico', 'diseño web', 'gigantografía', 'estampado DTF', 'Lima'],
  openGraph: {
    title: 'Master Desing Innova | Ideas que dejan huella',
    description: 'Diseño, impresión y soluciones digitales para marcas que quieren destacar.',
    type: 'website',
    locale: 'es_PE',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#1b1b1b',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className="bg-background">
      <body className={`${montserrat.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
