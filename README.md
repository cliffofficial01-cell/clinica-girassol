# Clínica Girassol — demonstração CLIFF DEV

Demonstração institucional em Next.js 15.5.31, React 19 e TypeScript.

## Páginas
- `/` — Início
- `/sobre` — A Clínica
- `/servicos` — Serviços e informação ao paciente
- `/galeria` — Galeria com fotografias fornecidas
- `/contactos` — Contactos, mapa e formulário

## Executar localmente
```bash
npm install
npm run dev
```
Abrir http://localhost:3000.

## Formulário de contacto
O formulário utiliza a API route `/api/contact` e o serviço Resend. Para ativar o envio real, copie `.env.example` para `.env.local` e configure:
- `RESEND_API_KEY`
- `CONTACT_TO` — email autorizado a receber as mensagens
- `CONTACT_FROM` — remetente verificado no Resend

Sem estas variáveis, a API informa que o formulário ainda não está ligado. Não apresentar como funcional em produção até configurar e testar o envio.

## Antes de apresentar à Clínica Girassol
1. Confirmar a lista oficial de especialidades e serviços.
2. Confirmar se o telefone indicado recebe chamadas e/ou WhatsApp.
3. Obter email institucional para receber formulários.
4. Validar missão, visão, história, equipa e textos institucionais.
5. Obter autorização para publicar as fotografias e confirmar se são atuais.
6. Validar a morada e o mapa incorporado.

## Nota sobre o conteúdo
Os dados de endereço, telefone e disponibilidade foram fornecidos para a demonstração. Não foram inventadas especialidades, certificações, profissionais ou serviços clínicos. A classificação e as avaliações públicas não foram reproduzidas no website.
