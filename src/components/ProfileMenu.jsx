import { useEffect, useRef, useState } from 'react'
import { MenuIcon, UserIcon } from './Icons'

const items = [
  { label: 'Sign up', bold: true },
  { label: 'Log in' },
  { divider: true },
  { label: 'Gift cards' },
  { label: 'Airbnb your home' },
  { label: 'Host an experience' },
  { label: 'Help Centre' },
]

export default function ProfileMenu() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex items-center gap-3 rounded-full border border-gray-300 py-2 pl-3 pr-2 transition-shadow duration-200 hover:shadow-md"
      >
        <MenuIcon className="h-4 w-4" />
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-500 text-white">
          <UserIcon className="h-5 w-5" />
        </span>
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-60 overflow-hidden rounded-xl bg-white py-2 shadow-xl ring-1 ring-black/5">
          {items.map((item, i) =>
            item.divider ? (
              <hr key={i} className="my-2 border-gray-200" />
            ) : (
              <button
                key={item.label}
                onClick={() => setOpen(false)}
                className={`block w-full px-4 py-3 text-left text-sm transition-colors duration-150 hover:bg-gray-100 ${item.bold ? 'font-semibold' : 'font-medium'}`}
              >
                {item.label}
              </button>
            )
          )}
        </div>
      )}
    </div>
  )
}
