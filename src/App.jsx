import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import LostPets from './pages/LostPets'
import FoundPets from './pages/FoundPets'
import ReportPet from './pages/ReportPet'
import PetDetails from './pages/PetDetails'

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-stone-50">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/lost" element={<LostPets />} />
            <Route path="/found" element={<FoundPets />} />
            <Route path="/report" element={<ReportPet />} />
            <Route path="/pet/:id" element={<PetDetails />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App

