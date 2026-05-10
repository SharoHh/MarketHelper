import './globals.css'
import { Toaster } from "sonner"

export const metadata = {
  title: 'MarketHelper',
  description: 'AI tools for marketplace sellers',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}        <Toaster position="top-right" richColors closeButton duration={3000} />
      </body>
    </html>
  )
}