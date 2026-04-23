
import { NextResponse } from 'next/server'

let config:any = {}

export async function POST(req: Request){
  const body = await req.json()
  config = body
  return NextResponse.json({ ok:true })
}
