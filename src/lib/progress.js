// Completed lessons and quiz results reuse the keys that Learning Paths and Achievements already read.
const LESSONS_KEY='philosophia-path-progress'
const RESULTS_KEY='philosophia-quiz-results'
const ACTIVITY_KEY='philosophia-course-activity'

function read(key,fallback) {
  try {
    const value=JSON.parse(localStorage.getItem(key))
    return value&&Array.isArray(value)===Array.isArray(fallback)&&typeof value==='object'?value:fallback
  } catch {
    return fallback
  }
}

const write=(key,value)=>localStorage.setItem(key,JSON.stringify(value))

export function completedLessons(course) {
  const stored=read(LESSONS_KEY,{})[course.id]
  if(!Array.isArray(stored)) return []
  return [...new Set(stored)].filter(index=>Number.isInteger(index)&&index>=0&&index<course.lessons)
}

export function coursePercent(course) {
  return Math.round(completedLessons(course).length/course.lessons*100)
}

export const currentLesson=courseId=>read(ACTIVITY_KEY,{})[courseId]?.lesson??0

export function visitLesson(courseId,lessonIndex) {
  write(ACTIVITY_KEY,{...read(ACTIVITY_KEY,{}),[courseId]:{lesson:lessonIndex,at:Date.now()}})
}

export function completeLesson(courseId,lessonIndex) {
  const all=read(LESSONS_KEY,{})
  const done=Array.isArray(all[courseId])?all[courseId]:[]
  if(!done.includes(lessonIndex)) write(LESSONS_KEY,{...all,[courseId]:[...done,lessonIndex]})
  // Achievements reads this list of course ids.
  const started=read('philosophia-completed-lessons',[])
  if(!started.includes(courseId)) write('philosophia-completed-lessons',[...started,courseId])
  visitLesson(courseId,lessonIndex)
}

// The last visited lesson, or the next unfinished one if that is already complete.
export function resumeLesson(course) {
  const done=new Set(completedLessons(course))
  let lessonIndex=currentLesson(course.id)
  if(!(lessonIndex>=0&&lessonIndex<course.lessons)) lessonIndex=0
  if(done.size<course.lessons) while(done.has(lessonIndex)) lessonIndex=(lessonIndex+1)%course.lessons
  return lessonIndex
}

export function saveQuizResult(course,correctCount,total) {
  const result={courseId:course.id,title:course.title,percent:Math.round(correctCount/total*100),correctCount,total,date:new Date().toLocaleDateString('en-CA')}
  write(RESULTS_KEY,[result,...read(RESULTS_KEY,[])])
  return result
}

// The most recently studied unfinished course, with the lesson to reopen.
export function resumePoint(courses) {
  const activity=read(ACTIVITY_KEY,{})
  const [course]=courses
    .filter(item=>{
      const done=completedLessons(item).length
      return done<item.lessons&&(done>0||activity[item.id])
    })
    .sort((a,b)=>(activity[b.id]?.at||0)-(activity[a.id]?.at||0))
  return course?{course,lessonIndex:resumeLesson(course),percent:coursePercent(course)}:null
}
