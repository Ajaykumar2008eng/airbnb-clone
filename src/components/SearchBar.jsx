import { useEffect, useRef, useState } from 'react'
import GuestPicker from './GuestPicker'
import { SearchIcon } from './Icons'

export default function SearchBar() {
  const [active, setActive] = useState(null) // 'where' | 'in' | 'out' | 'who' | null
  const [counts, setCounts] = useState({ adults: 0, children: 0, infants: 0, pets: 0 })
  const ref = useRef(null)

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setActive(null)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const change = (key, delta) =>
    setCounts((c) => ({ ...c, [key]: Math.max(0, c[key] + delta) }))

  const guests = counts.adults + counts.children
  const parts = []
  if (guests > 0) parts.push(`${guests} guest${guests > 1 ? 's' : ''}`)
  if (counts.infants > 0) parts.push(`${counts.infants} infant${counts.infants > 1 ? 's' : ''}`)
  if (counts.pets > 0) parts.push(`${counts.pets} pet${counts.pets > 1 ? 's' : ''}`)
  const whoLabel = parts.length ? parts.join(', ') : 'Add guests'

  const seg = (id) =>
    `rounded-full px-6 py-3 text-left transition-all duration-200 ${
      active === id ? 'bg-white shadow-lg' : active ? 'hover:bg-gray-300' : 'hover:bg-gray-100'
    }`

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-3xl px-4 pb-4">
      <div className={`flex items-center rounded-full border border-gray-200 transition-all duration-200 ${active ? 'bg-gray-200' : 'bg-white shadow-md hover:shadow-lg'}`}>
        <div className={`${seg('where')} flex-[1.4] cursor-pointer`} onClick={() => setActive('where')}>
          <label htmlFor="where" className="block text-xs font-semibold">Where</label>
          <input id="where" type="text" placeholder="Search destinations" onFocus={() => setActive('where')}
            className="w-full bg-transparent text-sm text-gray-600 placeholder-gray-500 outline-none" />
        </div>
        <button type="button" className={`${seg('in')} flex-1`} onClick={() => setActive('in')}>
          <span className="block text-xs font-semibold">Check in</span>
          <span className="block text-sm text-gray-500">Add dates</span>
        </button>
        <button type="button" className={`${seg('out')} flex-1`} onClick={() => setActive('out')}>
          <span className="block text-xs font-semibold">Check out</span>
          <span className="block text-sm text-gray-500">Add dates</span>
        </button>
        <div className={`${seg('who')} flex flex-[1.3] cursor-pointer items-center justify-between !py-2 !pr-2`} onClick={() => setActive('who')}>
          <div className="min-w-0">
            <span className="block text-xs font-semibold">Who</span>
            <span className={`block truncate text-sm ${parts.length ? 'font-medium text-gray-900' : 'text-gray-500'}`}>{whoLabel}</span>
          </div>
          <button type="button" aria-label="Search"
            className="ml-2 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#ff385c] text-white transition-colors duration-200 hover:bg-[#e31c5f]">
            <SearchIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
      {active === 'who' && (
        <div className="absolute right-4 top-full">
          <GuestPicker counts={counts} onChange={change} />
        </div>
      )}
    </div>
  )
}
