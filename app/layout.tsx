import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SkillGap AI — Identify Skill Gaps from Job Rejections',
  description: 'Analyze job rejections to pinpoint your skill gaps and get personalized learning resources. Built for developers, career switchers, and bootcamp grads.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="244305dc-953f-417c-8c9a-e8ca0de3b259"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
