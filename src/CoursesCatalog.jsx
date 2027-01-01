import { useMemo, useState } from 'react'
import { ArrowRight, BookOpen, Clock3 } from 'lucide-react'
import CourseProgress from './CourseProgress'
import CourseArtworkImage from './CourseArtworkImage'
import SpotlightCard from './SpotlightCard'

const disciplines=['All','Theology','Metaphysics','Epistemology','Ethics & Politics','Logic & Debate']
const levels=['All','Foundational','Essential','Intermediate','Advanced']

function CourseArtwork({ course, index }) {
  return (
    <div className="catalog-art">
      <CourseArtworkImage src={course.image} alt={`${course.title} illustration`}/>
      <span>{course.code}</span>
      <b>0{index+1}</b>
    </div>
  )
}

export default function CoursesCatalog({ courses, onSelectCourse }) {
  const [discipline,setDiscipline]=useState('All')
  const [level,setLevel]=useState('All')
  const filtered=useMemo(()=>courses.filter(course=>
    (discipline==='All'||course.category===discipline)&&
    (level==='All'||course.level===level)
  ),[courses,discipline,level])

  return (
    <main className="catalog-page">
      <header className="catalog-heading">
        <small>CURRICULUM</small>
        <h1>The Course <em>Catalogue</em></h1>
        <p>A reading programme in theology, philosophy, and critical reasoning. Choose a course, work through its lessons, and keep a record of what you have mastered.</p>
      </header>
      <div className="catalog-filters">
        <div><small>DISCIPLINE</small><div>{disciplines.map(item=><button type="button" className={discipline===item?'selected':''} key={item} onClick={()=>setDiscipline(item)}>{item}</button>)}</div></div>
        <div><small>LEVEL</small><div>{levels.map(item=><button type="button" className={level===item?'selected':''} key={item} onClick={()=>setLevel(item)}>{item}</button>)}</div></div>
      </div>
      <p className="catalog-count">{filtered.length} course{filtered.length===1?'':'s'} in this view</p>
      {filtered.length===0?(
        <div className="catalog-empty"><h2>No courses match this view</h2><p>Try another discipline or level.</p></div>
      ):(
        <div className="catalog-grid">{filtered.map((course,index)=><SpotlightCard as="button" type="button" className="catalog-card" key={course.id} onClick={()=>onSelectCourse(course)}>
          <CourseArtwork course={course} index={index}/>
          <div className="catalog-card-content">
            <small>{course.category} · {course.level}</small>
            <h2>{course.title}</h2><p>{course.description}</p>
            <CourseProgress course={course}/>
            <div className="catalog-card-footer"><span><BookOpen/>{course.lessons} lessons</span><span><Clock3/>{course.duration}</span><span className="course-arrow"><ArrowRight/></span></div>
          </div>
        </SpotlightCard>)}</div>
      )}
    </main>
  )
}
