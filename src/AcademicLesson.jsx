import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import ArgumentCard from './ArgumentCard'
import DefinitionCard from './DefinitionCard'
import LessonAction from './LessonAction'
import LessonBody from './LessonBody'
import { cleanQuestions } from './lib/lessonQuestions'
import './AcademicLesson.css'

const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']

const lesson = {
  overview: [
    'To ask what a thing is means to ask what endures beneath the changes it undergoes. In Aristotle’s inquiry, substance is not merely matter, but the principle that makes a being precisely this being.',
    'This lesson follows the distinction between substance and accident, then considers how form and matter explain the identity of changing things.'
  ],
  keyConcepts: [
    { term: 'Substance', definition: 'That which exists in itself and serves as the underlying subject of predication and change.' },
    { term: 'Accident', definition: 'A feature that belongs to a substance but can change without that substance ceasing to be what it is.' },
    { term: 'Hylomorphism', definition: 'The account of concrete things as compounds of matter (what a thing is made from) and form (what makes it the kind of thing it is).' }
  ],
  arguments: [
    {
      label: 'The Priority of Substance',
      premises: [
        'Qualities and relations are always qualities or relations of something.',
        'What is predicated depends on the subject of which it is predicated.'
      ],
      conclusion: 'Substance is prior to its accidents as the underlying subject of predication.',
      note: 'This is a conceptual priority; it does not by itself prove that substances are temporally unchanging.'
    },
    {
      label: 'Form and Persistence',
      premises: [
        'A thing may undergo material change while remaining the same kind of thing.',
        'What makes it that kind of thing is not reducible to its present material parts.'
      ],
      conclusion: 'Form helps explain the identity of a substance through change.'
    }
  ],
  objections: [
    {
      objection: 'If every substance is composed of parts, perhaps only the parts are real and “substance” adds nothing.',
      reply: 'An account of parts alone does not explain why they form one organized thing. The hylomorphic reply treats organization and form as explanatory principles, not as additional physical pieces.'
    },
    {
      objection: 'If a substance can change, there may be no stable subject that persists.',
      reply: 'Aristotle distinguishes substantial change from accidental change. A subject can gain or lose an accident while remaining; in substantial change, the original substance no longer persists in the same way.'
    }
  ],
  confusions: [
    'Substance does not mean a particular kind of material. In Aristotle, it concerns what a thing is and what underlies its attributes.',
    'An accident is not necessarily trivial or unimportant; it is a feature that is not essential to the identity of its subject.',
    'Form is not simply visible shape. It can name the organizing principle that makes a thing the kind of thing it is.'
  ],
  test: [
    {
      question: 'What role does substance play in Aristotle’s account?',
      options: ['It is the underlying subject of attributes and change.', 'It is another name for visible shape.', 'It is a quality that must always be present.', 'It is a relation between two objects.'],
      correct_answer: 'It is the underlying subject of attributes and change.',
      explanation: 'Substance is the underlying subject of predication: qualities belong to it, and accidental changes happen to it.'
    },
    {
      question: 'Which statement best describes an accident?',
      options: ['A feature that can change without ending the substance.', 'The material from which every object is made.', 'A substance that exists independently.', 'A proof that change is impossible.'],
      correct_answer: 'A feature that can change without ending the substance.',
      explanation: 'Accidents are features a substance may gain or lose while remaining the same substance.'
    },
    {
      question: 'In hylomorphism, what does form explain?',
      options: ['What makes a thing the kind of thing it is.', 'The exact quantity of matter in an object.', 'Why all properties are unchanging.', 'How one object is spatially related to another.'],
      correct_answer: 'What makes a thing the kind of thing it is.',
      explanation: 'Form is the organizing principle that helps make a thing the kind of thing it is.'
    }
  ],
  reading: [
    { title: 'Categories', author: 'Aristotle', note: 'Begin with the distinction between primary substance and what is said of or present in a subject.' },
    { title: 'Metaphysics, Book VII', author: 'Aristotle', note: 'A sustained inquiry into substance, essence, matter, and form.' },
    { title: 'Aristotle: The Desire to Understand', author: 'Jonathan Lear', note: 'An accessible modern introduction to Aristotle’s metaphysics and explanatory method.' }
  ]
}

const cleanedQuestions = cleanQuestions(lesson.test)

function slugifyHeading(value) {
  return value.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-')
}

function LessonSection({ index, title, children }) {
  return (
    <section id={slugifyHeading(title)} className="academic-section">
      <p className="academic-index"><span>{numerals[index]}</span><i aria-hidden="true"/>{title.toUpperCase()}</p>
      <h2>{title}</h2>
      <div className="academic-section-content">{children}</div>
    </section>
  )
}

function LessonTest({ questions, onFinish }) {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answer, setAnswer] = useState(null)
  const [score, setScore] = useState(0)
  const [complete, setComplete] = useState(false)
  const question = questions[questionIndex]
  const correct = answer === question?.correct_answer

  const selectAnswer = (index) => {
    if (answer !== null) return
    setAnswer(index)
    if (question.options[index] === question.correct_answer) setScore(value => value + 1)
  }

  const next = () => {
    if (questionIndex === questions.length - 1) {
      setComplete(true)
      onFinish?.(score, questions.length)
      return
    }
    setQuestionIndex(value => value + 1)
    setAnswer(null)
  }

  const reset = () => {
    setQuestionIndex(0)
    setAnswer(null)
    setScore(0)
    setComplete(false)
  }

  if (complete) {
    return (
      <div className="lesson-test-result" role="status">
        <p className="academic-index">ASSESSMENT COMPLETE</p>
        <h3>{score === questions.length ? 'Distinguished Dialectician' : 'A thoughtful beginning'}</h3>
        <p>You answered {score} of {questions.length} questions correctly.</p>
        <button type="button" onClick={reset}>Try again</button>
      </div>
    )
  }

  if (!question) {
    return <p className="lesson-test-unavailable" role="status">No valid questions are available for this lesson yet.</p>
  }

  return (
    <div className="lesson-test">
      <div className="lesson-test-progress"><span>QUESTION {questionIndex + 1} / {questions.length}</span><i><b style={{ width: `${((questionIndex + 1) / questions.length) * 100}%` }}/></i></div>
      <h3>{question.question}</h3>
      <div className="lesson-test-options">
        {question.options.map((option, index) => (
          <button
            type="button"
            key={option}
            className={answer === index ? (correct ? 'correct' : 'incorrect') : ''}
            aria-pressed={answer === index}
            onClick={() => selectAnswer(index)}
          >
            <span>{String.fromCharCode(65 + index)}</span>{option}
          </button>
        ))}
      </div>
      {answer !== null && <p className={`lesson-test-feedback ${correct ? 'correct' : 'incorrect'}`} role="status">{question.explanation}</p>}
      {answer !== null && <button type="button" className="lesson-test-next" onClick={next}>{questionIndex === questions.length - 1 ? 'View Results' : 'Next Question'} <ArrowRight size={15}/></button>}
    </div>
  )
}

export default function AcademicLesson({ notes, onNotesChange, onSaveNotes, onComplete, onQuizComplete }) {
  const [selectedTerm, setSelectedTerm] = useState(null)
  const selectedDefinition = lesson.keyConcepts.find(concept => concept.term === selectedTerm)

  return (
    <article className="academic-lesson">
      <LessonSection index={0} title="Overview">
        <LessonBody content={lesson.overview.join('\n\n')} terms={lesson.keyConcepts} onSelectTerm={setSelectedTerm}/>
        {selectedDefinition && <DefinitionCard term={selectedDefinition.term}>{selectedDefinition.definition}</DefinitionCard>}
        <aside className="academic-callout"><strong>Key idea</strong>{lesson.arguments[1].conclusion}</aside>
      </LessonSection>

      <LessonSection index={1} title="Key Concepts">
        <div className="definition-list">{lesson.keyConcepts.map(concept => <DefinitionCard key={concept.term} term={concept.term}>{concept.definition}</DefinitionCard>)}</div>
      </LessonSection>

      <LessonSection index={2} title="Core Arguments">
        <div className="argument-list">{lesson.arguments.map(argument => (
          <ArgumentCard
            key={argument.label}
            label={argument.label}
            text={`${argument.premises.map((premise, index) => `P${index + 1}. ${premise}`).join('\n')}\n∴ ${argument.conclusion}`}
          />
        ))}</div>
        {lesson.arguments.some(argument => argument.note) && <div className="argument-notes">{lesson.arguments.filter(argument => argument.note).map(argument => <p key={argument.label}>{argument.note}</p>)}</div>}
      </LessonSection>

      <LessonSection index={3} title="Main Objections and Replies">
        <div className="objection-list">{lesson.objections.map(item => (
          <article className="objection-card" key={item.objection}>
            <p className="academic-index">OBJECTION</p><p className="objection-text">{item.objection}</p>
            <p className="reply-text"><b>Reply.</b> {item.reply}</p>
          </article>
        ))}</div>
      </LessonSection>

      <LessonSection index={4} title="Common Confusions">
        <ul className="confusion-list">{lesson.confusions.map(item => <li key={item}>{item}</li>)}</ul>
      </LessonSection>

      <LessonSection index={5} title="Test Your Understanding">
        <LessonTest questions={cleanedQuestions} onFinish={onQuizComplete}/>
      </LessonSection>

      <LessonSection index={6} title="Further Reading">
        <ul className="further-reading">{lesson.reading.map(item => (
          <li key={item.title}><h3>{item.title}</h3><p className="reading-author">{item.author}</p><p>{item.note}</p></li>
        ))}</ul>
      </LessonSection>

      <section className="reflection">
        <h3>Personal Reflection</h3>
        <p>How does the concept of substance illuminate your understanding of personal identity?</p>
        <textarea data-testid="lesson-personal-notes-input" value={notes} onChange={event => onNotesChange(event.target.value)} placeholder="Write your reflection..."/>
        <button type="button" onClick={onSaveNotes}>Save Reflection</button>
      </section>
      <LessonAction type="button" icon={ArrowRight} className="complete" data-testid="lesson-mark-complete-button" onClick={onComplete}>Mark Lesson Complete &amp; Advance</LessonAction>
    </article>
  )
}
