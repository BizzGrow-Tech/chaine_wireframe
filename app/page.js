'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Calendar, Clock, Coffee, Star, Users, ArrowRight, Sparkles, Heart, MapPin } from 'lucide-react'

// Mock data
const subscriptionPlans = [
  {
    id: 'starter',
    name: 'Starter',
    cups: 10,
    days: 30,
    price: 29,
    description: 'Perfect for casual coffee lovers',
    features: ['10 premium cups', 'Any size', 'Skip any day', 'Mobile app access'],
    popular: false,
    color: 'from-amber-100 to-amber-200'
  },
  {
    id: 'regular',
    name: 'Regular',
    cups: 20,
    days: 30,
    price: 49,
    description: 'For the daily coffee enthusiast',
    features: ['20 premium cups', 'Any size + extras', 'Priority service', 'Mobile app access', 'Free pastry weekly'],
    popular: true,
    color: 'from-orange-100 to-orange-200'
  },
  {
    id: 'pro',
    name: 'Pro',
    cups: 30,
    days: 30,
    price: 69,
    description: 'Ultimate coffee experience',
    features: ['30 premium cups', 'Any size + extras', 'VIP priority', 'Mobile app access', 'Free pastry daily', 'Exclusive events'],
    popular: false,
    color: 'from-yellow-100 to-yellow-200'
  }
]

// 3D Coffee Cup Component
const CoffeeCup3D = ({ className = "", size = "medium" }) => {
  const sizeClasses = {
    small: "w-8 h-8",
    medium: "w-16 h-16",
    large: "w-24 h-24",
    hero: "w-32 h-32 md:w-48 md:h-48"
  }

  return (
    <div className={`${sizeClasses[size]} ${className} relative float-animation`}>
      <div className="relative w-full h-full">
        {/* Cup body */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-amber-200 rounded-b-full border-2 border-amber-300 shadow-lg">
          {/* Coffee liquid */}
          <div className="absolute top-2 left-2 right-2 h-1/2 bg-gradient-to-br from-amber-800 to-amber-900 rounded-full"></div>
          {/* Steam */}
          <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
            <div className="w-1 h-4 bg-gray-300 opacity-60 rounded-full coffee-steam"></div>
            <div className="w-1 h-3 bg-gray-300 opacity-40 rounded-full coffee-steam ml-2 -mt-3" style={{animationDelay: '0.5s'}}></div>
            <div className="w-1 h-2 bg-gray-300 opacity-50 rounded-full coffee-steam -ml-1 -mt-2" style={{animationDelay: '1s'}}></div>
          </div>
        </div>
        {/* Handle */}
        <div className="absolute right-0 top-1/4 w-3 h-1/2 border-2 border-amber-300 rounded-r-lg bg-gradient-to-r from-transparent to-amber-100"></div>
      </div>
    </div>
  )
}

// Animated Counter Component
const AnimatedCounter = ({ target, label }) => {
  const [count, setCount] = useState(0)
  const [flyingCups, setFlyingCups] = useState([])

  useEffect(() => {
    const duration = 2000
    const steps = 60
    const increment = target / steps
    const stepDuration = duration / steps

    let currentCount = 0
    const timer = setInterval(() => {
      currentCount += increment
      if (currentCount >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(currentCount))
      }
    }, stepDuration)

    return () => clearInterval(timer)
  }, [target])

  const handleCounterClick = () => {
    const newCup = {
      id: Date.now(),
      x: Math.random() * 100,
      y: Math.random() * 100
    }
    setFlyingCups(prev => [...prev, newCup])
    
    setTimeout(() => {
      setFlyingCups(prev => prev.filter(cup => cup.id !== newCup.id))
    }, 2000)
  }

  return (
    <div className="relative">
      <motion.div 
        className="text-center cursor-pointer p-6 rounded-2xl cream-gradient border border-amber-200 hover:shadow-xl transition-all duration-300"
        whileHover={{ scale: 1.05 }}
        onClick={handleCounterClick}
      >
        <motion.div 
          className="text-4xl md:text-6xl font-bold text-amber-800 font-display"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          {count.toLocaleString()}
        </motion.div>
        <div className="text-amber-700 font-medium text-lg mt-2">{label}</div>
        <div className="text-sm text-amber-600 mt-1">Click to celebrate! ☕</div>
      </motion.div>
      
      {/* Flying cups */}
      {flyingCups.map(cup => (
        <div 
          key={cup.id}
          className="absolute cup-fly pointer-events-none"
          style={{ left: `${cup.x}%`, top: `${cup.y}%` }}
        >
          <CoffeeCup3D size="small" />
        </div>
      ))}
    </div>
  )
}

// Table Booking Component
const TableBooking = () => {
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [guests, setGuests] = useState(2)

  const timeSlots = [
    '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
    '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM',
    '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM'
  ]

  const handleBooking = () => {
    alert(`Table booked for ${guests} guests on ${selectedDate} at ${selectedTime}`)
  }

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-amber-800 mb-2">Select Date</label>
        <input 
          type="date" 
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="w-full p-3 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-amber-800 mb-2">Select Time</label>
        <div className="grid grid-cols-3 gap-2">
          {timeSlots.map(time => (
            <button
              key={time}
              onClick={() => setSelectedTime(time)}
              className={`p-2 text-sm rounded-lg border transition-all ${
                selectedTime === time 
                  ? 'bg-amber-500 text-white border-amber-500' 
                  : 'bg-white border-amber-200 text-amber-800 hover:bg-amber-50'
              }`}
            >
              {time}
            </button>
          ))}
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-amber-800 mb-2">Number of Guests</label>
        <select 
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className="w-full p-3 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
        >
          {[1,2,3,4,5,6,7,8].map(num => (
            <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
          ))}
        </select>
      </div>
      
      <Button 
        onClick={handleBooking}
        disabled={!selectedDate || !selectedTime}
        className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 text-lg"
      >
        Book Table
      </Button>
    </div>
  )
}

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [cupCount, setCupCount] = useState(12847)

  // Simulate real-time cup counter
  useEffect(() => {
    const interval = setInterval(() => {
      setCupCount(prev => prev + Math.floor(Math.random() * 3))
    }, 10000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-cream-50 to-amber-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-amber-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <CoffeeCup3D size="medium" />
            <span className="text-2xl font-bold text-amber-800 font-display">CHAÎNE</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#plans" className="text-amber-700 hover:text-amber-800 font-medium">Plans</a>
            <a href="#about" className="text-amber-700 hover:text-amber-800 font-medium">About</a>
            <a href="#contact" className="text-amber-700 hover:text-amber-800 font-medium">Contact</a>
          </nav>
          
          <div className="flex items-center space-x-4">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="border-amber-300 text-amber-700 hover:bg-amber-50">
                  <MapPin className="w-4 h-4 mr-2" />
                  Book Table
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="text-amber-800">Book Your Table</DialogTitle>
                  <DialogDescription>
                    Reserve a cozy spot at CHAÎNE for your perfect coffee moment.
                  </DialogDescription>
                </DialogHeader>
                <TableBooking />
              </DialogContent>
            </Dialog>
            
            <Button className="bg-amber-600 hover:bg-amber-700 text-white">
              Sign In
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              className="text-center lg:text-left"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge className="mb-6 bg-amber-100 text-amber-800 border-amber-300 px-4 py-2 text-sm">
                <Sparkles className="w-4 h-4 mr-2" />
                Premium Coffee Experience
              </Badge>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-amber-900 font-display leading-tight mb-6">
                Coffee, on repeat.
                <span className="block text-amber-700">One subscription —</span>
                <span className="block text-amber-600">unlimited mornings.</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-amber-700 mb-8 max-w-2xl">
                Choose your cup plan. Book a table. Sip whenever.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  size="lg" 
                  className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 text-lg"
                  onClick={() => document.getElementById('plans').scrollIntoView({ behavior: 'smooth' })}
                >
                  Choose Plan
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                
                <Dialog>
                  <DialogTrigger asChild>
                    <Button 
                      size="lg" 
                      variant="outline" 
                      className="border-amber-300 text-amber-700 hover:bg-amber-50 px-8 py-4 text-lg"
                    >
                      <MapPin className="mr-2 w-5 h-5" />
                      Book Table
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle className="text-amber-800">Book Your Table</DialogTitle>
                      <DialogDescription>
                        Reserve a cozy spot at CHAÎNE for your perfect coffee moment.
                      </DialogDescription>
                    </DialogHeader>
                    <TableBooking />
                  </DialogContent>
                </Dialog>
              </div>
            </motion.div>
            
            <motion.div 
              className="flex justify-center lg:justify-end"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full blur-3xl opacity-20 scale-110"></div>
                <CoffeeCup3D size="hero" className="relative z-10" />
                <div className="absolute -bottom-6 -right-6 bg-white rounded-full p-3 shadow-lg">
                  <Heart className="w-6 h-6 text-red-500" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Background decoration */}
        <div className="absolute top-1/4 right-10 w-32 h-32 bg-amber-200 rounded-full opacity-20 blur-2xl"></div>
        <div className="absolute bottom-1/4 left-10 w-24 h-24 bg-orange-200 rounded-full opacity-30 blur-xl"></div>
      </section>

      {/* Cup Counter Section */}
      <section className="py-16 bg-gradient-to-r from-amber-100 to-orange-100">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto"
          >
            <AnimatedCounter target={cupCount} label="Cups served this month" />
            
            <div className="grid grid-cols-3 gap-4 mt-8 text-center">
              <div className="bg-white/60 rounded-lg p-4">
                <div className="text-2xl font-bold text-amber-800">247</div>
                <div className="text-sm text-amber-600">Today's cups</div>
              </div>
              <div className="bg-white/60 rounded-lg p-4">
                <div className="text-2xl font-bold text-amber-800">1,247</div>
                <div className="text-sm text-amber-600">Active subscribers</div>
              </div>
              <div className="bg-white/60 rounded-lg p-4">
                <div className="text-2xl font-bold text-amber-800">98%</div>
                <div className="text-sm text-amber-600">Happiness rate</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Subscription Plans */}
      <section id="plans" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-amber-900 font-display mb-4">
              Choose Your Coffee Journey
            </h2>
            <p className="text-xl text-amber-700 max-w-2xl mx-auto">
              From casual sips to coffee connoisseur, we have the perfect plan for your lifestyle.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {subscriptionPlans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className={`relative card-hover cursor-pointer ${plan.popular ? 'ring-2 ring-amber-500 scale-105' : ''}`}>
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-amber-500 text-white px-4 py-1">
                        <Star className="w-3 h-3 mr-1" />
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  
                  <CardHeader className="text-center pb-4">
                    <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${plan.color} rounded-2xl flex items-center justify-center`}>
                      <CoffeeCup3D size="medium" />
                    </div>
                    <CardTitle className="text-2xl font-bold text-amber-900 font-display">{plan.name}</CardTitle>
                    <CardDescription className="text-amber-700">{plan.description}</CardDescription>
                  </CardHeader>
                  
                  <CardContent className="text-center">
                    <div className="mb-6">
                      <div className="text-4xl font-bold text-amber-800 font-display">${plan.price}</div>
                      <div className="text-amber-600">per month</div>
                    </div>
                    
                    <div className="mb-6 p-4 bg-amber-50 rounded-lg">
                      <div className="text-3xl font-bold text-amber-800">{plan.cups}</div>
                      <div className="text-amber-600">premium cups</div>
                      <div className="text-sm text-amber-500">Valid for {plan.days} days</div>
                    </div>
                    
                    <ul className="space-y-3 mb-8 text-left">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-center text-amber-700">
                          <Coffee className="w-4 h-4 mr-3 text-amber-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <Button 
                      className={`w-full ${plan.popular ? 'bg-amber-600 hover:bg-amber-700' : 'bg-amber-500 hover:bg-amber-600'} text-white`}
                      onClick={() => setSelectedPlan(plan)}
                    >
                      Choose {plan.name}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-amber-50 to-cream-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-4xl font-bold text-amber-900 font-display mb-6">
                More than just coffee.<br />
                It's a lifestyle.
              </h3>
              <p className="text-xl text-amber-700 mb-8">
                Join thousands of coffee lovers who've made CHAÎNE their daily ritual. 
                From our carefully sourced beans to our cozy atmosphere, every detail matters.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 bg-white rounded-xl shadow-sm">
                  <Coffee className="w-8 h-8 mx-auto mb-3 text-amber-600" />
                  <div className="font-semibold text-amber-800">Premium Quality</div>
                  <div className="text-sm text-amber-600">Ethically sourced beans</div>
                </div>
                <div className="text-center p-6 bg-white rounded-xl shadow-sm">
                  <Clock className="w-8 h-8 mx-auto mb-3 text-amber-600" />
                  <div className="font-semibold text-amber-800">Skip Anytime</div>
                  <div className="text-sm text-amber-600">Total flexibility</div>
                </div>
                <div className="text-center p-6 bg-white rounded-xl shadow-sm">
                  <Users className="w-8 h-8 mx-auto mb-3 text-amber-600" />
                  <div className="font-semibold text-amber-800">Community</div>
                  <div className="text-sm text-amber-600">Join coffee lovers</div>
                </div>
                <div className="text-center p-6 bg-white rounded-xl shadow-sm">
                  <Heart className="w-8 h-8 mx-auto mb-3 text-amber-600" />
                  <div className="font-semibold text-amber-800">Made with Love</div>
                  <div className="text-sm text-amber-600">Every single cup</div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1610632380989-680fe40816c6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwzfHxjb2ZmZWUlMjBjdXB8ZW58MHx8fHwxNzU4MDAxMTg3fDA&ixlib=rb-4.1.0&q=85"
                alt="Premium coffee experience"
                className="rounded-2xl shadow-2xl w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-amber-900/20 to-transparent rounded-2xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-900 text-cream-100 py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <CoffeeCup3D size="medium" />
                <span className="text-2xl font-bold font-display">CHAÎNE</span>
              </div>
              <p className="text-amber-200">
                Premium coffee subscription service bringing you the finest cups, one sip at a time.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Plans</h4>
              <ul className="space-y-2 text-amber-200">
                <li><a href="#" className="hover:text-white">Starter</a></li>
                <li><a href="#" className="hover:text-white">Regular</a></li>
                <li><a href="#" className="hover:text-white">Pro</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-amber-200">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-amber-200">
                <li><a href="#" className="hover:text-white">Instagram</a></li>
                <li><a href="#" className="hover:text-white">Twitter</a></li>
                <li><a href="#" className="hover:text-white">Facebook</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-amber-800 mt-12 pt-8 text-center text-amber-300">
            <p>&copy; 2024 CHAÎNE. All rights reserved. Made with ☕ and ❤️</p>
          </div>
        </div>
      </footer>

      {/* Plan Selection Modal */}
      <AnimatePresence>
        {selectedPlan && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPlan(null)}
          >
            <motion.div
              className="bg-white rounded-2xl p-8 max-w-md w-full"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-2xl font-bold text-amber-900 font-display mb-4">
                Subscribe to {selectedPlan.name}
              </h3>
              <p className="text-amber-700 mb-6">
                You're about to enjoy {selectedPlan.cups} premium cups per month for ${selectedPlan.price}.
              </p>
              
              <div className="space-y-4">
                <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3">
                  Subscribe Now - ${selectedPlan.price}/month
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full border-amber-300 text-amber-700"
                  onClick={() => setSelectedPlan(null)}
                >
                  Maybe Later
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}