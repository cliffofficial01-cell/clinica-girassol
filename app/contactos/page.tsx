import ContactForm from "@/components/ContactForm";
export default function Contactos() {
 return <><section className="page-hero"><div className="container"><span className="eyebrow light">FALE CONNOSCO</span><h1>Estamos aqui<br/><em>para ajudar.</em></h1><p>Utilize os contactos abaixo ou envie uma mensagem através do formulário.</p></div></section>
 <section className="section"><div className="container contact-layout"><div className="contact-details"><span className="eyebrow">CONTACTOS E LOCALIZAÇÃO</span><h2>Entre em<br/><em>contacto.</em></h2>
 <div className="detail-item"><small>TELEFONE</small><a href="tel:+244226698000">+244 226 698 000</a></div>
 <div className="detail-item"><small>ENDEREÇO</small><p>Comandante Gika 225<br/>Luanda, Angola</p></div>
 <div className="detail-item"><small>DISPONIBILIDADE</small><p>Aberto 24 horas</p></div>
 <a className="text-link" target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/?api=1&query=Clinica+Girassol+Comandante+Gika+225+Luanda+Angola">Ver localização no mapa ↗</a>
 </div><div className="form-panel"><h3>Envie-nos uma mensagem</h3><p>Preencha os campos. A equipa poderá entrar em contacto através dos dados fornecidos.</p><ContactForm/></div></div></section>
 <section className="map-panel"><iframe title="Mapa - Clínica Girassol" src="https://www.google.com/maps?q=Clinica%20Girassol%20Comandante%20Gika%20225%20Luanda%20Angola&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe></section></>;
}
