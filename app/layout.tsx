import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Aven Global – Leadership, Personal Development & Digital Skills',
  description: 'Aven empowers individuals and brands to grow clearly, advance strategically, and succeed confidently through world-class courses, coaching, and events.',
  keywords: 'leadership, personal development, online courses, digital skills, brand coaching, Kenya',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
