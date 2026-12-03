import { useState } from 'react'
import { ChevronLeft, ChevronRight } from './Icons'

const arrowBtn =
  'absolute top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-gray-800 opacity-0 shadow transition-all duration-200 hover:scale-105 hover:bg-white group-hover:opacity-100'

export default function ImageSlider({ images, alt }) {
  const [index, setIndex] = useState(0)
  const last = images.length - 1
  const go = (e, dir) => {
    e.stopPropagation()
    setIndex((i) => Math.min(last, Math.max(0, i + dir)))
  }

  return (
    <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-200">
      <div className="flex h-full transition-transform duration-300 ease-out" style={{ transform: `translateX(-${index * 100}%)` }}>
        {images.map((src, i) => (
          <img key={src} src={src} alt={`${alt} ${i + 1}`} loading="lazy" className="h-full w-full shrink-0 object-cover" />
        ))}
      </div>
      {index > 0 && (
        <button aria-label="Previous image" onClick={(e) => go(e, -1)} className={`${arrowBtn} left-2`}>
          <ChevronLeft className="h-4 w-4" />
        </button>
      )}
      {index < last && (
        <button aria-label="Next image" onClick={(e) => go(e, 1)} className={`${arrowBtn} right-2`}>
          <ChevronRight className="h-4 w-4" />
        </button>
      )}
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
        {images.map((_, i) => (
          <span key={i} className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${i === index ? 'bg-white' : 'bg-white/60'}`} />
        ))}
      </div>
    </div>
  )
}
