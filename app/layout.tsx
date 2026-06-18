import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import LoadingScreen from '@/components/LoadingScreen'
import CustomCursor from '@/components/CustomCursor'
import FloatingWhatsApp from '@/components/FloatingWhatsApp'
import AudioToggle from '@/components/AudioToggle'

export const metadata: Metadata = {
  title: 'Dark Studios India — Digital Creative Agency',
  description: 'Dark Studios India helps businesses, creators and brands dominate social media and convert online attention into real offline results. Based in Rajasthan.',
  keywords: ['social media marketing', 'content creation', 'video production', 'Rajasthan', 'Dark Studios India'],
  openGraph: {
    title: 'Dark Studios India',
    description: 'We Build Digital Empires.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-bg text-white font-inter antialiased">
        <LoadingScreen />
        <CustomCursor />
        <AudioToggle />
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  )
}
