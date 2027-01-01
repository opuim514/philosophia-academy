import { coursePercent } from './lib/progress'

export default function CourseProgress({ course, label='Course progress' }) {
  const percent=coursePercent(course)
  return (
    <div className="home-course-progress" role="progressbar" aria-label={`${course.title} progress`} aria-valuemin="0" aria-valuemax="100" aria-valuenow={percent}>
      <div><span>{label}</span><strong>{percent}%</strong></div>
      <i><b style={{width:`${percent}%`}}/></i>
    </div>
  )
}
