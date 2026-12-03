import { useState } from 'react'
import Header from './components/Header'
import CategoryBar from './components/CategoryBar'
import ListingGrid from './components/ListingGrid'
import Footer from './components/Footer'
import MobileNav from './components/MobileNav'

export default function App() {
  const [category, setCategory] = useState(null)
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Header />
      <main>
        <CategoryBar selected={category} onSelect={setCategory} />
        <ListingGrid category={category} />
      </main>
      <Footer />
      <MobileNav />
    </div>
  )
}
