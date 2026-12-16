// Иконка соцсети из simple-icons (цвет берётся из currentColor)
export default function SocialIcon({ icon, size = 16 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d={icon.path} />
    </svg>
  )
}
