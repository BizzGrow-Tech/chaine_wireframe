import { Inter, Playfair_Display } from 'next/font/google'
import "./globals.css"

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
})

export const metadata = {
  title: "CHAÎNE - Premium Coffee Subscription",
  description: "Coffee, on repeat. One subscription — unlimited mornings.",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-cream-50 text-coffee-900`}>
        {children}
      </body>
    </html>
  )
}