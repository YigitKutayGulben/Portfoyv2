import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Yiğit Kutay Gülben - Software Engineer',
  description: 'Software Engineer with expertise in React.js, TypeScript, and modern web technologies. Full-stack developer with experience in cloud computing and agile methodologies.',
  keywords: 'Software Engineer, React.js, TypeScript, JavaScript, Full-stack Developer, Cloud Computing, AWS',
  authors: [{ name: 'Yiğit Kutay Gülben' }],
  creator: 'Yiğit Kutay Gülben',
  openGraph: {
    title: 'Yiğit Kutay Gülben - Software Engineer',
    description: 'Software Engineer with expertise in React.js, TypeScript, and modern web technologies.',
    url: 'https://yigitgulben.com',
    siteName: 'Yiğit Gülben Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yiğit Kutay Gülben - Software Engineer',
    description: 'Software Engineer with expertise in React.js, TypeScript, and modern web technologies.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-white dark:bg-dark-300 text-gray-900 dark:text-gray-100">
        {children}
      </body>
    </html>
  )
} 