import './TechIcon.css'

export default function TechIcon({ icon, color, size = 28, title, small = false }) {
  const fill = color || `#${icon.hex}`
  const className = small ? 'tech-icon tech-icon--small' : 'tech-icon'

  if (icon.path) {
    return (
      <span className={className}>
        <svg viewBox="0 0 24 24" width={size} height={size} fill={fill} role="img" aria-label={title}>
          <path d={icon.path} />
        </svg>
      </span>
    )
  }

  const LucideIcon = icon
  return (
    <span className={className}>
      <LucideIcon size={size} color={fill} aria-label={title} />
    </span>
  )
}
