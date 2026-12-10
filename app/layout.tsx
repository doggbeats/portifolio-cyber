import './globals.css'
import { Orbitron } from 'next/font/google' // <-- nova fonte
import type { Viewport } from 'next'
import InkBackground from '@/components/ui/kokonut-ink-background'
import ChatBot from "./components/ChatBot";

const orbitron = Orbitron({ subsets: ['latin'], weight: ['400','500','700','900'] }) // Orbitron

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0a0a0a',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-br">
  <body className={`${orbitron.className} min-h-dvh bg-transparent text-zinc-900 antialiased`}>
        <div className="pointer-events-none fixed inset-0 -z-10">
          <InkBackground
            text="Paulo Henrique"
            accent="#a5c9ff"
            interactive={false}
            className="h-full min-h-full bg-white"
          >
            {null}
          </InkBackground>
        </div>
        {children}
        <ChatBot />
      </body>
    </html>
  )
}
