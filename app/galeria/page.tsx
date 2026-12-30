const photos = [
 ["/images/unnamed-(8).jpg","Edifício da clínica"], ["/images/unnamed-(5).jpg","Entrada e fachada"],
 ["/images/unnamed-(6).jpg","Identificação exterior"], ["/images/unnamed-(7).jpg","Identificação da clínica"],
 ["/images/unnamed-(11).jpg","Área interior"], ["/images/unnamed-(12).jpg","Edifício e ambulância"],
 ["/images/unnamed-(9).jpg","Vista exterior"], ["/images/unnamed-(10).jpg","Clínica ao final do dia"]
];
export default function Galeria() {
 return <><section className="page-hero"><div className="container"><span className="eyebrow light">REGISTOS FOTOGRÁFICOS</span><h1>Galeria da<br/><em>Clínica.</em></h1><p>Uma seleção de fotografias fornecidas para esta demonstração.</p></div></section>
 <section className="section"><div className="container gallery-intro"><div><span className="eyebrow">ESPAÇO E INSTALAÇÕES</span><h2>Conheça o<br/><em>nosso espaço.</em></h2></div><p>As imagens abaixo foram fornecidas como material de referência para a demonstração. A seleção final deverá ser validada pela Clínica Girassol.</p></div>
 <div className="container gallery-grid">{photos.map(([src,alt],i)=><figure className={i===0||i===5?"gallery-large":""} key={src}><img src={src} alt={alt}/><figcaption>{alt}</figcaption></figure>)}</div></section></>;
}
