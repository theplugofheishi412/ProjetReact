function Steps() {
  return (
    <section className="section steps">
      <div className="steps-panel">
        <div className="steps-pill">Rapide et facile</div>
        <h2 className="steps-title">Comment ça fonctionne en 3 étapes</h2>

        <div className="steps-grid-modern">
          <div className="steps-item">
            <div className="steps-icon" aria-hidden="true">
              ⬇
            </div>
            <h3>Téléchargez l&apos;app</h3>
            <p className="steps-sub">L&apos;application est disponible pour</p>
            <p className="steps-text">Android, Mac et Windows.</p>
          </div>

          <div className="steps-item">
            <div className="steps-icon" aria-hidden="true">
              👤
            </div>
            <h3>Créez votre compte</h3>
            <p className="steps-sub">La création de compte est gratuite</p>
            <p className="steps-text">Inscrivez-vous gratuitement pour la période d&apos;essai.</p>
          </div>

          <div className="steps-item">
            <div className="steps-icon" aria-hidden="true">
              👍
            </div>
            <h3>Profitez de l&apos;application</h3>
            <p className="steps-sub">Consultez la FAQ pour toute question</p>
            <p className="steps-text">
              Profitez de notre application et partagez votre expérience incroyable.
            </p>
          </div>
        </div>

        <div className="steps-timeline" aria-hidden="true">
          <span className="steps-dot">01</span>
          <span className="steps-line" />
          <span className="steps-dot">02</span>
          <span className="steps-line" />
          <span className="steps-dot">03</span>
        </div>

        <button className="steps-cta">Commencez maintenant</button>
      </div>
    </section>
  )
}

export default Steps

