'use client'

import { useState } from 'react'

interface ContactFormProps {
  title?: string
  subtitle?: string
}

export default function ContactForm({ title, subtitle }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    country: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Basic validation
    if (!formData.name || !formData.email || !formData.country || !formData.message) {
      alert('Please fill in all fields')
      setLoading(false)
      return
    }

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      alert('Please enter a valid email')
      setLoading(false)
      return
    }

    try {
      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 500))
      setSubmitted(true)
      setFormData({ name: '', email: '', country: '', message: '' })
      setTimeout(() => setSubmitted(false), 5000)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-lg">
      {title && <h2 className="text-2xl font-bold mb-2">{title}</h2>}
      {subtitle && <p className="text-muted-foreground mb-6">{subtitle}</p>}

      {submitted ? (
        <div className="bg-green-50 border border-green-200 rounded p-4 text-green-800">
          <p className="font-semibold">Thank you for your inquiry!</p>
          <p className="text-sm mt-1">We'll be in touch within 24 hours.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-2">
              Your Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-foreground"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-foreground"
              placeholder="john@example.com"
            />
          </div>

          <div>
            <label htmlFor="country" className="block text-sm font-medium mb-2">
              Country *
            </label>
            <select
              id="country"
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-foreground"
            >
              <option value="">Select a country</option>
              <option value="USA">USA</option>
              <option value="UK">UK</option>
              <option value="Canada">Canada</option>
              <option value="Australia">Australia</option>
              <option value="Germany">Germany</option>
              <option value="France">France</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-2">
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              className="w-full px-4 py-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-foreground resize-none"
              placeholder="Tell us about your project..."
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-foreground text-white py-2 rounded font-medium hover:bg-gray-800 transition disabled:opacity-50"
          >
            {loading ? 'Sending...' : 'Send Inquiry'}
          </button>
        </form>
      )}
    </div>
  )
}
