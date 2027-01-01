import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import {
  Award, Bell, BookOpen, ChevronDown, ChevronRight, Compass, Flame,
  Brain, GraduationCap, LayoutDashboard, Library, Lightbulb, MessageCircle,
  Milestone, Search, Settings, Sparkles, Sun, Users, Zap, ArrowLeft, ArrowRight, Clock3, Check, LockKeyhole,
  Send, Bookmark, Menu, X, UserRound, Scale, Target
} from 'lucide-react'
import AcademicLesson from './AcademicLesson'
import Disputation from './Disputation'
import Recommendations from './Recommendations'
import Quiz from './Quiz'
import CoursesCatalog from './CoursesCatalog'
import CourseArtworkImage from './CourseArtworkImage'
import SpotlightCard from './SpotlightCard'
import { pathLessonContent } from './lib/pathLessonContent'
import { askTutor, localFallback } from './lib/aiTutor'
import CourseProgress from './CourseProgress'
import PathLessonReader from './PathLessonReader'
import { courseQuizzes } from './lib/courseQuizzes'
import { completeLesson, coursePercent, resumeLesson, resumePoint, saveQuizResult, visitLesson } from './lib/progress'
import './App.css'
import './ReferenceTheme.css'
import './Atmosphere.css'

const bustImage = `${import.meta.env.BASE_URL}images/academy-bust.png`

const courses = [
  { id:'meta-101', category:'Metaphysics', code:'MET-01', title:'Introduction to Metaphysics', instructor:'Dr. Julian K. Vance', lessons:21, duration:'24 Hours', level:'Intermediate', description:'Examine ontology, causality, the problem of universals, and the architecture of possible worlds from Aristotle to Kripke.', image:'https://images.unsplash.com/photo-1521920592574-49e0b121c964?auto=format&fit=crop&w=900&q=85' },
  { id:'theo-201', category:'Theology', code:'THE-02', title:'Philosophy of Religion / Theology', instructor:'Prof. Beatrice Althaus', lessons:15, duration:'30 Hours', level:'Advanced', description:'Investigate cosmological, teleological, and ontological arguments, divine simplicity, and the problem of evil across traditions.', image:'https://images.unsplash.com/photo-1591865986097-77712322981b?auto=format&fit=crop&w=900&q=85' },
  { id:'epis-101', category:'Epistemology', code:'EPI-03', title:'Epistemology: The Anatomy of Knowledge and Doubt', instructor:'Dr. Marcus Chen', lessons:16, duration:'20 Hours', level:'Foundational', description:'What justifies belief? Explore foundationalism, coherentism, reliabilism, and Cartesian skepticism.', image:'https://images.unsplash.com/photo-1660700023707-d65c9b1e4e59?auto=format&fit=crop&w=900&q=85' },
  { id:'ethi-101', category:'Ethics & Politics', code:'ETH-04', title:'Normative Ethics: Virtue, Duty & The Good Life', instructor:'Dr. Elena Rostova', lessons:20, duration:'28 Hours', level:'Foundational', description:'Aristotelian eudaimonia, Kantian deontology, and utilitarianism in modern ethical dilemmas.', image:'https://images.pexels.com/photos/21378353/pexels-photo-21378353.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { id:'logi-101', category:'Logic & Debate', code:'LOG-05', title:'Foundations of Philosophy & Argumentation', instructor:'Prof. David Sterling', lessons:21, duration:'18 Hours', level:'Essential', description:'Build a grounding in philosophical questions, logic, fallacy recognition, and Socratic inquiry.', image:'https://images.pexels.com/photos/11003040/pexels-photo-11003040.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { id:'dial-301', category:'Logic & Debate', code:'DIA-06', title:'How to Argue Clearly and Fairly', instructor:'Dr. Julian K. Vance', lessons:14, duration:'22 Hours', level:'Advanced', description:'Practice steelmanning, clear rebuttals, and fair philosophical discussion through dialectic.', image:'https://images.unsplash.com/photo-1525078156886-afd74cba47e0?auto=format&fit=crop&w=900&q=85' }
]

const learningPaths = [
  { title:'Foundations of Philosophy & Argumentation', description:'Core questions · argument structure · clear and fair debate', lessons:21, courseId:'logi-101' },
  { title:'Introduction to Metaphysics', description:'Being · substance · causality', lessons:21, courseId:'meta-101' },
  {
    title:'Philosophy of Religion / Theology',
    description:'Faith and reason · philosophical theism · the problem of evil',
    lessons:15,
    courseId:'theo-201',
    outline:[
      ['What Is Philosophy of Religion?','Map the questions this field asks and how it differs from devotional study.'],
      ['Faith, Reason, and Their Limits','Distinguish trust, evidence, and argument without treating them as simple opposites.'],
      ['Revelation and Tradition','Consider how religious sources enter philosophical reflection.'],
      ['Contingency and Necessary Being','Ask why anything exists and what it would mean for something to exist necessarily.'],
      ['The Cosmological Argument','Trace an argument from causes or contingency to a first or necessary explanation.'],
      ['The Teleological Argument','Examine how order and apparent purpose can support arguments for design.'],
      ['The Ontological Argument','Explore an argument that reasons from the concept of God toward existence.'],
      ['Divine Goodness, Power, and Knowledge','Clarify the central attributes commonly ascribed to God.'],
      ['Divine Simplicity','Ask what it means to say that God is not made up of parts.'],
      ['The Problem of Evil: Logical Form','Study the claim that evil conflicts with an all-good, all-powerful God.'],
      ['The Problem of Evil: Evidence and Experience','Consider whether the amount and kinds of suffering count against theism.'],
      ['Theodicies and Their Limits','Compare proposed explanations of suffering and ask what they can—and cannot—justify.'],
      ['Christ and Human Suffering','Reflect on the Christian claim that Christ enters into human suffering.'],
      ['Resurrection Hope and the Unanswered Objection','Explore hope without treating it as permission for cruelty or a complete solution.'],
      ['What Would Count as an Answer?','Bring the arguments together and identify what remains unresolved.']
    ]
  },
  {
    title:'How to Argue Clearly and Fairly',
    description:'Claims · evidence · objections and replies',
    lessons:14,
    courseId:'dial-301',
    outline:[
      ['What Is an Argument?','Recognize an argument as reasons offered in support of a conclusion.'],
      ['Claims, Premises, and Conclusions','Identify the parts of an argument and make the conclusion explicit.'],
      ['Reconstructing an Argument Charitably','Restate a position clearly before evaluating it.'],
      ['Validity and Soundness','Separate logical form from the truth of an argument’s premises.'],
      ['Deduction, Induction, and Abduction','Compare common ways arguments support their conclusions.'],
      ['Evidence, Examples, and Generalization','Ask whether evidence is relevant, representative, and sufficient.'],
      ['Hidden Assumptions','Find unstated premises and test whether the argument depends on them.'],
      ['Counterexamples and Scope','Use counterexamples carefully and avoid making claims broader than the evidence.'],
      ['Recognizing Common Fallacies','Spot familiar reasoning errors without using labels as substitutes for explanation.'],
      ['Relevance and Burden of Proof','Keep discussion focused and clarify who needs to support which claim.'],
      ['Steelmanning an Opposing View','Present the strongest reasonable version of a position before responding.'],
      ['Building a Clear Objection','Challenge a specific premise or inference with reasons.'],
      ['Replying Fairly','Answer the objection directly and acknowledge what it gets right.'],
      ['Argument Workshop: Present, Test, Revise','Apply the method to a real question and improve an argument after critique.']
    ]
  }
]

function readStoredArray(key) {
  const raw=localStorage.getItem(key)
  if(!raw) return []
  const value=JSON.parse(raw)
  return Array.isArray(value)?value:[]
}

function readStoredObject(key) {
  const raw=localStorage.getItem(key)
  if(!raw) return {}
  const value=JSON.parse(raw)
  return value&&typeof value==='object'&&!Array.isArray(value)?value:{}
}

const fadeUp = { hidden:{opacity:0,y:32}, visible:{opacity:1,y:0,transition:{duration:.8,ease:[.21,.47,.32,.98]}} }

function Brand({ compact=false }) {
  return (
    <div className="brand" data-testid="navbar-logo-link">
      <svg className="brand-mark" viewBox="0 0 54 54" aria-hidden="true">
        <defs><filter id="goldGlow"><feGaussianBlur stdDeviation="1.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
        <circle cx="27" cy="27" r="24" fill="#1B2338" stroke="#D4AF37" strokeWidth="1"/>
        <path d="M17 39V22l10-7 10 7v17M14 42h26M20 39V24m7 15V18m7 21V24" fill="none" stroke="#D4AF37" strokeWidth="2" filter="url(#goldGlow)"/>
        <path d="M27 10c-6 4-8 9-5 13 3-2 5-5 5-13Zm0 0c6 4 8 9 5 13-3-2-5-5-5-13Z" fill="#F4EFE6" stroke="#D4AF37" strokeWidth=".7"/>
      </svg>
      {!compact && <div><strong>PHILOSOPHIA</strong><span>ACADEMY OF WISDOM</span></div>}
    </div>
  )
}

function Landing({ enterApp, openSample }) {
  const [category, setCategory] = useState('All Faculties')
  const [menuOpen, setMenuOpen] = useState(false)
  const mouseX = useMotionValue(50)
  const mouseY = useMotionValue(50)
  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const rotateX = useSpring(tiltX, { stiffness: 100, damping: 24 })
  const rotateY = useSpring(tiltY, { stiffness: 100, damping: 24 })
  const reducedMotion = useReducedMotion()
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${mouseX}% ${mouseY}%, rgba(212,175,55,0.10), transparent 60%)`
  const visibleCourses = category === 'All Faculties' ? courses : courses.filter(c => c.category === category)

  const scrollTo = id => document.getElementById(id)?.scrollIntoView({behavior:'smooth'})
  const moveHero = event => {
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width))
    const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height))
    mouseX.set(x * 100)
    mouseY.set(y * 100)
    if (!reducedMotion) {
      tiltX.set((.5 - y) * 20)
      tiltY.set((x - .5) * 20)
    }
  }
  const resetHero = () => {
    tiltX.set(0)
    tiltY.set(0)
  }

  return (
    <main className="landing">
      <header className="public-nav">
        <Brand />
        <nav className={menuOpen ? 'open' : ''}>
          <button onClick={() => scrollTo('courses')} data-testid="navbar-courses-link">Courses</button>
          <button onClick={() => scrollTo('features')}>Philosophy</button>
          <button onClick={() => scrollTo('about')}>About</button>
          <button onClick={() => scrollTo('resources')}>Journal</button>
        </nav>
        <div className="nav-actions">
          <button className="text-button" onClick={enterApp} data-testid="navbar-signin-button">Sign In</button>
          <button className="gold-button small" onClick={enterApp} data-testid="navbar-signup-button">Begin Your Journey</button>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <section className="hero-section" onMouseMove={moveHero} onMouseLeave={resetHero}>
        <motion.div className="hero-spotlight" style={{ background: spotlight }} aria-hidden="true"/>
        <div className="constellation" aria-hidden="true"><div/><span/><span/><span/></div>
        <motion.div className="hero-copy" initial="hidden" animate="visible" variants={{visible:{transition:{staggerChildren:.12}}}}>
          <motion.div className="eyebrow" variants={fadeUp}>BEGIN YOUR JOURNEY TO WISDOM · Philosophia Academy</motion.div>
          <motion.h1 data-testid="hero-headline" variants={fadeUp}>
            <span>Master Philosophy,</span><span>Theology &amp; Critical Thinking</span>
          </motion.h1>
          <motion.p variants={fadeUp}>Your gateway to understanding theology, metaphysics, epistemology, ethics, logic, debate, and the art of philosophical inquiry through rigorous Socratic methods and classical masterworks.</motion.p>
          <motion.div className="hero-actions" variants={fadeUp}>
            <button className="gold-button" onClick={() => scrollTo('courses')} data-testid="hero-cta-explore-courses">Explore Academy Courses <ArrowRight size={17}/></button>
            <button className="outline-button" onClick={enterApp} data-testid="hero-cta-ai-tutor"><Sparkles size={17}/> Consult AI Socratic Tutor</button>
          </motion.div>
        </motion.div>
        <motion.div className="hero-visual" initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} transition={{duration:1.2,ease:[.16,1,.3,1]}}>
          <motion.div className="statue-frame" style={{ rotateX, rotateY }}>
            <img src={bustImage} alt="Classical marble bust in dramatic light"/>
          </motion.div>
          <div className="orbital ring-one"/>
          <div className="orbital ring-two"/>
          <motion.svg className="hero-orbit" viewBox="0 0 500 500" aria-hidden="true"
            animate={reducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}>
            <ellipse cx="250" cy="250" rx="226" ry="180" fill="none" stroke="rgba(212,175,55,.35)" strokeWidth="1"/>
            <circle cx="476" cy="250" r="3" fill="#D4AF37"/>
            <circle cx="24" cy="250" r="2" fill="#D4AF37"/>
          </motion.svg>
        </motion.div>
        <motion.blockquote className="hero-quote"
          initial={reducedMotion ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .8, delay: reducedMotion ? 0 : .6, ease: [.16,1,.3,1] }}>
          “The unexamined life is not worth living.”
          <cite>Socrates · Apology 38a</cite>
        </motion.blockquote>
        <div className="stats-bar">
          {[['12+','Comprehensive Courses','CURRICULUM'],['180+','In-Depth Lessons','LECTIONES'],['320+','Hours of Content','HORAE VERITATIS'],['14.5k','Seekers Enrolled','DISCIPULI']].map(([value,label,latin]) =>
            <div key={latin}><strong>{value}</strong><span>{label}</span><small>{latin}</small></div>)}
        </div>
      </section>

      <div className="marquee"><div>THEOLOGIA <b>✦</b> METAPHYSICA <b>✦</b> EPISTEMOLOGIA <b>✦</b> ETHICA <b>✦</b> LOGICA <b>✦</b> DIALECTICA <b>✦</b> ARS COGITANDI <b>✦</b> SAPIENTIA VINCIT OMNIA</div></div>

      <motion.section id="features" className="section features" initial="hidden" whileInView="visible" viewport={{once:true,amount:.15}} variants={fadeUp}>
        <div className="section-heading"><div><small>LIBER I · CAPUT I</small><h2>Why Choose Philosophia Academy?</h2></div><p>Transcending shallow summaries through deep conceptual architecture and dialectic rigor.</p></div>
        <div className="bento-grid">
          <article className="bento large" data-testid="bento-feature-deep_understanding"><div className="bento-copy"><small>ROMAN I</small><h3>Deep Understanding,<br/>Not Soundbites</h3><p>Trace foundational questions from pre-Socratic cosmologies through Scholastic disputation and Modern existentialism.</p></div><div className="lineage"><span/><span/><span/><span/><i>Aristotle</i><i>Kant</i><i>Heidegger</i></div></article>
          <article className="bento compact" data-testid="bento-feature-expert_instruction"><div className="seal">Σ</div><small>ROMAN II</small><h3>Expert Pedagogical Architecture</h3><p>Layered comprehension milestones and active reflection challenges.</p></article>
          <article className="bento compact" data-testid="bento-feature-practical_wisdom"><div className="compass">✧</div><small>ROMAN III</small><h3>Practical Wisdom <em>(Phronesis)</em></h3><p>An operating system for ethical decisions and cognitive resilience.</p></article>
          <article className="bento wide" data-testid="bento-feature-ai_socratic_tutor"><div className="bento-copy"><small>ROMAN IV</small><h3>The Living Dialectic</h3><p>Test your premises against our custom Socratic AI tutor.</p></div><div className="mini-dialogue"><div className="avatar">Σ</div><div><span>TUTOR</span><p>What do you mean by “free” in “free will”?</p></div></div></article>
        </div>
      </motion.section>

      <section className="start-here-section">
        <article className="start-here-card">
          <small><Sparkles/> A GENTLE PLACE TO BEGIN</small>
          <div>
            <h2>Start Here</h2>
            <p>Try a short lesson before choosing a course</p>
          </div>
          <button className="gold-button" data-testid="start-here-link" onClick={openSample}>Read the sample lesson <ArrowRight/></button>
        </article>
      </section>

      <motion.section id="courses" className="section courses" initial="hidden" whileInView="visible" viewport={{once:true,amount:.1}} variants={fadeUp}>
        <div className="section-heading"><div><small>CURRICULUM · FACULTATES SEX</small><h2>Explore Our Courses</h2></div><p>Six cornerstone faculties forming the quadrivium of philosophical excellence.</p></div>
        <div className="filters">{['All Faculties','Theology','Metaphysics','Epistemology','Ethics & Politics','Logic & Debate'].map(item => <button key={item} className={category===item?'active':''} onClick={() => setCategory(item)}>{item}</button>)}</div>
        <div className="course-grid">{visibleCourses.map((course,index) =>
          <SpotlightCard as="article" className="course-card" key={course.id} data-testid={`course-card-${course.id}`} onClick={() => enterApp(course)}>
            <div className="course-image"><CourseArtworkImage src={course.image}/><span>{course.code}</span><b>0{index+1}</b></div>
            <div className="course-body"><small>{course.category} · {course.level}</small><h3>{course.title}</h3><p>{course.description}</p><CourseProgress course={course}/><div className="course-meta"><span><UserRound/> {course.instructor}</span></div><div className="course-footer"><span><BookOpen/> {course.lessons} lessons</span><span><Clock3/> {course.duration}</span><button data-testid={`course-enroll-btn-${course.id}`} onClick={(e)=>{e.stopPropagation();enterApp(course)}} aria-label={`Enroll in ${course.title}`}><ArrowRight/></button></div></div>
          </SpotlightCard>)}</div>
      </motion.section>

      <section id="about" className="cta-banner"><div><small>THE NEXT CHAPTER BEGINS WITH YOU</small><h2>Ready to Begin Your Intellectual Journey?</h2><p>Join thousands of thinkers reclaiming depth in an age of distraction.</p></div><div><button className="gold-button" onClick={enterApp}>Enroll in Philosophia Academy</button><button className="outline-button" onClick={enterApp}>Explore Free Syllabus Sample</button></div></section>
      <footer id="resources"><Brand/><p>Wisdom is not given. It is cultivated.</p><span>© 2026 Philosophia Academy</span></footer>
    </main>
  )
}

function SampleLesson({ onContinue, onBackToCourses }) {
  return (
    <main className="sample-lesson-page">
      <header className="sample-lesson-heading">
        <small>START HERE · A SHORT LESSON</small>
        <h1>Ivan’s Rebellion: Can Harmony Justify Suffering?</h1>
        <p>A first encounter with a difficult question in Dostoevsky’s <em>The Brothers Karamazov</em>.</p>
      </header>

      <article className="sample-lesson-content">
        <p>Ivan and Alyosha are brothers in Fyodor Dostoevsky’s <em>The Brothers Karamazov</em>. Ivan is troubled by a question about suffering; Alyosha is a novice monk who listens carefully and takes faith seriously.</p>
        <h2>Ivan’s objection</h2>
        <p>Ivan refuses to accept a final harmony—a future in which everything is made right—if innocent children have to suffer for that harmony to be achieved. Even if someone promises that all pain will eventually be healed, Ivan asks whether that future can make the suffering acceptable.</p>
        <section className="sample-orthodox-perspective">
          <small>AN EASTERN ORTHODOX PERSPECTIVE</small>
          <p>Christ enters into human suffering. The hope of resurrection does not make cruelty good or excuse it. This is a starting point for reflection, not a final answer that settles Ivan’s objection.</p>
        </section>
        <h2>A question to carry with you</h2>
        <p className="sample-lesson-final-question">What’s the difference between healing a wrong and justifying it?</p>
      </article>

      <footer className="sample-lesson-actions">
        <button className="gold-button" data-testid="sample-continue-button" onClick={onContinue}>Continue to Classical Theology <ArrowRight/></button>
        <button type="button" className="sample-back-to-courses" data-testid="sample-back-to-courses" onClick={onBackToCourses}><ArrowLeft/> Back to courses</button>
      </footer>
    </main>
  )
}

const navItems = [
  ['Home / Dashboard','LayoutDashboard','nav-dashboard','dashboard'],
  ['Explore Courses','Compass','nav-courses','catalog'],
  ['AI Socratic Tutor','Sparkles','nav-tutor','tutor'],
  ['Daily Disputation','Scale','nav-disputation','disputation'],
  ['Recommendations','Target','nav-recommendations','recommendations'],
  ['Quiz','Check','nav-quiz','quiz'],
  ['Learning Paths','Milestone','nav-paths','paths'],
  ['My Learning','BookOpen','nav-my-learning','learning'],
  ['Achievements','Award','nav-achievements','achievements'],
  ['Community Forum','Users','nav-forum','forum'],
  ['Resources & Glossary','Library','nav-resources','resources'],
  ['Settings','Settings','nav-settings','settings']
]
const icons = {LayoutDashboard,Compass,Sparkles,Scale,Target,Check,Milestone,BookOpen,Award,Users,Library,Settings}

function AppShell({ leaveApp, initialCourse, initialView='dashboard' }) {
  const [active,setActive]=useState(initialCourse?'courses':initialView)
  const [sidebar,setSidebar]=useState(false)
  const [selectedCourse,setSelectedCourse]=useState(initialCourse || courses[0])
  const [query,setQuery]=useState('')
  const [cream,setCream]=useState(false)
  const [xp,setXp]=useState(()=>Number(localStorage.getItem('philosophia-xp') || 55))

  useEffect(()=>{ if(initialCourse) setActive('courses') },[initialCourse])
  useEffect(()=>{ document.documentElement.classList.toggle('cream',cream)},[cream])

  const selectNav=(key)=>{
    setActive(key); setSidebar(false)
  }
  const [courseTab,setCourseTab]=useState('overview')
  const openCourse=(course,tab='overview')=>{
    if(!course) return
    setCourseTab(tab)
    setSelectedCourse(course)
    setActive('courses')
    setSidebar(false)
  }

  return (
    <div className="app-shell">
      <aside className={sidebar?'sidebar open':'sidebar'}>
        <div className="sidebar-brand"><Brand/><button onClick={()=>setSidebar(false)}><X/></button></div>
        <nav>{navItems.map(([name,icon,testId,key])=>{
          const Icon=icons[icon]
          return <button key={name} data-testid={testId} className={active===key?'active':''} onClick={()=>selectNav(key)}>{Icon&&<Icon/>}<span>{name}</span>{name==='AI Socratic Tutor'&&<b>AI</b>}</button>
        })}</nav>
        <div className="profile"><div className="avatar">AR</div><div><strong>Alex Rowan</strong><span>Classical Scholar</span></div><ChevronDown/></div>
      </aside>
      <div className="app-main">
        <header className="app-topbar">
          <button className="mobile-menu" onClick={()=>setSidebar(true)}><Menu/></button>
          <button className="global-search"><Search/><span>Studies in theology, philosophy, and the life of the mind</span><kbd>⌘ K</kbd></button>
          <div className="top-actions"><span className="streak"><Flame/> 2 Day Streak</span><span className="xp"><Zap/> {xp} XP</span><button onClick={()=>setCream(!cream)} aria-label="Toggle theme"><Sun/></button><button onClick={leaveApp} aria-label="Exit app"><Bell/></button></div>
        </header>
        <div className="app-content">
          {active==='dashboard'&&<Dashboard openCourse={openCourse} setActive={setActive}/>}
          {active==='catalog'&&<CoursesCatalog courses={courses} onSelectCourse={openCourse}/>}
          {active==='courses'&&<CoursesView key={selectedCourse.id} selected={selectedCourse} initialTab={courseTab} onBack={()=>{setCourseTab('overview');setActive('catalog')}}/>}
          {active==='tutor'&&<Tutor course={selectedCourse}/>}
          {active==='disputation'&&<Disputation onAwardPoints={points=>{const total=xp+points;localStorage.setItem('philosophia-xp',String(total));setXp(total)}}/>}
          {active==='recommendations'&&<Recommendations courses={courses} onSelectCourse={openCourse}/>}
          {active==='quiz'&&<Quiz course={selectedCourse} onBack={()=>setActive('courses')} onAwardPoints={points=>{const total=xp+points;localStorage.setItem('philosophia-xp',String(total));setXp(total)}}/>}
          {active==='achievements'&&<Achievements/>}
          {active==='resources'&&<Resources/>}
          {active==='forum'&&<Forum/>}
          {active==='learning'&&<Learning onSelectCourse={openCourse}/>}
          {active==='paths'&&<Paths onSelectCourse={openCourse}/>}
          {active==='settings'&&<SettingsView/>}
        </div>
      </div>
    </div>
  )
}

function Dashboard({setActive,openCourse}) {
  const totalLessons=courses.reduce((total,course)=>total+course.lessons,0)
  const totalHours=courses.reduce((total,course)=>total+Number.parseInt(course.duration,10),0)
  const features=[
    {icon:Brain,roman:'I',span:'large',title:'Deep Understanding, Not Soundbites',description:'Trace foundational questions from pre-Socratic cosmologies through Scholastic disputation and Modern existentialism. Grasp primary sources without dilution.'},
    {icon:GraduationCap,roman:'II',span:'compact',title:'Expert Pedagogical Architecture',description:'Every syllabus is designed with layered comprehension milestones, primary source glosses, and active reflection challenges.'},
    {icon:Lightbulb,roman:'III',span:'compact',title:'Practical Wisdom (Phronesis)',description:'Philosophy is an operating system for ethical decisions, cognitive resilience, and considered public discourse.'},
    {icon:Sparkles,roman:'IV',span:'large',title:'The Living Dialectic',description:'Test your premises with the Socratic tutor. It interrogates assumptions until truth begins to crystallize.'},
  ]
  const resume=resumePoint(courses)
  return <div className="dashboard">
    <section className="dashboard-hero">
      <div className="dashboard-hero-copy">
        <p className="dashboard-eyebrow"><Sparkles/> Begin Your Journey to Wisdom</p>
        <h1>BRING YOUR<br/><em>Big Questions</em></h1>
        <p className="dashboard-intro">Explore philosophy, faith, and what it means to be human, guided by the Eastern Orthodox Christian tradition. No background in philosophy or Orthodoxy needed.</p>
        <div className="dashboard-actions">
          <button className="gold-button" onClick={()=>setActive('catalog')}>Start Learning <ArrowRight/></button>
          <button className="outline-button" onClick={()=>setActive('tutor')}><Sparkles/> AI Recommendations</button>
        </div>
      </div>
      <div className="dashboard-art">
        <div className="dashboard-portrait"><img src={bustImage} alt="Classical marble philosopher bust"/></div>
        <div className="dashboard-orbit"/>
        <span className="dashboard-vertical left">VERITAS</span>
        <span className="dashboard-vertical right">VERITAS</span>
        <blockquote className="dashboard-quote">“The unexamined life is not worth living.”<small>SOCRATES · APOLOGY 38A</small></blockquote>
      </div>
    </section>
    <div className="dashboard-stats">
      {[[String(courses.length),'CURRICULUM','Comprehensive courses'],[String(totalLessons),'LECTIONES','In-depth lessons'],[`${totalHours}h`,'HORAE','Hours of content'],['5','VERBA','Glossary terms']].map(([value,label,caption])=>
        <div key={label}><small>{label}</small><strong>{value}</strong><span>{caption}</span></div>)}
    </div>
    <section className="home-features">
      <div className="home-section-heading"><div><small>OUR APPROACH</small><h2>Learn to Think Deeply</h2></div><p>Transcending shallow summaries through deep conceptual architecture and dialectic rigor.</p></div>
      <div className="home-feature-grid">{features.map(feature=>{
        const Icon=feature.icon
        return <article className={`home-feature ${feature.span}`} key={feature.roman}>
          <div className="home-feature-index"><span>{feature.roman}</span><Icon/></div>
          <h3>{feature.title}</h3><p>{feature.description}</p>
          {feature.roman==='IV'&&<button onClick={()=>setActive('tutor')}>Enter the dialogue <ArrowRight/></button>}
        </article>
      })}</div>
    </section>
    <section className="home-curriculum">
      <div className="home-section-heading"><div><small>CURRICULUM · FACULTATES SEX</small><h2>Your Curriculum</h2></div>      <button onClick={()=>setActive('catalog')}>Explore all courses <ArrowRight/></button></div>
      <div className="home-course-grid">{courses.slice(0,3).map((course,index)=>
        <SpotlightCard as="article" className="home-course-card" key={course.id}>
          <button className="home-course-image" onClick={()=>openCourse(course)} aria-label={`Open ${course.title}`}><CourseArtworkImage src={course.image}/><span>{course.code}</span><b>0{index+1}</b></button>
          <div className="home-course-content"><small>{course.category} · {course.level}</small><h3>{course.title}</h3><p>{course.description}</p><CourseProgress course={course} label="Continue your studies"/><div className="home-course-footer"><span><BookOpen/> {course.lessons} lessons</span><button className="home-course-open" onClick={()=>openCourse(course)}>Open course <span className="course-arrow"><ArrowRight/></span></button></div></div>
        </SpotlightCard>)}</div>
    </section>
    <div className="dash-grid">
      {resume&&<section className="current-course"><div className="course-banner"><img src={resume.course.image} alt=""/><div><small>CONTINUE WHERE YOU LEFT OFF · {resume.course.code}</small><h2>{resume.course.title}</h2><p>Lesson {String(resume.lessonIndex+1).padStart(2,'0')}</p></div></div><div className="progress-row"><div><span>{resume.percent}% complete</span><div className="progress"><i style={{width:`${resume.percent}%`}}/></div></div><button className="gold-button" onClick={()=>openCourse(resume.course,'reader')}>Resume Lesson <ArrowRight/></button></div></section>}
      <section className="daily-card" style={resume?undefined:{gridColumn:'1 / -1'}}><small>DAILY REFLECTION</small><div className="daily-icon">“</div><h3>What makes a human act voluntary?</h3><p>Consider the distinction between choice, intention, and external compulsion.</p><button>Write Reflection <ChevronRight/></button></section>
      <section className="activity"><div className="panel-title"><h3>Recent Study</h3><button>View all</button></div>{courses.slice(0,3).map(c=><div className="study-row" key={c.id}><div><b>{c.code}</b></div><span><strong>{c.title}</strong><small>{coursePercent(c)}% complete</small></span><ChevronRight/></div>)}</section>
      <section className="wisdom-score"><small>WEEKLY WISDOM</small><div className="score-ring"><span>68</span><small>/100</small></div><p><b>+12</b> points this week</p></section>
    </div>
  </div>
}

function CoursesView({selected,initialTab,onBack}) {
  const [tab,setTab]=useState(initialTab)
  const [lessonIndex,setLessonIndex]=useState(()=>resumeLesson(selected))
  const lessonEndRef=useRef(null)
  useEffect(()=>{
    if(tab!=='reader') return
    visitLesson(selected.id,lessonIndex)
    const end=lessonEndRef.current
    const reached=()=>end.getBoundingClientRect().bottom<=window.innerHeight
    // A lesson that fits on screen is completed by its button or quiz instead.
    if(reached()) return
    const onScroll=()=>{
      if(!reached()) return
      completeLesson(selected.id,lessonIndex)
      window.removeEventListener('scroll',onScroll,true)
    }
    window.addEventListener('scroll',onScroll,true)
    return ()=>window.removeEventListener('scroll',onScroll,true)
  },[tab,lessonIndex,selected.id])
  const [reflection,setReflection]=useState(()=>localStorage.getItem(`lesson-notes-${selected.id}`) || '')
  const [saved,setSaved]=useState(false)
  const [font,setFont]=useState('serif')
  const [quizIndex,setQuizIndex]=useState(0)
  const [answers,setAnswers]=useState([])
  const [submitted,setSubmitted]=useState(false)
  const coursePath=learningPaths.find(path=>path.courseId===selected.id)
  const metaphysicsSyllabus=['The Problem of Being','Substance & Accidents','Causality & Act','Possibility & Necessity']
  const syllabus=coursePath?.outline?.map(([title])=>title)
    || (selected.id==='meta-101'?metaphysicsSyllabus:Array.from({length:selected.lessons},(_,index)=>`Lesson ${String(index+1).padStart(2,'0')}`))
  const currentLessonTitle=selected.id==='meta-101'&&lessonIndex===1
    ?'Anatomy of Substance'
    :syllabus[lessonIndex]||selected.title
  const currentPathLesson=coursePath?.outline?.[lessonIndex]
    ?pathLessonContent[selected.id][currentLessonTitle]
    :null
  const quiz=courseQuizzes[selected.id]
  const choose=i=>{ if(submitted)return; const n=[...answers];n[quizIndex]=i;setAnswers(n)}
  const score=answers.filter((a,i)=>a===quiz[i][2]).length
  const finishQuiz=(correctCount,total)=>{
    saveQuizResult(selected,correctCount,total)
    completeLesson(selected.id,lessonIndex)
  }
  const next=()=>{
    if(quizIndex<quiz.length-1) { setQuizIndex(quizIndex+1); return }
    finishQuiz(score,quiz.length)
    setSubmitted(true)
  }
  const markComplete=()=>{
    completeLesson(selected.id,lessonIndex)
    setTab('quiz')
  }
  return <div className="courses-view">
    <button className="back-link" onClick={onBack}><ArrowLeft/> BACK TO CATALOGUE</button>
    <div className="course-detail-hero"><div><small>{selected.category} · {selected.code}</small><h1>{selected.title}</h1><p>with {selected.instructor}</p></div><img src={selected.id==='logi-101'?bustImage:selected.image} alt=""/></div>
    <div className="detail-tabs"><button className={tab==='overview'?'active':''} onClick={()=>setTab('overview')}>Course Overview</button><button className={tab==='reader'?'active':''} onClick={()=>setTab('reader')}>Lesson Reader</button><button className={tab==='quiz'?'active':''} onClick={()=>setTab('quiz')}>Quiz</button></div>
    {tab==='overview'&&<div className="course-detail-grid"><aside className="syllabus"><h3>Syllabus</h3>{syllabus.slice(0,4).map((title,i)=><details open={i===lessonIndex} key={title}><summary><span>Lesson {String(i+1).padStart(2,'0')}</span><b>{title}</b>{i>1?<LockKeyhole/>:<ChevronDown/>}</summary><button className={i===lessonIndex?'lesson active':'lesson'} onClick={()=>{setLessonIndex(i);setTab('reader')}}><span>{String(i+1).padStart(2,'0')}</span><p>{title}<small>{i===lessonIndex?'Current lesson':'Open lesson'}</small></p></button></details>)}</aside><div className="overview-copy"><small>ABOUT THIS COURSE · {selected.code}</small><h2>{selected.title}</h2><p>{selected.description}</p></div></div>}
    {tab==='reader'&&<div className="reader-layout"><article className={`lesson-reader ${font}`}><div className="lesson-reader-heading"><small>{selected.category} · LESSON {String(lessonIndex+1).padStart(2,'0')}</small><h1>{currentLessonTitle}</h1><p>{selected.title}</p></div>{selected.id==='meta-101'?<AcademicLesson notes={reflection} onNotesChange={value=>{setReflection(value);setSaved(false)}} onSaveNotes={()=>{localStorage.setItem(`lesson-notes-${selected.id}`,reflection);setSaved(true)}} onComplete={markComplete} onQuizComplete={finishQuiz}/>:currentPathLesson?<PathLessonReader title={currentLessonTitle} summary={coursePath.outline[lessonIndex][1]} lesson={currentPathLesson}/>:<p>{selected.description}</p>}{selected.id!=='meta-101'&&<button className="gold-button" onClick={markComplete}>Mark lesson complete <ArrowRight/></button>}{saved&&<p className="reflection-saved" role="status">Reflection saved to your lesson notes.</p>}<div ref={lessonEndRef}/></article><aside className="marginalia"><div className="font-toggle"><button className={font==='serif'?'active':''} onClick={()=>setFont('serif')}>Serif</button><button className={font==='sans'?'active':''} onClick={()=>setFont('sans')}>Sans</button></div><h3>Marginalia</h3><div><small>{selected.code}</small><b>{selected.category}</b><p>{selected.description}</p></div></aside></div>}
    {tab==='quiz'&&<div className="quiz"><div className="quiz-progress"><span>Question {quizIndex+1} of {quiz.length}</span><div><i style={{width:`${((quizIndex+1)/quiz.length)*100}%`}}/></div></div>{submitted?<div className="score"><small>ASSESSMENT COMPLETE</small><h2>{score===quiz.length?'Distinguished Dialectician':score>=2?'Accomplished Scholar':'Aspiring Philosopher'}</h2><strong>{score}/{quiz.length}</strong><p>You answered {score} of {quiz.length} questions correctly.</p><button className="gold-button" onClick={()=>{setSubmitted(false);setQuizIndex(0);setAnswers([])}}>Retake Quiz</button></div>:<><h2>{quiz[quizIndex][0]}</h2><div className="quiz-options">{quiz[quizIndex][1].map((o,i)=><button key={o} data-testid={`quiz-option-${i}`} className={answers[quizIndex]===i?'selected':''} onClick={()=>choose(i)}><span>{['A','B','C','D'][i]}</span>{o}</button>)}</div>{answers[quizIndex]!=null&&<p className={answers[quizIndex]===quiz[quizIndex][2]?'feedback correct':'feedback wrong'}>{answers[quizIndex]===quiz[quizIndex][2]?'Correct.':'Not quite. Review the foundational distinction and try this lesson again.'}</p>}<button className="gold-button" data-testid="quiz-submit-button" disabled={answers[quizIndex]==null} onClick={next}>{quizIndex===quiz.length-1?'Submit Assessment':'Continue'} <ArrowRight/></button></>}</div>}
  </div>
}

const tutorPersonas=[
  {id:'tutor',name:'Tutor',description:'Warm, erudite, concise'},
  {id:'socrates',name:'Socrates',description:'Explores assumptions through dialogue'},
  {id:'aristotle',name:'Aristotle',description:'Defines terms and classifies causes'},
  {id:'aquinas',name:'Aquinas',description:'Objections, then a considered reply'},
]
const tutorGreetings={
  tutor:'Welcome. I can help you examine concepts, arguments, or a lesson. What question shall we explore?',
  socrates:'I know nothing, save that you wish to learn. What do you believe, and why do you believe it?',
  aristotle:'Let us begin by defining our terms. What is the question you wish to examine?',
  aquinas:'Peace be with you. State the difficulty plainly, and we shall reason through the objections.',
}

function Tutor({course}) {
  const storageKey='philosophia-tutor-threads'
  const [persona,setPersona]=useState('tutor')
  const [threads,setThreads]=useState(()=>{
    const stored=localStorage.getItem(storageKey)
    if(!stored) return Object.fromEntries(tutorPersonas.map(item=>[item.id,[{role:'assistant',text:tutorGreetings[item.id]}]]))
    return JSON.parse(stored)
  })
  const [input,setInput]=useState('')
  const [busy,setBusy]=useState(false)
  const [pinned,setPinned]=useState(false)
  const messages=threads[persona]||[{role:'assistant',text:tutorGreetings[persona]}]
  const personaName=tutorPersonas.find(item=>item.id===persona)?.name||'Tutor'
  const messagesEndRef=useRef(null)

  useEffect(()=>{
    localStorage.setItem(storageKey,JSON.stringify(threads))
    messagesEndRef.current?.scrollIntoView({behavior:'smooth'})
  },[threads,storageKey])

  const send=async (value=input)=>{
    const prompt=value.trim()
    if(!prompt||busy) return
    const history=messages
    const userMessage={role:'user',text:prompt}
    setInput('')
    setBusy(true)
    setPinned(false)
    setThreads(previous=>({...previous,[persona]:[...(previous[persona]||[{role:'assistant',text:tutorGreetings[persona]}]),userMessage]}))
    try {
      const text=await askTutor(persona,[...history,userMessage],course?`${course.title}: ${course.description}`:'')
      const reply={role:'assistant',text}
      setThreads(previous=>({...previous,[persona]:[...(previous[persona]||history),reply]}))
    } catch (error) {
      console.error('AI tutor unavailable:',error)
      const reply={role:'assistant',text:`AI tutor unavailable. Local fallback:\n\n${localFallback(prompt,persona)}`}
      setThreads(previous=>({...previous,[persona]:[...(previous[persona]||history),reply]}))
    } finally {
      setBusy(false)
    }
  }

  const pinLatest=()=>{
    const latest=[...messages].reverse().find(item=>item.role==='assistant')
    if(!latest) return
    const key=`lesson-notes-${course?.id||'general'}`
    const current=localStorage.getItem(key)||''
    localStorage.setItem(key,[current,`Tutor · ${personaName}: ${latest.text}`].filter(Boolean).join('\n\n'))
    setPinned(true)
  }

  const quickQuestions=['Explain the ontological argument','What is the problem of evil?','How does epistemology relate to faith?','Explain moral realism']
  return <div className="tutor-page">
    <header className="tutor-page-heading"><div className="tutor-local-badge"><Brain/> AI PHILOSOPHY TUTOR</div><h1>Personal Philosophy Tutor</h1><p>Messages and course context are sent to the tutor service and OpenAI to generate responses. Conversation history is also saved in this browser.</p></header>
    <div className="persona-selector">{tutorPersonas.map(item=><button key={item.id} className={persona===item.id?'active':''} onClick={()=>{setPersona(item.id);setPinned(false)}}>{item.name}</button>)}</div>
    <p className="persona-description">{tutorPersonas.find(item=>item.id===persona)?.description}{course?` · Lesson context: ${course.title}`:''}</p>
    <section className="tutor-conversation">
      <header><span className="avatar">Σ</span><div><strong>{personaName}</strong><small>AI dialogue · local fallback when unavailable</small></div><button onClick={pinLatest} aria-label="Pin response to lesson notes"><Bookmark/></button></header>
      <div className="tutor-messages">{messages.map((message,index)=><div className={`tutor-message ${message.role}`} key={`${persona}-${index}`}>{message.role==='assistant'&&<span className="avatar">Σ</span>}<p>{message.text}</p></div>)}{busy&&<div className="tutor-thinking">Considering your question…</div>}<div ref={messagesEndRef}/></div>
      {pinned&&<p className="tutor-pinned" role="status">Tutor response saved to local lesson notes.</p>}
      {messages.length<=1&&<div className="tutor-quick-questions">{quickQuestions.map((question,index)=><button key={question} data-testid={`tutor-prompt-chip-${index}`} onClick={()=>setInput(question)}>{question}</button>)}</div>}
      <div className="tutor-compose"><textarea value={input} maxLength={2000} data-testid="tutor-message-input" onChange={event=>setInput(event.target.value)} onKeyDown={event=>{if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();send()}}} placeholder="Ask a question about philosophy or this lesson…"/><button data-testid="tutor-send-button" disabled={!input.trim()||busy} onClick={()=>send()}><Send/></button></div>
    </section>
    <aside className="tutor-tips"><Sparkles/><div><strong>Pro tips for inquiry</strong><p>Ask for an explanation, a counterargument, or a concrete example. AI responses can be mistaken.</p></div></aside>
  </div>
}

function Achievements(){
  const [studyToday]=useState(()=>new Date())
  const xp=Number(localStorage.getItem('philosophia-xp')||55)
  const completed=readStoredArray('philosophia-completed-lessons')
  const quizzes=readStoredArray('philosophia-quiz-results')
  const disputations=readStoredArray('philosophia-disputations')
  const tutorThreads=JSON.parse(localStorage.getItem('philosophia-tutor-threads')||'{}')
  const tutorQuestions=Object.values(tutorThreads).reduce((total,thread)=>total+thread.filter(message=>message.role==='user').length,0)
  const studyDates=new Set(disputations.map(entry=>entry.date).filter(Boolean))
  const streakCursor=new Date(studyToday)
  if(!studyDates.has(streakCursor.toLocaleDateString('en-CA'))) streakCursor.setDate(streakCursor.getDate()-1)
  let currentStreak=0
  while(studyDates.has(streakCursor.toLocaleDateString('en-CA'))){
    currentStreak+=1
    streakCursor.setDate(streakCursor.getDate()-1)
  }
  const records=[
    {n:'Socratic Inquirer',d:'Asked 10 questions to the local tutor',t:'Gold',u:tutorQuestions>=10,progress:`${Math.min(tutorQuestions,10)}/10 questions`},
    {n:'Ontological Cartographer',d:'Completed the Metaphysics lesson',t:'Silver',u:completed.includes('meta-101'),progress:completed.includes('meta-101')?'Lesson completed':'Lesson in progress'},
    {n:'Dialectical Steelman',d:'Score 100% on a course quiz',t:'Master',u:quizzes.some(result=>result.percent===100),progress:quizzes.some(result=>result.percent===100)?'Perfect score':'Quiz not yet perfected'},
    {n:'Eudaimonic Sage',d:'Maintain a 14-day study streak',t:'Grand',u:currentStreak>=14,progress:`${currentStreak}/14 day streak`},
  ]
  const level=Math.floor(xp/100)+1
  return <div className="achievements-view"><div className="welcome compact-welcome"><div><small>YOUR INTELLECTUAL RECORD</small><h1>Achievements &amp; Honors</h1></div></div><section className="achievement-standing"><span><Award/></span><div><small>CURRENT STANDING</small><h2>Level {level}</h2><p>{records.filter(record=>record.u).length} of {records.length} marks earned · {xp.toLocaleString()} total XP</p></div><div className="achievement-xp"><span>{xp%100} / 100 XP TO NEXT LEVEL</span><i><b style={{width:`${xp%100}%`}}/></i></div></section><div className="seal-grid">{records.map(s=><article key={s.n} className={s.u?'':'locked'}><div className="achievement-seal">{s.u?'Σ':'?'}</div><small>{s.t} tier</small><h3>{s.n}</h3><p>{s.d}</p><span>{s.u?<><Check/> Unlocked</>:<><LockKeyhole/> {s.progress}</>}</span></article>)}</div><section className="leaderboard"><h2>Weekly Scholars</h2>{['Clara V.','Alex Rowan','Marcus L.','Elena R.','David S.','Theo K.'].map((name,i)=><div key={name}><b>{i+1}</b><div className="avatar">{name.split(' ').map(x=>x[0]).join('')}</div><strong>{name}</strong><span>{i===1?xp:[1520,1240,1180,980,870,760][i]} XP</span></div>)}</section></div>
}

function Resources(){
  const [query,setQuery]=useState(''),[filter,setFilter]=useState('All')
  const terms=[['Aporia','Epistemology','A state of puzzlement or impasse in inquiry.'],['Eudaimonia','Ethics','Human flourishing achieved through virtue and right activity.'],['Ontological','Metaphysics','Concerning the nature and categories of being.'],['Syllogism','Logic','A deduction consisting of a major premise, minor premise, and conclusion.'],['Theodicy','Theology','A justification of divine goodness amid the existence of evil.']]
  const filtered=terms.filter(t=>(filter==='All'||t[1]===filter)&&t[0].toLowerCase().includes(query.toLowerCase()))
  return <div className="resources-view"><div className="welcome compact-welcome"><div><small>LIBRARY · GLOSSARIUM</small><h1>Resources &amp; Glossary</h1></div></div><div className="resource-search"><Search/><input data-testid="glossary-search-input" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search 50+ philosophical terms..."/></div><div className="filters glossary-filters" data-testid="glossary-category-filter">{['All','Metaphysics','Epistemology','Theology','Ethics','Logic'].map(f=><button key={f} className={filter===f?'active':''} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="term-grid">{filtered.map(([name,cat,desc])=><article key={name}><small>{cat}</small><h3>{name}</h3><p>{desc}</p></article>)}</div></div>
}

function Forum(){
  const [topics,setTopics]=useState([{title:'Is moral realism compatible with evolutionary accounts of ethics?',author:'Clara Voss',replies:14},{title:'Share: Your strongest objection to Cartesian skepticism',author:'Marcus Liu',replies:8},{title:'Reading group: Aristotelian practical wisdom',author:'Elena Rostova',replies:21}])
  return <div className="forum-view"><div className="welcome compact-welcome"><div><small>AGORA · DIALOGUE</small><h1>Community Forum</h1></div><button className="gold-button" data-testid="forum-new-topic-button" onClick={()=>setTopics(t=>[{title:'Untitled inquiry—let us begin',author:'Alex Rowan',replies:0},...t])}>New Topic</button></div><div className="forum-list">{topics.map((t,i)=><article key={t.title+i}><div className="avatar">{t.author.split(' ').map(x=>x[0]).join('')}</div><div><small>DISCUSSION · {i+1} HOURS AGO</small><h3>{t.title}</h3><p>Started by {t.author}</p></div><span><MessageCircle/> {t.replies}</span></article>)}</div></div>
}

function Learning({onSelectCourse}){return <div><div className="welcome compact-welcome"><div><small>YOUR STUDIES</small><h1>My Learning</h1></div></div><div className="course-grid">{courses.slice(0,3).map(c=><SpotlightCard as="article" className="course-card" key={c.id} onClick={()=>onSelectCourse(c)}><div className="course-image"><CourseArtworkImage src={c.image}/><span>{c.code}</span></div><div className="course-body"><small>{c.category}</small><h3>{c.title}</h3><p>{c.description}</p><CourseProgress course={c}/><div className="course-footer"><span><BookOpen/> {c.lessons} lessons</span><button onClick={e=>{e.stopPropagation();onSelectCourse(c)}} aria-label={`Open ${c.title}`}><ArrowRight/></button></div></div></SpotlightCard>)}</div></div>}
function Paths({onSelectCourse}) {
  const storageKey='philosophia-path-progress'
  const [completedByPath,setCompletedByPath]=useState(()=>readStoredObject(storageKey))
  const toggleLesson=(courseId,lessonIndex)=>{
    const current=Array.isArray(completedByPath[courseId])?completedByPath[courseId]:[]
    const next=current.includes(lessonIndex)?current.filter(index=>index!==lessonIndex):[...current,lessonIndex]
    const updated={...completedByPath,[courseId]:next}
    localStorage.setItem(storageKey,JSON.stringify(updated))
    setCompletedByPath(updated)
    if(next.includes(lessonIndex)) visitLesson(courseId,lessonIndex)
  }

  return <div>
    <div className="welcome compact-welcome"><div><small>GUIDED CURRICULA</small><h1>Learning Paths</h1></div></div>
    <div className="path-grid">{learningPaths.map((path,index)=><article key={path.courseId}>
      <small>PATH 0{index+1}</small>
      <h2>{path.title}</h2>
      <p>{path.description}</p>
      <span>{path.lessons} lessons</span>
      {(()=>{
        const completedLessons=new Set(
          (Array.isArray(completedByPath[path.courseId])?completedByPath[path.courseId]:[])
            .filter(lessonIndex=>Number.isInteger(lessonIndex)&&lessonIndex>=0&&lessonIndex<path.lessons)
        )
        const progress=Math.round(completedLessons.size/path.lessons*100)
        return <>
          <div className="path-progress">
            <div><span>PATH PROGRESS</span><span>{completedLessons.size} / {path.lessons} COMPLETE</span></div>
            <div className="path-progress-track" role="progressbar" aria-label={`${path.title} progress`} aria-valuemin="0" aria-valuemax={path.lessons} aria-valuenow={completedLessons.size}>
              <i style={{width:`${progress}%`}}/>
            </div>
          </div>
          <details className="path-outline">
            <summary>{path.outline?'View full lessons':'View numbered lessons'} · {completedLessons.size}/{path.lessons} complete</summary>
            <ol>{Array.from({length:path.lessons},(_,lessonIndex)=>{
              const lessonNumber=String(lessonIndex+1).padStart(2,'0')
              const isComplete=completedLessons.has(lessonIndex)
              const entry=path.outline?.[lessonIndex]
              return <li key={lessonIndex}>
                {entry?(()=>{
                  const [title,summary]=entry
                  const lesson=pathLessonContent[path.courseId][title]
                  return <details className="path-lesson">
                    <summary><span>{lessonNumber}</span>{title}</summary>
                    <div className="path-lesson-content">
                      <p className="path-lesson-brief">{summary}</p>
                      {lesson.paragraphs.map((paragraph,paragraphIndex)=><p key={paragraphIndex}>{paragraph}</p>)}
                      <p className="path-lesson-practice"><strong>Practice</strong>{lesson.practice.replace(/^Practice:\s*/, '')}</p>
                      <p className="path-lesson-takeaway"><strong>Key idea</strong>{lesson.takeaway}</p>
                      <p className="path-lesson-reflection"><strong>Reflect</strong>{lesson.reflection}</p>
                    </div>
                  </details>
                })():<div className="path-progress-slot"><span>{lessonNumber} · Lesson {lessonNumber}</span></div>}
                <button className={`path-completion-button${isComplete?' is-complete':''}`} type="button" aria-pressed={isComplete} onClick={()=>toggleLesson(path.courseId,lessonIndex)}>{isComplete?'Completed':'Mark complete'}</button>
              </li>
            })}</ol>
          </details>
        </>
      })()}
      <button className="outline-button" onClick={()=>onSelectCourse(courses.find(course=>course.id===path.courseId))}>Enter Path <ArrowRight/></button>
    </article>)}</div>
  </div>
}
function SettingsView(){return <div className="settings-view"><div className="welcome compact-welcome"><div><small>ACADEMY PROFILE</small><h1>Settings</h1></div></div><section><h2>Study Preferences</h2><label>Display Name<input defaultValue="Alex Rowan"/></label><label>Email Address<input defaultValue="alex.rowan@example.com"/></label><button className="gold-button">Save Changes</button></section></div>}

export default function App() {
  const [mode,setMode]=useState('landing')
  const [selectedCourse,setSelectedCourse]=useState(null)
  useEffect(()=>{
    const lenis=new Lenis({duration:1.2,easing:t=>1-Math.pow(1-t,3)})
    let frame
    const raf=time=>{lenis.raf(time);frame=requestAnimationFrame(raf)}
    frame=requestAnimationFrame(raf)
    return()=>{cancelAnimationFrame(frame);lenis.destroy()}
  },[])
  const enterApp=course=>{setSelectedCourse(course||null);setMode('app');window.scrollTo(0,0)}
  const openClassicalTheology=()=>{
    setSelectedCourse(courses.find(course=>course.id==='theo-201')||courses[0])
    setMode('app')
    window.scrollTo(0,0)
  }
  const backToCourses=()=>{
    setSelectedCourse(null)
    setMode('catalog')
  }
  if(mode==='sample') return <SampleLesson onContinue={openClassicalTheology} onBackToCourses={backToCourses}/>
  if(mode==='catalog') return <AppShell leaveApp={()=>setMode('landing')} initialView="catalog"/>
  return mode==='landing'?<Landing enterApp={enterApp} openSample={()=>{setMode('sample');window.scrollTo(0,0)}}/>:<AppShell leaveApp={()=>setMode('landing')} initialCourse={selectedCourse}/>
}
