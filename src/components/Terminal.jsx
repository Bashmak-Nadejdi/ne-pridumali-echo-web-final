import { useEffect, useState } from 'react'
import { useLang } from '../i18n/LanguageContext.jsx'
import './Terminal.css'

const TYPING_SPEED = 30
const LINE_PAUSE = 300
const RESTART_PAUSE = 4000

function getLength(tokens) {
  return tokens.reduce((sum, [, text]) => sum + text.length, 0)
}

function sliceTokens(tokens, count) {
  const result = []
  let left = count

  for (const [type, text] of tokens) {
    if (left <= 0) break
    result.push([type, text.slice(0, left)])
    left -= text.length
  }

  return result
}

export default function Terminal({ lines, title = 'terminal' }) {
  const { t } = useLang()
  const [lineIndex, setLineIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)

  useEffect(() => {
    let timer

    if (lineIndex >= lines.length) {
      timer = setTimeout(() => {
        setLineIndex(0)
        setCharIndex(0)
      }, RESTART_PAUSE)
    } else if (lines[lineIndex].kind !== 'output' && charIndex < getLength(lines[lineIndex].tokens)) {
      timer = setTimeout(() => setCharIndex(charIndex + 1), TYPING_SPEED)
    } else {
      timer = setTimeout(() => {
        setLineIndex(lineIndex + 1)
        setCharIndex(0)
      }, LINE_PAUSE)
    }

    return () => clearTimeout(timer)
  }, [lineIndex, charIndex, lines])

  const visibleLines = lines.slice(0, lineIndex + 1)

  return (
    <div className="terminal" role="img" aria-label={t({ ru: 'Анимация: в терминале печатается и запускается программа на Java', ky: 'Анимация: терминалда Java программасы терилип, иштетилет', en: 'Animation: a Java program is typed and run in a terminal' })}>
      <div className="terminal__bar">
        <span className="terminal__dot" />
        <span className="terminal__dot" />
        <span className="terminal__dot" />
        <span className="terminal__title">{title}</span>
      </div>
      <div className="terminal__body" aria-hidden="true">
        {visibleLines.map((line, index) => {
          const isCurrent = index === lineIndex
          const tokens = isCurrent && line.kind !== 'output' ? sliceTokens(line.tokens, charIndex) : line.tokens

          return (
            <p key={line.id} className={`terminal__line terminal__line--${line.kind}`}>
              {line.kind === 'command' && <span className="terminal__prompt">$ </span>}
              {tokens.map(([type, text], tokenIndex) => (
                <span key={tokenIndex} className={`token token--${type}`}>
                  {text}
                </span>
              ))}
              {isCurrent && <span className="terminal__cursor" />}
            </p>
          )
        })}
      </div>
    </div>
  )
}
