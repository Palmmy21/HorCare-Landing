import { useState } from 'react'
import { Phrases } from '../Phrases.jsx'
import { useLanguage } from '../../i18n/useLanguage.js'
import { Ic, P } from '../shared.jsx'

const OK = P.check

function Row({ children, className = '' }) {
  return <div className={'m-row ' + className}>{children}</div>
}

function Status({ tone = 'green', children }) {
  return <span className={'status is-' + tone}>{children}</span>
}

/* ---------- Billing ---------- */
function BillScreens({ step, t }) {
  if (step === 0)
    return (
      <>
        <h4>{t('จดมิเตอร์ · ธันวาคม 2026')}</h4>
        <div className="m-table">
          <Row className="is-head">
            <span>{t('ห้องเลขที่')}</span>
            <span>{t('ไฟ (ก่อน → ล่าสุด)')}</span>
            <span>{t('น้ำ (ก่อน → ล่าสุด)')}</span>
          </Row>
          <Row className="is-focus">
            <b>A-101</b>
            <span>
              1,482 → <em className="m-input">1,542</em>
            </span>
            <span>
              312 → <em className="m-input">319</em>
            </span>
          </Row>
          <Row>
            <b>A-102</b>
            <span>2,108 → 2,171</span>
            <Status>{t('บันทึกแล้ว')}</Status>
          </Row>
          <Row>
            <b>A-103</b>
            <span>977 → 1,031</span>
            <Status>{t('บันทึกแล้ว')}</Status>
          </Row>
        </div>
      </>
    )
  if (step === 1)
    return (
      <>
        <h4>{t('ใบแจ้งหนี้ห้อง A-101')}</h4>
        <div className="m-invoice">
          <Row>
            <span>{t('ค่าเช่า')}</span>
            <b>฿5,000</b>
          </Row>
          <Row>
            <span>{t('ค่าไฟ 60 หน่วย × ฿8')}</span>
            <b>฿480</b>
          </Row>
          <Row>
            <span>{t('ค่าน้ำ 7 หน่วย × ฿20')}</span>
            <b>฿140</b>
          </Row>
          <Row className="is-total">
            <span>{t('ยอดรวม')}</span>
            <b>฿5,620</b>
          </Row>
          <div className="m-qr">
            <span className="qr" aria-hidden="true" />
            <span>{t('QR PromptPay แนบในบิลอัตโนมัติ')}</span>
          </div>
        </div>
      </>
    )
  if (step === 2)
    return (
      <>
        <h4>{t('ผู้เช่าได้รับบิลใน LINE')}</h4>
        <div className="m-chat">
          <div className="bubble is-in">
            <b>HorCare</b>
            {t('บิลห้อง A-101 เดือนธันวาคม ยอด ฿5,620 ชำระผ่าน QR PromptPay ได้เลย')}
          </div>
          <div className="bubble is-out">
            <span className="slip">{t('สลิป ฿5,620')}</span>
            {t('โอนแล้วค่ะ')}
          </div>
        </div>
      </>
    )
  if (step === 3)
    return (
      <>
        <h4>{t('ตรวจสลิปห้อง A-101')}</h4>
        <div className="m-today">
          <Row>
            <span>{t('ยอดในบิล')}</span>
            <b>฿5,620</b>
          </Row>
          <Row>
            <span>{t('ยอดในสลิป')}</span>
            <b>฿5,620</b>
          </Row>
          <Row>
            <span>{t('บัญชีผู้รับ')}</span>
            <Status>{t('ถูกบัญชี')}</Status>
          </Row>
        </div>
        <Row className="m-result">
          <b>A-101</b>
          <span>{t('สลิปตรงยอด')}</span>
          <Status>{t('ชำระแล้ว')}</Status>
        </Row>
      </>
    )
  return (
    <>
      <h4>{t('ห้องที่ยังไม่จ่าย')}</h4>
      <div className="m-table">
        {[
          ['A-108', 'ค้าง 5 วัน', '5,400'],
          ['A-112', 'ค้าง 3 วัน', '6,260'],
        ].map(([room, late, amount]) => (
          <Row key={room}>
            <b>{room}</b>
            <span>
              {t(late)} · ฿{amount}
            </span>
            <Status tone="sky">{t('ส่งเตือนแล้ว')}</Status>
          </Row>
        ))}
      </div>
    </>
  )
}

/* ---------- Repair ---------- */
function RepairScreens({ step, t }) {
  if (step === 0)
    return (
      <>
        <h4>{t('งานแจ้งซ่อม')}</h4>
        <div className="m-ticket is-new">
          <div>
            <b>{t('#1024 · ห้อง B-204')}</b>
            <span>{t('แอร์มีน้ำหยด · แนบรูป 2 รูป')}</span>
            <small>{t('แจ้งเมื่อ 09:12')}</small>
          </div>
          <Status tone="orange">{t('ใหม่')}</Status>
        </div>
        <div className="m-ticket">
          <div>
            <b>{t('#1021 · ห้อง A-118')}</b>
            <span>{t('ก๊อกน้ำรั่ว')}</span>
          </div>
          <Status tone="sky">{t('กำลังดำเนินการ')}</Status>
        </div>
      </>
    )
  if (step === 1)
    return (
      <>
        <h4>{t('มอบหมายงาน #1024')}</h4>
        <p className="m-label">{t('ผู้รับผิดชอบ')}</p>
        <div className="m-options">
          <span className="is-picked">
            <span className="avatar">ว</span>
            {t('ช่างวิชัย · ซ่อมบำรุง')}
            <Ic d={OK} size={16} />
          </span>
          <span>
            <span className="avatar is-sky">น</span>
            {t('คุณนก · ผู้จัดการอาคาร')}
          </span>
        </div>
        <div className="m-fields">
          <Row>
            <span>{t('กำหนดเสร็จ')}</span>
            <b>{t('วันนี้ 15:00')}</b>
          </Row>
          <Row>
            <span>{t('ความสำคัญ')}</span>
            <Status tone="orange">{t('ด่วน')}</Status>
          </Row>
        </div>
      </>
    )
  return (
    <>
      <h4>{t('ติดตามงาน #1024')}</h4>
      <ol className="m-timeline">
        <li>
          <b>{t('รับเรื่อง')}</b>
          <small>09:12</small>
        </li>
        <li>
          <b>{t('มอบหมายช่างวิชัย')}</b>
          <small>09:20</small>
        </li>
        <li>
          <b>{t('กำลังซ่อม')}</b>
          <small>13:40</small>
        </li>
        <li className="is-done">
          <b>{t('เสร็จแล้ว')}</b>
          <small>14:25</small>
        </li>
      </ol>
      <Row className="m-result">
        <span>{t('ค่าอะไหล่ ฿350')}</span>
        <Status>{t('บันทึกเป็นค่าใช้จ่ายแล้ว')}</Status>
      </Row>
    </>
  )
}

/* ---------- Overview ---------- */
function OverviewScreens({ step, t }) {
  const rooms = [
    ['A-208', 'ค้าง 5 วัน', '5,400'],
    ['B-112', 'ค้าง 3 วัน', '6,260'],
    ['C-305', 'ค้าง 1 วัน', '5,200'],
  ]
  if (step === 0)
    return (
      <>
        <h4>{t('สรุปเช้านี้ · 08:30')}</h4>
        <div className="m-today">
          <Row className="is-focus">
            <span>{t('ค้างชำระ')}</span>
            <b>{t('3 ห้อง · ฿16,860')}</b>
          </Row>
          <Row>
            <span>{t('งานซ่อมที่เปิดอยู่')}</span>
            <b>{t('2 งาน')}</b>
          </Row>
          <Row>
            <span>{t('สัญญาจะหมดใน 30 วัน')}</span>
            <b>{t('1 ห้อง')}</b>
          </Row>
          <Row>
            <span>{t('ห้องว่างพร้อมปล่อยเช่า')}</span>
            <b>{t('4 ห้อง')}</b>
          </Row>
        </div>
      </>
    )
  return (
    <>
      <h4>{step === 1 ? t('ห้องที่ค้างชำระ') : t('ส่งแจ้งเตือนแล้ว 3 ห้อง')}</h4>
      <div className="m-table">
        {rooms.map(([room, late, amount], i) => (
          <Row key={room}>
            <b>{room}</b>
            <span>
              {t(late)} · ฿{amount}
            </span>
            {step === 1 ? (
              <span className="check" aria-hidden="true">
                <Ic d={OK} size={13} />
              </span>
            ) : i === 1 ? (
              <Status>{t('ชำระแล้ว 09:05')}</Status>
            ) : (
              <Status tone="sky">{t('ส่งเตือนแล้ว')}</Status>
            )}
          </Row>
        ))}
      </div>
    </>
  )
}

const scenarios = [
  {
    key: 'bill',
    tab: 'เก็บค่าเช่า',
    Screens: BillScreens,
    steps: [
      ['จดมิเตอร์', 'ถ่ายรูปมิเตอร์ แล้ว AI อ่านเลขให้ หรือกรอกเองเป็นตารางทั้งชั้น', 'บันทึกมิเตอร์', 'AI ใน Pro'],
      ['ออกบิลทั้งตึก', 'ค่าเช่า ค่าน้ำ ค่าไฟ ค่าส่วนกลาง คำนวณครบทุกห้องในคลิกเดียว', 'ส่งบิลให้ผู้เช่า'],
      ['ส่งบิลทาง LINE', 'ผู้เช่าได้บิลพร้อม QR โอนเงิน ไม่ต้องติดตั้งแอปเพิ่ม', 'ตรวจสลิป', 'Pro'],
      ['ตรวจสลิปให้', 'AI เช็กยอดและบัญชีผู้รับ ห้องไหนจ่ายแล้วขึ้นสถานะทันที', 'ดูห้องที่ยังไม่จ่าย', 'Pro'],
      ['ตามคนที่ยังไม่จ่าย', 'แจ้งเตือนอัตโนมัติ คิดค่าปรับล่าช้า และเห็นยอดค้างทุกห้อง', 'ดูอีกครั้ง'],
    ],
  },
  {
    key: 'repair',
    tab: 'แจ้งซ่อม',
    Screens: RepairScreens,
    steps: [
      ['รับเรื่องแจ้งซ่อม', 'ทุกเรื่องเข้ามาเป็นรายการเดียวกัน มีห้อง รูป และเวลาแจ้ง', 'มอบหมายงาน'],
      ['มอบหมายให้คนที่ดูแล', 'เลือกผู้รับผิดชอบและกำหนดเวลา ทุกคนเห็นงานตรงกัน', 'ยืนยันมอบหมาย'],
      ['ติดตามจนงานเสร็จ', 'เห็นสถานะทุกช่วง และบันทึกค่าใช้จ่ายของงานซ่อมไว้ในระบบ', 'ดูอีกครั้ง'],
    ],
  },
  {
    key: 'overview',
    tab: 'ดูภาพรวมตอนเช้า',
    Screens: OverviewScreens,
    steps: [
      ['เปิดดูสรุปของวันนี้', 'ห้องค้างชำระ งานซ่อม สัญญาใกล้หมด และห้องว่าง รวมไว้หน้าเดียว', 'ดูห้องค้างชำระ'],
      ['เลือกห้องที่ต้องตาม', 'เห็นยอดและจำนวนวันที่ค้าง เลือกทั้งหมดได้ในคลิกเดียว', 'ส่งแจ้งเตือนทาง LINE'],
      ['สถานะอัปเดตให้เอง', 'เมื่อผู้เช่าชำระ สถานะเปลี่ยนในรายการทันที', 'ดูอีกครั้ง'],
    ],
  },
]

export function Experience() {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)
  const [step, setStep] = useState(0)
  const scenario = scenarios[active]
  const { Screens } = scenario
  const last = scenario.steps.length - 1
  const choose = (i) => {
    setActive(i)
    setStep(0)
  }
  return (
    <section className="section experience" id="dormitory">
      <div className="container">
        <div className="section-head">
          <h2>
            <Phrases>{t('หนึ่งเดือนในหอ กดผ่านได้เลย')}</Phrases>
          </h2>
          <p className="lead">{t('เลือกงานที่คุณทำทุกเดือน แล้วกดปุ่มในหน้าจอเหมือนใช้งานจริง')}</p>
        </div>

        <div className="switch" role="group" aria-label={t('เลือกงานตัวอย่าง')}>
          {scenarios.map((s, i) => (
            <button key={s.key} type="button" aria-pressed={active === i} onClick={() => choose(i)}>
              {t(s.tab)}
            </button>
          ))}
        </div>

        <div className="demo">
          <ol className="demo-steps">
            {scenario.steps.map(([title, text, , tag], i) => (
              <li key={title} className={i === step ? 'is-active' : i < step ? 'is-done' : ''}>
                <button type="button" onClick={() => setStep(i)} aria-current={i === step ? 'step' : undefined}>
                  <span className="step-num">{i < step ? <Ic d={OK} size={15} /> : i + 1}</span>
                  <span>
                    <b>
                      {t(title)} {tag && <em>{t(tag)}</em>}
                    </b>
                    <small>{t(text)}</small>
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <div className="device">
            <div className="device-top">
              <span>HorCare · {t(scenario.tab)}</span>
              <span className="fine">{t('ข้อมูลตัวอย่าง')}</span>
            </div>
            <div className="device-body" aria-live="polite">
              <div className="screen" key={scenario.key + step}>
                <Screens step={step} t={t} />
              </div>
            </div>
            <div className="device-foot">
              <span className="progress" aria-hidden="true">
                {scenario.steps.map((_, i) => (
                  <i key={i} className={i <= step ? 'is-on' : ''} />
                ))}
              </span>
              <button
                type="button"
                className="button primary device-action"
                onClick={() => setStep(step === last ? 0 : step + 1)}
              >
                {t(scenario.steps[step][2])}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
