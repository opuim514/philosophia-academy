// Local, rule-based dialogue: no AI model is involved, so only the topics below can be explained.
const topics = [
  { id:'ontological', name:'the ontological argument', match:/ontological (argument|proof)|\banselm/,
    explain:'The ontological argument tries to show that God exists from the concept of God alone. Anselm defines God as that than which nothing greater can be conceived. Since existing in reality is greater than existing only in the mind, such a being must exist in reality.',
    example:'Compare a perfect island. Gaunilo argued that the same reasoning would “prove” that the most perfect island exists, which suggests something has gone wrong.',
    objection:'Kant’s objection is that existence is not a property that makes a concept greater. Saying a thing exists adds nothing to its description; it says the description is satisfied.',
    reply:'Defenders answer that necessary existence differs from ordinary existence: a being that could fail to exist would be less than the greatest. Whether such a being is even possible then becomes the crux.' },
  { id:'evil', name:'the problem of evil', match:/problem of evil|theodicy|\bevil\b|\bsuffering\b/,
    explain:'The problem of evil asks how suffering is compatible with a God who is all-powerful, all-knowing and wholly good. Such a God would seemingly know about evil, be able to prevent it, and want to.',
    example:'A child’s painful illness, which no human caused and from which no evident good follows, is a case of natural evil that is especially hard to explain.',
    objection:'The evidential form of the argument says that even if some evil could be justified, the amount and apparently pointless character of suffering count strongly against such a God.',
    reply:'Theodicies appeal to free will or to the growth of character; others say our limited view cannot judge which evils are pointless. Free will speaks more readily to cruelty than to disease.' },
  { id:'faith', name:'knowledge and faith', match:/\bfaith\b/,
    explain:'Epistemology asks what makes a belief justified or known; faith raises the question whether trust can be reasonable where proof is unavailable. Some hold that faith needs evidence, some that it completes reason, and fideists that it does not depend on reason.',
    example:'You may trust a friend beyond what you can prove, yet that trust is still answerable to how the friend has actually behaved.',
    objection:'An evidentialist such as Clifford argues that it is wrong to believe anything on insufficient evidence.',
    reply:'William James replies that some choices are forced and momentous, and cannot wait for decisive evidence. Aquinas holds that faith exceeds reason without contradicting it.' },
  { id:'moral-realism', name:'moral realism', match:/moral realis[mt]/,
    explain:'Moral realism is the view that some moral claims are true, and that their truth does not depend merely on what anyone thinks or feels about them.',
    example:'A realist says that gratuitous cruelty would remain wrong even if an entire society approved of it.',
    objection:'Critics point to deep moral disagreement, and ask what sort of fact a value could be and how we would perceive it.',
    reply:'Realists answer that disagreement occurs in science too without abolishing truth, though they still owe an account of how moral facts are known.' },
  { id:'gettier', name:'the Gettier problem', match:/gettier/,
    explain:'Gettier showed that a belief can be true and justified yet still fall short of knowledge, because it is true by luck.',
    example:'You read a stopped clock that happens to show the correct time. Your belief is true and seems justified, but you do not thereby know the time.',
    objection:'One might say the belief was never justified, since the clock was unreliable.',
    reply:'That requires justification to guarantee truth, which would leave us knowing very little. Others add a further condition, such as reliability or the absence of false premises.' },
  { id:'epistemology', name:'epistemology', match:/epistemolog|\bknowledge\b/,
    explain:'Epistemology is the study of knowledge and justified belief: what we can know, how we know it, and what separates knowing from merely guessing.',
    example:'Guessing correctly that a coin will land heads gives you a true belief, but not knowledge.',
    objection:'A skeptic argues that we cannot rule out dreaming or deception, and so know little about the external world.',
    reply:'One reply is that knowledge does not require ruling out every imaginable error, only the relevant ones. The dispute is over which are relevant.' },
  { id:'metaphysics', name:'metaphysics', match:/metaphysic/,
    explain:'Metaphysics studies the most general features of reality: what exists, what it is to be something, and how things such as causes, time, change and identity are related.',
    example:'Asking whether a ship with every plank replaced is still the same ship is a metaphysical question about identity.',
    objection:'Some argue that claims which no observation could settle are empty.',
    reply:'That principle is itself not settled by observation, so the critic needs some other argument for it.' },
  { id:'identity', name:'the Ship of Theseus', match:/theseus|\bship\b|personal identity/,
    explain:'The Ship of Theseus asks whether a thing remains the same when all its parts are gradually replaced, and so what identity through change consists in.',
    example:'Suppose the old planks are reassembled into a second ship. Now two vessels have a claim to be the original.',
    objection:'One may say the question is only verbal: we decide how to use the word “same”.',
    reply:'That is less comfortable when the thing is a person, since responsibility and concern for the future seem to depend on the answer.' },
  { id:'causes', name:'Aristotle’s four causes', match:/four causes|(material|formal|efficient|final) cause/,
    explain:'Aristotle distinguishes four explanations: the material cause (what a thing is made of), the formal cause (its structure or essence), the efficient cause (what brings it about), and the final cause (what it is for).',
    example:'For a statue: bronze is the material, the shape is the form, the sculptor is the efficient cause, and honouring someone may be the end.',
    objection:'Modern science often explains nature without appeal to purposes, so final causes can seem projected onto things.',
    reply:'Defenders say that talk of what a heart is for still explains something that its chemistry alone does not.' },
  { id:'virtue', name:'virtue ethics', match:/virtue|virtuous/,
    explain:'Virtue ethics asks first what sort of person to be. A virtue is a settled disposition to feel, choose and act well, formed by practice and guided by practical wisdom.',
    example:'Courage lies between cowardice and rashness, and what it requires depends on the situation.',
    objection:'It may not tell us what to do when virtues seem to conflict, as honesty and kindness sometimes do.',
    reply:'Its defenders say this is the work of practical wisdom, and that no rulebook removes the need for judgement.' },
  { id:'utilitarianism', name:'utilitarianism', match:/utilitarian|consequentialis/,
    explain:'Utilitarianism holds that the right act is the one that produces the greatest balance of well-being for everyone affected.',
    example:'Faced with limited medicine, a utilitarian would distribute it where it does the most good.',
    objection:'It appears to permit sacrificing one innocent person whenever the total benefit is large enough.',
    reply:'Some reply that firm rules protecting individuals produce better results overall; critics ask whether that captures why the sacrifice is wrong.' },
  { id:'deontology', name:'deontology', match:/deontolog|categorical imperative|\bkant/,
    explain:'Deontology holds that some duties bind us whatever the consequences. Kant’s version asks us to act only on principles we could will as universal law, and never to treat persons merely as means.',
    example:'A promise is not dissolved simply because breaking it would be slightly more useful.',
    objection:'Strict duties can seem to require disaster, as when truthfulness would help a murderer find a victim.',
    reply:'Later Kantians argue that the principle must be described more carefully, so that resisting wrongdoing is permitted.' },
  { id:'logic', name:'validity and soundness', match:/\bvalid(ity)?\b|\bsound(ness)?\b|\blogic\b|syllogism/,
    explain:'An argument is valid when its conclusion cannot be false if its premises are all true. It is sound when it is valid and the premises are in fact true.',
    example:'“All birds are mammals; a crow is a bird; so a crow is a mammal” is valid but unsound.',
    objection:'One might ask why validity matters if it cannot tell us whether the premises are true.',
    reply:'It tells us where to look: to reject the conclusion of a valid argument, you must reject a premise.' },
  { id:'fallacy', name:'logical fallacies', match:/fallac|ad hominem|straw ?man/,
    explain:'A fallacy is a defect in reasoning that makes an argument seem stronger than it is. An ad hominem attacks the speaker; a straw man attacks a weaker position than the one held.',
    example:'“You only favour the library because you work there” leaves the reasons for the library untouched.',
    objection:'A speaker’s interests are sometimes relevant, so not every remark about a person is fallacious.',
    reply:'Interests can justify closer scrutiny of testimony, but they do not by themselves show an argument to be wrong.' },
  { id:'socratic', name:'the Socratic method', match:/socratic|elenchus/,
    explain:'The Socratic method, or elenchus, examines a belief by asking what else its holder accepts and whether those commitments agree.',
    example:'In the Euthyphro, each proposed definition of piety is tested until its difficulty appears.',
    objection:'It can seem only to destroy answers without supplying any.',
    reply:'Discovering that we do not know what we supposed we knew is itself progress, though not the end of inquiry.' },
  { id:'free-will', name:'free will', match:/free will|determinis|compatibilis/,
    explain:'The problem of free will asks whether we can be responsible for our choices if they are fixed by prior causes. Compatibilists say yes; incompatibilists say freedom and determinism exclude each other.',
    example:'A compatibilist distinguishes acting from your own reasons from acting at gunpoint, even if both have causes.',
    objection:'If your reasons were themselves fixed before your birth, it is unclear that you could have done otherwise.',
    reply:'Some compatibilists answer that responsibility depends on responding to reasons, not on an ability to have done otherwise.' },
]

const askPattern=/^(what|why|how|who|when|where|which|is|are|am|was|were|do|does|did|can|could|would|should|will|may|must|has|have|explain|define|describe|tell|give|show|help|teach|summari[sz]e|compare|clarify|please)\b/
const needPattern=/^i (don't understand|do not understand|can't understand|am confused|am unsure|'m confused|want|would like|wonder|need|have a question)\b|^i'm (confused|unsure)\b/
const assentPattern=/^(yes|no|perhaps|maybe|i agree|i disagree|not sure)[.!]*$/
const claimPattern=/^(i (think|believe|argue|hold|claim|maintain|contend|say|disagree|agree)|in my (view|opinion)|my (view|position|claim) is)\b/

// Order matters: "give an example of that objection" asks for an example.
const aspects=[
  ['example',/\b(example|instance|illustrat)/],
  ['reply',/\b(reply|respond|response|answer (to )?(that|the objection)|defend|defen[cs]e|rebut)/],
  ['objection',/\b(objection|object|counter|criticis|critique|against|problem with|weakness|disagree)/],
  ['explain',/\b(simpler|simply|clarify|again|what do you mean|meaning|more|go on|elaborate|continue|why|how so)\b/],
]

const findTopic=text=>topics.find(topic=>topic.match.test(text))
const findAspect=text=>aspects.find(([,pattern])=>pattern.test(text))?.[0]

export function detectIntent(prompt,previousTopic) {
  const text=prompt.trim().toLowerCase().replace(/’/g,"'")
  const words=text.split(/\s+/)
  if(/^(hi|hello|hey|greetings|thanks|thank you|good (morning|evening|day))\b/.test(text)&&words.length<=5) return 'greeting'
  if(claimPattern.test(text)||assentPattern.test(text)) return 'claim'
  const asks=text.endsWith('?')||needPattern.test(text)||askPattern.test(text.replace(/^(and|but|so|then|ok|okay)[, ]+/,''))
  const refersBack=/^(and|but|so|then)\b|\b(that|this|it|you said|the objection|the reply)\b/.test(text)
  if(previousTopic&&!findTopic(text)&&(asks&&(refersBack||words.length<=7&&findAspect(text))||words.length<=4&&findAspect(text))) return 'follow-up'
  const shortAssertion=/\b(is|are|exists?|must|cannot)\b/.test(text)
  if(asks||words.length<=3&&!shortAssertion) return 'question'
  return 'claim'
}

const closings={
  socrates:'Where does this account trouble you?',
  aristotle:'Should any term in it need defining, name it.',
}

function explain(persona,topic) {
  if(persona==='aquinas') return `${topic.explain}\n\nIt may be objected: ${topic.objection}\n\nI answer: ${topic.reply}`
  return [topic.explain,closings[persona]].filter(Boolean).join('\n\n')
}

export function examineClaim(persona,prompt) {
  if(assentPattern.test(prompt.trim().toLowerCase())) return 'Very well. What leads you to say so?'
  const sentences=prompt.trim().match(/[^.!?]+[.!?]*/g)||[prompt]
  // In a long answer, examine the sentence that gives a reason rather than quoting everything.
  const focus=sentences.find(sentence=>/\b(because|since)\b/i.test(sentence))||sentences[0]
  const claim=focus.trim().replace(/^(i (think|believe|argue|hold|claim|maintain|contend|say)|in my (view|opinion),?|my (view|position|claim) is)\s*(that\s+)?/i,'').replace(/[.!?]+$/,'')
  const [conclusion,...rest]=claim.split(/\b(?:because|since)\b/i)
  const reason=rest.join('because').trim()
  const universal=claim.match(/\b(all|every|everyone|everything|always|never|nothing|nobody|no one|only)\b/i)?.[0]
  const normative=/\b(should|ought|must|right|wrong|good|bad|just|unjust)\b/i.test(claim)

  const opening={
    socrates:'You have given me something to examine.',
    aristotle:'Let us first see what is asserted.',
    aquinas:'It seems there is a thesis here to be weighed.',
  }[persona]||'That is a position worth testing.'
  const structure=reason&&conclusion.trim()
    ?`You conclude that “${conclusion.trim().replace(/,$/,'')}”, and your reason is that “${reason}”.`
    :`You assert that “${claim}”, but have not yet said why.`

  let challenge
  if(universal) challenge=`You say “${universal}”, so a single exception would be enough to defeat it. Can you think of a case that might be one?`
  else if(!reason) challenge=normative?'What principle makes it so, and would you accept that principle where it counts against you?':'What is your strongest reason for it?'
  else if(persona==='aquinas') challenge='Someone may grant your reason and still deny your conclusion. How would you answer them?'
  else if(persona==='aristotle') challenge='Does your reason explain why the conclusion holds, or only accompany it?'
  else challenge=normative?'What unstated principle takes you from that reason to this judgement?':'Could that reason be true while the conclusion is false? If so, what further premise do you need?'

  return `${opening} ${structure}\n\n${challenge}`
}

export function dialogueReply(persona,prompt,history=[],course) {
  const text=prompt.trim().toLowerCase()
  const previousId=[...history].reverse().find(message=>message.role==='assistant')?.topic
  const previous=topics.find(topic=>topic.id===previousId)
  const named=findTopic(text)
  const intent=detectIntent(prompt,previous)

  if(intent==='greeting') return {text:/thank/.test(text)?'You are welcome. We may continue whenever you wish.':'Welcome. Ask what you would like explained, or put forward a view to be examined.'}
  if(intent==='claim') return {text:examineClaim(persona,prompt),topic:(named||previous)?.id}

  if(course&&/\b(this|the) (course|lesson)\b/.test(text)&&!named) return {text:`${course.title}: ${course.description}`}

  const topic=named||(intent==='follow-up'?previous:undefined)
  const aspect=findAspect(text)
  if(!topic&&/^(why|how so|what do you mean)\b/.test(text)&&history.some(message=>message.role==='user')) {
    return {text:'A view is only as strong as the reason offered for it. Tell me what leads you to yours, and we shall see whether it carries the conclusion.'}
  }
  if(topic) {
    if(/\bdo you (think|believe)\b|\b(right|true|correct|convincing|succeed)\?/.test(text)) {
      return {text:`I will not settle that for you, but this is what it turns on. ${topic.objection}\n\nIn answer: ${topic.reply}`,topic:topic.id}
    }
    if(aspect&&aspect!=='explain') return {text:topic[aspect],topic:topic.id}
    if(intent==='follow-up') {
      if(/\bwhy\b|how so/.test(text)) return {text:`On ${topic.name}, the pressure comes from this: ${topic.objection}\n\nAgainst it: ${topic.reply}`,topic:topic.id}
      if(aspect==='explain') return {text:`Put another way, by example: ${topic.example}`,topic:topic.id}
      return {text:`I cannot judge that particular point in this local demo. On ${topic.name} I can offer an example, the main objection, or a reply to it.`,topic:topic.id}
    }
    return {text:explain(persona,topic),topic:topic.id}
  }

  return {text:'I have no prepared account of that in this local demo, and I will not pretend otherwise. I can explain, for instance, the ontological argument, the problem of evil, moral realism, the four causes, the Gettier problem or free will. Or state your own view and we shall examine it.'}
}
