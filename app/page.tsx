
export default function Page(){
  return (
    <main className="grid" style={{gap:24}}>
      <section className="card">
        <h1>AI that finds, contacts, and closes leads</h1>
        <p>Launch targeted outreach, manage conversations, and optimize for revenue automatically.</p>
        <a className="btn" href="/onboarding">Start Free</a>
      </section>
      <section className="grid grid-3">
        <div className="card"><h3>Find</h3><p>Bring your own leads or capture inbound.</p></div>
        <div className="card"><h3>Contact</h3><p>Personalized email via Gmail OAuth.</p></div>
        <div className="card"><h3>Close</h3><p>Stripe checkout + booking for calls.</p></div>
      </section>
    </main>
  )
}
