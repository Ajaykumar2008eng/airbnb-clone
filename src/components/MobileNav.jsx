import { useState } from 'react'
import { HeartIcon, SearchIcon, UserIcon } from './Icons'

const WishIcon = (p) => <HeartIcon fill="none" stroke="currentColor" {...p} />

const navItems = [
  { label: 'Explore', icon: SearchIcon },
  { label: 'Wishlists', icon: WishIcon },
  { label: 'Log in', icon: UserIcon },
]

export default function MobileNav() {
  const [active, setActive] = useState('Explore')
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex justify-around border-t border-gray-200 bg-white py-2 md:hidden">
      {navItems.map(({ label, icon: Icon }) => (
        <button key={label} onClick={() => setActive(label)}
          className={`flex flex-col items-center gap-1 px-4 py-1 text-[11px] font-semibold transition-colors duration-200 ${active === label ? 'text-[#ff385c]' : 'text-gray-500 hover:text-gray-900'}`}>
          <Icon className="h-6 w-6" />
          {label}
        </button>
      ))}
    </nav>
  )
}
