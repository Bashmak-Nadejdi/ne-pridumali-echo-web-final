import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Check, TrendingUp } from 'lucide-react'
import './Quiz.css'

export default function Quiz({ questions, results }) {
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState([])
  const [isFinished, setIsFinished] = useState(false)

  const question = questions[current]
  const selected = answers[current]

  function selectAnswer(optionIndex) {
    const nextAnswers = [...answers]
    nextAnswers[current] = optionIndex
    setAnswers(nextAnswers)
  }

  function goNext() {
    if (current + 1 < questions.length) {
      setCurrent(current + 1)
    } else {
      setIsFinished(true)
    }
  }

  function goBack() {
    setCurrent(current - 1)
  }

  function restart() {
    setCurrent(0)
    setAnswers([])
    setIsFinished(false)
  }

  if (isFinished) {
    const scores = questions.map((item, index) => item.options[answers[index]].score)
    const maxScores = questions.map((item) => Math.max(...item.options.map((option) => option.score)))
    const score = scores.reduce((sum, value) => sum + value, 0)
    const maxScore = maxScores.reduce((sum, value) => sum + value, 0)
    const percent = Math.round((score / maxScore) * 100)
    const result = results.find((item) => percent >= item.minPercent)
    const strengths = questions.filter((item, index) => scores[index] === maxScores[index])
    const toImprove = questions.filter((item, index) => scores[index] < maxScores[index])

    return (
      <div className="quiz quiz--result" role="status">
        <div className="quiz__summary">
          <div className="quiz__circle" style={{ '--percent': `${percent * 3.6}deg` }}>
            <span>{percent}%</span>
          </div>
          <div>
            <p className="quiz__score">
              {score} из {maxScore} баллов
            </p>
            <h2>{result.title}</h2>
            <p className="quiz__result-text">{result.text}</p>
          </div>
        </div>

        <div className="quiz__traits">
          {strengths.length > 0 && (
            <div>
              <h3>Твои сильные стороны</h3>
              <ul>
                {strengths.map((item) => (
                  <li key={item.id}>
                    <Check size={16} aria-hidden="true" />
                    {item.trait}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {toImprove.length > 0 && (
            <div>
              <h3>Что можно развить</h3>
              <ul>
                {toImprove.map((item) => (
                  <li key={item.id}>
                    <TrendingUp size={16} aria-hidden="true" />
                    {item.trait}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="quiz__actions">
          <Link to="/contacts" state={{ topic: 'Поступление' }} className="btn btn--primary">
            Поступить
          </Link>
          <Link to="/curriculum" className="btn btn--outline">
            Учебный план
          </Link>
          <button type="button" className="btn btn--outline" onClick={restart}>
            Пройти заново
          </button>
        </div>
      </div>
    )
  }

  const progress = ((current + 1) / questions.length) * 100

  return (
    <div className="quiz">
      <div className="quiz__progress">
        <span>
          Вопрос {current + 1} из {questions.length}
        </span>
        <div className="quiz__bar" aria-hidden="true">
          <div className="quiz__bar-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <h2 className="quiz__question">{question.text}</h2>

      <div className="quiz__options" role="radiogroup" aria-label={question.text}>
        {question.options.map((option, index) => (
          <button
            key={option.text}
            type="button"
            role="radio"
            aria-checked={selected === index}
            className={selected === index ? 'quiz__option quiz__option--selected' : 'quiz__option'}
            onClick={() => selectAnswer(index)}
          >
            <span className="quiz__radio" aria-hidden="true" />
            {option.text}
          </button>
        ))}
      </div>

      <div className="quiz__nav">
        <button type="button" className="btn btn--outline" onClick={goBack} disabled={current === 0}>
          <ArrowLeft size={16} aria-hidden="true" /> Назад
        </button>
        <button type="button" className="btn btn--primary" onClick={goNext} disabled={selected === undefined}>
          {current + 1 === questions.length ? 'Узнать результат' : 'Далее'}
        </button>
      </div>
    </div>
  )
}
