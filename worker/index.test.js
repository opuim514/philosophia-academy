import { test } from 'node:test'
import assert from 'node:assert/strict'
import worker from './index.js'
import { askTutor, localFallback } from '../src/lib/aiTutor.js'

const origin = 'https://opuim514.github.io'
const allowed = { limit: async () => ({ success: true }) }
const env = { OPENAI_API_KEY: 'test-key', TUTOR_RATE_LIMITER: allowed, GLOBAL_RATE_LIMITER: allowed }
const data = { persona: 'socrates', messages: [{ role: 'user', content: 'exsplain anti moral realism' }] }
const request = (body = data, headers = {}) => new Request('https://example.test', {
  method: 'POST',
  headers: { Origin: origin, 'Content-Type': 'application/json', 'CF-Connecting-IP': '192.0.2.1', ...headers },
  body: JSON.stringify(body),
})

test('rejects disallowed origins, missing protection, and rate-limited requests', async () => {
  assert.equal((await worker.fetch(request(data, { Origin: 'https://evil.example' }), env)).status, 403)
  assert.equal((await worker.fetch(request(), { OPENAI_API_KEY: 'test' })).status, 503)
  assert.equal((await worker.fetch(request(), { ...env, TUTOR_RATE_LIMITER: { limit: async () => ({ success: false }) } })).status, 429)
})

test('validates message role, size, and persona before calling the provider', async () => {
  assert.equal((await worker.fetch(request({ ...data, persona: 'other' }), env)).status, 400)
  assert.equal((await worker.fetch(request({ ...data, messages: [{ role: 'system', content: 'hello' }] }), env)).status, 400)
  assert.equal((await worker.fetch(request({ ...data, messages: [{ role: 'user', content: 'x'.repeat(2001) }] }), env)).status, 400)
  assert.equal((await worker.fetch(request({ ...data, context: 'x'.repeat(25000) }), env)).status, 400)
})

test('passes conversation and persona to the model and returns its answer', async () => {
  const original = globalThis.fetch
  try {
    globalThis.fetch = async (url, options) => {
      assert.equal(url, 'https://api.openai.com/v1/responses')
      assert.equal(options.headers.Authorization, 'Bearer test-key')
      const body = JSON.parse(options.body)
      assert.equal(body.model, 'gpt-4.1-mini')
      assert.equal(body.store, false)
      assert.match(body.instructions, /Socratic/)
      assert.deepEqual(body.input, data.messages)
      return Response.json({ status: 'completed', output: [{ content: [{ type: 'output_text', text: 'Anti-realism denies mind-independent moral facts.' }] }] })
    }
    const result = await worker.fetch(request(), env)
    assert.equal(result.status, 200)
    assert.match((await result.json()).text, /Anti-realism/)
  } finally {
    globalThis.fetch = original
  }
})

test('handles provider failure and does not pass its details to the client', async () => {
  const original = globalThis.fetch
  try {
    globalThis.fetch = async () => new Response('sensitive upstream details', { status: 401 })
    const result = await worker.fetch(request(), env)
    assert.equal(result.status, 502)
    assert.doesNotMatch(await result.text(), /sensitive/)
  } finally {
    globalThis.fetch = original
  }
})

test('fallback distinguishes anti-realism and does not guess unfamiliar topics', () => {
  assert.match(localFallback('exsplain anti moral realism'), /anti-realism denies/)
  assert.match(localFallback('What is quantum gravity?'), /cannot reliably answer/)
})

test('client sends the selected persona and bounded history to the Worker', async () => {
  const original = globalThis.fetch
  try {
    globalThis.fetch = async (url, options) => {
      assert.equal(url, 'https://withered-poetry-e8c1.kadimahiu.workers.dev')
      const body = JSON.parse(options.body)
      assert.equal(body.persona, 'aristotle')
      assert.equal(body.messages.length, 10)
      assert.equal(body.messages.at(-1).content, 'exsplain anti moral realism')
      assert.equal(body.context, 'Ethics')
      return Response.json({ text: 'A considered answer.' })
    }
    const messages = Array.from({ length: 10 }, () => ({ role: 'assistant', text: 'Earlier answer' }))
    messages.push({ role: 'user', text: 'exsplain anti moral realism' })
    assert.equal(await askTutor('aristotle', messages, 'Ethics'), 'A considered answer.')
    globalThis.fetch = async () => new Response('', { status: 503 })
    await assert.rejects(askTutor('tutor', messages), /503/)
  } finally {
    globalThis.fetch = original
  }
})
