import { useLanguage } from '../../i18n/useLanguage.js'
import { STATUS_LABEL } from './rooms.js'

const MARK = { slip: 'M7 10.5h10M7 14h6', late: 'M12 6v7.5M12 17.4v.1' }

function Lobby() {
  return (
    <svg className="bld-lobby" viewBox="0 0 520 96" aria-hidden="true">
      <rect width="520" height="96" fill="#dcecf7" />
      <rect width="520" height="7" fill="#b9d5e8" />
      {/* laundry */}
      <rect x="22" y="22" width="150" height="74" rx="4" fill="#2b5a86" />
      {[34, 80, 126].map((x) => (
        <g key={x}>
          <rect x={x} y="42" width="36" height="54" rx="4" fill="#f7fbfe" />
          <circle cx={x + 18} cy="70" r="12" fill="#9fd2f3" />
          <path d={`M${x + 7} 73q5.5-5 11 0t11 0a11.5 11.5 0 0 1-22 0z`} fill="#4ba6e0" />
          <rect x={x + 5} y="47" width="14" height="4" rx="2" fill="#c3d8e8" />
          <circle cx={x + 29} cy="49" r="2.5" fill="#ffab32" />
        </g>
      ))}
      {/* the orange door from the HorCare mark */}
      <path d="M218 96V44l42-26 42 26v52z" fill="#fff" />
      <rect x="236" y="42" width="48" height="54" rx="5" fill="#ff9f1c" />
      <rect x="236" y="42" width="24" height="54" rx="5" fill="#ffb23f" />
      <circle cx="277" cy="70" r="3" fill="#8a4b00" />
      {/* office window */}
      <rect x="348" y="24" width="150" height="50" rx="4" fill="#2b5a86" />
      <rect x="354" y="30" width="138" height="38" rx="2" fill="#ffe19a" />
      <path d="M423 30v38" stroke="#2b5a86" strokeWidth="5" />
      <circle cx="388" cy="50" r="7" fill="#7a4a21" />
      <path d="M373 68c1-9 7-12 15-12s14 3 15 12z" fill="#23895b" />
      <path d="M452 68V54h22v14zM463 54V42M463 46c-6 0-8-4-8-8 6 0 8 4 8 8zM463 44c5 0 7-3 7-7-5 0-7 3-7 7z" fill="#2c9a66" stroke="#2c9a66" />
      <rect x="340" y="76" width="166" height="20" fill="#c5dcec" />
    </svg>
  )
}

/** A clickable elevation of the dormitory. Lit window = paid. */
export function Building({ rooms, selected, onSelect }) {
  const { t } = useLanguage()
  const occupied = rooms.filter((r) => r.status !== 'empty').length
  const paid = rooms.filter((r) => r.status === 'paid').length
  return (
    <div className="bld" role="group" aria-label={t('ผังห้องของหอพักตัวอย่าง กดเพื่อดูบิลของห้อง')}>
      <div className="bld-roof">
        <svg viewBox="0 0 560 118" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="bld-roof" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#4fb87a" />
              <stop offset="1" stopColor="#2f93d8" />
            </linearGradient>
          </defs>
          <path d="M26 118c-20 0-26-16-10-27L254 9c16-10 36-10 52 0l238 82c16 11 10 27-10 27z" fill="url(#bld-roof)" />
        </svg>
        <p>
          <b>{t('หอพักบ้านสุขใจ')}</b>
          <span>
            {t('จ่ายแล้ว')} {paid}/{occupied} {t('ห้อง')}
          </span>
        </p>
      </div>
      <div className="bld-body">
        {[5, 4, 3, 2].map((floor) => (
          <div className="bld-floor" key={floor}>
            {rooms
              .filter((r) => r.floor === floor)
              .map((r, i) => (
                <button
                  key={r.no}
                  type="button"
                  className={`bld-room is-${r.status} v${(r.no * 7 + floor * 3) % 5}`}
                  aria-pressed={selected === r.no}
                  aria-label={`${t('ห้องเลขที่')} ${r.no} ${t(STATUS_LABEL[r.status])}`}
                  style={{ '--i': (5 - floor) * 3 + ((i * 5) % 8) }}
                  onClick={() => onSelect(r.no)}
                >
                  <span className="bld-window">
                    {MARK[r.status] && (
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="12" r="12" />
                        <path d={MARK[r.status]} />
                      </svg>
                    )}
                    {r.status === 'empty' && <em>{t('ว่าง')}</em>}
                  </span>
                  <span className="bld-no">{r.no}</span>
                </button>
              ))}
          </div>
        ))}
        <Lobby />
      </div>
    </div>
  )
}

/** The neighbourhood at night with every light on; closes the page. */
export function NightStreet() {
  const blocks = [
    [0, 150, 130, '#1c4a77'],
    [150, 210, 190, '#235785'],
    [380, 130, 150, '#1c4a77'],
    [530, 240, 230, '#2a6293'],
    [790, 160, 140, '#1c4a77'],
    [970, 200, 200, '#235785'],
    [1190, 130, 120, '#1c4a77'],
    [1340, 100, 170, '#235785'],
  ]
  return (
    <svg className="night-street" viewBox="0 0 1440 280" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {blocks.map(([x, w, h, fill], b) => {
        const cols = Math.floor((w - 20) / 32)
        const rows = Math.floor((h - 46) / 38)
        const gap = (w - cols * 18) / (cols + 1)
        const top = 262 - h
        return (
          <g key={x}>
            <path d={`M${x} 262V${top + 8}l${w / 2 - 10}-${w * 0.16}q10-6 20 0l${w / 2 - 10} ${w * 0.16}V262z`} fill={fill} />
            {Array.from({ length: rows * cols }, (_, k) => {
              const off = (k * 7 + b * 3) % 11 === 0
              return (
                <rect
                  key={k}
                  x={(x + gap + (k % cols) * (18 + gap)).toFixed(1)}
                  y={top + 26 + Math.floor(k / cols) * 38}
                  width="18"
                  height="22"
                  rx="2"
                  fill={off ? '#123557' : '#ffd36e'}
                />
              )
            })}
            <rect x={x + w / 2 - 9} y="236" width="18" height="26" rx="2" fill="#ff9f1c" />
          </g>
        )
      })}
      <rect y="262" width="1440" height="18" fill="#17683f" />
    </svg>
  )
}
