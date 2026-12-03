const Svg = ({ children, className = 'w-4 h-4', fill = 'none', stroke = 'currentColor', ...p }) => (
  <svg viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" {...p}>
    {children}
  </svg>
)

export const SearchIcon = (p) => <Svg {...p}><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.35-4.35" /></Svg>
export const GlobeIcon = (p) => <Svg {...p}><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20" /></Svg>
export const MenuIcon = (p) => <Svg {...p}><path d="M3 6h18M3 12h18M3 18h18" /></Svg>
export const UserIcon = (p) => <Svg {...p} fill="currentColor" stroke="none"><path d="M12 12a5 5 0 100-10 5 5 0 000 10zm0 2c-4.4 0-8 2.2-8 5v3h16v-3c0-2.8-3.6-5-8-5z" /></Svg>
export const ChevronLeft = (p) => <Svg {...p}><path d="M15 18l-6-6 6-6" /></Svg>
export const ChevronRight = (p) => <Svg {...p}><path d="M9 18l6-6-6-6" /></Svg>
export const StarIcon = (p) => <Svg {...p} fill="currentColor" stroke="none"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></Svg>
export const HeartIcon = ({ liked, fill, stroke, ...p }) => (
  <Svg {...p} fill={fill ?? (liked ? '#ff385c' : 'rgba(0,0,0,0.5)')} stroke={stroke ?? 'white'}>
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </Svg>
)
export const FilterIcon = (p) => <Svg {...p}><path d="M4 6h6M18 6h2M4 12h2M14 12h6M4 18h10M20 18h0" /><circle cx="14" cy="6" r="2" /><circle cx="10" cy="12" r="2" /><circle cx="17" cy="18" r="2" /></Svg>
export const MinusIcon = (p) => <Svg {...p}><path d="M5 12h14" /></Svg>
export const PlusIcon = (p) => <Svg {...p}><path d="M12 5v14M5 12h14" /></Svg>
