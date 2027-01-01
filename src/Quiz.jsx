import { useState } from 'react'
import { ArrowLeft, ArrowRight, Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import { completeLesson, currentLesson, saveQuizResult } from './lib/progress'

const subjectQuestions={
  Metaphysics:[
    ['What does the principle of identity assert?',['A thing is itself','Every change is illusory','All properties are essential','Causes follow their effects'],'A thing is itself','The principle of identity states that each thing is identical with itself.'],
    ['In hylomorphism, a concrete substance is understood as…',['A compound of matter and form','A bundle of perceptions','A sequence of causes','An abstract universal'],'A compound of matter and form','Aristotle’s hylomorphic account describes physical substances through matter and form.'],
    ['An accidental change is one in which…',['A substance gains or loses a feature while remaining','A substance necessarily ceases to exist','A universal becomes a particular','A cause has no effect'],'A substance gains or loses a feature while remaining','Accidental change alters a feature without changing the substance into another kind of thing.'],
    ['A cause is called “final” when it names…',['The end or purpose for which something occurs','The material from which a thing is made','The event that happened first','The shape visible to an observer'],'The end or purpose for which something occurs','A final cause explains the end, function, or purpose toward which a process is directed.'],
    ['A universal is best contrasted with…',['A particular individual','A necessary truth','A formal cause','A possible world'],'A particular individual','Universals are repeatable features or kinds; particulars are individual instances.'],
    ['Which question is central to metaphysics?',['What exists, and what is it to be?','How should a law be enforced?','Which actions produce pleasure?','How do we interpret a poem?'],'What exists, and what is it to be?','Metaphysics investigates being, existence, identity, and the basic structure of reality.'],
    ['A necessary truth is one that…',['Could not have been false','Happens to be true today','Is believed by everyone','Is known only through the senses'],'Could not have been false','Necessary truths hold in every possible way things could have been.'],
    ['For Aristotle, the material cause of a statue is…',['The bronze from which it is made','The sculptor’s purpose','The shape of the figure','The act of carving'],'The bronze from which it is made','The material cause is that out of which something is made.'],
    ['The problem of personal identity asks…',['What makes someone the same person over time','Which government is just','Whether an argument is valid','What makes art beautiful'],'What makes someone the same person over time','It concerns persistence through change.'],
    ['Possible worlds are often used to analyze…',['Necessity and possibility','Grammar and spelling','Economic value','Historical dates'],'Necessity and possibility','A necessary claim is true in all possible worlds; a possible claim is true in at least one.'],
  ],
  Theology:[
    ['A cosmological argument typically begins from…',['The existence or contingency of the world','The meaning of moral language','The structure of syllogisms','The definition of beauty'],'The existence or contingency of the world','Cosmological arguments reason from features of the cosmos, such as existence or contingency, toward a first cause or necessary being.'],
    ['The problem of evil asks how evil is compatible with…',['An all-good and all-powerful God','The validity of deduction','The existence of matter','Human linguistic conventions'],'An all-good and all-powerful God','The traditional problem of evil examines the apparent tension between evil and divine goodness and power.'],
    ['Divine simplicity, in classical theology, denies that God is…',['Composed of separable parts','A cause of anything','Knowable in any sense','Related to creation'],'Composed of separable parts','Classical divine simplicity holds that God is not composed of distinct metaphysical parts or principles.'],
    ['A teleological argument infers design or purpose from…',['Order or apparent goal-directedness','The existence of moral disagreement','The meaning of a word','The rules of formal logic'],'Order or apparent goal-directedness','Teleological arguments appeal to order, function, or apparent design in nature.'],
    ['The distinction between faith and reason asks about…',['Different ways of knowing and their relation','The difference between two substances','The causes of political authority','The form of an argument only'],'Different ways of knowing and their relation','Philosophical theology examines how rational inquiry and religious faith may relate.'],
    ['Philosophy of religion differs from theology in that it…',['Need not reason from within a particular tradition','Never studies religious sources','Only lists facts about religions','Requires rejecting belief'],'Need not reason from within a particular tradition','Theology often reasons from within a tradition; philosophy of religion can also test claims for those who do not share it.'],
    ['Anselm’s ontological argument begins from…',['The concept of that than which nothing greater can be conceived','Order observed in nature','A chain of physical causes','Reports of religious experience'],'The concept of that than which nothing greater can be conceived','Ontological arguments reason from a concept of God, and the disputed step is from concept to reality.'],
    ['Omnipotence is often understood as the ability to do…',['Anything logically possible','Anything, including making contradictions true','Only what humans prefer','Nothing that involves free creatures'],'Anything logically possible','A square circle is an incoherent description, not a difficult task.'],
    ['A free-will defense argues that…',['God may permit some moral evil because freedom is valuable','Evil is an illusion','All suffering is deserved','Natural disasters are human choices'],'God may permit some moral evil because freedom is valuable','The defense addresses logical consistency without explaining every particular act of cruelty.'],
    ['The evidential problem of evil claims that the scale of suffering…',['Makes an all-good, all-powerful God less likely','Makes God logically impossible by definition','Has no bearing on belief','Proves that morality is subjective'],'Makes an all-good, all-powerful God less likely','Unlike the logical problem, the evidential problem concerns how actual suffering counts against theism.'],
  ],
  Epistemology:[
    ['A justified true belief account says knowledge requires…',['Truth, belief, and justification','Certainty and infallibility only','Agreement by a majority','A reliable memory alone'],'Truth, belief, and justification','The traditional account identifies knowledge with belief that is true and justified, though Gettier cases challenge its sufficiency.'],
    ['A Gettier case is designed to show that…',['Justified true belief may still fail to be knowledge','All beliefs are false','Evidence is never relevant','Truth depends on consensus'],'Justified true belief may still fail to be knowledge','Gettier cases present justified true beliefs that seem true by luck rather than knowledge.'],
    ['Foundationalism holds that some beliefs are…',['Basic and not justified by other beliefs','Always derived from testimony','True only by definition','Impossible to revise'],'Basic and not justified by other beliefs','Foundationalists explain justification through basic beliefs that do not depend on inferential support from other beliefs.'],
    ['Skepticism about the external world questions whether…',['We can know that a mind-independent world exists','Logic has any valid forms','Ethical claims can be debated','Language has meaning'],'We can know that a mind-independent world exists','External-world skepticism challenges whether our evidence can establish knowledge of a mind-independent reality.'],
    ['Reliabilism explains justification partly through…',['The reliability of the belief-forming process','The believer’s certainty alone','Social agreement','The simplicity of a definition'],'The reliability of the belief-forming process','Reliabilism connects epistemic justification or knowledge to processes that tend to produce true beliefs.'],
    ['What does epistemology study?',['Knowledge, belief, and justification','The best form of government','The nature of beauty alone','The history of ancient languages'],'Knowledge, belief, and justification','Epistemology examines the nature, sources, limits, and justification of knowledge.'],
    ['Coherentism holds that a belief is justified by…',['How well it fits within a system of beliefs','One infallible foundation','How strongly it is felt','How recently it was formed'],'How well it fits within a system of beliefs','Coherentists locate justification in mutual support among beliefs.'],
    ['A priori knowledge is knowledge that is…',['Justified independently of sense experience','Gained only by experiment','Based on testimony alone','Always about the future'],'Justified independently of sense experience','Mathematical and logical truths are common examples.'],
    ['Descartes used methodical doubt in order to…',['Find a certain foundation for knowledge','Show that nothing can ever be known','Replace reason with custom','Defend testimony above all'],'Find a certain foundation for knowledge','Doubt was a method for discovering what could not reasonably be doubted.'],
    ['Testimony can be a reasonable source of belief when…',['The source is reliable and there is no strong reason to doubt it','The speaker is confident','Many people repeat it','It confirms what we hoped'],'The source is reliable and there is no strong reason to doubt it','Confidence and repetition alone do not establish reliability.'],
  ],
  'Ethics & Politics':[
    ['Virtue ethics primarily asks…',['What kind of person should I become?','Which rule is universally binding?','What beliefs are justified?','What exists independently?'],'What kind of person should I become?','Virtue ethics focuses on character, practical wisdom, and the traits needed to live well.'],
    ['Kant’s categorical imperative tests whether a maxim can be…',['Willed as a universal law','Used to maximize pleasure','Accepted by a majority','Derived from a consequence'],'Willed as a universal law','One formulation asks whether the principle of an action could be consistently willed as a universal law.'],
    ['Utilitarianism evaluates actions primarily by…',['Their consequences for overall well-being','The agent’s character alone','Whether they follow tradition','Their logical form'],'Their consequences for overall well-being','Utilitarian theories assess actions by their consequences, commonly in terms of aggregate welfare.'],
    ['Eudaimonia is most accurately described as…',['Flourishing over a life','A brief pleasant sensation','Obedience to any rule','Freedom from social life'],'Flourishing over a life','Aristotelian eudaimonia concerns living and acting well across a complete life.'],
    ['A social contract theory explains political authority through…',['Agreement or mutual justification among persons','The natural sciences','A divine command alone','The structure of language'],'Agreement or mutual justification among persons','Social contract approaches ground legitimate authority in an agreement or principle persons could reasonably accept.'],
    ['For Aristotle, a virtue of character is typically…',['A mean between excess and deficiency','A strict rule without exceptions','A feeling we are born with','The pursuit of maximum pleasure'],'A mean between excess and deficiency','Courage, for example, lies between cowardice and rashness.'],
    ['Deontological ethics emphasizes…',['Duties and constraints on action','Only the results of action','Personal taste','Social popularity'],'Duties and constraints on action','Some acts may be wrong even when they would produce good results.'],
    ['Practical wisdom (phronesis) is the ability to…',['Judge well how to act in particular situations','Memorize moral theories','Win every debate','Avoid all difficult choices'],'Judge well how to act in particular situations','Aristotle treats it as necessary for exercising the virtues well.'],
    ['An action is usually called voluntary when…',['It originates in the agent, who knows what they are doing','It is physically forced','It is done in unavoidable ignorance','It is a reflex'],'It originates in the agent, who knows what they are doing','Compulsion and ignorance can make an action involuntary.'],
    ['The “is–ought” problem concerns…',['Deriving moral conclusions from purely factual premises','Measuring pleasure','Electing leaders','Translating ancient texts'],'Deriving moral conclusions from purely factual premises','Hume observed that a step from “is” to “ought” needs explanation.'],
  ],
  'Logic & Debate':[
    ['A sound argument is…',['Valid with true premises','Persuasive to most listeners','Valid with at least one true premise','An argument with a true conclusion only'],'Valid with true premises','Soundness requires both valid form and true premises.'],
    ['To steelman an opposing view is to…',['Present its strongest reasonable version','Reject it without examination','Change its conclusion','Focus only on weak examples'],'Present its strongest reasonable version','Steelmanning improves debate by engaging the strongest defensible form of an opposing argument.'],
    ['An argument is valid when…',['True premises could not lead to a false conclusion','Its conclusion is factually true','Its premises are widely accepted','It contains several examples'],'True premises could not lead to a false conclusion','Validity is a relation of logical consequence between premises and conclusion.'],
    ['An ad hominem fallacy occurs when someone…',['Attacks the person instead of addressing the argument','Uses a valid deduction','Provides relevant evidence','Defines a key term'],'Attacks the person instead of addressing the argument','An ad hominem substitutes an attack on the speaker for a response to the argument.'],
    ['The Socratic elenchus is a method of…',['Testing a claim through questions and implications','Listing historical dates','Accepting authority without challenge','Measuring physical objects'],'Testing a claim through questions and implications','The elenchus probes a position by examining its implications and consistency.'],
    ['A counterexample to a universal claim demonstrates that…',['At least one case makes the claim false','The claim is true by definition','The argument is necessarily invalid','The claim has no practical importance'],'At least one case makes the claim false','A single genuine counterexample is enough to refute a universal claim.'],
    ['In an argument, the conclusion is…',['The claim the premises are meant to support','The first sentence spoken','Any disputed word','The speaker’s feeling'],'The claim the premises are meant to support','Premises give reasons; the conclusion is what they support.'],
    ['A false dilemma…',['Presents too few options','Draws a valid inference','Cites a relevant expert','Defines its terms'],'Presents too few options','It ignores alternatives that remain open.'],
    ['The burden of proof usually rests on…',['The person making the claim','Whoever disagrees first','The quietest participant','No one'],'The person making the claim','Lack of disproof is not positive evidence for a claim.'],
    ['Inductive arguments support their conclusions…',['With probability rather than guarantee','With logical necessity','Without any evidence','Only through definitions'],'With probability rather than guarantee','Further observations can strengthen or weaken an inductive conclusion.'],
  ],
}

// Where the correct option (listed first above) appears in each question.
const answerPositions=[2,0,3,1,1,3,0,2,3,1]

function buildQuestions(course) {
  const questions=subjectQuestions[course?.category]||subjectQuestions.Metaphysics
  return questions.map(([question,[correct,...others],correct_answer,explanation],index)=>{
    const options=[...others]
    options.splice(answerPositions[index%answerPositions.length],0,correct)
    return {question,options,correct_answer,explanation}
  })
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
    const result=saveQuizResult(course||{id:'meta-101',title:'Foundations of Inquiry'},correctCount,questions.length)
    completeLesson(result.courseId,currentLesson(result.courseId))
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
