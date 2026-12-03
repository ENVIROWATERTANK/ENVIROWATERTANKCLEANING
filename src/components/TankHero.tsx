export default function TankHero() {
  return (<svg viewBox="0 0 240 280" role="img" aria-label="Water tank filling with clean water" className="mx-auto w-full max-w-xs">
    <defs><clipPath id="t"><rect x="40" y="50" width="160" height="200" rx="18" /></clipPath></defs>
    <rect x="40" y="50" width="160" height="200" rx="18" fill="#0F3558" />
    <g clipPath="url(#t)"><g className="water"><rect x="30" y="80" width="180" height="200" fill="#1F9D63" opacity=".9" /><path d="M30 80 q30-14 60 0 t60 0 t60 0 v8 h-180z" fill="#E7F6EE" opacity=".6" /></g></g>
    <rect x="40" y="50" width="160" height="200" rx="18" fill="none" stroke="#E7F6EE" strokeWidth="5" />
    <rect x="95" y="36" width="50" height="14" rx="4" fill="#E7F6EE" /><rect x="60" y="250" width="14" height="22" fill="#E7F6EE" /><rect x="166" y="250" width="14" height="22" fill="#E7F6EE" />
  </svg>);
}
