export default function AboutSection(){
 return <section className="panaf-about" id="architecture" aria-labelledby="about-heading">
  <div className="panaf-about-heading">
   <div className="panaf-about-heading-copy"><span className="panaf-about-kicker">À PROPOS DE NOUS · GROUPE PANAFRICAIN</span>
    <h2 id="about-heading">Deux entités,<br/>un engagement commun.</h2>
    <p>Immobilier, architecture et construction : PANAF accompagne vos projets à Yaoundé et dans ses environs.</p>
   </div>
   <div className="panaf-about-graphic" aria-hidden="true">
    <span className="panaf-about-graphic-label">CONCEVOIR · BÂTIR · HABITER</span>
    <svg viewBox="0 0 520 350" fill="none">
     <path className="about-grid" d="M20 70h480M20 120h480M20 170h480M20 220h480M20 270h480M70 25v300M120 25v300M170 25v300M220 25v300M270 25v300M320 25v300M370 25v300M420 25v300M470 25v300"/>
     <path className="about-building" d="m91 211 151-84 180 97-160 91L91 211Z M91 211v54l171 96v-46m0-54 160-93v55l-160 92m-90-142v54m45-81v54m-1 26v101m52-130v57m51-84v56m-157-29v53l54 30v-54m45-3v54l57-33v-54m-208 22v29l42 23v-30m144 5v30l39-22v-30"/>
     <path className="about-accent" d="m91 211 151-84 180 97M262 260v101m-90-142v54m151-84v56"/>
     <path className="about-dimension" d="m72 286 188 105m20-1 162-93M68 199l174-97 202 109"/>
     <circle className="about-node" cx="242" cy="127" r="5"/><circle className="about-node" cx="422" cy="224" r="5"/>
    </svg>
    <div className="panaf-about-graphic-stats"><span><strong>15<small>+</small></strong><i>ans en construction</i></span><span><strong>10<small>+</small></strong><i>ans en immobilier</i></span></div>
   </div>
  </div>

  <div className="panaf-about-entities">
   <article className="panaf-about-entity">
    <span className="panaf-about-index">01 / GROUPE PANAFRICAIN</span>
    <h3>Tout pour la construction.</h3>
    <p>Fort de 15 ans d’expérience, le Groupe Panafricain intervient dans l’immobilier, la construction, le bâtiment et les travaux de génie civil, avec une attention portée à l’innovation et au développement durable.</p>
   </article>
   <article className="panaf-about-entity">
    <span className="panaf-about-index">02 / SCI PANAF</span>
    <h3>Tout pour vous loger.</h3>
    <p>Forte de 10 ans d’expérience, la SCI PANAF développe des solutions immobilières et des espaces de vie et de travail qui allient confort, esthétique et respect de l’environnement.</p>
   </article>
  </div>

  <div className="panaf-about-expertise">
   <div>
    <span className="panaf-about-kicker">NOTRE EXPERTISE</span>
    <h3>De la conception<br/>à la réalisation.</h3>
   </div>
   <p>Notre équipe accompagne les projets immobiliers et BTP, en veillant à la qualité de chaque étape et au respect des normes de construction.</p>
  </div>

  <div className="panaf-about-values">
   <div className="panaf-about-values-heading">
    <span className="panaf-about-kicker">NOS VALEURS</span>
    <h3>Ce qui guide<br/>notre travail.</h3>
   </div>
   <article><span>01</span><h4>Innovation</h4><p>Des solutions modernes et adaptées à chaque projet.</p></article>
   <article><span>02</span><h4>Durabilité</h4><p>Une attention portée à l’impact et à la pérennité des projets.</p></article>
   <article><span>03</span><h4>Confiance</h4><p>Des relations fondées sur l’écoute, la transparence et l’engagement.</p></article>
  </div>
 </section>
}
