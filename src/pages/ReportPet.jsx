import { useState } from 'react'
import { Upload, MapPin } from 'lucide-react'

export default function ReportPet() {
  const [formData, setFormData] = useState({
    status: 'lost',
    name: '',
    type: 'dog',
    breed: '',
    location: '',
    description: '',
    contactName: '',
    contactPhone: '',
    image: null,
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Submitting report:', formData)
    alert('Report submitted! (Supabase integration coming soon)')
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-stone-800 mb-2">📋 Report a Pet</h1>
        <p className="text-stone-500">Fill in the details below to create a lost/found report</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-stone-200 p-6 md:p-8 space-y-6 shadow-sm">
        {/* Status toggle */}
        <div>
          <label className="block text-sm font-semibold text-stone-700 mb-2">I want to report a pet that is:</label>
          <div className="flex gap-3">
            {['lost', 'found'].map(status => (
              <button
                key={status}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, status }))}
                className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-colors ${
                  formData.status === status
                    ? status === 'lost'
                      ? 'bg-red-100 text-red-700 border-2 border-red-300'
                      : 'bg-emerald-100 text-emerald-700 border-2 border-emerald-300'
                    : 'bg-stone-100 text-stone-500 border-2 border-transparent'
                }`}
              >
                {status === 'lost' ? '🔴 Lost' : '🟢 Found'}
              </button>
            ))}
          </div>
        </div>

        {/* Pet info row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-1">Pet Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Buddy"
              className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-1">Type</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition bg-white"
            >
              <option value="dog">🐶 Dog</option>
              <option value="cat">🐱 Cat</option>
              <option value="bird">🐦 Bird</option>
              <option value="other">🐰 Other</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-stone-700 mb-1">Breed</label>
          <input
            type="text"
            name="breed"
            value={formData.breed}
            onChange={handleChange}
            placeholder="e.g. Golden Retriever"
            className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-stone-700 mb-1">
            <MapPin className="w-4 h-4 inline mr-1" />
            Last Seen Location
          </label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g. Tel Aviv, Rothschild Blvd."
            className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-stone-700 mb-1">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={3}
            placeholder="Describe the pet: color, collar, behavior, any distinguishing features..."
            className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition resize-none"
          />
        </div>

        {/* Image upload */}
        <div>
          <label className="block text-sm font-semibold text-stone-700 mb-1">Photo</label>
          <div className="border-2 border-dashed border-stone-200 rounded-xl p-8 text-center hover:border-orange-300 transition-colors cursor-pointer">
            <Upload className="w-8 h-8 text-stone-400 mx-auto mb-2" />
            <p className="text-sm text-stone-500">Click or drag to upload a photo</p>
            <p className="text-xs text-stone-400 mt-1">PNG, JPG up to 5MB</p>
          </div>
        </div>

        {/* Contact */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-1">Your Name</label>
            <input
              type="text"
              name="contactName"
              value={formData.contactName}
              onChange={handleChange}
              placeholder="Your name"
              className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-1">Phone Number</label>
            <input
              type="tel"
              name="contactPhone"
              value={formData.contactPhone}
              onChange={handleChange}
              placeholder="050-1234567"
              className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl text-sm font-semibold transition-colors shadow-sm shadow-orange-200"
        >
          Submit Report
        </button>
      </form>
    </div>
  )
}
