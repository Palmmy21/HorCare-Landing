import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { useLanguage } from '../../i18n/useLanguage.js'
import { Ic, P, HORCARE_URL } from '../shared.jsx'
import { Building } from './Building.jsx'
import { demoUrl } from './links.js'
import { PLACES } from './places.js'
import { Scene } from './Scenes.jsx'

const baht = (n) => '฿' + n.toLocaleString('en-US')
const SLIP = ['ให้ AI ตรวจสลิป', 'กำลังเทียบยอดและบัญชีผู้รับ']

const noSubscribe = () => () => {}
const linkedPlace = () => {
  const wanted = new URLSearchParams(window.location.search).get('for')
  return PLACES.some((p) => p.key === wanted) ? wanted : null
}

function UnitBill({ place, unit, busy, onAct }) {
  const { t } = useLanguage()
  const action = { late: place.action, slip: SLIP }[unit.status]
  return (
    <div className="bill" aria-live="polite">
      <div className="bill-head">
        <h2>
          {t(place.unit)} {unit.label || unit.no}
        </h2>
        <span className={'tag is-' + unit.status}>{t(place.labels[unit.status])}</span>
      </div>
      {unit.status === 'empty' ? (
        <p className="bill-empty">
          {t(place.vacant)} {baht(unit.price)}
        </p>
      ) : (
        <>
          <dl>
            {unit.lines.map(([label, detail, value]) => (
              <div key={label}>
                <dt>
                  {t(label)}{' '}
                  {detail && (
                    <small>
                      {detail[0]} {t(detail[1])}
                    </small>
                  )}
                </dt>
                <dd>{Array.isArray(value) ? `${value[0]} ${t(value[1])}` : t(value)}</dd>
              </div>
            ))}
            <div className="bill-total">
              <dt>{t('ยอดรวม')}</dt>
              <dd>{baht(unit.total)}</dd>
            </div>
          </dl>
          {action && (
            <button type="button" className="button bill-act" disabled={busy} onClick={onAct}>
              {t(action[busy ? 1 : 0])}
            </button>
          )}
          <p className="bill-note">{t(place.notes[unit.status])}</p>
        </>
      )}
    </div>
  )
}

export function Hero() {
  const { t } = useLanguage()
  // Ads and chat links can open on one property type: /?for=market
  const linked = useSyncExternalStore(noSubscribe, linkedPlace, () => null)
  const [chosen, setChosen] = useState(null)
  const key = chosen || linked || 'dorm'
  const [units, setUnits] = useState(() => Object.fromEntries(PLACES.map((p) => [p.key, p.units])))
  const [picked, setPicked] = useState(() => Object.fromEntries(PLACES.map((p) => [p.key, p.start])))
  const [busy, setBusy] = useState([])
  const timers = useRef([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const place = PLACES.find((p) => p.key === key)
  const list = units[key]
  const selected = picked[key]
  const unit = list.find((u) => u.no === selected)
  const select = (no) => setPicked((all) => ({ ...all, [key]: no }))
  const sum = (items) => items.reduce((n, u) => n + u.total, 0)
  const collected = sum(list.filter((u) => u.status === 'paid'))
  const expected = sum(list.filter((u) => u.status !== 'empty'))

  // Acting on a bill settles it a moment later: the light comes on.
  const settle = () => {
    const id = key + selected
    setBusy((b) => [...b, id])
    timers.current.push(
      setTimeout(() => {
        setUnits((all) => ({
          ...all,
          [key]: all[key].map((u) => (u.no === selected ? { ...u, status: 'paid' } : u)),
        }))
        setBusy((b) => b.filter((x) => x !== id))
      }, 1500),
    )
  }
  // The legend walks through the units that share a status.
  const next = (status) => {
    const same = list.filter((u) => u.status === status)
    if (!same.length) return
    select(same[(same.findIndex((u) => u.no === selected) + 1) % same.length].no)
  }

  return (
    <section className="hero" id="properties">
      <svg className="hero-sky" viewBox="0 0 1440 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path
          fill="#a9d8f5"
          transform="translate(0 64)"
          d="M0 700V520h70v-46h84v70h52V438h96v96h60v-60h70v84h84V462h66v92h90v-70h54v-44h72v90h88V470h80v66h72v-96h84v58h70v-34h92v70h54v-46h108v212z"
        />
      </svg>
      {['a', 'b', 'c'].map((x) => (
        <svg key={x} className={'cloud cloud-' + x} viewBox="0 0 194 80" fill="#fff" aria-hidden="true">
          <path d="M24 80a24 24 0 0 1 0-48q5 0 9 2a44 44 0 0 1 82-9 32 32 0 0 1 46 21 17 17 0 0 1 9 34z" />
        </svg>
      ))}
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="switch hero-switch" role="group" aria-label={t('เลือกแบบที่คุณดูแล')}>
            {PLACES.map((p) => (
              <button key={p.key} type="button" aria-pressed={p.key === key} onClick={() => setChosen(p.key)}>
                {t(p.tab)}
              </button>
            ))}
          </div>
          <h1>
            <span className="hero-what">{t(place.what)}</span>{' '}
            <span>{t(place.title[0])}</span> <span>{t(place.title[1])}</span>
          </h1>
          <p>{t(place.lead)}</p>
          <div className="actions">
            <a className="button primary" href={demoUrl(place.tab)} target="_blank" rel="noreferrer" data-track="book_demo">
              {t('จองเดโมฟรีกับทีม')}
            </a>
            <a className="button on-sky" href={HORCARE_URL} data-track="start_free">
              {t('เริ่มใช้งานฟรี')}
            </a>
          </div>
          <ul className="hero-fine">
            {['ฟรีสูงสุด 250 ห้อง', 'ไม่ต้องผูกบัตรเครดิต', 'ย้ายจาก Excel ได้'].map((x) => (
              <li key={x}>
                <Ic d={P.check} size={16} />
                {t(x)}
              </li>
            ))}
          </ul>
        </div>

        <p className="hero-hint" aria-hidden="true">
          {t(place.hint)}
        </p>
        {key === 'dorm' ? (
          <Building rooms={list} selected={selected} onSelect={select} />
        ) : (
          <Scene key={key} place={place} units={list} selected={selected} onSelect={select} />
        )}

        <div className="hero-panel">
          <div className="month">
            <span>{t(place.period)}</span>
            <b>{baht(collected)}</b>
            <span className="month-bar" aria-hidden="true">
              <i style={{ width: (collected / expected) * 100 + '%' }} />
            </span>
            <small>
              {collected === expected ? t('เก็บครบแล้ว') : `${t('จากทั้งหมด')} ${baht(expected)}`}
            </small>
          </div>
          <UnitBill key={key + selected} place={place} unit={unit} busy={busy.includes(key + selected)} onAct={settle} />
        </div>
      </div>
      <div className="hero-ground">
        <div className="container">
          <div className="legend" role="group" aria-label={t('ดูตามสถานะ')}>
            {Object.entries(place.labels).map(([status, label]) => {
              const count = list.filter((u) => u.status === status).length
              return (
                <button key={status} type="button" disabled={!count} onClick={() => next(status)}>
                  <i className={'is-' + status} />
                  {t(label)} <b>{count}</b>
                </button>
              )
            })}
          </div>
          <p>{t(place.hint)}</p>
        </div>
      </div>
    </section>
  )
}
