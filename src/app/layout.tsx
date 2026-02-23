import type { Metadata } from 'next'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { MiniPlayer } from '@/components/layout/MiniPlayer'
import { ToastProvider } from '@/components/ui/Toast'

export const metadata: Metadata = {
  title: '방송국 - Broadcasting Station',
  description: '여러분과 함께하는 즐거운 방송 공간',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <ToastProvider>
          <Header />
          <main className="min-h-[calc(100vh-64px)]" style={{ paddingBottom: '80px' }}>
            {children}
          </main>
          <Footer />
          <MiniPlayer />
        </ToastProvider>
      </body>
    </html>
  )
}
