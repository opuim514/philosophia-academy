export default function LessonAction({ icon: Icon, iconClassName = '', children, className = '', ...props }) {
  return (
    <button className={`gold-button lesson-action ${className}`.trim()} {...props}>
      {Icon ? <Icon className={`lesson-action-icon ${iconClassName}`.trim()} aria-hidden="true"/> : null}
      {children}
    </button>
  )
}
