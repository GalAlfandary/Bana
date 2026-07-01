import { useState, useMemo } from 'react'
import HeroSection from '../components/HeroSection'
import PetGrid from '../components/PetGrid'
import { mockPets } from '../data/mockPets'

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredPets = useMemo(() => {
    return mockPets.filter(pet => {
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
    <>
      <HeroSection
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-stone-800">Recent Reports</h2>
            <p className="text-stone-500 text-sm mt-1">
              {filteredPets.length} pet{filteredPets.length !== 1 ? 's' : ''} found
            </p>
          </div>
        </div>

        <PetGrid pets={filteredPets} />
      </section>
    </>
  )
}
