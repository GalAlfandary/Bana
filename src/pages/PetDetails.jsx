import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, MapPin, Calendar, Phone, User } from 'lucide-react'
import StatusBadge from '../components/StatusBadge'
import { mockPets } from '../data/mockPets'

export default function PetDetails() {
  const { id } = useParams()
  const pet = mockPets.find(p => p.id === id)

  if (!pet) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="text-5xl mb-4">😿</div>
        <h2 className="text-2xl font-bold text-stone-800 mb-2">Pet not found</h2>
        <Link to="/" className="text-orange-500 hover:text-orange-600 font-medium">
          ← Back to home
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/" className="inline-flex items-center gap-2 text-stone-500 hover:text-stone-700 mb-6 text-sm font-medium">
        <ArrowLeft className="w-4 h-4" /> Back to listings
      </Link>

      <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
        {/* Image */}
        <div className="relative aspect-[16/9] md:aspect-[21/9]">
          <img src={pet.image} alt={pet.name} className="w-full h-full object-cover" />
          <div className="absolute top-4 left-4">
            <StatusBadge status={pet.status} />
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-stone-800 mb-1">{pet.name}</h1>
              <p className="text-stone-500 capitalize">{pet.breed} · {pet.type}</p>
            </div>
            <a
              href={`tel:${pet.contactPhone}`}
              className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors shadow-sm"
            >
              <Phone className="w-4 h-4" /> Contact {pet.contactName}
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="flex items-center gap-3 bg-stone-50 p-4 rounded-xl">
              <MapPin className="w-5 h-5 text-orange-500" />
              <div>
                <div className="text-xs text-stone-400 uppercase tracking-wider">Last Seen</div>
                <div className="text-sm font-medium text-stone-700">{pet.location}</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-stone-50 p-4 rounded-xl">
              <Calendar className="w-5 h-5 text-orange-500" />
              <div>
                <div className="text-xs text-stone-400 uppercase tracking-wider">Date Reported</div>
                <div className="text-sm font-medium text-stone-700">
                  {new Date(pet.date).toLocaleDateString('en-IL', { month: 'long', day: 'numeric', year: 'numeric' })}
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-stone-700 mb-2 uppercase tracking-wider">Description</h3>
            <p className="text-stone-600 leading-relaxed">{pet.description}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
