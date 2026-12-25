import { useLanguage } from '../../i18n/useLanguage.js'
import proof from '../../data/proof.json'

// Big numbers read best rounded: 1,284,500 → "1.3 ล้าน" / "1.3M".
function compact(n, language) {
  if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 0 : 1) + (language === 'en' ? 'M' : ' ล้าน')
  return n.toLocaleString('en-US')
}

const MONTHS_TH = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.']
const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
function asOfLabel(iso, language) {
  const [y, m, d] = iso.split('-').map(Number)
  return language === 'en' ? `${MONTHS_EN[m - 1]} ${d}, ${y}` : `${d} ${MONTHS_TH[m - 1]} ${y + 543}`
}

/** Real platform totals from src/data/proof.json (filled by scripts/fetch-proof-stats.mjs). Tiles with no number are hidden. */
export function ProofBand() {
  const { t, language } = useLanguage()
  const tiles = [
    proof.collectedBaht && ['฿' + compact(proof.collectedBaht, language), 'ยอดเงินที่เจ้าของรับชำระผ่าน HorCare'],
    proof.bills && [compact(proof.bills, language), 'บิลค่าเช่าที่ออกจากระบบแล้ว'],
    proof.rooms && [compact(proof.rooms, language), 'ห้องที่บริหารอยู่บน HorCare'],
    proof.buildings && [compact(proof.buildings, language), 'อาคารที่ใช้งานจริง'],
  ].filter(Boolean)
  if (!tiles.length) return null
  return (
    <section className="proof" id="proof" aria-label={t('ตัวเลขการใช้งานจริง')}>
      <div className="container">
        <dl className="proof-grid">
          {tiles.map(([value, label]) => (
            <div key={label}>
              <dt>{t(label)}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {proof.asOf && (
          <p className="fine">
            {t('ตัวเลขรวมจากระบบจริง ข้อมูล ณ')} {asOfLabel(proof.asOf, language)}
          </p>
        )}
      </div>
    </section>
  )
}
