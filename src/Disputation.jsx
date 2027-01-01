import { useMemo, useState } from 'react'
import { Flame, Scale, Sparkles } from 'lucide-react'

const questions = [
  { theme:'Ethics & Virtue', question:'Can a person be virtuous if they act well only because they fear the consequences of doing otherwise?' },
  { theme:'Knowledge & Doubt', question:'What would make a belief knowledge rather than a fortunate guess?' },
  { theme:'Metaphysics', question:'If every part of a ship is gradually replaced, in what sense is it still the same ship?' },
  { theme:'Theology & Reason', question:'Can reason alone establish that the universe has a purpose?' },
  { theme:'Political Philosophy', question:'When, if ever, is it just to disobey a law?' },
  { theme:'Logic & Inquiry', question:'Is a valid argument enough to make its conclusion reasonable to believe?' },
  { theme:'The Good Life', question:'Is happiness something we feel, or something we accomplish through a life well lived?' },
]
const storageKey='philosophia-disputations'
const todayKey=()=>new Date().toLocaleDateString('en-CA')

function readHistory() {
  try {
    const stored=JSON.parse(localStorage.getItem(storageKey) || '[]')
    return Array.isArray(stored)?stored:[]
  } catch {
    return []
  }
}

function streakCount(history) {
  const dates=new Set(history.map(entry=>entry.date))
  const cursor=new Date()
  let count=0
  while(dates.has(cursor.toLocaleDateString('en-CA'))) {
    count+=1
    cursor.setDate(cursor.getDate()-1)
  }
  return count
}

export default function Disputation({ onAwardPoints }) {
  const date=todayKey()
  const question=questions[new Date(`${date}T12:00:00`).getDay()]
  const [history,setHistory]=useState(readHistory)
  const [answer,setAnswer]=useState(()=>readHistory().find(entry=>entry.date===date)?.answer || '')
  const [critique,setCritique]=useState(()=>readHistory().find(entry=>entry.date===date)?.critique || '')
  const [revising,setRevising]=useState(false)
  const [error,setError]=useState('')
  const [saved,setSaved]=useState(false)
  const streak=useMemo(()=>streakCount(history),[history])
  const existing=history.find(entry=>entry.date===date)

  const submit=()=>{
    const text=answer.trim()
    if(text.length<20) {
      setError('Give the Magister at least a sentence or two (20 characters minimum).')
      return
    }
    const result=`Your position is that ${text[0].toLowerCase()}${text.slice(1).replace(/[.!?]+$/,'')}. The central question is what supports that premise. Consider the strongest counterexample to your claim: would your reasoning still hold if someone who disagrees accepted your evidence but rejected your conclusion? Clarifying that inferential step may strengthen your case.`
    const entry={date,question:question.question,theme:question.theme,answer:text,critique:result,points:existing?.points ?? 10,revisions:(existing?.revisions ?? -1)+1}
    const updated=[entry,...history.filter(item=>item.date!==date)].sort((a,b)=>b.date.localeCompare(a.date))
    localStorage.setItem(storageKey,JSON.stringify(updated))
    if(!existing) onAwardPoints(10)
    setHistory(updated)
    setCritique(result)
    setRevising(false)
    setError('')
    setSaved(true)
  }

  return (
    <div className="interactive-page disputation-page">
      <header className="interactive-heading">
        <small>DAILY DISPUTATION</small>
        <h1>Answer the Magister</h1>
        <p>One question a day. Make your case, and meet an argument—not a verdict on your beliefs.</p>
        <div className="interactive-meta"><span>{question.theme}</span><span><Flame/> {streak} day streak</span><span>10 XP for a first answer</span></div>
      </header>
      <section className="disputation-card">
        <div className="disputation-question"><Scale/><h2>{question.question}</h2></div>
        {critique&&!revising?(
          <div className="magister-response">
            <small>THE MAGISTER’S LOCAL DEMO CRITIQUE</small><p>{critique}</p>
            {saved&&<p className="form-message success" role="status">{existing?'Revision saved. No additional XP awarded.':'Argument saved. +10 XP awarded.'}</p>}
            <div className="magister-controls"><button className="outline-button" onClick={()=>{setRevising(true);setSaved(false)}}>Revise your answer</button><span>Revisions earn no extra points</span></div>
          </div>
        ):(
          <div className="disputation-compose">
            <textarea value={answer} onChange={event=>{setAnswer(event.target.value);setSaved(false);setError('')}} placeholder="State your position, your argument, and the objection you take most seriously…" aria-label="Your answer" data-testid="disputation-answer"/>
            <div className="disputation-compose-footer"><span>{answer.trim().length} characters</span><button className="gold-button" onClick={submit} disabled={answer.trim().length<20} data-testid="disputation-submit">{existing?'Submit revision':'Submit to the Magister'} <Sparkles/></button></div>
            {error&&<p className="form-message error" role="alert">{error}</p>}
            {saved&&<p className="form-message success" role="status">Your argument is saved. You earned {existing?0:10} XP.</p>}
          </div>
        )}
      </section>
      {history.filter(entry=>entry.date!==date).length>0&&<section className="disputation-history"><small>EARLIER DISPUTATIONS</small>{history.filter(entry=>entry.date!==date).slice(0,6).map(entry=><article key={entry.date}><span>{entry.date} · {entry.theme}</span><p>{entry.question}</p></article>)}</section>}
    </div>
  )
}
