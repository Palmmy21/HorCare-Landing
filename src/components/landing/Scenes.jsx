import { useLanguage } from '../../i18n/useLanguage.js'
import { TOWERS } from './places.js'

const MARK = { slip: 'M-5-1.5h10M-5 2h6', late: 'M0-6V1.5M0 5.4v.1' }

/** The late / slip symbol, drawn over a dark window. */
function Mark({ status, x, y, r }) {
  if (!MARK[status]) return null
  return (
    <g className="unit-mark" transform={`translate(${x} ${y}) scale(${r / 12})`}>
      <circle r="12" />
      <path d={MARK[status]} />
    </g>
  )
}

const ROOFS = ['#2f86c8', '#2c9a66', '#1f5688', '#4fb87a']

function HouseArt({ status, i }) {
  return (
    <svg viewBox="0 0 128 108" aria-hidden="true">
      {i % 3 === 1 && <path d="M114 108V84m0 6c-10 0-11-10-9-17 2-8 7-10 9-14 3 4 8 7 9 15 1 9-2 16-9 16z" fill="#2c9a66" stroke="#2c9a66" strokeWidth="2" />}
      <path d="M16 46h88v62H16z" fill="#fff" />
      <path d="M94 46h10v62H94z" fill="#e3eff8" />
      <path d="M9 50 60 14l51 36z" fill={ROOFS[i % 4]} stroke={ROOFS[i % 4]} strokeWidth="9" strokeLinejoin="round" />
      <rect className="unit-light" x="24" y="62" width="40" height="33" rx="4" />
      <path className="unit-bars" d="M44 62v33" />
      <Mark status={status} x={44} y={78.5} r={12} />
      <path d="M72 66h20v42H72z" fill="#ff9f1c" />
      <circle cx="87" cy="88" r="2" fill="#8a4b00" />
    </svg>
  )
}

const AWNING = ['#2f86c8', '#ff9f1c', '#2c9a66', '#e4572e']

function StallArt({ status, i }) {
  const color = status === 'empty' ? '#a9c4d9' : AWNING[(i + Math.floor(i / 6)) % 4]
  return (
    <svg viewBox="0 0 84 88" aria-hidden="true">
      <path d="M9 20v68M75 20v68" stroke="#2b5a86" strokeWidth="4" />
      <rect className="unit-light" x="11" y="22" width="62" height="42" />
      {status === 'paid' && (
        <>
          <path d="M42 28v7" stroke="#2b5a86" strokeWidth="2" />
          <circle cx="42" cy="40" r="6" fill="#fff" />
        </>
      )}
      <Mark status={status} x={42} y={46} r={12} />
      <path d="M5 62h74v26H5z" fill={status === 'empty' ? '#dce8f1' : '#f0c58c'} />
      <path d="M5 62h74v5H5z" fill={status === 'empty' ? '#c5d8e6' : '#d79f58'} />
      {status !== 'empty' &&
        (i % 3 === 0 ? (
          <path d="M14 62a6 6 0 0 1 12 0zM58 62a6 6 0 0 1 12 0zM20 62a6 6 0 0 1 12 0z" fill="#e4572e" />
        ) : i % 3 === 1 ? (
          <path d="M14 52h9v10h-9zM61 50h9v12h-9z" fill="#2f86c8" />
        ) : (
          <path d="M13 62c0-7 4-10 7-10s7 3 7 10zM57 62c0-7 4-10 7-10s7 3 7 10z" fill="#2c9a66" />
        ))}
      {Array.from({ length: 5 }, (_, k) => (
        <path key={k} d={`M${2 + k * 16} 4h16v20a8 7 0 0 1-16 0z`} fill={k % 2 ? '#fff' : color} />
      ))}
    </svg>
  )
}

const THATCH = ['#1f5688', '#2c9a66', '#2f86c8']

function VillaArt({ status, i }) {
  return (
    <svg viewBox="0 0 160 126" aria-hidden="true">
      {i % 2 === 0 && (
        <g>
          <path d="M144 118c2-26 0-42-4-58" fill="none" stroke="#b98146" strokeWidth="5" />
          <path d="M140 60c-10-10-20-8-26 0 9-2 17-2 26 0zc-6-14-15-18-22-16 9 4 15 8 22 16zc2-14 10-18 17-15-7 3-12 8-17 15zc9-8 17-4 19 4-6-4-12-5-19-4z" fill="#1f7d50" />
        </g>
      )}
      <path d="M72 10 128 108H16z" fill={THATCH[i % 3]} stroke={THATCH[i % 3]} strokeWidth="10" strokeLinejoin="round" />
      <path className="unit-light" d="M72 38 111 108H33z" />
      <path className="unit-bars" d="M72 38v70M50 77h44" />
      <Mark status={status} x={72} y={86} r={14} />
      <path d="M6 108h132v9H6z" fill="#d79f58" />
      <path d="M22 117v9M72 117v9M122 117v9" stroke="#b98146" strokeWidth="6" />
    </svg>
  )
}

const ART = { house: HouseArt, market: StallArt, resort: VillaArt }

function Unit({ place, unit, i, selected, onSelect, children }) {
  const { t } = useLanguage()
  return (
    <button
      type="button"
      className={`unit is-${unit.status}`}
      aria-pressed={selected === unit.no}
      aria-label={`${t(place.unit)} ${unit.label || unit.no} ${t(place.labels[unit.status])}`}
      style={{ '--i': (i * 5) % 17 }}
      onClick={() => onSelect(unit.no)}
    >
      {children}
      {unit.status === 'empty' && <em>{t('ว่าง')}</em>}
      <span className="unit-no">{unit.label || unit.no}</span>
    </button>
  )
}

/** Three towers. Only the owner's own rooms are lit and numbered. */
function Towers({ place, units, selected, onSelect }) {
  const { t } = useLanguage()
  return (
    <div className="towers">
      {TOWERS.map((tower) => (
        <div className="tower" key={tower.key}>
          <b>{t(tower.name)}</b>
          {Array.from({ length: tower.floors }, (_, f) => tower.floors - f).map((floor) => (
            <div className="tower-floor" key={floor}>
              {[1, 2, 3].map((col) => {
                const i = units.findIndex((u) => u.tower === tower.key && u.floor === floor && u.col === col)
                if (i < 0) return <span className="tower-other" key={col} />
                return (
                  <Unit key={col} place={place} unit={units[i]} i={i} selected={selected} onSelect={onSelect}>
                    <svg viewBox="0 0 44 34" aria-hidden="true">
                      <rect className="unit-light" x="1.5" y="1.5" width="41" height="31" rx="4" />
                      <path className="unit-bars" d="M22 2v30" />
                      <Mark status={units[i].status} x={22} y={17} r={11} />
                    </svg>
                  </Unit>
                )
              })}
            </div>
          ))}
          <span className="tower-door" />
        </div>
      ))}
    </div>
  )
}

/** Clickable picture of a sample condo portfolio, lane of houses, market or resort. */
export function Scene({ place, units, selected, onSelect }) {
  const { t } = useLanguage()
  const Art = ART[place.key]
  const taken = units.filter((u) => u.status !== 'empty').length
  const paid = units.filter((u) => u.status === 'paid').length
  return (
    <div className={'scene is-' + place.key} role="group" aria-label={t(place.hint)}>
      <p className="scene-sign">
        <b>{t(place.name)}</b>
        <span>
          {t('จ่ายแล้ว')} {paid}/{taken} {t(place.count)}
        </span>
      </p>
      {place.key === 'condo' ? (
        <Towers place={place} units={units} selected={selected} onSelect={onSelect} />
      ) : (
        <div className="scene-units">
          {units.map((unit, i) => (
            <Unit key={unit.no} place={place} unit={unit} i={i} selected={selected} onSelect={onSelect}>
              <Art status={unit.status} i={i} />
            </Unit>
          ))}
        </div>
      )}
    </div>
  )
}
