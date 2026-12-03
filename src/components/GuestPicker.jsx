import { MinusIcon, PlusIcon } from './Icons'

const rows = [
  { key: 'adults', title: 'Adults', sub: 'Ages 13 or above' },
  { key: 'children', title: 'Children', sub: 'Ages 2–12' },
  { key: 'infants', title: 'Infants', sub: 'Under 2' },
  { key: 'pets', title: 'Pets', sub: 'Bringing a service animal?' },
]

const btn =
  'flex h-8 w-8 items-center justify-center rounded-full border border-gray-400 text-gray-700 transition-colors duration-150 hover:border-gray-900 hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-gray-400 disabled:hover:text-gray-700'

export default function GuestPicker({ counts, onChange }) {
  return (
    <div className="absolute right-0 top-full z-50 mt-3 w-80 rounded-3xl bg-white p-6 shadow-2xl ring-1 ring-black/5">
      {rows.map((r, i) => (
        <div key={r.key} className={`flex items-center justify-between py-4 ${i !== rows.length - 1 ? 'border-b border-gray-200' : ''} ${i === 0 ? 'pt-0' : ''} ${i === rows.length - 1 ? 'pb-0' : ''}`}>
          <div>
            <p className="text-sm font-semibold">{r.title}</p>
            <p className="text-xs text-gray-500">{r.sub}</p>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" aria-label={`Decrease ${r.title}`} className={btn} disabled={counts[r.key] === 0} onClick={() => onChange(r.key, -1)}>
              <MinusIcon className="h-3.5 w-3.5" />
            </button>
            <span className="w-4 text-center text-sm font-medium">{counts[r.key]}</span>
            <button type="button" aria-label={`Increase ${r.title}`} className={btn} onClick={() => onChange(r.key, 1)}>
              <PlusIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
