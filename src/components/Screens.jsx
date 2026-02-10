function Screens() {
  return (
    <section className="section screens">
      <h2>Découvrez les interfaces de Ahla Finance</h2>
      <div className="screens-grid">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="screen-card">
            <div className="screen-placeholder">Écran {i + 1}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Screens

