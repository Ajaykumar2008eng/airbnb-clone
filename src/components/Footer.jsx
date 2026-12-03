import footerLinks from '../data/footerLinks'
import { GlobeIcon } from './Icons'

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 pb-24 md:pb-0">
      <div className="grid grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-3 md:px-6 lg:px-10">
        {footerLinks.map((col) => (
          <div key={col.title}>
            <h4 className="mb-4 text-sm font-semibold">{col.title}</h4>
            <ul className="space-y-3">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-gray-700 transition-colors duration-200 hover:underline">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-3 border-t border-gray-200 px-4 py-6 text-sm text-gray-700 md:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div className="flex flex-wrap gap-x-3 gap-y-1">
          <span>© 2026 Airbnb, Inc.</span>
          {['Privacy', 'Terms', 'Sitemap'].map((t) => (
            <a key={t} href="#" className="transition-colors duration-200 hover:underline">· {t}</a>
          ))}
        </div>
        <div className="flex items-center gap-5 font-medium">
          <button className="flex items-center gap-2 transition-colors duration-200 hover:underline">
            <GlobeIcon className="h-4 w-4" /> English (IN)
          </button>
          <button className="transition-colors duration-200 hover:underline">₹ INR</button>
        </div>
      </div>
      <p className="px-4 pb-6 text-xs text-gray-500 md:px-6 lg:px-10">
        This is a practice project built for learning only. It is not affiliated with Airbnb.
      </p>
    </footer>
  )
}
