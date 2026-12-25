/* Covers for the articles: four flat illustrations of things an owner handles every month. */
const covers = [
  // the building
  <g key="building">
    <rect width="380" height="210" fill="#a8dafa" />
    <path d="M70 210V92l108-62q12-7 24 0l108 62v118z" fill="#fff" />
    <path d="M58 100 178 28q12-7 24 0l120 72" fill="none" stroke="#2c9a66" strokeWidth="14" strokeLinecap="round" />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
      <rect key={k} x={98 + (k % 4) * 49} y={104 + Math.floor(k / 4) * 52} width="36" height="34" rx="3" fill={k === 5 ? '#173c63' : '#ffd36e'} />
    ))}
  </g>,
  // the bill
  <g key="bill">
    <rect width="380" height="210" fill="#1f7a4f" />
    <path d="M112 34h156v190H112z" fill="#fff" transform="rotate(-5 190 130)" />
    <g transform="rotate(-5 190 130)" fill="#c9dceb">
      <rect x="132" y="56" width="66" height="13" rx="3" fill="#173c63" />
      <rect x="132" y="88" width="78" height="8" rx="4" />
      <rect x="222" y="88" width="28" height="8" rx="4" />
      <rect x="132" y="108" width="58" height="8" rx="4" />
      <rect x="222" y="108" width="28" height="8" rx="4" />
      <rect x="132" y="136" width="116" height="26" rx="5" fill="#ffab32" />
    </g>
    <path d="M250 112h76a14 14 0 0 1 14 14v32a14 14 0 0 1-14 14h-50l-20 17v-17h-6a14 14 0 0 1-14-14v-32a14 14 0 0 1 14-14z" fill="#5fd08f" />
    <path d="m268 142 13 13 26-27" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
  </g>,
  // the meter
  <g key="meter">
    <rect width="380" height="210" fill="#ffc061" />
    <path d="M190 0v40" stroke="#173c63" strokeWidth="16" />
    <circle cx="190" cy="122" r="82" fill="#173c63" />
    <circle cx="190" cy="122" r="68" fill="#fff" />
    {[1, 4, 8, 2].map((n, k) => (
      <g key={k}>
        <rect x={137 + k * 27} y="92" width="24" height="34" rx="3" fill={k === 3 ? '#e4572e' : '#173c63'} />
        <text x={149 + k * 27} y="116" textAnchor="middle" fill="#fff" fontSize="21" fontWeight="700" fontFamily="LINE Seed Sans TH, sans-serif">
          {n}
        </text>
      </g>
    ))}
    <path d="M148 152h84" stroke="#c9dceb" strokeWidth="8" strokeLinecap="round" />
    <path d="M148 152h50" stroke="#2f93d8" strokeWidth="8" strokeLinecap="round" />
  </g>,
  // the key
  <g key="key">
    <rect width="380" height="210" fill="#2f86c8" />
    <path d="M205 86h118v22h-14v20h-22v-20h-14v14h-20v-14h-48z" fill="#ffd36e" />
    <circle cx="166" cy="97" r="50" fill="#ffd36e" />
    <circle cx="154" cy="97" r="17" fill="#2f86c8" />
    <path d="M140 97c-30 6-46 30-48 58" fill="none" stroke="#fff" strokeWidth="5" />
    <path d="M62 150l30-12 34 14-10 50-50-4z" fill="#fff" />
    <text x="93" y="182" textAnchor="middle" fill="#173c63" fontSize="20" fontWeight="700" fontFamily="LINE Seed Sans TH, sans-serif" transform="rotate(4 93 182)">
      304
    </text>
  </g>,
]

export function JournalArt({ index }) {
  return (
    <svg className="journal-art" viewBox="0 0 380 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {covers[index % covers.length]}
    </svg>
  )
}
