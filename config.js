// ConfiguraÃ§Ã£o da pÃ¡gina e do painel em PRODUÃ‡ÃƒO (painel.useusa.com.br). O publicar-painel.ps1 copia este arquivo
// como config.js. Nada aqui Ã© segredo: sÃ£o endereÃ§os e identificadores pÃºblicos.
// PREENCHER: o publicar-painel.ps1 recusa publicar enquanto houver algum PREENCHER neste arquivo.
window.USAB_CONFIG = {
  api: "https://xpzjwlhrlebdpcybxaxu.supabase.co/functions/v1/usab_agenda",
  apiPainel: "https://xpzjwlhrlebdpcybxaxu.supabase.co/functions/v1/usab_painel",
  // Cloudflare Turnstile: widget do domÃ­nio painel.useusa.com.br (chave do site, pÃºblica).
  turnstileSiteKey: "0x4AAAAAAGUti9CEC_nHrLgJ",
  // App da Meta do Opa: id do app e id da configuraÃ§Ã£o do Login do Facebook para empresas (Embedded Signup v4).
  metaAppId: "4233834003573813",
  // "Opa - Cadastro WhatsApp" (13/12/2026): Cadastro incorporado do WhatsApp, sÃ³ WhatsApp Cloud API, token "Nunca expira",
  // whatsapp_business_management + whatsapp_business_messaging. A antiga (1451774840406695, token de 60 dias) fica na Meta atÃ©
  // esta ir ao ar. A coexistÃªncia continua pelo featureType whatsapp_business_app_onboarding (painel.js).
  metaConfigId: "4430834437169871",
  metaVersao: "v23.0",
  // C1: Embedded Signup v5 (coexistÃªncia jÃ¡ ligada; o FINISH traz messaging_account_ids). Desligado atÃ© um teste real:
  // com false, segue a v4 (sessionInfoVersion 3). O painel.js lÃª waba_id ou messaging_account_ids nas duas.
  metaEmbeddedV5: false,
};
