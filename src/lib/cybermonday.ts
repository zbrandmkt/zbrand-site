// Cyber Monday Zibrand — Kit Essencial para Fornecedores de Eventos.
//
// Pra religar no ano que vem: CYBER_ATIVA = true, CYBER_DEADLINE com a data nova
// e CYBER_PRORROGADA = false. Com CYBER_ATIVA = false, /cybermonday (e /black)
// redirecionam pra home, o card some do /links e a página sai do sitemap.
export const CYBER_ATIVA = false;

export const CYBER_DEADLINE = new Date("2026-12-02T23:59:59-03:00");

// Campanha estendida em 30/11 (era até 30/11, 23h59). Mostra os textos de
// "prorrogada" e o selo ⏰. Volte para false numa próxima campanha.
export const CYBER_PRORROGADA = true;

export const CYBER_ORIGEM = "cybermonday";

export const KIT_NOME = "Kit Essencial";
export const KIT_NOME_COMPLETO = "Kit Essencial para Fornecedores de Eventos";

export const CYBER_WHATSAPP_TEXT = `Oi! Vi a Cyber Monday da Zibrand e quero o ${KIT_NOME_COMPLETO}.`;

// Mídia do topo da página. Quando a imagem da zebra (ou o vídeo) ficar pronta,
// troque aqui: { tipo: "imagem", src: "/images/cybermonday/arquivo.webp", alt: "..." }
// ou { tipo: "video", youtubeId: "xxxxxxxxxxx" }.
export const HERO_MIDIA:
  | { tipo: "imagem"; src: string; alt: string }
  | { tipo: "video"; youtubeId: string } = {
  tipo: "imagem",
  src: "/images/cybermonday/zebra-neon.webp",
  alt: "A zebra mascote da Zibrand segurando uma placa neon de Cyber Monday",
};

// Zebras da seção "API Oficial x Não Oficial". Quando as imagens ficarem
// prontas, coloque o caminho aqui (ex.: "/images/cybermonday/zebra-oficial.webp").
export const API_ILUSTRACOES: { oficial: string | null; naoOficial: string | null } = {
  oficial: "/images/cybermonday/zebra-oficial.webp",
  naoOficial: "/images/cybermonday/zebra-nao-oficial.webp",
};

export const CYBER_VAGAS = { oficial: 6, naoOficial: 6 };

export const PRECOS = {
  normal: { implantacao: 3500, mensal: 600, ano: 10700 },
  cyber: { implantacao: 1497, parcela: 499, parcelas: 3, mensal: 297, ano: 5061 },
  economia: 5639,
};

export function brl(value: number) {
  return value.toLocaleString("pt-BR", { maximumFractionDigits: 0 });
}

const TZ = "America/Sao_Paulo";

function diaBrasilia(date: Date) {
  return date.toLocaleDateString("pt-BR", { timeZone: TZ, day: "2-digit", month: "2-digit" });
}

/** "30/11" — a data do prazo no horário de Brasília. */
export function prazoData() {
  return diaBrasilia(CYBER_DEADLINE);
}

/** "quarta, 02/12" — dia da semana e data do prazo, em Brasília. */
export function prazoDia() {
  const semana = CYBER_DEADLINE.toLocaleDateString("pt-BR", { timeZone: TZ, weekday: "long" }).replace("-feira", "");
  return `${semana}, ${prazoData()}`;
}

/** True quando hoje (em Brasília) é o último dia da campanha. */
export function ehUltimoDia(now: Date) {
  return diaBrasilia(now) === diaBrasilia(CYBER_DEADLINE);
}
