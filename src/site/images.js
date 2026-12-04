// Imagens do site. As capturas do MetaSenior usam dados fictícios.
import gestaoTurnos from "@/assets/site/app/gestao-turnos.png";
import escalas from "@/assets/site/app/escalas-calendario.png";
import planearMes from "@/assets/site/app/planear-mes.png";
import detalheTurno from "@/assets/site/app/detalhe-turno.png";
import validacao from "@/assets/site/app/validacao-registos.png";
import clientes from "@/assets/site/app/gestao-clientes.png";
import procClientes from "@/assets/site/app/processamento-clientes.png";
import procSalarial from "@/assets/site/app/processamento-salarial.png";
import recibos from "@/assets/site/app/recibos-verdes.png";
import descontos from "@/assets/site/app/descontos-adiantamentos.png";
import custos from "@/assets/site/app/lancamento-custos.png";
import custosRepartidos from "@/assets/site/app/centro-custos.png";
import dashFin from "@/assets/site/app/dashboard-financeiro.png";
import dashRh from "@/assets/site/app/dashboard-rh.png";

import wordmark from "@/assets/site/brand/wordmark.png";
import wordmarkWhite from "@/assets/site/brand/wordmark-branco.png";
import butterflyWatermark from "@/assets/site/brand/borboleta-marca-agua.png";

import fotoDomicilio from "@/assets/fotos/apoio-domiciliario.jpg";
import fotoLar from "@/assets/fotos/lar-cadeiras-rodas.jpg";
import fotoPorto from "@/assets/fotos/porto-ribeira.jpg";
import fotoEdu from "@/assets/fotos/edu-marques.webp";
import logoCuidarDeSi from "@/assets/fotos/cuidar-de-si-logo.webp";
import metaboxProduct from "@/assets/fotos/metabox.webp";
import metaboxLarComercio from "@/assets/fotos/metabox-lar-comercio.webp";
import metaboxPadreAvelino from "@/assets/fotos/metabox-padre-avelino.webp";
import metaboxBep from "@/assets/fotos/metabox-bep.webp";

export const heroScreen = gestaoTurnos;

// Ordem igual à dos textos em home.tour.slides; g = índice da área.
export const tourSlides = [
  { g: 0, img: escalas },
  { g: 0, img: planearMes },
  { g: 0, img: detalheTurno },
  { g: 0, img: validacao },
  { g: 1, img: clientes },
  { g: 1, img: procClientes },
  { g: 2, img: procSalarial },
  { g: 2, img: recibos },
  { g: 2, img: descontos },
  { g: 3, img: custos },
  { g: 3, img: custosRepartidos },
  { g: 4, img: dashFin },
  { g: 4, img: dashRh },
];

export const brand = { wordmark, wordmarkWhite, butterflyWatermark };
// MetaBox: imagem comercial e fotos reais (logótipo do cliente substituído por "Logo do cliente").
export const metabox = { product: metaboxProduct, photos: [metaboxLarComercio, metaboxPadreAvelino, metaboxBep] };

export const photos = { domicilio: fotoDomicilio, lar: fotoLar, porto: fotoPorto, edu: fotoEdu, cuidarDeSi: logoCuidarDeSi };
