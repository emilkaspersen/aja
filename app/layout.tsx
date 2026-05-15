import type { Metadata, Viewport } from 'next'
import './globals.css'
import { StoreProvider } from '@/components/providers/StoreProvider'
import { ServiceWorkerInit } from '@/components/providers/ServiceWorkerInit'

export const metadata: Metadata = {
  title: 'LOOP Tracker',
  description: 'Personal strength progression tracker for LOOP Fitness',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'LOOP Tracker',
  },
  other: {
    'mobile-web-app-capable': 'yes',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#FAFAF7',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-bg text-fg antialiased">
        <StoreProvider>
          <ServiceWorkerInit />
          {children}
        </StoreProvider>
      </body>
    </html>
  )
}
