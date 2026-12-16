import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext.jsx'
import { ui } from '../data/ui.js'
import './ThemeToggle.css'

function getTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

export default function ThemeToggle() {
  const { t } = useLang()
  const [theme, setTheme] = useState(getTheme)
  const isDark = theme === 'dark'

  function toggle() {
    const next = isDark ? 'light' : 'dark'
    if (next === 'dark') document.documentElement.dataset.theme = 'dark'
    else delete document.documentElement.dataset.theme
    try {
      localStorage.setItem('theme', next)
    } catch {
      // localStorage может быть недоступен — тема просто не запомнится
    }
    setTheme(next)
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={t(isDark ? ui.enableLight : ui.enableDark)}
      title={t(isDark ? ui.themeLight : ui.themeDark)}
    >
      {isDark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  )
}
