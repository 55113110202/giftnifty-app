import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Gift NIFTY - Live SGX NIFTY Futures Tracker',
  description: 'Track Gift NIFTY (SGX NIFTY) futures in real-time. Monitor opening prices, highs, lows, and current market price from 15:30 IST onwards.',
  keywords: 'Gift NIFTY, SGX NIFTY, NIFTY Futures, Live Market Data, Indian Stock Market',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-YYVQ0EC6B6"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-YYVQ0EC6B6');
          `}
        </Script>
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
