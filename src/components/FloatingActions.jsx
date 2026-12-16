import { useEffect, useState } from 'react'
import { ArrowUp, MessageCircle, X } from 'lucide-react'
import SocialIcon from './SocialIcon.jsx'
import { socials } from '../data/site.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { ui } from '../data/ui.js'
import './FloatingActions.css'

const messengers = socials.filter((social) => social.id === 'whatsapp' || social.id === 'telegram')

// Полоска прогресса прокрутки, кнопка «наверх» и быстрые ссылки на WhatsApp/Telegram
export default function FloatingActions() {
  const { t } = useLang()
  const [progress, setProgress] = useState(0)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    function update() {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const showTop = progress > 0.15

  return (
    <>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />

      <div className="floating">
        <button
          type="button"
          className={showTop ? 'floating__top floating__top--visible' : 'floating__top'}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={t(ui.toTop)}
          tabIndex={showTop ? 0 : -1}
        >
          <ArrowUp size={20} />
        </button>

        <div className={isOpen ? 'floating__chat floating__chat--open' : 'floating__chat'}>
          {messengers.map((social) => (
            <a
              key={social.id}
              className={`floating__messenger floating__messenger--${social.id}`}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              tabIndex={isOpen ? 0 : -1}
            >
              <SocialIcon icon={social.icon} size={20} />
              {social.label}
            </a>
          ))}
          <button
            type="button"
            className="floating__main"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label={t(isOpen ? ui.hideMessengers : ui.showMessengers)}
          >
            {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
          </button>
        </div>
      </div>
    </>
  )
}
