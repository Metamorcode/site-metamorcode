export const EMAIL = "leonardo.almonfrey@metamorcode.com";
export const MAILTO = `mailto:${EMAIL}`;

// Email com o assunto já preenchido.
export function mailtoUrl(subject) {
  return `${MAILTO}?subject=${encodeURIComponent(subject)}`;
}

// Endereço de acesso ao MetaSenior (botão "Entrar no MetaSenior").
// TODO: substituir pelo endereço real da aplicação.
export const APP_URL = "#";
