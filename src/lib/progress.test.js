import test from 'node:test'
import assert from 'node:assert/strict'
import { completeLesson, coursePercent, resumePoint, visitLesson } from './progress.js'

const store=new Map()
globalThis.localStorage={getItem:key=>store.get(key)??null,setItem:(key,value)=>store.set(key,value)}
const courses=[{id:'a',lessons:4},{id:'b',lessons:1}]

test.beforeEach(()=>store.clear())

test('repeat completion counts once',()=>{
  completeLesson('a',0)
  completeLesson('a',0)
  assert.equal(coursePercent(courses[0]),25)
})

test('resume skips completed lessons and finished courses',()=>{
  assert.equal(resumePoint(courses),null)
  completeLesson('a',0)
  completeLesson('b',0)
  assert.equal(resumePoint(courses).course.id,'a')
  assert.equal(resumePoint(courses).lessonIndex,1)
})

test('a visited but unfinished lesson is resumable',()=>{
  visitLesson('a',2)
  assert.equal(resumePoint(courses).lessonIndex,2)
})

test('corrupt storage reads as no progress',()=>{
  store.set('philosophia-path-progress','{oops')
  assert.equal(coursePercent(courses[0]),0)
})
