import { useLang } from '../i18n/LanguageContext.jsx'
import { LANGS } from '../i18n/langs.js'
import './LanguageSwitcher.css'

export default function LanguageSwitcher({ className = '' }) {
  const { lang, setLang } = useLang()

  return (
    <div className={`lang-switch ${className}`} role="group" aria-label="Язык / Тил / Language">
      {LANGS.map((item) => (
        <button
          key={item.code}
          type="button"
          lang={item.code}
          className={item.code === lang ? 'lang-switch__btn lang-switch__btn--active' : 'lang-switch__btn'}
          aria-pressed={item.code === lang}
          title={item.name}
          onClick={() => setLang(item.code)}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}
