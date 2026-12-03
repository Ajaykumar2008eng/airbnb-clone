import { useRef } from 'react'
import categories from '../data/categories'
import { ChevronLeft, ChevronRight, FilterIcon } from './Icons'

const arrow =
  'hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-300 bg-white shadow-sm transition-all duration-200 hover:scale-105 hover:shadow-md md:flex'

export default function CategoryBar({ selected, onSelect }) {
  const scroller = useRef(null)
  const scroll = (dir) => scroller.current?.scrollBy({ left: dir * 400, behavior: 'smooth' })

  return (
    <div className="flex items-center gap-3 px-4 pt-6 md:px-6 lg:px-10">
      <button aria-label="Scroll left" className={arrow} onClick={() => scroll(-1)}>
        <ChevronLeft className="h-4 w-4" />
      </button>
      <div ref={scroller} className="flex min-w-0 flex-1 gap-8 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {categories.map((c) => {
          const sel = selected === c.id
          return (
            <button key={c.id} onClick={() => onSelect(sel ? null : c.id)}
              className={`group flex shrink-0 flex-col items-center gap-2 border-b-2 pb-3 pt-1 text-xs font-semibold transition-colors duration-200 ${sel ? 'border-gray-900 text-gray-900' : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-900'}`}>
              <span className={`text-2xl transition-all duration-200 ${sel ? '' : 'opacity-60 grayscale group-hover:opacity-100 group-hover:grayscale-0'}`}>{c.icon}</span>
              <span className="whitespace-nowrap">{c.label}</span>
            </button>
          )
        })}
      </div>
      <button aria-label="Scroll right" className={arrow} onClick={() => scroll(1)}>
        <ChevronRight className="h-4 w-4" />
      </button>
      <button className="flex shrink-0 items-center gap-2 rounded-xl border border-gray-300 px-4 py-3 text-xs font-semibold transition-colors duration-200 hover:border-gray-900 hover:bg-gray-50">
        <FilterIcon className="h-4 w-4" />
        <span className="hidden sm:inline">Filters</span>
      </button>
    </div>
  )
}
