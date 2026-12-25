import { Phrases } from '../Phrases.jsx'
import { useLanguage } from '../../i18n/useLanguage.js'
import { Ic, P } from '../shared.jsx'
import { IMPORT_URL } from './links.js'

const sources = ['ไฟล์ Excel / Google Sheets', 'รูปถ่ายสมุดจดบัญชี', 'ไฟล์จากโปรแกรมเดิม', 'รายชื่อผู้เช่าในแชต LINE']

const steps = [
  ['คุณทำ', 'ส่งข้อมูลที่มีอยู่', 'ส่งทาง LINE ได้เลย ไฟล์ไม่ต้องเรียบร้อย ไม่ต้องจัดรูปแบบใหม่'],
  ['ทีม HorCare ทำ', 'ทีมลงข้อมูลให้', 'ห้อง ผู้เช่า ค่าเช่า เงินประกัน และเลขมิเตอร์ยกมา ถูกจัดเข้าระบบให้ครบ'],
  ['ทำด้วยกัน', 'ตรวจด้วยกันก่อนออกบิลแรก', 'ทีมนัดดูข้อมูลกับคุณ แล้วออกบิลเดือนแรกไปพร้อมกัน'],
]

/** The migration offer, made loud: the biggest reason owners stay on Excel is the fear of re-typing everything. */
export function ImportService() {
  const { t } = useLanguage()
  return (
    <section className="section import" id="import">
      <div className="container">
        <div className="import-top">
          <div>
            <h2>
          <Phrases>{t('ไม่ต้องพิมพ์ใหม่ ส่งมา เดี๋ยวทีมลงให้')}</Phrases>
        </h2>
            <p className="lead">
              {t('ใช้ Excel หรือสมุดจดอยู่ก็ย้ายมาได้ ทีม HorCare จัดข้อมูลห้องและผู้เช่าเข้าระบบให้ คุณแค่ตรวจแล้วเริ่มใช้')}
            </p>
          </div>
          <div>
            <h3>{t('ส่งแบบไหนก็ได้')}</h3>
            <ul>
            {sources.map((s) => (
              <li key={s}>
                <Ic d={P.check} size={18} /> {t(s)}
              </li>
            ))}
            </ul>
          </div>
        </div>
        <ol className="import-steps" id="getting-started" data-reveal>
          {steps.map(([who, title, text]) => (
            <li key={title}>
              <span>{t(who)}</span>
              <h3>{t(title)}</h3>
              <p>{t(text)}</p>
            </li>
          ))}
        </ol>
        <div className="import-foot">
          <a className="button primary" href={IMPORT_URL} target="_blank" rel="noreferrer" data-track="import_send_file">
            {t('ส่งไฟล์ให้ทีมทาง LINE')}
          </a>
          <small>{t('รวมอยู่ในแพ็กเกจ HorCare Pro และ Business · แพ็กเกจฟรีนำเข้าห้องเองได้จากเทมเพลต Excel')}</small>
        </div>
      </div>
    </section>
  )
}
