import { useLang } from '../i18n/LanguageContext.jsx'
import './TeacherCard.css'

function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export default function TeacherCard({ name: nameText, role, subject, bio, photo }) {
  const { t } = useLang()
  const name = t(nameText)

  return (
    <article className="teacher-card">
      <div className="teacher-card__photo">
        {photo ? <img src={photo} alt={name} /> : <span aria-hidden="true">{getInitials(name)}</span>}
      </div>
      <div className="teacher-card__body">
        <p className="teacher-card__role">{t(role)}</p>
        <h3 className="teacher-card__name">{name}</h3>
        {subject && <p className="teacher-card__subject">{t(subject)}</p>}
        {bio && <p className="teacher-card__bio">{t(bio)}</p>}
      </div>
    </article>
  )
}
