
import { NextResponse } from 'next/server'

let metrics = { sent:0, replies:0, closed:0, revenue:0 }

export async function GET(){
  return NextResponse.json({
    ...metrics,
    revenuePerLead: metrics.revenue/(metrics.sent||1),
    closeRate: metrics.closed/(metrics.sent||1)
  })
}

export async function POST(){
  metrics.sent++
  return NextResponse.json({ ok:true })
}
