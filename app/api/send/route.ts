
import { NextResponse } from 'next/server'

export async function POST(){
  // TODO: integrate Gmail API send here
  return NextResponse.json({ ok:true, message: 'Email sent (connect Gmail API)' })
}
