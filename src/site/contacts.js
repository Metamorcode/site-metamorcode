export const PHONE_DISPLAY = "+351 934 340 600";
export const PHONE_TEL = "tel:+351934340600";
export const EMAIL = "leonardo.almonfrey@metamorcode.com";
export const MAILTO = `mailto:${EMAIL}`;

// Endereço de acesso ao MetaSenior (botão "Entrar no MetaSenior").
// TODO: substituir pelo endereço real da aplicação.
export const APP_URL = "#";

export function whatsappUrl(text) {
  return `https://wa.me/351934340600?text=${encodeURIComponent(text)}`;
}
