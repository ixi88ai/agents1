
'use client'
import { useState } from 'react'

export default function Onboarding(){
  const [niche, setNiche] = useState('')
  const [offer, setOffer] = useState('')

  async function submit(){
    await fetch('/api/onboarding', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ niche, offer })
    })
    window.location.href = '/dashboard'
  }

  return (
    <div className="card">
      <h2>Onboarding</h2>
      <p>Define your target and offer</p>
      <input className="input" placeholder="Target niche (e.g., HVAC companies in US)" value={niche} onChange={e=>setNiche(e.target.value)} />
      <br/><br/>
      <input className="input" placeholder="Your offer (e.g., booked appointments)" value={offer} onChange={e=>setOffer(e.target.value)} />
      <br/><br/>
      <button className="btn" onClick={submit}>Continue</button>
    </div>
  )
}
