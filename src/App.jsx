import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import Layout from './components/Layout'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import About from './pages/About'
import Destinations from './pages/Destinations'
import TravelPackages from './pages/TravelPackages'
import PackageDetail from './pages/PackageDetail'
import FlightsHotels from './pages/FlightsHotels'
import Gallery from './pages/Gallery'
import Blog from './pages/Blog'
import BlogDetail from './pages/BlogDetail'
import GetQuote from './pages/GetQuote'
import Contact from './pages/Contact'

function App() {
  return (
    <LanguageProvider>
      <Router>
        <ScrollToTop />
        <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/destinations/:region" element={<Destinations />} />
          <Route path="/travel-packages" element={<TravelPackages />} />
          <Route path="/travel-packages/:slug" element={<PackageDetail />} />
          <Route path="/flights-hotels" element={<FlightsHotels />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/get-quote" element={<GetQuote />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        </Layout>
      </Router>
    </LanguageProvider>
  )
}

export default App

