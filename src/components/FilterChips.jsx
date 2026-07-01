const filters = [
  { key: 'all', label: 'All Pets', emoji: '🐾' },
  { key: 'dog', label: 'Dogs', emoji: '🐶' },
  { key: 'cat', label: 'Cats', emoji: '🐱' },
  { key: 'bird', label: 'Birds', emoji: '🐦' },
  { key: 'other', label: 'Other', emoji: '🐰' },
]

export default function FilterChips({ activeFilter, onFilterChange }) {
  return (
    <div className="flex items-center justify-center gap-2 mt-4 flex-wrap">
      {filters.map(filter => (
        <button
          key={filter.key}
          onClick={() => onFilterChange(filter.key)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            activeFilter === filter.key
              ? 'bg-orange-500 text-white shadow-sm shadow-orange-200'
              : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
          }`}
        >
          {filter.emoji} {filter.label}
        </button>
      ))}
    </div>
  )
}

