import { useState } from 'react'
import { ArrowRight, Brain, Compass, Sparkles, Target } from 'lucide-react'
import CourseProgress from './CourseProgress'

export default function Recommendations({ courses, onSelectCourse }) {
  const [recommendations,setRecommendations]=useState(null)
  const suggestions=[
    {courseId:'epis-101',priority:'Foundational',reason:'Begin by examining what counts as evidence and when a belief deserves to be called knowledge.'},
    {courseId:'meta-101',priority:'Core inquiry',reason:'Build a framework for thinking about being, identity, causality, and the structure of reality.'},
    {courseId:'ethi-101',priority:'Applied wisdom',reason:'Put philosophical reasoning to work on virtue, responsibility, and the good life.'},
  ]
  const generate=()=>setRecommendations(suggestions.map(item=>({...item,course:courses.find(course=>course.id===item.courseId)})).filter(item=>item.course))

  return (
    <div className="interactive-page recommendations-page">
      <header className="interactive-heading centered">
        <div className="recommendation-badge"><Brain/> PERSONAL STUDY GUIDE</div>
        <h1>Find Your Next Inquiry</h1>
        <p>A locally curated path through the academy’s courses, chosen to move from foundations to deeper questions.</p>
      </header>
      {!recommendations?(
        <section className="recommendation-intro">
          <div className="recommendation-icon"><Sparkles/></div>
          <h2>Discover a thoughtful place to begin</h2>
          <p>These suggestions use the course catalog in this demo. No account data or external AI service is required.</p>
          <button className="gold-button" onClick={generate}>Show my recommendations <Sparkles/></button>
        </section>
      ):(
        <section className="recommendation-results">
          <div className="recommendation-insight"><Target/><div><small>A SUGGESTED STUDY SEQUENCE</small><p>Start with the foundations of knowledge, move into the structure of reality, then apply what you have learned to the examined life.</p></div></div>
          {recommendations.map((item,index)=><article className="recommendation-card" key={item.course.id}>
            <div className="recommendation-rank">0{index+1}</div><div className="recommendation-copy"><small>{item.priority} · {item.course.category}</small><h2>{item.course.title}</h2><p>{item.course.description}</p><div><b>Why this course</b><p>{item.reason}</p></div><CourseProgress course={item.course}/><button className="gold-button" onClick={()=>onSelectCourse(item.course)}>Start Course <ArrowRight/></button></div>
          </article>)}
          <button className="recommendation-refresh" onClick={generate}><Compass/> Refresh study sequence</button>
        </section>
      )}
    </div>
  )
}
