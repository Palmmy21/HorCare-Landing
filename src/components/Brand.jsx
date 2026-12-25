import { useLanguage } from '../i18n/useLanguage.js'
import { Link } from '../components/LocalizedLink.jsx'
export function Brand() {
  const { t } = useLanguage()
  return (
    <Link className="brand" to="/" aria-label={t("HorCare หน้าหลัก")}>
      <img className="brand-logo" src="/logo-mark.png" width="40" height="40" alt="" />
      <span>
        <span className="brand-hor">Hor</span>
        <span className="brand-care">Care</span>
        <span className="brand-period">.</span>
      </span>
    </Link>
  )
}
