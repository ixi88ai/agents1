
import './globals.css'
import React from 'react'

export const metadata = { title: 'Swarm AI SaaS', description: 'AI outreach & sales automation' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <div className="nav">
            <div><strong>Swarm AI</strong></div>
            <div>
              <a href="/login" className="badge">Login</a>
              <a href="/onboarding" className="badge">Get Started</a>
            </div>
          </div>
          {children}
        </div>
      </body>
    </html>
  )
}
