import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { LANGS } from './langs.js'

const LOCALES = { ru: 'ru-RU', ky: 'ky-KG', en: 'en-GB' }
const STORAGE_KEY = 'lang'
const TITLES = {
  ru: 'Программная инженерия — E|C Engineering College',
  ky: 'Программалык инженерия — E|C Engineering College',
  en: 'Software Engineering — E|C Engineering College',
}

function getInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (LANGS.some((item) => item.code === saved)) return saved
  } catch {
    // localStorage недоступен — используем русский
  }
  return 'ru'
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = TITLES[lang]
  }, [lang])

  const value = useMemo(() => {
    function setLang(next) {
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // язык просто не запомнится
      }
      setLangState(next)
    }

    // Строка возвращается как есть, объект { ru, ky, en } — на текущем языке
    function t(text) {
      if (text == null || typeof text !== 'object') return text
      return text[lang] ?? text.ru
    }

    return { lang, setLang, t, locale: LOCALES[lang] }
  }, [lang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang() {
  return useContext(LanguageContext)
}
