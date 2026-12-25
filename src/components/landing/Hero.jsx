import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../../i18n/useLanguage.js'
import { Ic, P, HORCARE_URL } from '../shared.jsx'
import { Building } from './Building.jsx'
import { DEMO_URL } from './links.js'
import { ROOMS, STATUS_LABEL } from './rooms.js'

const baht = (n) => '฿' + n.toLocaleString('en-US')

// What the owner can do about each room, and what the bill says once it is done.
const ACTION = {
  late: ['ส่งแจ้งเตือนทาง LINE', 'ส่งเตือนแล้ว กำลังรอผู้เช่าโอน'],
  slip: ['ให้ AI ตรวจสลิป', 'กำลังเทียบยอดและบัญชีผู้รับ'],
}
const NOTE = {
  paid: 'สลิปตรงยอด ลงบัญชีให้แล้ว',
  slip: 'ผู้เช่าส่งสลิปมาแล้วทาง LINE',
  late: 'เลยกำหนดชำระ 3 วัน',
}

function RoomBill({ room, busy, onAct }) {
  const { t } = useLanguage()
  const empty = room.status === 'empty'
  return (
    <div className="bill" aria-live="polite">
      <div className="bill-head">
        <h2>
          {t('ห้องเลขที่')} {room.no}
        </h2>
        <span className={'tag is-' + room.status}>{t(STATUS_LABEL[room.status])}</span>
      </div>
      {empty ? (
        <p className="bill-empty">{t('ยังไม่มีผู้เช่า ลงประกาศห้องว่างจากระบบได้เลย ค่าเช่าเดือนละ')} {baht(room.rent)}</p>
      ) : (
        <>
          <dl>
            <div>
              <dt>{t('ค่าเช่า')}</dt>
              <dd>{baht(room.rent)}</dd>
            </div>
            <div>
              <dt>
                {t('ค่าไฟ')} <small>{room.elec} {t('หน่วย')}</small>
              </dt>
              <dd>{baht(room.elecBaht)}</dd>
            </div>
            <div>
              <dt>
                {t('ค่าน้ำ')} <small>{room.water} {t('หน่วย')}</small>
              </dt>
              <dd>{baht(room.waterBaht)}</dd>
            </div>
            <div className="bill-total">
              <dt>{t('ยอดรวม')}</dt>
              <dd>{baht(room.total)}</dd>
            </div>
          </dl>
          {ACTION[room.status] ? (
            <button type="button" className="button bill-act" disabled={busy} onClick={onAct}>
              {t(ACTION[room.status][busy ? 1 : 0])}
            </button>
          ) : null}
          <p className="bill-note">{t(NOTE[room.status])}</p>
        </>
      )}
    </div>
  )
}

export function Hero() {
  const { t } = useLanguage()
  const [rooms, setRooms] = useState(ROOMS)
  const [selected, setSelected] = useState(307)
  const [busy, setBusy] = useState([])
  const timers = useRef([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const room = rooms.find((r) => r.no === selected)
  const due = rooms.filter((r) => r.status !== 'empty')
  const paid = due.filter((r) => r.status === 'paid')
  const sum = (list) => list.reduce((n, r) => n + r.total, 0)
  const collected = sum(paid)
  const expected = sum(due)

  // Reminding a tenant (or checking a slip) settles the bill a moment later: the window lights up.
  const settle = () => {
    const no = selected
    setBusy((b) => [...b, no])
    timers.current.push(
      setTimeout(() => {
        setRooms((list) => list.map((r) => (r.no === no ? { ...r, status: 'paid' } : r)))
        setBusy((b) => b.filter((x) => x !== no))
      }, 1500),
    )
  }
  // The legend walks through the rooms that share a status.
  const next = (status) => {
    const list = rooms.filter((r) => r.status === status)
    if (!list.length) return
    setSelected(list[(list.findIndex((r) => r.no === selected) + 1) % list.length].no)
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
          <h1>
            <span className="hero-what">{t('ระบบจัดการหอพักและอพาร์ตเมนต์')}</span>{' '}
            <span>{t('เห็นทั้งหอ')}</span> <span>{t('รู้ทุกห้อง')}</span>
          </h1>
          <p>
            {t('จดมิเตอร์ ออกบิลทั้งตึก ส่งเข้า LINE แล้วตรวจสลิปให้ ใครจ่ายแล้ว ใครยังค้าง ดูทีเดียวรู้')}
          </p>
          <div className="actions">
            <a className="button primary" href={DEMO_URL} target="_blank" rel="noreferrer" data-track="book_demo">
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
          {t('หอตัวอย่าง ลองกดที่ห้องไหนก็ได้')}
        </p>
        <Building rooms={rooms} selected={selected} onSelect={setSelected} />

        <div className="hero-panel">
          <div className="month">
            <span>{t('เก็บได้แล้วเดือนนี้')}</span>
            <b>{baht(collected)}</b>
            <span className="month-bar" aria-hidden="true">
              <i style={{ width: (collected / expected) * 100 + '%' }} />
            </span>
            <small>
              {collected === expected ? t('ครบทุกห้องแล้ว') : `${t('จากทั้งหมด')} ${baht(expected)}`}
            </small>
          </div>
          <RoomBill key={room.no} room={room} busy={busy.includes(room.no)} onAct={settle} />
        </div>
      </div>
      <div className="hero-ground">
        <div className="container">
          <div className="legend" role="group" aria-label={t('ดูห้องตามสถานะ')}>
            {Object.entries(STATUS_LABEL).map(([key, label]) => {
              const count = rooms.filter((r) => r.status === key).length
              return (
                <button key={key} type="button" disabled={!count} onClick={() => next(key)}>
                  <i className={'is-' + key} />
                  {t(label)} <b>{count}</b>
                </button>
              )
            })}
          </div>
          <p>{t('หอตัวอย่าง ลองกดที่ห้องไหนก็ได้')}</p>
        </div>
      </div>
    </section>
  )
}
