import { Phrases } from '../Phrases.jsx'
import { useLanguage } from '../../i18n/useLanguage.js'

const groups = [
  ['ห้องและผู้เช่า', ['ผังห้อง 2D / 3D', 'สัญญาเช่าและลายเซ็นออนไลน์', 'หน้าประกาศห้องว่าง', 'ที่จอดรถ']],
  ['เงินและบัญชี', ['สมุดบัญชี กำไรขาดทุน งบดุล VAT', 'กระทบยอดธนาคาร', 'ค่าใช้จ่าย สต็อก ทรัพย์สิน']],
  ['คุยกับผู้เช่า', ['กล่องข้อความ LINE ของผู้เช่า', 'ประกาศถึงผู้เช่า', 'พัสดุ อ่านป้ายด้วย AI', 'ผู้ช่วย AI น้องแคร์']],
  ['ทีมและหลายสาขา', ['ใบสั่งงานช่างและแม่บ้าน', 'ผู้ดูแลเห็นเฉพาะอาคารที่ได้รับสิทธิ์', 'เช็กยอดทุกสาขาผ่าน LINE']],
]

/** Everything around the monthly bill, as a plain directory. */
export function Features() {
  const { t } = useLanguage()
  return (
    <section className="section features" id="solution">
      <div className="container features-grid">
        <div>
          <h2>
          <Phrases>{t('เรื่องอื่นในหอ ก็อยู่ในที่เดียวกัน')}</Phrases>
        </h2>
          <p className="lead">{t('ข้อมูลห้องกับผู้เช่ากรอกครั้งเดียว ใช้ต่อได้ทุกงาน ไม่ต้องพิมพ์ซ้ำ')}</p>
          <p className="features-also">
            <b>{t('มีคอนโด บ้านเช่า ตลาด หรือรีสอร์ทด้วย?')}</b> {t('ดูแลรวมในบัญชีเดียวกันได้ ทั้งแบบเก็บรายเดือน รายคืน และรายวัน')}
          </p>
          <p className="fine">
            {t('LINE อัตโนมัติและ AI อยู่ในแพ็กเกจ HorCare Pro ขึ้นไป ส่วนการดูแลหลายสาขาอยู่ในแพ็กเกจ Business')}
          </p>
        </div>
        <div className="directory" data-reveal>
          {groups.map(([title, items]) => (
            <div key={title}>
              <h3>{t(title)}</h3>
              <ul>
                {items.map((x) => (
                  <li key={x}>{t(x)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
