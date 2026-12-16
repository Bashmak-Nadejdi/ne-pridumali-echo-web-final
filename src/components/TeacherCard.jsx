import './TeacherCard.css'

function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export default function TeacherCard({ name, role, subject, bio, photo }) {
  return (
    <article className="teacher-card">
      <div className="teacher-card__photo">
        {photo ? <img src={photo} alt={name} /> : <span aria-hidden="true">{getInitials(name)}</span>}
      </div>
      <div className="teacher-card__body">
        <p className="teacher-card__role">{role}</p>
        <h3 className="teacher-card__name">{name}</h3>
        {subject && <p className="teacher-card__subject">{subject}</p>}
        {bio && <p className="teacher-card__bio">{bio}</p>}
      </div>
    </article>
  )
}
