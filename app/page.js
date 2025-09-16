'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { 
  Calendar, 
  Clock, 
  Coffee, 
  Star, 
  Users, 
  ArrowRight, 
  Sparkles, 
  Heart, 
  MapPin,
  Search,
  Filter,
  Bookmark,
  Share2,
  Plus,
  Camera,
  TrendingUp,
  Award,
  Timer,
  DollarSign
} from 'lucide-react'

// Pinterest-style data structure
const pinterestPins = [
  // Subscription Plans
  {
    id: 1,
    type: 'subscription',
    title: 'Starter Plan',
    subtitle: '10 Cups Monthly',
    price: '$29',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBsYXR0ZSUyMGFydHxlbnwwfHx8fDE3NTgwMDE1MjR8MA&ixlib=rb-4.1.0&q=85',
    height: 'h-72',
    gradient: 'from-amber-400 to-orange-500',
    features: ['Any size', 'Skip anytime', 'Mobile app'],
    popular: false
  },
  {
    id: 2,
    type: 'cafe-photo',
    title: 'Cozy Corner',
    subtitle: 'Perfect for reading',
    image: 'https://images.unsplash.com/photo-1648462908676-8305f0eff8e0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxjYWZlJTIwaW50ZXJpb3J8ZW58MHx8fHwxNzU4MDAxNTMwfDA&ixlib=rb-4.1.0&q=85',
    height: 'h-96',
    likes: 247,
    saves: 89
  },
  {
    id: 3,
    type: 'subscription',
    title: 'Regular Plan',
    subtitle: '20 Cups Monthly',
    price: '$49',
    image: 'https://images.unsplash.com/photo-1529892485617-25f63cd7b1e9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwyfHxjb2ZmZWUlMjBsYXR0ZSUyMGFydHxlbnwwfHx8fDE3NTgwMDE1MjR8MA&ixlib=rb-4.1.0&q=85',
    height: 'h-80',
    gradient: 'from-orange-400 to-red-500',
    features: ['Any size + extras', 'Priority service', 'Free pastry weekly'],
    popular: true
  },
  {
    id: 4,
    type: 'booking',
    title: 'Book Your Table',
    subtitle: 'Reserve your perfect spot',
    image: 'https://images.unsplash.com/photo-1567880905822-56f8e06fe630?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwyfHxjYWZlJTIwaW50ZXJpb3J8ZW58MHx8fHwxNzU4MDAxNTMwfDA&ixlib=rb-4.1.0&q=85',
    height: 'h-64',
    gradient: 'from-green-400 to-blue-500',
    cta: 'Book Now'
  },
  {
    id: 5,
    type: 'latte-art',
    title: 'Rosetta Perfection',
    subtitle: 'Crafted by our baristas',
    image: 'https://images.unsplash.com/photo-1680489809506-d8def0e1631f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwzfHxjb2ZmZWUlMjBsYXR0ZSUyMGFydHxlbnwwfHx8fDE3NTgwMDE1MjR8MA&ixlib=rb-4.1.0&q=85',
    height: 'h-72',
    likes: 1243,
    saves: 456
  },
  {
    id: 6,
    type: 'subscription',
    title: 'Pro Plan',
    subtitle: '30 Cups Monthly',
    price: '$69',
    image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg',
    height: 'h-84',
    gradient: 'from-purple-400 to-pink-500',
    features: ['VIP priority', 'Free pastry daily', 'Exclusive events'],
    popular: false
  },
  {
    id: 7,
    type: 'stats',
    title: '12,847 Cups Served',
    subtitle: 'This month',
    height: 'h-48',
    gradient: 'from-yellow-400 to-orange-500',
    stats: [
      { label: "Today's cups", value: '247' },
      { label: 'Active subscribers', value: '1,247' },
      { label: 'Happiness rate', value: '98%' }
    ]
  },
  {
    id: 8,
    type: 'cafe-photo',
    title: 'Evening Vibes',
    subtitle: 'Perfect for dates',
    image: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwzfHxjYWZlJTIwaW50ZXJpb3J8ZW58MHx8fHwxNzU4MDAxNTMwfDA&ixlib=rb-4.1.0&q=85',
    height: 'h-80',
    likes: 892,
    saves: 234
  },
  {
    id: 9,
    type: 'recipe',
    title: 'Perfect Cappuccino',
    subtitle: 'Learn the art',
    height: 'h-64',
    gradient: 'from-brown-400 to-amber-600',
    steps: ['Grind beans', 'Steam milk', 'Perfect foam', 'Enjoy!']
  },
  {
    id: 10,
    type: 'offer',
    title: '20% Off First Month',
    subtitle: 'New subscribers only',
    height: 'h-56',
    gradient: 'from-red-400 to-pink-500',
    code: 'WELCOME20'
  },
  {
    id: 11,
    type: 'cafe-photo',
    title: 'Barista at Work',
    subtitle: 'Crafting your perfect cup',
    image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg',
    height: 'h-88',
    likes: 567,
    saves: 123
  },
  {
    id: 12,
    type: 'menu',
    title: 'Today\'s Special',
    subtitle: 'Caramel Macchiato',
    height: 'h-60',
    gradient: 'from-amber-400 to-yellow-500',
    price: '$5.50',
    description: 'Rich espresso with vanilla and caramel'
  }
]

// Pin Component
const PinterestPin = ({ pin, onSave, onLike }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const [isSaved, setIsSaved] = useState(false)

  const handleLike = () => {
    setIsLiked(!isLiked)
    onLike(pin.id)
  }

  const handleSave = () => {
    setIsSaved(!isSaved)
    onSave(pin.id)
  }

  return (
    <motion.div
      className={`relative ${pin.height} rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -8 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Background Image or Gradient */}
      {pin.image ? (
        <div className="absolute inset-0">
          <img 
            src={pin.image} 
            alt={pin.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        </div>
      ) : (
        <div className={`absolute inset-0 bg-gradient-to-br ${pin.gradient}`}></div>
      )}

      {/* Hover Actions */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            className="absolute top-4 right-4 flex space-x-2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <Button
              size="sm"
              variant="secondary"
              className="bg-white/90 hover:bg-white text-gray-800 rounded-full p-2"
              onClick={handleSave}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </Button>
            <Button
              size="sm"
              variant="secondary"
              className="bg-red-500 hover:bg-red-600 text-white rounded-full px-4"
              onClick={handleSave}
            >
              Save
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content */}
      <div className="absolute inset-0 p-4 flex flex-col justify-end text-white">
        {/* Popular Badge */}
        {pin.popular && (
          <Badge className="absolute top-4 left-4 bg-yellow-500 text-yellow-900">
            <Star className="w-3 h-3 mr-1" />
            Popular
          </Badge>
        )}

        {/* Pin Type Specific Content */}
        {pin.type === 'subscription' && (
          <div className="space-y-2">
            <div className="text-2xl font-bold">{pin.price}</div>
            <h3 className="text-xl font-semibold">{pin.title}</h3>
            <p className="text-sm opacity-90">{pin.subtitle}</p>
            <div className="space-y-1">
              {pin.features.map((feature, idx) => (
                <div key={idx} className="text-xs opacity-80 flex items-center">
                  <Coffee className="w-3 h-3 mr-1" />
                  {feature}
                </div>
              ))}
            </div>
            <Button className="w-full bg-white text-gray-800 hover:bg-gray-100 mt-2">
              Choose Plan
            </Button>
          </div>
        )}

        {pin.type === 'booking' && (
          <div className="space-y-2">
            <h3 className="text-xl font-semibold">{pin.title}</h3>
            <p className="text-sm opacity-90">{pin.subtitle}</p>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="w-full bg-white text-gray-800 hover:bg-gray-100">
                  <MapPin className="w-4 h-4 mr-2" />
                  {pin.cta}
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Book Your Table</DialogTitle>
                  <DialogDescription>Choose your perfect dining time</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <Input type="date" placeholder="Select date" />
                  <Input type="time" placeholder="Select time" />
                  <Input type="number" placeholder="Number of guests" min="1" max="8" />
                  <Button className="w-full">Confirm Booking</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        )}

        {pin.type === 'stats' && (
          <div className="space-y-2">
            <div className="text-3xl font-bold">{pin.title}</div>
            <p className="text-sm opacity-90">{pin.subtitle}</p>
            <div className="grid grid-cols-3 gap-2 mt-4">
              {pin.stats.map((stat, idx) => (
                <div key={idx} className="text-center bg-white/20 rounded-lg p-2">
                  <div className="font-bold text-sm">{stat.value}</div>
                  <div className="text-xs opacity-80">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {pin.type === 'recipe' && (
          <div className="space-y-2">
            <h3 className="text-xl font-semibold">{pin.title}</h3>
            <p className="text-sm opacity-90">{pin.subtitle}</p>
            <div className="space-y-1">
              {pin.steps.map((step, idx) => (
                <div key={idx} className="text-xs opacity-80 flex items-center">
                  <span className="w-4 h-4 bg-white/20 rounded-full flex items-center justify-center text-xs mr-2">
                    {idx + 1}
                  </span>
                  {step}
                </div>
              ))}
            </div>
          </div>
        )}

        {pin.type === 'offer' && (
          <div className="space-y-2">
            <h3 className="text-xl font-semibold">{pin.title}</h3>
            <p className="text-sm opacity-90">{pin.subtitle}</p>
            <div className="bg-white/20 rounded-lg p-2 text-center">
              <div className="text-xs opacity-80">Use code</div>
              <div className="font-mono font-bold">{pin.code}</div>
            </div>
            <Button className="w-full bg-white text-gray-800 hover:bg-gray-100">
              Claim Offer
            </Button>
          </div>
        )}

        {pin.type === 'menu' && (
          <div className="space-y-2">
            <h3 className="text-xl font-semibold">{pin.title}</h3>
            <p className="text-sm opacity-90">{pin.subtitle}</p>
            <div className="text-2xl font-bold">{pin.price}</div>
            <p className="text-xs opacity-80">{pin.description}</p>
            <Button className="w-full bg-white text-gray-800 hover:bg-gray-100">
              <Plus className="w-4 h-4 mr-2" />
              Add to Order
            </Button>
          </div>
        )}

        {(pin.type === 'cafe-photo' || pin.type === 'latte-art') && (
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">{pin.title}</h3>
            <p className="text-sm opacity-90">{pin.subtitle}</p>
            {pin.likes && (
              <div className="flex items-center space-x-4 text-sm">
                <button 
                  onClick={handleLike}
                  className="flex items-center space-x-1 opacity-80 hover:opacity-100"
                >
                  <Heart className={`w-4 h-4 ${isLiked ? 'fill-current text-red-500' : ''}`} />
                  <span>{pin.likes + (isLiked ? 1 : 0)}</span>
                </button>
                <div className="flex items-center space-x-1 opacity-80">
                  <Bookmark className="w-4 h-4" />
                  <span>{pin.saves}</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filteredPins, setFilteredPins] = useState(pinterestPins)
  const [activeFilter, setActiveFilter] = useState('all')

  const filters = [
    { id: 'all', label: 'All', icon: Coffee },
    { id: 'subscription', label: 'Plans', icon: DollarSign },
    { id: 'booking', label: 'Booking', icon: Calendar },
    { id: 'cafe-photo', label: 'Photos', icon: Camera },
    { id: 'recipe', label: 'Recipes', icon: Timer },
    { id: 'offer', label: 'Offers', icon: Award }
  ]

  useEffect(() => {
    let filtered = pinterestPins

    if (activeFilter !== 'all') {
      filtered = filtered.filter(pin => pin.type === activeFilter)
    }

    if (searchQuery) {
      filtered = filtered.filter(pin => 
        pin.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pin.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    setFilteredPins(filtered)
  }, [searchQuery, activeFilter])

  const handleSave = (pinId) => {
    console.log('Saved pin:', pinId)
  }

  const handleLike = (pinId) => {
    console.log('Liked pin:', pinId)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Pinterest-style Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-red-500 rounded-full flex items-center justify-center">
                <Coffee className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-800">CHAÎNE</span>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Search coffee, plans, recipes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-gray-100 border-none rounded-full"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Users className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm">
                <Heart className="w-5 h-5" />
              </Button>
              <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-red-500 rounded-full"></div>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex space-x-2 mt-4 overflow-x-auto pb-2">
            {filters.map(filter => {
              const Icon = filter.icon
              return (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                    activeFilter === filter.id
                      ? 'bg-gray-900 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{filter.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </header>

      {/* Pinterest Masonry Grid */}
      <main className="container mx-auto px-4 py-8">
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 2xl:columns-5 gap-6 space-y-6">
          {filteredPins.map(pin => (
            <div key={pin.id} className="break-inside-avoid">
              <PinterestPin 
                pin={pin} 
                onSave={handleSave}
                onLike={handleLike}
              />
            </div>
          ))}
        </div>

        {filteredPins.length === 0 && (
          <div className="text-center py-20">
            <Coffee className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No pins found</h3>
            <p className="text-gray-500">Try adjusting your search or filter</p>
          </div>
        )}
      </main>

      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8">
        <Button className="rounded-full w-14 h-14 bg-gradient-to-br from-amber-400 to-red-500 hover:from-amber-500 hover:to-red-600 shadow-2xl">
          <Plus className="w-6 h-6" />
        </Button>
      </div>
    </div>
  )
}