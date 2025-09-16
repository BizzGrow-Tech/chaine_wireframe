import { NextResponse } from 'next/server'

// Mock data for demo
const mockSubscriptions = [
  {
    id: 'starter',
    name: 'Starter',
    cups: 10,
    days: 30,
    price: 29,
    description: 'Perfect for casual coffee lovers',
    features: ['10 premium cups', 'Any size', 'Skip any day', 'Mobile app access'],
    popular: false
  },
  {
    id: 'regular',
    name: 'Regular',
    cups: 20,
    days: 30,
    price: 49,
    description: 'For the daily coffee enthusiast',
    features: ['20 premium cups', 'Any size + extras', 'Priority service', 'Mobile app access', 'Free pastry weekly'],
    popular: true
  },
  {
    id: 'pro',
    name: 'Pro',
    cups: 30,
    days: 30,
    price: 69,
    description: 'Ultimate coffee experience',
    features: ['30 premium cups', 'Any size + extras', 'VIP priority', 'Mobile app access', 'Free pastry daily', 'Exclusive events'],
    popular: false
  }
]

const mockBookings = []
let cupCounter = 12847

// GET handler
export async function GET(request) {
  const { pathname, searchParams } = new URL(request.url)
  const pathSegments = pathname.split('/').filter(Boolean).slice(1) // Remove 'api' prefix

  try {
    // Routes
    if (pathSegments.length === 0 || pathSegments[0] === '') {
      return NextResponse.json({ message: 'CHAÎNE API - Premium Coffee Subscription' })
    }

    if (pathSegments[0] === 'plans') {
      return NextResponse.json({ plans: mockSubscriptions })
    }

    if (pathSegments[0] === 'counter') {
      // Simulate real-time increment
      cupCounter += Math.floor(Math.random() * 3)
      return NextResponse.json({ 
        count: cupCounter,
        todaysCups: 247 + Math.floor(Math.random() * 50),
        activeSubscribers: 1247 + Math.floor(Math.random() * 10),
        happinessRate: 98
      })
    }

    if (pathSegments[0] === 'bookings') {
      return NextResponse.json({ bookings: mockBookings })
    }

    return NextResponse.json({ error: 'Endpoint not found' }, { status: 404 })

  } catch (error) {
    console.error('GET Error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// POST handler
export async function POST(request) {
  const { pathname } = new URL(request.url)
  const pathSegments = pathname.split('/').filter(Boolean).slice(1)

  try {
    const body = await request.json()

    if (pathSegments[0] === 'subscribe') {
      const { planId, userEmail } = body
      
      if (!planId || !userEmail) {
        return NextResponse.json({ error: 'Plan ID and email required' }, { status: 400 })
      }

      const plan = mockSubscriptions.find(p => p.id === planId)
      if (!plan) {
        return NextResponse.json({ error: 'Plan not found' }, { status: 404 })
      }

      // Mock subscription creation
      const subscription = {
        id: `sub_${Date.now()}`,
        planId,
        userEmail,
        status: 'active',
        createdAt: new Date().toISOString(),
        plan
      }

      return NextResponse.json({ 
        success: true, 
        subscription,
        message: `Successfully subscribed to ${plan.name} plan!`
      })
    }

    if (pathSegments[0] === 'book-table') {
      const { date, time, guests, name, email, phone } = body
      
      if (!date || !time || !guests) {
        return NextResponse.json({ error: 'Date, time, and guest count required' }, { status: 400 })
      }

      const booking = {
        id: `booking_${Date.now()}`,
        date,
        time,
        guests: parseInt(guests),
        name: name || 'Guest',
        email,
        phone,
        status: 'confirmed',
        createdAt: new Date().toISOString()
      }

      mockBookings.push(booking)

      return NextResponse.json({ 
        success: true, 
        booking,
        message: `Table booked successfully for ${guests} guests on ${date} at ${time}!`
      })
    }

    if (pathSegments[0] === 'contact') {
      const { name, email, message } = body
      
      if (!name || !email || !message) {
        return NextResponse.json({ error: 'Name, email, and message required' }, { status: 400 })
      }

      // Mock contact form submission
      return NextResponse.json({ 
        success: true,
        message: 'Thank you for your message! We\'ll get back to you soon.'
      })
    }

    return NextResponse.json({ error: 'Endpoint not found' }, { status: 404 })

  } catch (error) {
    console.error('POST Error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// PUT handler
export async function PUT(request) {
  const { pathname } = new URL(request.url)
  const pathSegments = pathname.split('/').filter(Boolean).slice(1)

  try {
    const body = await request.json()

    if (pathSegments[0] === 'subscription' && pathSegments[1]) {
      const subscriptionId = pathSegments[1]
      
      // Mock subscription update
      return NextResponse.json({ 
        success: true,
        message: 'Subscription updated successfully!'
      })
    }

    return NextResponse.json({ error: 'Endpoint not found' }, { status: 404 })

  } catch (error) {
    console.error('PUT Error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// DELETE handler
export async function DELETE(request) {
  const { pathname } = new URL(request.url)
  const pathSegments = pathname.split('/').filter(Boolean).slice(1)

  try {
    if (pathSegments[0] === 'subscription' && pathSegments[1]) {
      const subscriptionId = pathSegments[1]
      
      // Mock subscription cancellation
      return NextResponse.json({ 
        success: true,
        message: 'Subscription cancelled successfully!'
      })
    }

    return NextResponse.json({ error: 'Endpoint not found' }, { status: 404 })

  } catch (error) {
    console.error('DELETE Error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}