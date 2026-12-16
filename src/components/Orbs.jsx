import './Orbs.css'

// Глянцевые «3D»-шары для фона; двигаются вслед за курсором через --mx/--my у родителя
export default function Orbs({ variant = 'hero' }) {
  return (
    <div className={`orbs orbs--${variant}`} aria-hidden="true">
      <span className="orb orb--1" />
      <span className="orb orb--2" />
      <span className="orb orb--3" />
      <span className="orb orb--4" />
    </div>
  )
}
