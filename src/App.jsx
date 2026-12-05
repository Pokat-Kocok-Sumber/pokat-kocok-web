import Navbar from './components/Navbar.jsx'
import HeroSection from './components/HeroSection.jsx'
import MenuSection from './components/MenuSection.jsx'
import EducationSection from './components/EducationSection.jsx'
import MitraProfile from './components/MitraProfile.jsx'
import LocationSection from './components/LocationSection.jsx'
import Footer from './components/Footer.jsx'
import PokatBot from './components/PokatBot.jsx'

function App() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar />
      <main>
        <HeroSection />
        <MenuSection />
        <EducationSection />
        <MitraProfile />
        <LocationSection />
      </main>
      <Footer />
      <PokatBot />
    </div>
  )
}

export default App
