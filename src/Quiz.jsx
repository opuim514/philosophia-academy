import { useState } from 'react'
import { ArrowLeft, ArrowRight, Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react'

const coreQuestions=[
  {question:'Which question is central to metaphysics?',options:['What exists, and what is it to be?','How should a law be enforced?','Which actions produce pleasure?','How do we interpret a poem?'],correct_answer:'What exists, and what is it to be?',explanation:'Metaphysics investigates being, existence, identity, and the basic structure of reality.'},
  {question:'What is a valid deductive argument?',options:['One where true premises guarantee the conclusion','One with a conclusion most people accept','One that uses an example','One whose premises are all moral claims'],correct_answer:'One where true premises guarantee the conclusion',explanation:'Validity concerns the argument’s structure: if its premises are true, its conclusion must be true.'},
  {question:'For Aristotle, eudaimonia is best understood as…',options:['Human flourishing through a life of virtuous activity','A passing feeling of pleasure','A reputation bestowed by others','Freedom from all responsibilities'],correct_answer:'Human flourishing through a life of virtuous activity',explanation:'Eudaimonia is flourishing across a life, achieved through activity in accordance with virtue.'},
  {question:'What does epistemology study?',options:['Knowledge, belief, and justification','The best form of government','The nature of beauty alone','The history of ancient languages'],correct_answer:'Knowledge, belief, and justification',explanation:'Epistemology examines the nature, sources, limits, and justification of knowledge.'},
  {question:'A counterexample to a universal claim demonstrates that…',options:['At least one case makes the claim false','The claim is true by definition','The argument is necessarily invalid','The claim has no practical importance'],correct_answer:'At least one case makes the claim false',explanation:'A single genuine counterexample is enough to refute a universal claim.'},
]

const subjectQuestions={
  Metaphysics:[
    ['What does the principle of identity assert?',['A thing is itself','Every change is illusory','All properties are essential','Causes follow their effects'],'A thing is itself','The principle of identity states that each thing is identical with itself.'],
    ['In hylomorphism, a concrete substance is understood as…',['A compound of matter and form','A bundle of perceptions','A sequence of causes','An abstract universal'],'A compound of matter and form','Aristotle’s hylomorphic account describes physical substances through matter and form.'],
    ['An accidental change is one in which…',['A substance gains or loses a feature while remaining','A substance necessarily ceases to exist','A universal becomes a particular','A cause has no effect'],'A substance gains or loses a feature while remaining','Accidental change alters a feature without changing the substance into another kind of thing.'],
    ['A cause is called “final” when it names…',['The end or purpose for which something occurs','The material from which a thing is made','The event that happened first','The shape visible to an observer'],'The end or purpose for which something occurs','A final cause explains the end, function, or purpose toward which a process is directed.'],
    ['A universal is best contrasted with…',['A particular individual','A necessary truth','A formal cause','A possible world'],'A particular individual','Universals are repeatable features or kinds; particulars are individual instances.'],
  ],
  Theology:[
    ['A cosmological argument typically begins from…',['The existence or contingency of the world','The meaning of moral language','The structure of syllogisms','The definition of beauty'],'The existence or contingency of the world','Cosmological arguments reason from features of the cosmos, such as existence or contingency, toward a first cause or necessary being.'],
    ['The problem of evil asks how evil is compatible with…',['An all-good and all-powerful God','The validity of deduction','The existence of matter','Human linguistic conventions'],'An all-good and all-powerful God','The traditional problem of evil examines the apparent tension between evil and divine goodness and power.'],
    ['Divine simplicity, in classical theology, denies that God is…',['Composed of separable parts','A cause of anything','Knowable in any sense','Related to creation'],'Composed of separable parts','Classical divine simplicity holds that God is not composed of distinct metaphysical parts or principles.'],
    ['A teleological argument infers design or purpose from…',['Order or apparent goal-directedness','The existence of moral disagreement','The meaning of a word','The rules of formal logic'],'Order or apparent goal-directedness','Teleological arguments appeal to order, function, or apparent design in nature.'],
    ['The distinction between faith and reason asks about…',['Different ways of knowing and their relation','The difference between two substances','The causes of political authority','The form of an argument only'],'Different ways of knowing and their relation','Philosophical theology examines how rational inquiry and religious faith may relate.'],
  ],
  Epistemology:[
    ['A justified true belief account says knowledge requires…',['Truth, belief, and justification','Certainty and infallibility only','Agreement by a majority','A reliable memory alone'],'Truth, belief, and justification','The traditional account identifies knowledge with belief that is true and justified, though Gettier cases challenge its sufficiency.'],
    ['A Gettier case is designed to show that…',['Justified true belief may still fail to be knowledge','All beliefs are false','Evidence is never relevant','Truth depends on consensus'],'Justified true belief may still fail to be knowledge','Gettier cases present justified true beliefs that seem true by luck rather than knowledge.'],
    ['Foundationalism holds that some beliefs are…',['Basic and not justified by other beliefs','Always derived from testimony','True only by definition','Impossible to revise'],'Basic and not justified by other beliefs','Foundationalists explain justification through basic beliefs that do not depend on inferential support from other beliefs.'],
    ['Skepticism about the external world questions whether…',['We can know that a mind-independent world exists','Logic has any valid forms','Ethical claims can be debated','Language has meaning'],'We can know that a mind-independent world exists','External-world skepticism challenges whether our evidence can establish knowledge of a mind-independent reality.'],
    ['Reliabilism explains justification partly through…',['The reliability of the belief-forming process','The believer’s certainty alone','Social agreement','The simplicity of a definition'],'The reliability of the belief-forming process','Reliabilism connects epistemic justification or knowledge to processes that tend to produce true beliefs.'],
  ],
  'Ethics & Politics':[
    ['Virtue ethics primarily asks…',['What kind of person should I become?','Which rule is universally binding?','What beliefs are justified?','What exists independently?'],'What kind of person should I become?','Virtue ethics focuses on character, practical wisdom, and the traits needed to live well.'],
    ['Kant’s categorical imperative tests whether a maxim can be…',['Willed as a universal law','Used to maximize pleasure','Accepted by a majority','Derived from a consequence'],'Willed as a universal law','One formulation asks whether the principle of an action could be consistently willed as a universal law.'],
    ['Utilitarianism evaluates actions primarily by…',['Their consequences for overall well-being','The agent’s character alone','Whether they follow tradition','Their logical form'],'Their consequences for overall well-being','Utilitarian theories assess actions by their consequences, commonly in terms of aggregate welfare.'],
    ['Eudaimonia is most accurately described as…',['Flourishing over a life','A brief pleasant sensation','Obedience to any rule','Freedom from social life'],'Flourishing over a life','Aristotelian eudaimonia concerns living and acting well across a complete life.'],
    ['A social contract theory explains political authority through…',['Agreement or mutual justification among persons','The natural sciences','A divine command alone','The structure of language'],'Agreement or mutual justification among persons','Social contract approaches ground legitimate authority in an agreement or principle persons could reasonably accept.'],
  ],
  'Logic & Debate':[
    ['A sound argument is…',['Valid with true premises','Persuasive to most listeners','Valid with at least one true premise','An argument with a true conclusion only'],'Valid with true premises','Soundness requires both valid form and true premises.'],
    ['To steelman an opposing view is to…',['Present its strongest reasonable version','Reject it without examination','Change its conclusion','Focus only on weak examples'],'Present its strongest reasonable version','Steelmanning improves debate by engaging the strongest defensible form of an opposing argument.'],
    ['An argument is valid when…',['True premises could not lead to a false conclusion','Its conclusion is factually true','Its premises are widely accepted','It contains several examples'],'True premises could not lead to a false conclusion','Validity is a relation of logical consequence between premises and conclusion.'],
    ['An ad hominem fallacy occurs when someone…',['Attacks the person instead of addressing the argument','Uses a valid deduction','Provides relevant evidence','Defines a key term'],'Attacks the person instead of addressing the argument','An ad hominem substitutes an attack on the speaker for a response to the argument.'],
    ['The Socratic elenchus is a method of…',['Testing a claim through questions and implications','Listing historical dates','Accepting authority without challenge','Measuring physical objects'],'Testing a claim through questions and implications','The elenchus probes a position by examining its implications and consistency.'],
  ],
}

function buildQuestions(course) {
  const supplemental=subjectQuestions[course?.category]||subjectQuestions.Metaphysics
  return [
    ...coreQuestions,
    ...supplemental.map(([question,options,correct_answer,explanation])=>({question,options,correct_answer,explanation})),
  ]
}

function readArray(key) {
  const raw=localStorage.getItem(key)
  if(!raw) return []
  const value=JSON.parse(raw)
  return Array.isArray(value)?value:[]
}

export default function Quiz({ course, onBack, onAwardPoints }) {
  const questions=buildQuestions(course)
  const [index,setIndex]=useState(0)
  const [answers,setAnswers]=useState({})
  const [results,setResults]=useState(false)
  const current=questions[index]
  const correctCount=questions.filter((question,i)=>answers[i]===question.correct_answer).length
  const percent=Math.round(correctCount/questions.length*100)

  const submit=()=>{
    const date=new Date().toLocaleDateString('en-CA')
    const result={courseId:course?.id||'meta-101',title:course?.title||'Foundations of Inquiry',percent,correctCount,total:questions.length,date}
    localStorage.setItem('philosophia-quiz-results',JSON.stringify([result,...readArray('philosophia-quiz-results')]))
    const rewarded=readArray('philosophia-quiz-rewards')
    if(percent>=70&&!rewarded.includes(result.courseId)){
      localStorage.setItem('philosophia-quiz-rewards',JSON.stringify([...rewarded,result.courseId]))
      onAwardPoints?.(10)
    }
    setResults(true)
  }
  const reset=()=>{setIndex(0);setAnswers({});setResults(false)}

  return (
    <div className="interactive-page quiz-page">
      <button className="back-link" onClick={onBack}><ArrowLeft/> BACK TO COURSE</button>
      {!results?(
        <section className="quiz-panel">
          <header className="quiz-heading"><div><small>ACADEMY ASSESSMENT</small><h1>{course?.title||'Foundations of Inquiry'}</h1></div><span>{questions.length} QUESTIONS · PASS MARK 70%</span></header>
          <div className="quiz-progress-track"><i style={{width:`${((index+1)/questions.length)*100}%`}}/></div>
          <p className="quiz-count">QUESTION {index+1} OF {questions.length}</p>
          <h2>{current.question}</h2>
          <div className="quiz-answer-list">{current.options.map((option,i)=><button key={option} data-testid={`quiz-option-${i}`} className={answers[index]===option?'selected':''} aria-pressed={answers[index]===option} onClick={()=>setAnswers(prev=>({...prev,[index]:option}))}><span>{String.fromCharCode(65+i)}</span>{option}</button>)}</div>
          <div className="quiz-controls"><button className="outline-button" disabled={index===0} onClick={()=>setIndex(value=>value-1)}>Previous</button>{index<questions.length-1?<button className="gold-button" disabled={!answers[index]} onClick={()=>setIndex(value=>value+1)}>Next Question <ArrowRight/></button>:<button className="gold-button" data-testid="quiz-submit-button" disabled={Object.keys(answers).length<questions.length} onClick={submit}>Submit Quiz <CheckCircle2/></button>}</div>
          {Object.keys(answers).length<questions.length&&index===questions.length-1&&<p className="quiz-hint">Answer every question before submitting.</p>}
        </section>
      ):(
        <section className="quiz-results">
          <Award/>
          <small>ASSESSMENT COMPLETE</small>
          <h1>{percent===100?'Distinguished Dialectician':percent>=70?'Accomplished Inquirer':'Keep Questioning'}</h1>
          <strong>{percent}%</strong>
          <p>{correctCount} of {questions.length} answers correct.</p>
          <button className="gold-button" onClick={reset}><RotateCcw/> Retake Quiz</button>
          <div className="quiz-review">{questions.map((question,i)=>{const correct=answers[i]===question.correct_answer;return <article key={question.question}><h3>{correct?<CheckCircle2/>:<XCircle/>} {question.question}</h3><p>Your answer: {answers[i]||'Not answered'}</p>{!correct&&<p>Correct answer: {question.correct_answer}</p>}<small>{question.explanation}</small></article>})}</div>
        </section>
      )}
    </div>
  )
}
