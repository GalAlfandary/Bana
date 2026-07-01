import SearchBar from './SearchBar'

export default function HeroSection({ searchQuery, onSearchChange, activeFilter, onFilterChange }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100">
      {/* Decorative blobs */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-orange-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center">
        <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm text-orange-700 font-medium mb-6 border border-orange-200/50">
          🐾 Community-powered pet finder
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold text-stone-800 leading-tight mb-4">
          Reunite lost pets <br />
          <span className="text-orange-500">with their families</span>
        </h1>

        <p className="text-lg text-stone-500 max-w-2xl mx-auto mb-10">
          Search thousands of lost & found pet reports in your area.
          Report a pet you've lost or found — and help bring them home.
        </p>

        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          activeFilter={activeFilter}
          onFilterChange={onFilterChange}
        />

        {/* Stats */}
        <div className="flex items-center justify-center gap-8 md:gap-16 mt-12 text-stone-500">
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-stone-800">2,847</div>
            <div className="text-sm">Pets Reunited</div>
          </div>
          <div className="w-px h-10 bg-stone-300" />
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-stone-800">156</div>
            <div className="text-sm">Active Reports</div>
          </div>
          <div className="w-px h-10 bg-stone-300" />
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-stone-800">12K+</div>
            <div className="text-sm">Community Members</div>
          </div>
        </div>
      </div>
    </section>
  )
}
