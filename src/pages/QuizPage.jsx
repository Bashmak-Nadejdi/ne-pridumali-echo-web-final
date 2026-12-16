import PageHeader from '../components/PageHeader.jsx'
import Quiz from '../components/Quiz.jsx'
import { questions, results } from '../data/quiz.js'

export default function QuizPage() {
  return (
    <>
      <PageHeader
        title="Подходит ли тебе программирование?"
        subtitle={`${questions.length} коротких вопросов о том, как ты думаешь и решаешь задачи. Правильных ответов нет — отвечай честно.`}
        crumbs={[{ label: 'Карьера', path: '/career' }]}
      />
      <section className="section">
        <div className="container">
          <Quiz questions={questions} results={results} />
        </div>
      </section>
    </>
  )
}
