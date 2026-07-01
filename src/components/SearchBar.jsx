import { Search } from 'lucide-react'
import FilterChips from './FilterChips'

export default function SearchBar({ searchQuery, onSearchChange, activeFilter, onFilterChange }) {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center bg-white rounded-2xl shadow-lg shadow-stone-200/50 border border-stone-200 px-5 py-3 gap-3">
        <Search className="w-5 h-5 text-stone-400 shrink-0" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by breed, location, or name..."
          className="flex-1 outline-none text-stone-700 placeholder-stone-400 text-base bg-transparent"
        />
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-xl text-sm font-semibold transition-colors shrink-0">
          Search
        </button>
      </div>

      <FilterChips activeFilter={activeFilter} onFilterChange={onFilterChange} />
    </div>
  )
}
