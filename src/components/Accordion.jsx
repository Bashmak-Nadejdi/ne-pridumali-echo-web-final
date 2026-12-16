import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import './Accordion.css'

export default function Accordion({ items }) {
  const [openId, setOpenId] = useState(null)

  function toggle(id) {
    setOpenId(openId === id ? null : id)
  }

  return (
    <div className="accordion">
      {items.map((item) => {
        const isOpen = openId === item.id

        return (
          <div key={item.id} className={isOpen ? 'accordion__item accordion__item--open' : 'accordion__item'}>
            <h3 className="accordion__heading">
              <button
                type="button"
                className="accordion__button"
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${item.id}`}
                id={`faq-question-${item.id}`}
                onClick={() => toggle(item.id)}
              >
                {item.question}
                <ChevronDown className="accordion__icon" size={20} aria-hidden="true" />
              </button>
            </h3>
            {isOpen && (
              <div className="accordion__panel" id={`faq-answer-${item.id}`} role="region" aria-labelledby={`faq-question-${item.id}`}>
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
