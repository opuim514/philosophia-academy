export default function ArgumentCard({ label, text }) {
  const lines = String(text || '').split('\n').map(line => line.trim()).filter(Boolean)
  const premises = lines.filter(line => /^P\d+\./i.test(line))
  const conclusion = lines.find(line => line.startsWith('∴'))

  return (
    <article className="argument-card">
      {label && <h3>{label}</h3>}
      <ol>
        {premises.map((premise, index) => (
          <li key={`${index}-${premise}`}><b>{premise.match(/^P\d+\./i)?.[0]}</b> {premise.replace(/^P\d+\.\s*/i, '')}</li>
        ))}
      </ol>
      {conclusion && <p className="argument-conclusion"><b>∴</b> {conclusion.replace(/^∴\s*/, '')}</p>}
    </article>
  )
}
