'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Calendar, Download, Copy, Check } from 'lucide-react'
import QRCode from 'qrcode'

export const TableBookingForm = ({ onSuccess, cafeDetails }) => {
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
  const [bookingComplete, setBookingComplete] = useState(false)
  const [qrCodeUrl, setQrCodeUrl] = useState('')
  const [bookingId, setBookingId] = useState('')
  const [copied, setCopied] = useState(false)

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
    
    // Generate booking ID
    const newBookingId = `CHAINE-${Date.now().toString().slice(-6)}`
    setBookingId(newBookingId)
    
    // Create QR code data with booking information
    const qrData = JSON.stringify({
      bookingId: newBookingId,
      restaurantName: 'CHAÎNE Cafe',
      customerName: formData.name,
      date: formData.date,
      time: formData.time,
      guests: formData.guests,
      email: formData.email,
      cafe: cafeDetails?.title || 'CHAÎNE Cafe',
      timestamp: new Date().toISOString()
    })
    
    try {
      // Generate QR code
      const qrUrl = await QRCode.toDataURL(qrData, {
        width: 300,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      })
      
      setQrCodeUrl(qrUrl)
      setBookingComplete(true)
      setIsSubmitting(false)
    } catch (error) {
      console.error('QR Code generation failed:', error)
      setIsSubmitting(false)
      alert('Booking successful but QR code generation failed. Please contact support.')
    }
  }

  const handleCopyBookingId = () => {
    navigator.clipboard.writeText(bookingId)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownloadQR = () => {
    const link = document.createElement('a')
    link.download = `chaine-booking-${bookingId}.png`
    link.href = qrCodeUrl
    link.click()
  }

  const handleNewBooking = () => {
    setBookingComplete(false)
    setFormData({
      date: '',
      time: '',
      guests: 2,
      name: '',
      email: '',
      phone: '',
      specialRequests: ''
    })
    setQrCodeUrl('')
    setBookingId('')
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  // Show QR code success screen after booking
  if (bookingComplete) {
    return (
      <div className="text-center space-y-6">
        <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mx-auto">
          <Check className="w-8 h-8 text-green-600" />
        </div>
        
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Booking Confirmed!</h3>
          <p className="text-gray-600">Your table has been reserved successfully</p>
        </div>

        {/* Booking Details */}
        <div className="bg-gray-50 rounded-lg p-4 text-left space-y-2">
          <div className="flex justify-between">
            <span className="font-medium">Booking ID:</span>
            <div className="flex items-center space-x-2">
              <span className="font-mono text-sm">{bookingId}</span>
              <button
                onClick={handleCopyBookingId}
                className="text-red-600 hover:text-red-700"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Date:</span>
            <span>{formData.date}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Time:</span>
            <span>{formData.time}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Guests:</span>
            <span>{formData.guests}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Name:</span>
            <span>{formData.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Cafe:</span>
            <span>{cafeDetails?.title || 'CHAÎNE Cafe'}</span>
          </div>
        </div>

        {/* QR Code */}
        <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
          <div className="mb-4">
            <h4 className="font-semibold text-gray-900 mb-2">Your Booking QR Code</h4>
            <p className="text-sm text-gray-600">Show this QR code at the restaurant to claim your table</p>
          </div>
          
          {qrCodeUrl && (
            <div className="flex flex-col items-center space-y-4">
              <img 
                src={qrCodeUrl} 
                alt="Booking QR Code" 
                className="w-48 h-48 border border-gray-200 rounded-lg"
              />
              
              <div className="flex space-x-3">
                <Button
                  onClick={handleDownloadQR}
                  variant="outline"
                  size="sm"
                  className="border-red-200 text-red-600 hover:bg-red-50"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download QR
                </Button>
                
                <Button
                  onClick={handleNewBooking}
                  size="sm"
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  Book Another Table
                </Button>
              </div>
            </div>
          )}
        </div>

        <div className="text-xs text-gray-500 bg-yellow-50 p-3 rounded-lg">
          💡 <strong>Tip:</strong> Save this QR code to your phone's photos or download it. You'll need to show it when you arrive at the restaurant.
        </div>
      </div>
    )
  }

  // Show booking form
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