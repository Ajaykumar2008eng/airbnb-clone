import { useState } from 'react'
import SearchBar from './SearchBar'
import ProfileMenu from './ProfileMenu'
import { GlobeIcon, SearchIcon } from './Icons'

const tabs = ['Stays', 'Experiences']

export default function Header() {
  const [tab, setTab] = useState('Stays')

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
      {/* Mobile */}
      <div className="px-4 py-3 md:hidden">
        <button className="flex w-full items-center gap-3 rounded-full border border-gray-200 px-4 py-3 shadow-md transition-shadow duration-200 hover:shadow-lg">
          <SearchIcon className="h-5 w-5" />
          <span className="text-left">
            <span className="block text-sm font-semibold">Where to?</span>
            <span className="block text-xs text-gray-500">Anywhere · Any week · Add guests</span>
          </span>
        </button>
      </div>

      {/* Desktop */}
      <div className="hidden md:block">
        <div className="flex items-center justify-between px-6 py-4 lg:px-10">
          <a href="/" className="flex-1 text-2xl font-bold tracking-tight text-[#ff385c]">airbnb</a>
          <nav className="flex gap-6">
            {tabs.map((t) => (
              <button key={t} onClick={() => setTab(t)}
                className={`border-b-2 pb-2 pt-1 text-sm transition-colors duration-200 ${tab === t ? 'border-gray-900 font-semibold text-gray-900' : 'border-transparent font-medium text-gray-500 hover:border-gray-300 hover:text-gray-900'}`}>
                {t}
              </button>
            ))}
          </nav>
          <div className="flex flex-1 items-center justify-end gap-2">
            <button className="hidden rounded-full px-4 py-3 text-sm font-medium transition-colors duration-200 hover:bg-gray-100 lg:block">Airbnb your home</button>
            <button aria-label="Language" className="rounded-full p-3 transition-colors duration-200 hover:bg-gray-100">
              <GlobeIcon className="h-4 w-4" />
            </button>
            <ProfileMenu />
          </div>
        </div>
        <SearchBar />
      </div>
    </header>
  )
}
