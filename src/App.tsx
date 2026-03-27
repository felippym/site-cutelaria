import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import { CatalogWithVideo } from './components/Catalog'
import WellaCatalog from './components/WellaCatalog'
import BrandsCarousel from './components/BrandsCarousel'
import Stores from './components/Stores'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <CatalogWithVideo />
        <BrandsCarousel />
        <WellaCatalog />
        <Stores />
        <Services />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
