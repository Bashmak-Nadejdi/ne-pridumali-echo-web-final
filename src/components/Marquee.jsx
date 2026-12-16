import TechIcon from './TechIcon.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import './Marquee.css'

// Бесконечная лента технологий; список повторён дважды, чтобы прокрутка была без шва
export default function Marquee({ items }) {
  const { t } = useLang()
  const loop = [...items, ...items]

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {loop.map((item, index) => (
          <span key={`${item.id}-${index}`} className="marquee__item">
            <TechIcon icon={item.icon} color={item.color} size={22} title={t(item.name)} small />
            {t(item.name)}
            <span className="marquee__dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
