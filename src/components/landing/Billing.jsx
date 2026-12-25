import { useLanguage } from '../../i18n/useLanguage.js'
import { Phrases } from '../Phrases.jsx'
import { demoUrl } from './links.js'

// How the money comes in differs by property, so each cycle gets its own three steps.
const cycles = [
  {
    key: 'month',
    name: 'รายเดือน',
    who: 'หอพัก อพาร์ตเมนต์ คอนโด บ้านเช่า',
    steps: [
      ['ออกบิลพร้อมกันทุกห้อง', 'ค่าเช่า ค่าน้ำ ค่าไฟ คิดจากมิเตอร์ให้'],
      ['ส่งบิลทาง LINE พร้อม QR', 'ผู้เช่าโอนแล้วส่งสลิปกลับในแชตเดิม'],
      ['ตรวจสลิปและลงบัญชี', 'เหลือให้ตามเฉพาะห้องที่ยังค้าง'],
    ],
    ask: 'จองเดโมสำหรับเช่ารายเดือน',
    type: 'หอพัก / อพาร์ตเมนต์ / คอนโด / บ้านเช่า',
  },
  {
    key: 'day',
    name: 'รายวัน',
    who: 'ตลาด แผงค้า บูธ พื้นที่เช่า',
    steps: [
      ['ดูผังแผงของวันนี้', 'แผงไหนว่าง จองแล้ว หรือเช่าแล้ว'],
      ['เดินเก็บเงินสดหรือ QR', 'พนักงานบันทึกผ่าน LINE ระหว่างเดิน'],
      ['ปิดยอดตอนเย็น', 'เทียบยอดที่ควรได้กับยอดที่เก็บได้จริง'],
    ],
    ask: 'จองเดโมสำหรับตลาด',
    type: 'ตลาด / แผงค้า',
  },
  {
    key: 'night',
    name: 'รายคืน',
    who: 'รีสอร์ต โรงแรมขนาดเล็ก ที่พัก',
    steps: [
      ['รับจอง', 'ปฏิทินห้องอัปเดตทันที'],
      ['เช็คอินและรับเงิน', 'คิดตามจำนวนคืน โอนผ่าน QR ได้'],
      ['ส่งงานให้แม่บ้าน', 'หลังเช็คเอาต์ แล้วเปิดห้องรับแขกต่อ'],
    ],
    ask: 'จองเดโมสำหรับรีสอร์ต',
    type: 'รีสอร์ต / ที่พักรายคืน',
  },
]

export function Billing() {
  const { t } = useLanguage()
  return (
    <section className="section billing" id="billing">
      <div className="container">
        <h2>
          <Phrases>{t('รายเดือน รายวัน หรือรายคืน ก็เก็บครบ')}</Phrases>
        </h2>
        <p className="lead">{t('แต่ละที่เก็บเงินไม่เหมือนกัน HorCare จึงมีขั้นตอนของแต่ละแบบให้ มีหลายแบบก็ดูรวมในบัญชีเดียวได้')}</p>
        <div className="cycles" data-reveal>
          {cycles.map((c) => (
            <article key={c.key} className={'cycle is-' + c.key}>
              <header>
                <h3>{t(c.name)}</h3>
                <p>{t(c.who)}</p>
              </header>
              <ol>
                {c.steps.map(([title, text]) => (
                  <li key={title}>
                    <b>{t(title)}</b>
                    <span>{t(text)}</span>
                  </li>
                ))}
              </ol>
              <a className="text-link" href={demoUrl(c.type)} target="_blank" rel="noreferrer" data-track={'book_demo_' + c.key}>
                {t(c.ask)}
              </a>
            </article>
          ))}
        </div>
        <p className="fine">{t('การส่ง LINE อัตโนมัติและ AI ตรวจสลิปอยู่ในแพ็กเกจ HorCare Pro ขึ้นไป')}</p>
      </div>
    </section>
  )
}
