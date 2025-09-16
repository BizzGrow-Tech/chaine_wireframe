'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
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
  DollarSign,
  Download
} from 'lucide-react'

// Table Booking Form Component
const TableBookingForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: 2,
    name: '',
    email: '',
    phone: '',
    specialRequests: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const timeSlots = [
    '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
    '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM',
    '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate booking API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    alert(`🎉 Table booked successfully!\n\nDetails:\n• Date: ${formData.date}\n• Time: ${formData.time}\n• Guests: ${formData.guests}\n• Name: ${formData.name}\n\nWe'll send a confirmation to ${formData.email}`)
    
    setIsSubmitting(false)
    if (onSuccess) onSuccess()
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <Input 
            type="date" 
            value={formData.date}
            onChange={(e) => handleChange('date', e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            required
            className="w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Guests</label>
          <select 
            value={formData.guests}
            onChange={(e) => handleChange('guests', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            {[1,2,3,4,5,6,7,8].map(num => (
              <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
        <div className="grid grid-cols-3 gap-2 max-h-32 overflow-y-auto">
          {timeSlots.map(time => (
            <button
              key={time}
              type="button"
              onClick={() => handleChange('time', time)}
              className={`p-2 text-xs rounded-md border transition-all ${
                formData.time === time 
                  ? 'bg-red-500 text-white border-red-500' 
                  : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {time}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
        <Input 
          type="text" 
          placeholder="Your full name"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
        <Input 
          type="email" 
          placeholder="your.email@example.com"
          value={formData.email}
          onChange={(e) => handleChange('email', e.target.value)}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Phone (Optional)</label>
        <Input 
          type="tel" 
          placeholder="+1 (555) 123-4567"
          value={formData.phone}
          onChange={(e) => handleChange('phone', e.target.value)}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Special Requests (Optional)</label>
        <textarea 
          placeholder="Any special requests or dietary restrictions..."
          value={formData.specialRequests}
          onChange={(e) => handleChange('specialRequests', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 text-sm"
          rows="2"
        />
      </div>

      <div className="pt-4 border-t">
        <Button 
          type="submit" 
          disabled={!formData.date || !formData.time || !formData.name || !formData.email || isSubmitting}
          className="w-full bg-red-600 hover:bg-red-700 text-white py-3 text-sm font-medium"
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Booking...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span>Confirm Booking</span>
            </div>
          )}
        </Button>
      </div>
    </form>
  )
}

// Pinterest-style pins with authentic portrait dimensions and varied heights
const pinterestPins = [
  {
    id: 1,
    type: 'subscription',
    title: 'Starter Plan - $29',
    subtitle: '10 Premium Cups Monthly',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBsYXR0ZSUyMGFydHxlbnwwfHx8fDE3NTgwMDE1MjR8MA&ixlib=rb-4.1.0&q=85',
    height: 320,
    saves: 1247,
    type: 'plan'
  },
  {
    id: 2,
    type: 'cafe',
    title: 'Cozy Reading Corner',
    subtitle: 'Perfect morning vibes',
    image: 'https://images.unsplash.com/photo-1648462908676-8305f0eff8e0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxjYWZlJTIwaW50ZXJpb3J8ZW58MHx8fHwxNzU4MDAxNTMwfDA&ixlib=rb-4.1.0&q=85',
    height: 400,
    saves: 892
  },
  {
    id: 3,
    type: 'latte',
    title: 'Perfect Latte Art',
    subtitle: 'Rosetta by our master barista',
    image: 'https://images.unsplash.com/photo-1529892485617-25f63cd7b1e9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwyfHxjb2ZmZWUlMjBsYXR0ZSUyMGFydHxlbnwwfHx8fDE3NTgwMDE1MjR8MA&ixlib=rb-4.1.0&q=85',
    height: 280,
    saves: 2341
  },
  {
    id: 4,
    type: 'subscription',
    title: 'Regular Plan - $49',
    subtitle: '20 Cups + Free Weekly Pastry',
    image: 'https://images.unsplash.com/photo-1567880905822-56f8e06fe630?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwyfHxjYWZlJTIwaW50ZXJpb3J8ZW58MHx8fHwxNzU4MDAxNTMwfDA&ixlib=rb-4.1.0&q=85',
    height: 360,
    saves: 1876,
    popular: true,
    type: 'plan'
  },
  {
    id: 5,
    type: 'latte',
    title: 'Heart Latte Art',
    subtitle: 'Made with love',
    image: 'https://images.unsplash.com/photo-1680489809506-d8def0e1631f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwzfHxjb2ZmZWUlMjBsYXR0ZSUyMGFydHxlbnwwfHx8fDE3NTgwMDE1MjR8MA&ixlib=rb-4.1.0&q=85',
    height: 340,
    saves: 1654
  },
  {
    id: 6,
    type: 'booking',
    title: 'Book Your Perfect Table',
    subtitle: 'Reserve now for best spots',
    image: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwzfHxjYWZlJTIwaW50ZXJpb3J8ZW58MHx8fHwxNzU4MDAxNTMwfDA&ixlib=rb-4.1.0&q=85',
    height: 300,
    saves: 567,
    cta: true
  },
  {
    id: 7,
    type: 'subscription',
    title: 'Pro Plan - $69',
    subtitle: '30 Cups + VIP Treatment',
    image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg',
    height: 380,
    saves: 1432,
    type: 'plan'
  },
  {
    id: 8,
    type: 'cafe',
    title: 'Industrial Chic Interior',
    subtitle: 'Modern meets cozy',
    image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg',
    height: 420,
    saves: 743
  },
  {
    id: 9,
    type: 'latte',
    title: 'Multiple Latte Arts',
    subtitle: 'Variety of our signature designs',
    image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg',
    height: 260,
    saves: 1923
  },
  {
    id: 10,
    type: 'offer',
    title: '20% Off First Month',
    subtitle: 'WELCOME20 - New subscribers',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBsYXR0ZSUyMGFydHxlbnwwfHx8fDE3NTgwMDE1MjR8MA&ixlib=rb-4.1.0&q=85',
    height: 240,
    saves: 2156,
    offer: true
  },
  {
    id: 11,
    type: 'recipe',
    title: 'Perfect Cappuccino Recipe',
    subtitle: 'Step by step guide',
    image: 'https://images.unsplash.com/photo-1529892485617-25f63cd7b1e9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwyfHxjb2ZmZWUlMjBsYXR0ZSUyMGFydHxlbnwwfHx8fDE3NTgwMDE1MjR8MA&ixlib=rb-4.1.0&q=85',
    height: 350,
    saves: 3214
  },
  {
    id: 12,
    type: 'stats',
    title: '12,847 Cups Served This Month',
    subtitle: '98% Customer Satisfaction',
    image: 'https://images.unsplash.com/photo-1648462908676-8305f0eff8e0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxjYWZlJTIwaW50ZXJpb3J8ZW58MHx8fHwxNzU4MDAxNTMwfDA&ixlib=rb-4.1.0&q=85',
    height: 280,
    saves: 1567
  },
  {
    id: 13,
    type: 'menu',
    title: 'Caramel Macchiato Special',
    subtitle: '$5.50 - Today only',
    image: 'https://images.unsplash.com/photo-1680489809506-d8def0e1631f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwzfHxjb2ZmZWUlMjBsYXR0ZSUyMGFydHxlbnwwfHx8fDE3NTgwMDE1MjR8MA&ixlib=rb-4.1.0&q=85',
    height: 320,
    saves: 892
  },
  {
    id: 14,
    type: 'cafe',
    title: 'Sunset Coffee Hour',
    subtitle: 'Golden hour vibes',
    image: 'https://images.unsplash.com/photo-1567880905822-56f8e06fe630?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwyfHxjYWZlJTIwaW50ZXJpb3J8ZW58MHx8fHwxNzU4MDAxNTMwfDA&ixlib=rb-4.1.0&q=85',
    height: 400,
    saves: 1234
  },
  {
    id: 15,
    type: 'latte',
    title: 'Swan Latte Art',
    subtitle: 'Advanced barista technique',
    image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg',
    height: 360,
    saves: 2876
  }
]

// Pinterest Pin Component
const PinterestPin = ({ pin }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [showBookingModal, setShowBookingModal] = useState(false)

  const handleSave = (e) => {
    e.stopPropagation()
    setIsSaved(!isSaved)
  }

  const handlePinClick = () => {
    // If it's a cafe-related pin, show booking modal
    if (pin.type === 'cafe' || pin.type === 'booking' || pin.type === 'stats') {
      setShowBookingModal(true)
    } else {
      console.log('Pin clicked:', pin.title)
    }
  }

  return (
    <motion.div
      className="pinterest-pin relative overflow-hidden rounded-2xl cursor-pointer group mb-4"
      style={{ height: `${pin.height}px` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handlePinClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ scale: 1.02 }}
    >
      {/* Main Image */}
      <div className="relative w-full h-full">
        <img 
          src={pin.image} 
          alt={pin.title}
          className={`w-full h-full object-cover transition-all duration-500 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        
        {/* Loading placeholder */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
            <Coffee className="w-8 h-8 text-gray-400" />
          </div>
        )}

        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80"></div>
      </div>

      {/* Hover Actions - Top Right */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            className="absolute top-3 right-3 flex space-x-2 z-20"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <Button
              size="sm"
              variant="secondary"
              className="bg-gray-900/80 hover:bg-gray-900 text-white border-none rounded-full px-4 text-sm font-medium"
              onClick={handleSave}
            >
              {isSaved ? 'Saved' : 'Save'}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Badges */}
      <div className="absolute top-3 left-3 flex flex-col space-y-2 z-10">
        {pin.popular && (
          <Badge className="bg-yellow-500 text-yellow-900 border-none text-xs px-2 py-1">
            <Star className="w-3 h-3 mr-1" />
            Popular
          </Badge>
        )}
        {pin.offer && (
          <Badge className="bg-red-500 text-white border-none text-xs px-2 py-1">
            <Sparkles className="w-3 h-3 mr-1" />
            Offer
          </Badge>
        )}
        {pin.cta && (
          <Badge className="bg-green-500 text-white border-none text-xs px-2 py-1">
            <MapPin className="w-3 h-3 mr-1" />
            Book
          </Badge>
        )}
      </div>

      {/* Bottom Content */}
      <div className="absolute bottom-0 left-0 right-0 p-4 text-white z-10">
        <h3 className="font-semibold text-sm mb-1 line-clamp-2">{pin.title}</h3>
        <p className="text-xs opacity-90 line-clamp-1">{pin.subtitle}</p>
        
        {/* Save count */}
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center space-x-1 text-xs opacity-80">
            <Bookmark className="w-3 h-3" />
            <span>{pin.saves.toLocaleString()} saves</span>
          </div>
          
          {/* Quick action based on type */}
          {pin.type === 'plan' && (
            <Button size="sm" className="bg-white/20 hover:bg-white/30 text-white border-none text-xs px-3 py-1">
              Choose Plan
            </Button>
          )}
          {pin.cta && (
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm" className="bg-white/20 hover:bg-white/30 text-white border-none text-xs px-3 py-1">
                  Book Now
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Book Your Table</DialogTitle>
                  <DialogDescription>Reserve your perfect spot at CHAÎNE</DialogDescription>
                </DialogHeader>
                <TableBookingForm onSuccess={() => {}} />
              </DialogContent>
            </Dialog>
          )}
          {(pin.type === 'cafe' || pin.type === 'stats') && (
            <Button 
              size="sm" 
              className="bg-green-500/80 hover:bg-green-600 text-white border-none text-xs px-3 py-1"
              onClick={(e) => {
                e.stopPropagation()
                setShowBookingModal(true)
              }}
            >
              <MapPin className="w-3 h-3 mr-1" />
              Book Table
            </Button>
          )}
        </div>
      </div>

      {/* Booking Modal for Cafe Pins */}
      <Dialog open={showBookingModal} onOpenChange={setShowBookingModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Coffee className="w-5 h-5 text-amber-600" />
              <span>Book Your Table at CHAÎNE</span>
            </DialogTitle>
            <DialogDescription>
              You loved "{pin.title}"? Reserve your spot to experience it in person!
            </DialogDescription>
          </DialogHeader>
          <TableBookingForm onSuccess={() => setShowBookingModal(false)} />
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}

// Masonry Layout Component
const MasonryLayout = ({ pins }) => {
  const [columns, setColumns] = useState(4)

  useEffect(() => {
    const updateColumns = () => {
      const width = window.innerWidth
      if (width < 640) setColumns(2)       // Mobile: 2 columns
      else if (width < 1024) setColumns(3) // Tablet: 3 columns  
      else if (width < 1280) setColumns(4) // Desktop: 4 columns
      else setColumns(5)                   // Large: 5 columns
    }

    updateColumns()
    window.addEventListener('resize', updateColumns)
    return () => window.removeEventListener('resize', updateColumns)
  }, [])

  // Distribute pins across columns
  const columnPins = Array.from({ length: columns }, () => [])
  const columnHeights = Array.from({ length: columns }, () => 0)

  pins.forEach(pin => {
    // Find column with minimum height
    const minHeightIndex = columnHeights.indexOf(Math.min(...columnHeights))
    columnPins[minHeightIndex].push(pin)
    columnHeights[minHeightIndex] += pin.height + 16 // Add gap
  })

  return (
    <div className="flex gap-4">
      {columnPins.map((columnPin, columnIndex) => (
        <div key={columnIndex} className="flex-1">
          {columnPin.map(pin => (
            <PinterestPin key={pin.id} pin={pin} />
          ))}
        </div>
      ))}
    </div>
  )
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filteredPins, setFilteredPins] = useState(pinterestPins)
  const [activeFilter, setActiveFilter] = useState('all')

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'plan', label: 'Plans' },
    { id: 'cafe', label: 'Cafe' },
    { id: 'latte', label: 'Latte Art' },
    { id: 'booking', label: 'Booking' },
    { id: 'recipe', label: 'Recipes' }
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

  return (
    <div className="min-h-screen bg-white">
      {/* Pinterest Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center">
                  <Coffee className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900">CHAÎNE</span>
              </div>
              
              <nav className="hidden md:flex space-x-6">
                <a href="#" className="text-gray-900 font-medium">Home</a>
                <a href="#" className="text-gray-600 hover:text-gray-900">Today</a>
                <a href="#" className="text-gray-600 hover:text-gray-900">Create</a>
              </nav>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Search for coffee plans, recipes, cafe photos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 bg-gray-100 border-none rounded-full h-12 text-gray-900 placeholder-gray-500"
                />
              </div>
            </div>

            {/* Profile Actions */}
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm" className="rounded-full">
                <Heart className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" className="rounded-full">
                <Users className="w-5 h-5" />
              </Button>
              <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full cursor-pointer"></div>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex space-x-2 mt-4 overflow-x-auto pb-2">
            {filters.map(filter => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all ${
                  activeFilter === filter.id
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Pinterest Masonry Grid */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {filteredPins.length > 0 ? (
          <MasonryLayout pins={filteredPins} />
        ) : (
          <div className="text-center py-20">
            <Coffee className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No pins found</h3>
            <p className="text-gray-500">Try different search terms or filters</p>
          </div>
        )}
      </main>

      {/* Floating Create Button */}
      <div className="fixed bottom-8 right-8">
        <Button className="rounded-full w-14 h-14 bg-red-600 hover:bg-red-700 shadow-2xl">
          <Plus className="w-6 h-6 text-white" />
        </Button>
      </div>
    </div>
  )
}