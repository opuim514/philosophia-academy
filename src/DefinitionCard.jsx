export default function DefinitionCard({ term, children }) {
  return (
    <aside className="definition-card">
      <p className="definition-card-label">
        <span aria-hidden="true"/>
        <span>Definition</span>
      </p>
      <div className="definition-card-content">
        {term && <p className="definition-card-term">{term}</p>}
        <div className="definition-card-description">{children}</div>
      </div>
    </aside>
  )
}
