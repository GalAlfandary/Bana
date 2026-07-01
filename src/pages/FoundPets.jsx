import { useState, useMemo } from 'react'
import PetGrid from '../components/PetGrid'
import SearchBar from '../components/SearchBar'
import { mockPets } from '../data/mockPets'

export default function FoundPets() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')

  const foundPets = useMemo(() => {
    return mockPets
      .filter(pet => pet.status === 'found')
      .filter(pet => {
        const matchesFilter = activeFilter === 'all' || pet.type === activeFilter
        const matchesSearch =
          searchQuery === '' ||
          pet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          pet.breed.toLowerCase().includes(searchQuery.toLowerCase()) ||
          pet.location.toLowerCase().includes(searchQuery.toLowerCase())
        return matchesFilter && matchesSearch
      })
  }, [searchQuery, activeFilter])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-stone-800 mb-2">🟢 Found Pets</h1>
        <p className="text-stone-500">Do you recognize any of these pets?</p>
      </div>

      <div className="mb-10">
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />
      </div>

      <PetGrid pets={foundPets} />
    </div>
  )
}
