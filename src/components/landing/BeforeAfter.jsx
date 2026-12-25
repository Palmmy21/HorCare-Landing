import { Phrases } from '../Phrases.jsx'
import { useLanguage } from '../../i18n/useLanguage.js'
import { Ic, P } from '../shared.jsx'

// The same four jobs, before and after. Left is what it looks like today; right is the line it becomes.
const rows = [
  ['notebook', 'สมุดจดมิเตอร์', 'ห้อง 204 ไฟ 1,482 → ?', 'มิเตอร์ครบทุกห้อง', 'ระบบจำเลขเดือนก่อนและคิดหน่วยให้'],
  ['sheet', 'ค่าเช่า_ธ.ค._final_v3.xlsx', 'แก้ล่าสุดโดย… ไม่แน่ใจ', 'บิลทั้งตึกในคลิกเดียว', 'ค่าเช่า ค่าน้ำ ค่าไฟ รวมยอดมาแล้ว'],
  ['slip', 'สลิปโอน ฿5,400', 'ของห้องไหนนะ?', 'สลิปผูกกับห้องให้เอง', 'ยอดตรง บัญชีถูก ขึ้นว่าชำระแล้ว'],
  ['chat', 'พี่คะ แอร์ห้อง 305 ไม่เย็นค่ะ', '3 วันก่อน · ยังไม่ได้ตอบ', 'แจ้งซ่อมมีคนรับเรื่อง', 'รู้ว่าช่างคนไหนดูอยู่ และเสร็จเมื่อไหร่'],
]

export function BeforeAfter() {
  const { t } = useLanguage()
  return (
    <section className="section before" id="problem">
      <div className="container">
        <h2>
          <Phrases>{t('สิ้นเดือน ไม่ควรต้องไล่หาของ')}</Phrases>
        </h2>
        <div className="before-heads" aria-hidden="true">
          <span>{t('ตอนนี้')}</span>
          <span>{t('พอใช้ HorCare')}</span>
        </div>
        <ul className="before-list" data-reveal>
          {rows.map(([kind, title, sub, after, detail]) => (
            <li key={kind}>
              <div className={'scrap is-' + kind}>
                <b>{t(title)}</b>
                <span>{t(sub)}</span>
              </div>
              <svg className="before-arrow" viewBox="0 0 64 24" aria-hidden="true">
                <path d="M2 14c16-9 36-10 56-3m-9-8 9 8-10 7" />
              </svg>
              <div className="after">
                <Ic d={P.check} size={20} />
                <div>
                  <b>{t(after)}</b>
                  <span>{t(detail)}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
