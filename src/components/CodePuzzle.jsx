import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Play, RotateCcw, ArrowRight, Undo2 } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext.jsx'
import { puzzleLevels } from '../data/puzzle.js'
import './CodePuzzle.css'

const TEXT = {
  level: { ru: 'Уровень', ky: 'Деңгээл', en: 'Level' },
  lines: { ru: 'Строки кода — нажимай по порядку', ky: 'Код саптары — ирети менен бас', en: 'Lines of code: tap them in order' },
  program: { ru: 'Твоя программа', ky: 'Сенин программаң', en: 'Your program' },
  empty: { ru: 'Нажми на строку слева, чтобы добавить её сюда', ky: 'Бул жерге кошуу үчүн сол жактагы сапты бас', en: 'Tap a line on the left to add it here' },
  run: { ru: 'Запустить', ky: 'Иштетүү', en: 'Run' },
  undo: { ru: 'Убрать последнюю', ky: 'Акыркысын алып салуу', en: 'Undo' },
  reset: { ru: 'Сначала', ky: 'Башынан', en: 'Reset' },
  next: { ru: 'Следующий уровень', ky: 'Кийинки деңгээл', en: 'Next level' },
  success: { ru: 'Программа работает!', ky: 'Программа иштеди!', en: 'It works!' },
  error: {
    ru: 'Компилятор ругается: проверь порядок строк. Первая ошибка подсвечена.',
    ky: 'Компилятор ката көрсөттү: саптардын иретин текшер. Биринчи ката белгиленди.',
    en: 'Compiler error: check the order of the lines. The first mistake is highlighted.',
  },
  doneTitle: { ru: 'Все три программы собраны!', ky: 'Үч программа тең чогултулду!', en: 'All three programs done!' },
  doneText: {
    ru: 'Так выглядят первые шаги в Java. На втором курсе ты будешь писать такие программы сам — с нуля.',
    ky: 'Java тилиндеги алгачкы кадамдар ушундай. Экинчи курста мындай программаларды өзүң нөлдөн жазасың.',
    en: 'These are the first steps in Java. In year two you will write programs like these yourself, from scratch.',
  },
  again: { ru: 'Сыграть ещё раз', ky: 'Дагы ойноо', en: 'Play again' },
  apply: { ru: 'Хочу учиться', ky: 'Окугум келет', en: 'I want to study' },
}

const KEYWORDS = /^(public|class|static|void|int|for|if|else|String)$/
const TOKEN = /("[^"]*"|\b\d+\b|\b[A-Za-z_]+\b|[^\s\w"]+|\s+)/g

// Простая подсветка синтаксиса Java
function Code({ text }) {
  const parts = text.match(TOKEN) || []
  return (
    <code>
      {parts.map((part, index) => {
        let type = 'plain'
        if (part.startsWith('"')) type = 'string'
        else if (/^\d+$/.test(part)) type = 'number'
        else if (KEYWORDS.test(part)) type = 'keyword'
        else if (/^[A-Z]/.test(part)) type = 'type'
        else if (part === 'println' || part === 'main') type = 'func'
        return (
          <span key={index} className={`puzzle__tok puzzle__tok--${type}`}>
            {part}
          </span>
        )
      })}
    </code>
  )
}

function shuffle(lines) {
  const items = lines.map((text, id) => ({ id, text }))
  for (let attempt = 0; attempt < 10; attempt++) {
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[items[i], items[j]] = [items[j], items[i]]
    }
    if (items.some((item, index) => item.text !== lines[index])) break
  }
  return items
}

const CONFETTI = Array.from({ length: 28 }, (_, i) => i)

export default function CodePuzzle() {
  const { t } = useLang()
  const [levelIndex, setLevelIndex] = useState(0)
  const [pool, setPool] = useState(() => shuffle(puzzleLevels[0].solutions[0]))
  const [placed, setPlaced] = useState([])
  const [status, setStatus] = useState('idle') // idle | error | success | done
  const [errorAt, setErrorAt] = useState(-1)

  const level = puzzleLevels[levelIndex]
  const isLast = levelIndex === puzzleLevels.length - 1

  function startLevel(index) {
    setLevelIndex(index)
    setPool(shuffle(puzzleLevels[index].solutions[0]))
    setPlaced([])
    setStatus('idle')
    setErrorAt(-1)
  }

  function add(item) {
    if (status === 'success') return
    setPool(pool.filter((line) => line.id !== item.id))
    setPlaced([...placed, item])
    setStatus('idle')
    setErrorAt(-1)
  }

  function remove(item) {
    if (status === 'success') return
    setPlaced(placed.filter((line) => line.id !== item.id))
    setPool([...pool, item])
    setStatus('idle')
    setErrorAt(-1)
  }

  function undo() {
    if (placed.length) remove(placed[placed.length - 1])
  }

  function run() {
    // Сравниваем без отступов: одинаковые на вид «}» взаимозаменяемы
    const texts = placed.map((line) => line.text.trim())
    const solved = level.solutions.some((solution) => solution.every((line, i) => line.trim() === texts[i]))
    if (solved) {
      setStatus('success')
      return
    }
    // Самая длинная совпадающая часть с любым решением — с неё начинается ошибка
    const matched = Math.max(
      ...level.solutions.map((solution) => {
        let i = 0
        while (i < texts.length && texts[i] === solution[i]?.trim()) i++
        return i
      }),
    )
    setErrorAt(matched)
    setStatus('error')
  }

  if (status === 'done') {
    return (
      <div className="puzzle puzzle--done">
        <Confetti />
        <p className="puzzle__done-emoji" aria-hidden="true">🏆</p>
        <h3>{t(TEXT.doneTitle)}</h3>
        <p className="muted">{t(TEXT.doneText)}</p>
        <div className="puzzle__done-actions">
          <Link to="/admission" className="btn btn--primary">
            {t(TEXT.apply)} <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <button type="button" className="btn btn--outline" onClick={() => startLevel(0)}>
            {t(TEXT.again)}
          </button>
        </div>
      </div>
    )
  }

  const allPlaced = pool.length === 0

  // Строка в редакторе получает отступ, который нужен на этом месте
  function displayText(text, index) {
    const expected = level.solutions[0][index]
    return expected && expected.trim() === text.trim() ? expected : text
  }

  return (
    <div className={`puzzle puzzle--${status}`}>
      {status === 'success' && <Confetti />}

      <div className="puzzle__top">
        <div className="puzzle__levels" aria-label={`${t(TEXT.level)} ${levelIndex + 1} / ${puzzleLevels.length}`}>
          {puzzleLevels.map((item, index) => (
            <span
              key={item.id}
              className={
                index < levelIndex || (index === levelIndex && status === 'success')
                  ? 'puzzle__dot puzzle__dot--done'
                  : index === levelIndex
                    ? 'puzzle__dot puzzle__dot--active'
                    : 'puzzle__dot'
              }
            />
          ))}
        </div>
        <p className="puzzle__goal">
          <span>
            {t(TEXT.level)} {levelIndex + 1}
          </span>
          {t(level.goal)}
        </p>
      </div>

      <div className="puzzle__board">
        <div className="puzzle__col">
          <p className="puzzle__label">{t(TEXT.lines)}</p>
          <ul className="puzzle__pool">
            {pool.map((item) => (
              <li key={item.id}>
                <button type="button" className="puzzle__line" onClick={() => add(item)}>
                  <Code text={item.text.trim()} />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="puzzle__col">
          <p className="puzzle__label">{t(TEXT.program)} · Main.java</p>
          <ol className="puzzle__editor">
            {placed.length === 0 && <li className="puzzle__placeholder">{t(TEXT.empty)}</li>}
            {placed.map((item, index) => (
              <li key={item.id} className={index === errorAt ? 'puzzle__row puzzle__row--error' : 'puzzle__row'}>
                <span className="puzzle__num">{index + 1}</span>
                <button type="button" className="puzzle__placed" onClick={() => remove(item)}>
                  <Code text={displayText(item.text, index)} />
                </button>
              </li>
            ))}
          </ol>

          {status === 'success' && (
            <div className="puzzle__output" role="status">
              <span className="puzzle__prompt">$ java Main</span>
              {level.output.map((line) => (
                <span key={line}>{line}</span>
              ))}
              <strong>✓ {t(TEXT.success)}</strong>
            </div>
          )}
          {status === 'error' && (
            <p className="puzzle__error" role="alert">
              {t(TEXT.error)}
            </p>
          )}
        </div>
      </div>

      <div className="puzzle__actions">
        {status === 'success' ? (
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => (isLast ? setStatus('done') : startLevel(levelIndex + 1))}
          >
            {t(TEXT.next)} <ArrowRight size={16} aria-hidden="true" />
          </button>
        ) : (
          <>
            <button type="button" className="btn btn--primary" onClick={run} disabled={!allPlaced}>
              <Play size={16} aria-hidden="true" /> {t(TEXT.run)}
            </button>
            <button type="button" className="btn btn--outline" onClick={undo} disabled={!placed.length}>
              <Undo2 size={16} aria-hidden="true" /> {t(TEXT.undo)}
            </button>
            <button type="button" className="btn btn--outline" onClick={() => startLevel(levelIndex)} disabled={!placed.length}>
              <RotateCcw size={16} aria-hidden="true" /> {t(TEXT.reset)}
            </button>
          </>
        )}
      </div>
    </div>
  )
}

function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {CONFETTI.map((i) => (
        <span key={i} style={{ '--i': i, '--x': `${(i * 37) % 100}%`, '--r': `${(i * 53) % 360}deg` }} />
      ))}
    </div>
  )
}
