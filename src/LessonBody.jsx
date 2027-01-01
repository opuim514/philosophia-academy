import { useMemo } from 'react'
import ArgumentCard from './ArgumentCard'
import DefinitionCard from './DefinitionCard'

function slugifyHeading(value) {
  return value.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-')
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function GlossaryText({ children, terms, onSelectTerm }) {
  if (!onSelectTerm || !terms.length) return children

  const names = terms.map(item => typeof item === 'string' ? item : item.term).filter(Boolean).sort((a, b) => b.length - a.length)
  if (!names.length) return children
  const pattern = new RegExp(`(${names.map(escapeRegex).join('|')})`, 'gi')
  const parts = String(children).split(pattern)

  return parts.map((part, index) => {
    const matched = names.find(term => term.toLowerCase() === part.toLowerCase())
    return matched
      ? <button type="button" className="glossary-inline-term" key={`${index}-${part}`} onClick={() => onSelectTerm(matched)}>{part}</button>
      : part
  })
}

function renderInline(text, terms, onSelectTerm) {
  const tokens = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g
  return String(text).split(tokens).filter(Boolean).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}><GlossaryText terms={terms} onSelectTerm={onSelectTerm}>{part.slice(2, -2)}</GlossaryText></strong>
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={index}><GlossaryText terms={terms} onSelectTerm={onSelectTerm}>{part.slice(1, -1)}</GlossaryText></em>
    }
    if (part.startsWith('`') && part.endsWith('`')) return <code key={index}>{part.slice(1, -1)}</code>
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link && /^(https?:|mailto:)/i.test(link[2])) {
      return <a key={index} href={link[2]} target="_blank" rel="noreferrer">{link[1]}</a>
    }
    if (link) return <GlossaryText key={index} terms={terms} onSelectTerm={onSelectTerm}>{link[1]}</GlossaryText>
    return <GlossaryText key={index} terms={terms} onSelectTerm={onSelectTerm}>{part}</GlossaryText>
  })
}

function isBlockStart(line) {
  return /^(#{1,3}\s+|>\s?|[-*]\s+|\d+\.\s+|```|---+$)/.test(line)
}

export default function LessonBody({ content, terms = [], onSelectTerm }) {
  const blocks = useMemo(() => {
    const lines = String(content || '').split('\n')
    const rendered = []
    let activeSection = ''
    let index = 0

    while (index < lines.length) {
      const line = lines[index].trim()
      if (!line) {
        index += 1
        continue
      }

      const heading = line.match(/^(#{1,3})\s+(.+)$/)
      if (heading) {
        const depth = heading[1].length
        const title = heading[2].replace(/[*_`]/g, '').trim()
        activeSection = title.toLowerCase()
        const Tag = depth === 2 ? 'h2' : 'h3'
        rendered.push(<Tag key={index} id={slugifyHeading(title)} className={`lesson-body-heading lesson-body-heading-${depth}`}>{renderInline(title, terms, onSelectTerm)}</Tag>)
        index += 1
        continue
      }

      if (/^---+$/.test(line)) {
        rendered.push(<hr key={index}/>)
        index += 1
        continue
      }

      if (line.startsWith('```')) {
        const code = []
        index += 1
        while (index < lines.length && !lines[index].trim().startsWith('```')) code.push(lines[index++])
        index += 1
        const text = code.join('\n')
        rendered.push(/(^|\n)\s*P1\b/.test(text) || text.includes('∴')
          ? <ArgumentCard key={index} text={text}/>
          : <pre key={index}><code>{text}</code></pre>)
        continue
      }

      if (line.startsWith('>')) {
        const quote = []
        while (index < lines.length && lines[index].trim().startsWith('>')) quote.push(lines[index++].trim().replace(/^>\s?/, ''))
        const text = quote.join(' ')
        rendered.push(<blockquote key={index} className={/^key takeaway/i.test(text) ? 'lesson-body-takeaway' : ''}>{renderInline(text.replace(/^key takeaway:\s*/i, ''), terms, onSelectTerm)}</blockquote>)
        continue
      }

      const listMatch = line.match(/^([-*]|\d+\.)\s+/)
      if (listMatch) {
        const ordered = /^\d/.test(listMatch[1])
        const Tag = ordered ? 'ol' : 'ul'
        const items = []
        while (index < lines.length && /^([-*]|\d+\.)\s+/.test(lines[index].trim())) {
          items.push(lines[index++].trim().replace(/^([-*]|\d+\.)\s+/, ''))
        }
        rendered.push(
          <Tag key={index} className={activeSection.includes('common confusion') ? 'lesson-body-confusions' : ''}>
            {items.map((item, itemIndex) => <li key={`${itemIndex}-${item}`}>{renderInline(item, terms, onSelectTerm)}</li>)}
          </Tag>
        )
        continue
      }

      const paragraph = [line]
      index += 1
      while (index < lines.length && lines[index].trim() && !isBlockStart(lines[index].trim())) paragraph.push(lines[index++].trim())
      const text = paragraph.join(' ')
      const definition = text.match(/^\*\*([^*]+)\*\*\s*[:—–]\s*(.+)$/)
      rendered.push(
        definition
          ? <DefinitionCard key={index} term={definition[1]}>{renderInline(definition[2], terms, onSelectTerm)}</DefinitionCard>
          : <p key={index} className={rendered.length === 0 ? 'lesson-body-lead' : ''}>{renderInline(text, terms, onSelectTerm)}</p>
      )
    }

    return rendered
  }, [content, terms, onSelectTerm])

  return <div className="lesson-body">{blocks}</div>
}
