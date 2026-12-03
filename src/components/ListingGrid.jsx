import listings from '../data/listings'
import ListingCard from './ListingCard'

export default function ListingGrid({ category }) {
  const visible = category ? listings.filter((l) => l.category === category) : listings

  if (visible.length === 0) {
    return <p className="px-6 py-20 text-center text-sm font-medium text-gray-500">No stays in this category yet.</p>
  }

  return (
    <section className="grid grid-cols-1 gap-x-6 gap-y-10 px-4 py-8 sm:grid-cols-2 md:px-6 lg:grid-cols-3 lg:px-10 xl:grid-cols-4">
      {visible.map((l) => (
        <ListingCard key={l.id} listing={l} />
      ))}
    </section>
  )
}
