import { Fragment } from 'react'
import { lessonHeadings } from './lib/lessonHeadings'
import './PathLessonReader.css'

export default function PathLessonReader({ title, summary, lesson }) {
  const headings=lessonHeadings[title]||[]
  // The key idea breaks up the middle of the lesson.
  const calloutAfter=Math.ceil(lesson.paragraphs.length/2)-1

  return (
    <div className="path-lesson-content path-reader">
      <p className="path-reader-summary">{summary}</p>
      {lesson.paragraphs.map((paragraph,index)=>(
        <Fragment key={index}>
          {headings[index]&&<h2>{headings[index]}</h2>}
          <p>{paragraph}</p>
          {index===calloutAfter&&<aside className="lesson-callout path-lesson-takeaway"><strong>Key idea</strong>{lesson.takeaway}</aside>}
        </Fragment>
      ))}
      <aside className="lesson-callout path-lesson-practice"><strong>Practice</strong>{lesson.practice.replace(/^Practice:\s*/, '')}</aside>
      <aside className="lesson-callout path-lesson-reflection"><strong>Reflect</strong>{lesson.reflection}</aside>
    </div>
  )
}
