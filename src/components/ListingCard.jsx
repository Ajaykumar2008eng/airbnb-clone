import { useState } from 'react'
import ImageSlider from './ImageSlider'
import { HeartIcon, StarIcon } from './Icons'

export default function ListingCard({ listing }) {
  const [liked, setLiked] = useState(false)
  const { location, description, dates, price, rating, images } = listing

  return (
    <article className="group cursor-pointer">
      <div className="relative">
        <ImageSlider images={images} alt={location} />
        <button
          aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={liked}
          onClick={() => setLiked((l) => !l)}
          className="absolute right-3 top-3 z-10 transition-transform duration-200 hover:scale-110 active:scale-95"
        >
          <HeartIcon liked={liked} className="h-6 w-6" />
        </button>
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold text-gray-900 transition-colors duration-200 group-hover:underline">{location}</h3>
        <span className="flex shrink-0 items-center gap-1 text-sm">
          <StarIcon className="h-3.5 w-3.5" />
          {rating.toFixed(2)}
        </span>
      </div>
      <p className="text-sm text-gray-500">{description}</p>
      <p className="text-sm text-gray-500">{dates}</p>
      <p className="mt-1 text-sm">
        <span className="font-semibold">₹{price.toLocaleString('en-IN')}</span>
        <span className="text-gray-900"> night</span>
      </p>
    </article>
  )
}
