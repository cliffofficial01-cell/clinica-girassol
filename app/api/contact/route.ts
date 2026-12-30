import { NextResponse } from "next/server";
export async function POST(request: Request) {
  try {
    const { name, email, phone, subject, message } = await request.json();
    if (!name || !email || !message || String(message).trim().length < 10) {
      return NextResponse.json({ error: "Preencha os campos obrigatórios." }, { status: 400 });
    }
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO;
    const from = process.env.CONTACT_FROM;
    if (!apiKey || !to || !from) {
      return NextResponse.json({ error: "O formulário ainda não está ligado ao email da clínica nesta demonstração." }, { status: 503 });
    }
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from, to: [to], reply_to: email,
        subject: `[Website Clínica Girassol] ${subject || "Nova mensagem"}`,
        text: `Nome: ${name}\nEmail: ${email}\nTelefone: ${phone || "Não indicado"}\nAssunto: ${subject || "Não indicado"}\n\nMensagem:\n${message}`
      })
    });
    if (!response.ok) return NextResponse.json({ error: "Não foi possível enviar a mensagem. Tente novamente mais tarde." }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Pedido inválido." }, { status: 400 });
  }
}
