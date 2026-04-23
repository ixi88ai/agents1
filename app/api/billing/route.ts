
import { NextResponse } from 'next/server'
import Stripe from 'stripe'

export async function POST(){
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', { apiVersion: '2024-06-20' as any })
  const session = await stripe.checkout.sessions.create({
    mode:'subscription',
    line_items:[{
      price_data:{
        currency:'usd',
        product_data:{name:'Swarm SaaS'},
        unit_amount:2000,
        recurring:{interval:'month'}
      },
      quantity:1
    }],
    success_url: (process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000') + '/dashboard',
    cancel_url: (process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000')
  })
  return NextResponse.json({ url: session.url })
}
