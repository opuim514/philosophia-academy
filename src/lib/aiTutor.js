const ENDPOINT = 'https://withered-poetry-e8c1.kadimahiu.workers.dev'

export async function askTutor(persona, messages, context = '') {
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      persona,
      messages: messages.slice(-10).map(({ role, text }) => ({ role, content: text.slice(0, 2000) })),
      context: context.slice(0, 1000),
    }),
    signal: AbortSignal.timeout(30000),
  })
  if (!response.ok) throw new Error(`Tutor service returned ${response.status}`)
  const data = await response.json()
  if (typeof data.text !== 'string' || !data.text.trim()) throw new Error('Tutor service returned an empty answer')
  return data.text
}

export function localFallback(prompt, persona = 'tutor') {
  const text = prompt.toLowerCase().replace(/exsplain/g, 'explain')
  if (/\banti[\s-]*moral\s+realis[mt]\b/.test(text)) {
    return 'Moral anti-realism denies that moral facts exist in the mind-independent way moral realists propose. It includes different views: an error theorist regards moral claims as systematically false, while an expressivist understands them as expressing attitudes rather than reporting such facts.'
  }
  if (/^(explain|define|what is) (the )?(ontological argument|problem of evil|moral realism|gettier problem|metaphysics|epistemology|virtue ethics|utilitarianism|deontology|free will)\??$/.test(text.trim())) {
    return dialogueReply(persona, text).text
  }
  return 'I cannot reliably answer this question without the AI tutor. Please try again later.'
}
import { dialogueReply } from './dialogue.js'

