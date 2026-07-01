import { Link } from 'react-router-dom'
import { MapPin, Calendar } from 'lucide-react'
import StatusBadge from './StatusBadge'

export default function PetCard({ pet }) {
  return (
    <Link
      to={`/pet/${pet.id}`}
      className="group bg-white rounded-2xl border border-stone-200 overflow-hidden hover:shadow-lg hover:shadow-stone-200/50 transition-all hover:-translate-y-1"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={pet.image}
          alt={pet.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3">
          <StatusBadge status={pet.status} />
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-lg font-bold text-stone-800">{pet.name}</h3>
          <span className="text-sm text-stone-400 capitalize">{pet.breed}</span>
        </div>

        <div className="flex items-center gap-1 text-sm text-stone-500 mb-1">
          <MapPin className="w-3.5 h-3.5" />
          {pet.location}
        </div>

        <div className="flex items-center gap-1 text-sm text-stone-400">
          <Calendar className="w-3.5 h-3.5" />
          {new Date(pet.date).toLocaleDateString('en-IL', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })}
        </div>
      </div>
    </Link>
  )
}
