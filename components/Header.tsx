 "use client";
import Link from "next/link";
import { useState } from "react";
const links = [
  ["/", "Início"], ["/sobre", "A Clínica"], ["/servicos", "Serviços"],
  ["/galeria", "Galeria"], ["/contactos", "Contactos"]
];
export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="container nav-wrap">
    <Link href="/" className="brand" onClick={() => setOpen(false)}>
      <span className="brand-mark">✳</span><span><strong>Clínica Girassol</strong><small>SAÚDE • CUIDADO • CONFIANÇA</small></span>
    </Link>
    <button className="menu-toggle" aria-label="Abrir menu" onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
    <nav className={open ? "nav-links is-open" : "nav-links"}>
      {links.map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
      <Link className="nav-cta" href="/contactos" onClick={() => setOpen(false)}>Fale connosco <span>↗</span></Link>
    </nav>
  </div></header>;
}
