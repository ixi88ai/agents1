
'use client'
import { useEffect, useState } from 'react'

export default function Dashboard(){
  const [metrics, setMetrics] = useState<any>({})

  async function load(){
    const m = await fetch('/api/metrics').then(r=>r.json())
    setMetrics(m)
  }

  useEffect(()=>{ load() }, [])

  return (
    <div className="grid">
      <div className="card"><h3>Revenue</h3><p>${metrics.revenue || 0}</p></div>
      <div className="card"><h3>Revenue / Lead</h3><p>${(metrics.revenuePerLead||0).toFixed ? metrics.revenuePerLead.toFixed(2) : 0}</p></div>
      <div className="card"><h3>Close Rate</h3><p>{(metrics.closeRate||0).toFixed ? metrics.closeRate.toFixed(2) : 0}</p></div>
      <div className="card">
        <h3>Actions</h3>
        <button className="btn" onClick={()=>fetch('/api/send',{method:'POST'}).then(load)}>Send Email</button>
        <button className="btn secondary" onClick={()=>fetch('/api/close',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({value:200})}).then(load)}>Close Deal</button>
      </div>
    </div>
  )
}
