import Link from "next/link";
export default function Home() {
  return <>
    <section className="hero"><div className="hero-shade"></div><div className="container hero-content">
      <span className="eyebrow light">CLÍNICA GIRASSOL · LUANDA</span>
      <h1>Cuidar da saúde.<br/><em>Valorizar a vida.</em></h1>
      <p>Um espaço digital para encontrar informações, conhecer a clínica e entrar em contacto com a nossa equipa.</p>
      <div className="hero-actions"><Link className="button button-light" href="/contactos">Entre em contacto <span>↗</span></Link><Link className="text-link light-link" href="/sobre">Conheça a clínica <span>→</span></Link></div>
      <div className="hero-caption"><span className="pulse"></span> Informação e atendimento · 24 horas</div>
    </div></section>
    <section className="quick-info"><div className="container quick-grid">
      <div><span className="info-icon">◷</span><div><small>DISPONIBILIDADE</small><strong>Aberto 24 horas</strong></div></div>
      <div><span className="info-icon">⌖</span><div><small>LOCALIZAÇÃO</small><strong>Comandante Gika 225, Luanda</strong></div></div>
      <div><span className="info-icon">☎</span><div><small>CONTACTO TELEFÓNICO</small><strong>+244 226 698 000</strong></div></div>
    </div></section>
    <section className="section"><div className="container intro-grid">
      <div><span className="eyebrow">BEM-VINDO À CLÍNICA GIRASSOL</span><h2>Informação clara.<br/><em>Contacto mais simples.</em></h2></div>
      <div className="intro-copy"><p>Este espaço reúne informações essenciais sobre a Clínica Girassol, ajudando pacientes e visitantes a encontrar a localização, consultar os contactos e solicitar informações.</p><Link className="text-link" href="/sobre">Saiba mais sobre a clínica <span>→</span></Link></div>
    </div></section>
    <section className="feature-band"><div className="container feature-grid">
      <div className="feature-photo"><img src="/images/unnamed-(8).jpg" alt="Edifício da Clínica Girassol" /></div>
      <div className="feature-copy"><span className="eyebrow light">A CLÍNICA</span><h2>Uma presença próxima<br/>da comunidade.</h2><p>Consulte os dados de localização e os canais de contacto antes da sua visita.</p><Link className="button button-outline" href="/contactos">Ver contactos <span>↗</span></Link></div>
    </div></section>
    <section className="section"><div className="container section-head"><div><span className="eyebrow">EXPLORE</span><h2>Conheça melhor<br/><em>a Clínica Girassol.</em></h2></div><p>Encontre rapidamente a informação de que precisa.</p></div>
      <div className="container cards-grid">
        <Link href="/sobre" className="info-card"><span>01 / INSTITUCIONAL</span><h3>A Clínica</h3><p>Conheça a apresentação institucional e os dados gerais.</p><b>Explorar →</b></Link>
        <Link href="/servicos" className="info-card"><span>02 / INFORMAÇÃO</span><h3>Serviços</h3><p>Consulte informações sobre os serviços disponibilizados.</p><b>Explorar →</b></Link>
        <Link href="/galeria" className="info-card"><span>03 / IMAGENS</span><h3>Galeria</h3><p>Veja alguns registos fotográficos das instalações.</p><b>Explorar →</b></Link>
      </div>
    </section>
    <section className="contact-strip"><div className="container strip-inner"><div><span className="eyebrow light">PRECISA DE INFORMAÇÕES?</span><h2>Estamos disponíveis<br/>para o ouvir.</h2></div><Link className="button button-light" href="/contactos">Contactar a clínica <span>↗</span></Link></div></section>
  </>;
}
