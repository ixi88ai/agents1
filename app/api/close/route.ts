
import { NextResponse } from 'next/server'

let revenue = 0
let closed = 0

export async function POST(req: Request){
  const { value } = await req.json()
  revenue += value || 100
  closed++
  return NextResponse.json({ ok:true, revenue, closed })
}
