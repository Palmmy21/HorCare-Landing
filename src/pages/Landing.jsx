import { useState } from 'react'
import { useLanguage } from '../i18n/useLanguage.js'
import { Link } from '../components/LocalizedLink.jsx'
import { Navbar } from '../components/Navbar.jsx'
import { Footer } from '../components/Footer.jsx'
import { Ic, P, HORCARE_URL, LINE_URL } from '../components/shared.jsx'
import { ARTICLES } from '../data/articles.js'
import { FAQS } from '../data/site.js'
import { Phrases } from '../components/Phrases.jsx'
import { JournalArt } from '../components/JournalArt.jsx'
import { Hero } from '../components/landing/Hero.jsx'
import { NightStreet } from '../components/landing/Building.jsx'
import { ProofBand } from '../components/landing/Proof.jsx'
import { BeforeAfter } from '../components/landing/BeforeAfter.jsx'
import { Experience } from '../components/landing/Experience.jsx'
import { Billing } from '../components/landing/Billing.jsx'
import { Features } from '../components/landing/Features.jsx'
import { ImportService } from '../components/landing/ImportService.jsx'
import { Trust } from '../components/landing/Trust.jsx'
import { DEMO_URL } from '../components/landing/links.js'
import { useReveal } from '../components/landing/motion.js'

const OUT = 'M7 17 17 7M7 7h10v10'

const lineAsk = (text) => 'https://line.me/R/oaMessage/@127qwwfi/?' + encodeURIComponent(text)

const paidPlans = [
  {
    key: 'pro',
    name: 'HorCare Pro',
    tag: 'เหมาะกับคนส่วนใหญ่',
    lead: 'ลดงานซ้ำด้วย LINE และ AI ดูแลได้สูงสุด 10 อาคาร',
    monthly: '399',
    yearly: '2,990',
    perDay: ['เฉลี่ยวันละประมาณ ฿13', 'เฉลี่ยวันละไม่ถึง ฿9'],
    capacity: 'ไม่จำกัดห้อง · สูงสุด 10 อาคาร',
    includes: 'ทุกอย่างใน Free พร้อม',
    features: [
      'ส่งบิลและแจ้งเตือนผ่าน LINE อัตโนมัติ',
      'QR โอนเงินในบิล และ AI ตรวจสลิป',
      'อ่านมิเตอร์จากรูปถ่ายด้วย AI',
      'งานแจ้งซ่อม สต็อก ทรัพย์สิน และค่าใช้จ่าย',
      'ผู้ช่วย AI "น้องแคร์"',
      'ทีม HorCare ช่วยนำเข้าข้อมูลและเซ็ตอัพให้',
      'Priority Support ผ่าน LINE ตลอด 24 ชม.',
    ],
  },
  {
    key: 'business',
    name: 'Business',
    tag: 'หลายสาขา',
    lead: 'สำหรับเจ้าของธุรกิจหลายแห่ง ไม่จำกัดสาขาและห้อง',
    monthly: '679',
    yearly: '5,000',
    perDay: ['เฉลี่ยวันละประมาณ ฿23', 'เฉลี่ยวันละไม่ถึง ฿14'],
    capacity: 'ไม่จำกัดห้อง · ไม่จำกัดสาขา',
    includes: 'ทุกอย่างใน HorCare Pro พร้อม',
    features: [
      'สลับดูแต่ละสาขา หรือแยกตึกในที่เดียวกัน',
      'ทีมงาน ช่าง และแม่บ้าน ดูแลหลายสาขาในบัญชีเดียว',
      'ดูยอดทุกสาขาผ่าน LINE (#ยอด)',
      'หน้าประกาศห้องว่างทุกสาขา',
      'ทีม HorCare ช่วยย้ายข้อมูลทุกสาขาให้',
    ],
  },
]

function Pricing() {
  const { t } = useLanguage()
  const [annual, setAnnual] = useState(false)
  return (
    <section id="pricing" className="section pricing-section">
      <div className="container">
        <div className="pricing-top">
          <div>
            <h2><Phrases>{t('ราคาชัด เริ่มที่ศูนย์บาท')}</Phrases></h2>
            <p className="lead">{t('ทุกราคาอยู่บนหน้านี้ ไม่มีค่าใช้จ่ายแอบแฝง เริ่มฟรีก่อน แล้วค่อยขยับเมื่อธุรกิจพร้อม')}</p>
          </div>
          <div className="billing-toggle" role="group" aria-label={t('รอบการชำระเงิน')}>
            <button type="button" aria-pressed={!annual} onClick={() => setAnnual(false)} data-track="pricing_monthly">
              {t('รายเดือน')}
            </button>
            <button type="button" aria-pressed={annual} onClick={() => setAnnual(true)} data-track="pricing_yearly">
              {t('รายปี')} <span>{t('ประหยัด 38%')}</span>
            </button>
          </div>
        </div>
        <div className="plans">
          <article className="plan">
            <div className="plan-title">
              <h3>Free</h3>
            </div>
            <p className="plan-lead">{t('เริ่มจัดระเบียบงานเช่า แบบไม่มีค่าใช้จ่าย')}</p>
            <div className="price">
              {t('฿0')} <span>{t('/ ตลอดชีพ')}</span>
            </div>
            <p className="plan-capacity">
              {t('สูงสุด 250 ห้อง')}
              <br />
              {t('ไม่ต้องผูกบัตรเครดิต')}
            </p>
            <a className="button outline" href={HORCARE_URL} data-track="plan_free">
              {t('เริ่มใช้งานฟรี')}
            </a>
            <p className="includes">{t('ใช้ได้เลย')}</p>
            <ul>
              {['จัดการห้องและข้อมูลผู้เช่า', 'นำเข้าห้องจากเทมเพลต Excel', 'ออกบิลและใบแจ้งหนี้', 'บันทึกมิเตอร์น้ำและไฟ', 'สร้างสัญญาเช่าออนไลน์', 'พิมพ์ใบเสร็จรับเงิน'].map((x) => (
                <li key={x}>
                  <Ic d={P.check} size={17} /> {t(x)}
                </li>
              ))}
            </ul>
          </article>
          {paidPlans.map((plan) => (
            <article
              className={plan.key === 'pro' ? 'plan plan-pro' : 'plan'}
              key={plan.key}
            >
              <div className="plan-title">
                <h3>{plan.name}</h3>
                <span>{t(plan.tag)}</span>
              </div>
              <p className="plan-lead">{t(plan.lead)}</p>
              <div className="price" aria-live="polite">
                ฿{annual ? plan.yearly : plan.monthly} <span>/ {annual ? t('ปี') : t('เดือน')}</span>
              </div>
              <p className="plan-capacity">
                {t(plan.capacity)}
                <br />
                {t(plan.perDay[annual ? 1 : 0])}
              </p>
              <a
                className={plan.key === 'pro' ? 'button accent' : 'button outline'}
                href={lineAsk(t('สนใจแพ็กเกจ ') + plan.name + ' ' + (annual ? t('รายปี ') + plan.yearly + t(' บาท') : t('รายเดือน ') + plan.monthly + t(' บาท')))}
                target="_blank"
                rel="noreferrer"
                data-track={'plan_' + plan.key}
              >
                {t('เลือก') + ' ' + plan.name}
              </a>
              <p className="includes">{t(plan.includes)}</p>
              <ul>
                {plan.features.map((x) => (
                  <li key={x}>
                    <Ic d={P.check} size={17} /> {t(x)}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="trial">
          <div>
            <b>{t('ยังไม่แน่ใจ? ทดลอง HorCare Pro ฟรี 30 วัน')}</b>
            <span>{t('ใช้ได้ทุกฟีเจอร์ ครบ 30 วันแล้วบัญชีกลับเป็นแพ็กเกจฟรีเอง ไม่มีการตัดเงินอัตโนมัติ')}</span>
          </div>
          <a className="button primary" href={HORCARE_URL} data-track="start_trial">
            {t('เริ่มทดลองใช้')}
          </a>
        </div>
        <p className="pricing-note">
          {t('ราคายังไม่รวม VAT · รายปีประหยัดกว่าจ่ายรายเดือน 12 เดือนประมาณ 38%')}
          <br />
          {t('มีรูปแบบการจัดการเฉพาะ?')}{' '}
          <a href={LINE_URL} target="_blank" rel="noreferrer">
            {t('คุยกับทีมก่อนเลือกแพ็กเกจ')}
          </a>
        </p>
      </div>
    </section>
  )
}

export default function Landing() {
  const { t } = useLanguage()
  useReveal()
  return (
    <>
      <Navbar />
      <main id="main" className="lp">
        <Hero />
        <ProofBand />
        <BeforeAfter />
        <Experience />
        <Billing />
        <Features />
        <ImportService />
        <Pricing />
        <Trust />

        <section className="section faq-section" id="faq">
          <div className="container faq-layout">
            <div>
              <h2><Phrases>{t('เจ้าของหอถามบ่อย')}</Phrases></h2>
              <p className="lead">{t('ถ้ายังไม่เจอคำตอบ ทักทีมทาง LINE ได้เลย')}</p>
              <a className="text-link" href={LINE_URL} target="_blank" rel="noreferrer">
                {t('คุยกับทีม HorCare')}
                <Ic d={OUT} size={17} />
              </a>
            </div>
            <div className="faq-list">
              {FAQS.map(([q, a]) => (
                <details key={q}>
                  <summary>
                    {t(q)}
                    <span className="faq-plus">
                      <Ic d="M12 5v14M5 12h14" size={20} />
                    </span>
                  </summary>
                  <p>{t(a)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section journal-section">
          <div className="container">
            <div className="journal-heading">
              <div>
                <h2><Phrases>{t('อ่านไว้ใช้กับหอของคุณ')}</Phrases></h2>
                <p className="lead">{t('ความรู้สำหรับเจ้าของอสังหาฯ ให้เช่า กลับมาอ่านได้ทุกเมื่อที่สงสัย')}</p>
              </div>
              <Link className="text-link" to="/blog">
                {t('อ่านทั้งหมด')}
                <Ic d={OUT} size={17} />
              </Link>
            </div>
            <div className="journal-grid">
              {ARTICLES.slice(0, 3).map((a, i) => (
                <Link className="journal-card" to={'/blog/' + a.slug} key={a.slug}>
                  <JournalArt index={i} />
                  <div className="journal-meta">
                    <span>{t(a.cat)}</span>
                    <span>
                      {t('อ่าน')} {a.min} {t('นาที')}
                    </span>
                  </div>
                  <h3>{t(a.title)}</h3>
                  <span className="journal-read">
                    {t('อ่านบทความ')}
                    <Ic d={OUT} size={17} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="final">
          <div className="container">
            <h2><Phrases>{t('เดือนหน้า ไม่ต้องไล่ตามค่าเช่าเอง')}</Phrases></h2>
            <p>{t('บอกจำนวนห้องและวันที่สะดวกทาง LINE ทีมจะพาดูระบบจริงและช่วยวางแผนย้ายข้อมูล หรือสมัครแล้วเริ่มเองได้เลย')}</p>
            <div className="actions">
              <a className="button primary" href={DEMO_URL} target="_blank" rel="noreferrer" data-track="book_demo">
                {t('จองเดโมผ่าน LINE')}
              </a>
              <a className="button on-navy" href={HORCARE_URL} data-track="start_free">
                {t('เริ่มใช้งานฟรี')}
              </a>
            </div>
            <small>{t('ฟรีสูงสุด 250 ห้อง · ไม่ต้องผูกบัตรเครดิต · LINE @127qwwfi')}</small>
          </div>
          <NightStreet />
        </section>
      </main>
      <Footer />
    </>
  )
}
