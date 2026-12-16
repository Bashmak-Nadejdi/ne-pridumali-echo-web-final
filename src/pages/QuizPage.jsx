import PageHeader from '../components/PageHeader.jsx'
import Quiz from '../components/Quiz.jsx'
import { questions, results } from '../data/quiz.js'

const n = questions.length

const TEXT = {
  title: { ru: 'Подходит ли тебе программирование?', ky: 'Программалоо сага ылайыктуубу?', en: 'Is programming right for you?' },
  subtitle: {
    ru: `${n} коротких вопросов о том, как ты думаешь и решаешь задачи. Правильных ответов нет — отвечай честно.`,
    ky: `Кантип ойлоноруң жана маселелерди кантип чечериң тууралуу ${n} кыска суроо. Туура жооп жок — чынчыл жооп бер.`,
    en: `${n} short questions about how you think and solve problems. There are no right answers, so be honest.`,
  },
}

const CAREER = { ru: 'Карьера', ky: 'Карьера', en: 'Career' }

export default function QuizPage() {
  return (
    <>
      <PageHeader title={TEXT.title} subtitle={TEXT.subtitle} crumbs={[{ label: CAREER, path: '/career' }]} />
      <section className="section">
        <div className="container">
          <Quiz questions={questions} results={results} />
        </div>
      </section>
    </>
  )
}
