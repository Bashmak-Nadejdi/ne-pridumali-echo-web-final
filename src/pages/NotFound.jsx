import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext.jsx'
import { ui } from '../data/ui.js'
import './NotFound.css'

const TEXT = {
  title: { ru: 'Страница не найдена', ky: 'Бет табылган жок', en: 'Page not found' },
  text: {
    ru: 'Возможно, адрес набран с ошибкой или страница была удалена.',
    ky: 'Балким, дарек ката терилген же бет өчүрүлгөн.',
    en: 'The address may be mistyped, or the page may have been removed.',
  },
  thisPage: { ru: 'эта страница', ky: 'бул бет', en: 'this-page' },
}

export default function NotFound() {
  const { t } = useLang()

  return (
    <section className="section not-found">
      <div className="container">
        <p className="not-found__code">404</p>
        <h1>{t(TEXT.title)}</h1>
        <p className="muted">{t(TEXT.text)}</p>
        <pre className="not-found__terminal">
          <code>$ cd {'<'}{t(TEXT.thisPage)}{'>'}{'\n'}bash: no such file or directory</code>
        </pre>
        <Link to="/" className="btn btn--primary">
          {t(ui.toHome)}
        </Link>
      </div>
    </section>
  )
}
