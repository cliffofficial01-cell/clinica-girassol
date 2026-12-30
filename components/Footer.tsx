import Link from "next/link";
export default function Footer() {
  return <footer className="footer"><div className="container footer-grid">
    <div><Link href="/" className="brand footer-brand"><span className="brand-mark">✳</span><span><strong>Clínica Girassol</strong><small>SAÚDE • CUIDADO • CONFIANÇA</small></span></Link><p className="footer-note">Informação institucional e contactos da Clínica Girassol.</p></div>
    <div><h4>Explorar</h4><Link href="/sobre">A Clínica</Link><Link href="/servicos">Serviços</Link><Link href="/galeria">Galeria</Link><Link href="/contactos">Contactos</Link></div>
    <div><h4>Contactos</h4><a href="tel:+244226698000">+244 226 698 000</a><p>Comandante Gika 225<br/>Luanda, Angola</p><p>Aberto 24 horas</p></div>
  </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Clínica Girassol. Demonstração conceptual.</span><span>Website concebido por <strong>CLIFF DEV</strong></span></div></footer>;
}
