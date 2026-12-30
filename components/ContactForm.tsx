 "use client";
import { FormEvent, useState } from "react";
export default function ContactForm() {
 const [status,setStatus] = useState("");
 const [busy,setBusy] = useState(false);
 async function submit(e:FormEvent<HTMLFormElement>) {
  e.preventDefault(); setBusy(true); setStatus("");
  const form = e.currentTarget;
  const data = Object.fromEntries(new FormData(form).entries());
  try {
   const response = await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
   const result = await response.json();
   if(!response.ok) throw new Error(result.error || "Não foi possível enviar a mensagem.");
   setStatus("Mensagem enviada. Obrigado pelo contacto."); form.reset();
  } catch(err) { setStatus(err instanceof Error ? err.message : "Ocorreu um erro."); }
  finally { setBusy(false); }
 }
 return <form className="contact-form" onSubmit={submit}>
  <label>Nome completo<input name="name" required minLength={2} placeholder="O seu nome"/></label>
  <label>Email<input type="email" name="email" required placeholder="nome@email.com"/></label>
  <label>Telefone (opcional)<input name="phone" placeholder="+244 ..."/></label>
  <label>Assunto<select name="subject" defaultValue="Informações gerais"><option>Informações gerais</option><option>Consultas e marcações</option><option>Outros assuntos</option></select></label>
  <label>Mensagem<textarea name="message" required minLength={10} rows={5} placeholder="Escreva a sua mensagem..."/></label>
  <button className="button button-primary" disabled={busy}>{busy?"A enviar...":"Enviar mensagem"} <span>↗</span></button>
  {status && <p className="form-status" role="status">{status}</p>}
  <small className="form-privacy">Não inclua dados clínicos, diagnósticos ou informação médica sensível neste formulário.</small>
 </form>;
}
