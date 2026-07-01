import { PawPrint, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-stone-800 text-stone-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <PawPrint className="w-6 h-6 text-orange-400" />
              <span className="text-xl font-bold text-white">Bana</span>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed">
              Helping reunite lost pets with their families, one search at a time. Built with love for animals.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/lost" className="block text-sm hover:text-orange-400 transition-colors">Lost Pets</Link>
              <Link to="/found" className="block text-sm hover:text-orange-400 transition-colors">Found Pets</Link>
              <Link to="/report" className="block text-sm hover:text-orange-400 transition-colors">Report a Pet</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">Contact</h4>
            <p className="text-sm text-stone-400">Have questions or suggestions?</p>
            <a href="mailto:hello@bana.pet" className="text-sm text-orange-400 hover:text-orange-300 transition-colors">
              hello@bana.pet
            </a>
          </div>
        </div>

        <div className="border-t border-stone-700 mt-8 pt-8 text-center text-sm text-stone-500">
          <p className="flex items-center justify-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-400 fill-red-400" /> for pets everywhere · © 2026 Bana
          </p>
        </div>
      </div>
    </footer>
  )
}
