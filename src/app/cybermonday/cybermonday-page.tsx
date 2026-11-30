"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion, useInView, useReducedMotion } from "framer-motion";
import { Logo } from "@/components/brand/logo";
import { TextRotate } from "@/components/ui/text-rotate";
import { getWhatsAppLink } from "@/lib/whatsapp";
import {
  CYBER_DEADLINE,
  CYBER_ORIGEM,
  API_ILUSTRACOES,
  CYBER_VAGAS,
  HERO_MIDIA,
  KIT_NOME,
  KIT_NOME_COMPLETO,
  PRECOS,
  brl,
  CYBER_PRORROGADA,
  ehUltimoDia,
  prazoData,
  prazoDia,
} from "@/lib/cybermonday";

const ORANGE = "#FF6100";
const DARK = "#1A1A1A";
const WA_LINK = getWhatsAppLink("cybermonday");

// ─── Relógio da campanha ──────────────────────────────────────────
// Começa como "em andamento, antes do último dia" e se ajusta no navegador: mostra a
// data se ainda não for o último dia e "terminou" depois do prazo.
function useCampanha() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const restante = now ? Math.max(0, CYBER_DEADLINE.getTime() - now.getTime()) : null;
  return {
    restante,
    terminou: restante === 0,
    hoje: now ? ehUltimoDia(now) : false,
    data: prazoData(),
    dia: prazoDia(),
    prorrogada: CYBER_PRORROGADA,
  };
}

type Campanha = ReturnType<typeof useCampanha>;

function soAte(c: Campanha) {
  if (c.hoje) return `Só hoje, ${c.data}`;
  return c.prorrogada ? `Estendida até ${c.dia}` : `Só até ${c.data}`;
}

// ─── Peças reaproveitadas ─────────────────────────────────────────
const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
};
const ease = [0.22, 1, 0.36, 1] as const;

function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div {...reveal} transition={{ duration: 0.55, ease, delay }} className={className}>
      {children}
    </motion.div>
  );
}

/** Botão principal: "Quero" + o item do kit girando. */
function CtaGirando({ className = "", full }: { className?: string; full?: boolean }) {
  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      data-origem={CYBER_ORIGEM}
      aria-label={`Quero o ${KIT_NOME_COMPLETO} no WhatsApp`}
      className={`btn-primary text-sm uppercase tracking-wide px-5 py-4 ${full ? "w-full" : ""} ${className}`}
    >
      <span aria-hidden className="flex items-center gap-1.5 whitespace-nowrap">
        Quero
        <TextRotate
          texts={["meu WhatsApp automático", "minha página de vendas", "meu link da bio"]}
          colorClasses={["text-white"]}
          interval={2200}
          className="font-black"
        />
      </span>
    </a>
  );
}

/** Botão no meio da página, com o preço em uma linha. */
function CtaMeio({ c, dark = true }: { c: Campanha; dark?: boolean }) {
  return (
    <Reveal className="mt-12 max-w-sm mx-auto text-center">
      <CtaGirando full />
      <p className={`text-xs mt-3 ${dark ? "text-white/55" : "text-[#1A1A1A]/55"}`}>
        {c.terminou
          ? `R$ ${brl(PRECOS.normal.implantacao)} + R$ ${brl(PRECOS.normal.mensal)}/mês`
          : `R$ ${brl(PRECOS.cyber.implantacao)} (ou ${PRECOS.cyber.parcelas}x de R$ ${brl(PRECOS.cyber.parcela)}) + R$ ${brl(PRECOS.cyber.mensal)}/mês · ${soAte(c).toLowerCase()}`}
      </p>
    </Reveal>
  );
}

function Cta({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      data-origem={CYBER_ORIGEM}
      className={`btn-primary text-sm uppercase tracking-wide px-6 py-4 ${className}`}
    >
      {children}
    </a>
  );
}

function Etiqueta({ children }: { children: React.ReactNode }) {
  return <p className="text-[11px] font-black uppercase tracking-[0.25em] mb-3 text-[#FF6100]">{children}</p>;
}

function Titulo({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <h2
      className={`font-display font-black text-3xl lg:text-5xl uppercase tracking-tight leading-[1.05] ${dark ? "text-white" : "text-[#1A1A1A]"}`}
    >
      {children}
    </h2>
  );
}

function Check({ color = ORANGE }: { color?: string }) {
  return (
    <span
      className="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5"
      style={{ borderColor: color, background: `${color}18` }}
      aria-hidden
    >
      <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 12 12" stroke={color} strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2 6l3 3 5-5" />
      </svg>
    </span>
  );
}

/** Fundo escuro com grade fina e brilho laranja. */
function FundoEscuro() {
  return (
    <>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-[#FF6100]/20 blur-[140px] pointer-events-none" />
    </>
  );
}

// ─── Moldura de celular ───────────────────────────────────────────
function Celular({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-[260px]">
      <div className="relative rounded-[2.6rem] bg-[#0B0B0B] p-[9px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/10">
        <div className="relative rounded-[2.1rem] overflow-hidden bg-white aspect-[9/18]">
          <div className="absolute top-0 inset-x-0 z-20 h-8 flex items-center justify-between px-6 text-[11px] font-semibold text-[#1A1A1A] bg-white">
            <span>9:41</span>
            <span className="w-4 h-2 rounded-sm border border-[#1A1A1A]/70" aria-hidden />
          </div>
          <div className="absolute top-1.5 left-1/2 -translate-x-1/2 z-30 w-20 h-5 rounded-full bg-[#0B0B0B]" aria-hidden />
          <div className="absolute inset-0 pt-8 flex flex-col">{children}</div>
        </div>
      </div>
    </div>
  );
}

// ─── Telas dos celulares ──────────────────────────────────────────
// Captura real de uma página, rolando devagar dentro do celular, como uma
// gravação de tela. Para quem desativou animações, fica parada no topo.
function TelaRolando({ src, alt, duracao = 30 }: { src: string; alt: string; duracao?: number }) {
  return (
    <div className="relative flex-1 overflow-hidden bg-white">
      <div className="cm-rolar absolute inset-x-0 top-0" style={{ animationDuration: `${duracao}s` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" className="block w-full h-auto" />
      </div>
      <style>{`
        .cm-rolar { animation-name: cm-rolar; animation-timing-function: ease-in-out; animation-iteration-count: infinite; animation-direction: alternate; }
        @keyframes cm-rolar { 0%, 6% { top: 0; transform: translateY(0); } 94%, 100% { top: 100%; transform: translateY(-100%); } }
        @media (prefers-reduced-motion: reduce) { .cm-rolar { animation: none; } }
      `}</style>
    </div>
  );
}

function TelaPaginaVendas() {
  return (
    <TelaRolando
      src="/images/cybermonday/churruts-pagina-vendas.webp"
      alt="Página de vendas real do carrinho de churros da Churruts, no celular"
      duracao={34}
    />
  );
}

const bios = [
  { nome: "Churruts", src: "/images/cybermonday/churruts-link-bio.webp", duracao: 14 },
  { nome: "Zibrand", src: "/images/cybermonday/zibrand-link-bio.webp", duracao: 10 },
];

function TelaLinkBio({ ativo }: { ativo: number }) {
  return (
    <div className="relative flex-1">
      {bios.map((b, i) => (
        <div
          key={b.nome}
          className="absolute inset-0 flex flex-col transition-opacity duration-700"
          style={{ opacity: ativo === i ? 1 : 0 }}
          aria-hidden={ativo !== i}
        >
          <TelaRolando src={b.src} alt={`Link da bio da ${b.nome}`} duracao={b.duracao} />
        </div>
      ))}
    </div>
  );
}

/** Link da bio: alterna sozinho entre o da Churruts e o da Zibrand. */
function LinkBioAlternando() {
  const reduce = useReducedMotion();
  const [ativo, setAtivo] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setAtivo((a) => (a + 1) % bios.length), 7000);
    return () => clearInterval(id);
  }, [reduce]);
  return (
    <>
      <Celular>
        <TelaLinkBio ativo={ativo} />
      </Celular>
      <div className="flex justify-center gap-2 mt-4" role="tablist" aria-label="Exemplos de link da bio">
        {bios.map((b, i) => (
          <button
            key={b.nome}
            type="button"
            role="tab"
            aria-selected={ativo === i}
            onClick={() => setAtivo(i)}
            className={`px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider border transition-colors ${
              ativo === i ? "bg-white text-[#1A1A1A] border-white" : "text-white/60 border-white/20"
            }`}
          >
            {b.nome}
          </button>
        ))}
      </div>
    </>
  );
}

// Conversa de exemplo: o WhatsApp da Churruts já começa com os dados do
// formulário, manda fotos reais de eventos e o orçamento.
type Msg =
  | { tipo: "texto"; de: "cliente" | "loja"; hora: string; texto: string }
  | { tipo: "fotos"; hora: string; fotos: string[] }
  | { tipo: "orcamento"; hora: string };

const conversa: Msg[] = [
  {
    tipo: "texto",
    de: "loja",
    hora: "23:47",
    texto:
      "Oi, Mariana! 👋 Aqui é a Churruts. Recebemos as informações do seu orçamento:\n💍 Casamento\n📅 Sábado, 13/03/2027\n📍 Espaço Jardim das Flores, Campinas\n👥 120 convidados",
  },
  { tipo: "texto", de: "loja", hora: "23:47", texto: "Vou te mandar algumas fotos dos nossos carrinhos em eventos 📸" },
  {
    tipo: "fotos",
    hora: "23:47",
    fotos: ["/images/cybermonday/churruts/casamento.jpg", "/images/cybermonday/churruts/festa-3.jpg", "/images/cybermonday/churruts/festa-1.jpg"],
  },
  { tipo: "orcamento", hora: "23:48" },
  { tipo: "texto", de: "cliente", hora: "23:49", texto: "Amei!! Dá pra segurar a data?" },
  { tipo: "texto", de: "loja", hora: "23:49", texto: "Claro! Reservei o dia 13/03 por 48h ✅ É só confirmar por aqui." },
];

function Bolha({ de, children, hora }: { de: "cliente" | "loja"; children: React.ReactNode; hora: string }) {
  return (
    <div className={`flex ${de === "cliente" ? "justify-end" : "justify-start"} animate-slide-up`}>
      <div
        className={`max-w-[88%] rounded-lg px-2 py-1.5 text-[10px] leading-snug text-[#1A1A1A] shadow-sm ${
          de === "cliente" ? "bg-[#D9FDD3] rounded-tr-sm" : "bg-white rounded-tl-sm"
        }`}
      >
        {children}
        <p className="text-[8px] text-[#1A1A1A]/40 text-right mt-0.5">{hora}</p>
      </div>
    </div>
  );
}

function MensagemWhatsApp({ m }: { m: Msg }) {
  if (m.tipo === "texto") {
    return (
      <Bolha de={m.de} hora={m.hora}>
        <p className="whitespace-pre-line">{m.texto}</p>
      </Bolha>
    );
  }
  if (m.tipo === "fotos") {
    return (
      <Bolha de="loja" hora={m.hora}>
        <div className="grid grid-cols-2 gap-0.5 rounded-md overflow-hidden w-36">
          {m.fotos.map((f, i) => (
            <div key={f} className={`relative ${i === 0 ? "col-span-2 h-20" : "h-14"}`}>
              <Image src={f} alt="Carrinho da Churruts em evento" fill sizes="150px" className="object-cover" />
            </div>
          ))}
        </div>
      </Bolha>
    );
  }
  return (
    <Bolha de="loja" hora={m.hora}>
      <div className="w-44">
        <div className="relative h-16 bg-[#1E3150] rounded-md overflow-hidden">
          <Image src="/images/cybermonday/churruts/mini-churros.webp" alt="Churros gourmet da Churruts" fill sizes="180px" className="object-contain" />
        </div>
        <p className="font-black text-[11px] mt-1.5">Orçamento · Carrinho de churros</p>
        <ul className="text-[9px] text-[#1A1A1A]/70 mt-0.5 space-y-0.5">
          <li>• Casamento, 120 convidados</li>
          <li>• 3h de serviço com churros recheados na hora</li>
          <li>• Doce de leite, chocolate e Nutella</li>
          <li>• Mini churros na mesa de doces</li>
        </ul>
        <p className="mt-1.5 flex justify-between items-baseline border-t border-black/10 pt-1">
          <span className="text-[9px] text-[#1A1A1A]/60">Total</span>
          <span className="font-black text-[13px] text-[#FF6100]">R$ 2.490</span>
        </p>
        <p className="text-[7px] text-[#1A1A1A]/40">Valores ilustrativos</p>
      </div>
    </Bolha>
  );
}

function TelaWhatsApp() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [visiveis, setVisiveis] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setVisiveis(conversa.length);
      return;
    }
    // Repete a conversa em loop, com uma pausa no fim.
    let i = 0;
    let t: ReturnType<typeof setTimeout>;
    const passo = () => {
      i += 1;
      setVisiveis(i);
      t = setTimeout(i < conversa.length ? passo : reinicia, i < conversa.length ? 1500 : 5000);
    };
    const reinicia = () => {
      i = 0;
      setVisiveis(0);
      t = setTimeout(passo, 700);
    };
    t = setTimeout(passo, 400);
    return () => clearTimeout(t);
  }, [inView, reduce]);

  return (
    <div ref={ref} className="flex-1 flex flex-col bg-[#ECE5DD] overflow-hidden">
      <div className="bg-[#075E54] px-3 py-2 flex items-center gap-2">
        <div className="w-7 h-7 rounded-full bg-[#FF6100] flex items-center justify-center text-xs">🍩</div>
        <div>
          <p className="text-white text-[11px] font-bold leading-none">Churruts</p>
          <p className="text-white/60 text-[9px] mt-0.5">{visiveis > 0 && visiveis < conversa.length ? "digitando…" : "online"}</p>
        </div>
      </div>
      <div className="flex-1 p-2 flex flex-col justify-end gap-1.5 overflow-hidden" aria-live="polite">
        {conversa.slice(0, visiveis).map((m, i) => (
          <MensagemWhatsApp key={i} m={m} />
        ))}
      </div>
      <div className="bg-white mx-2 mb-2 rounded-full px-3 py-1.5 text-[9px] text-gray-400">Mensagem…</div>
    </div>
  );
}

// ─── Contagem (topo) ──────────────────────────────────────────────
function Contagem({ c }: { c: Campanha }) {
  const r = c.restante ?? CYBER_DEADLINE.getTime() - Date.parse("2026-11-30T00:00:00-03:00");
  const d = Math.floor(r / 86_400_000);
  const h = Math.floor((r % 86_400_000) / 3_600_000);
  const m = Math.floor((r % 3_600_000) / 60_000);
  const s = Math.floor((r % 60_000) / 1000);
  const pill = (n: number, l: string) => (
    <span className="inline-flex items-baseline gap-1 bg-[#1A1A1A] text-white rounded-lg px-2 py-1">
      <span className="font-display font-black text-base leading-none tabular-nums">{String(n).padStart(2, "0")}</span>
      <span className="text-[9px] font-bold uppercase tracking-wider">{l}</span>
    </span>
  );
  return (
    <div className="sticky top-0 z-50 bg-[#FF6100] border-b-2 border-[#1A1A1A]" role="timer">
      <div className="max-w-6xl mx-auto px-3 py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5">
        {c.terminou ? (
          <p className="font-display font-bold text-sm text-white">A Cyber Monday da Zibrand terminou</p>
        ) : (
          <>
            <p className="hidden sm:block font-display font-bold text-sm text-white">
              {c.hoje
                ? "A Cyber Monday da Zibrand termina hoje, às 23h59"
                : c.prorrogada
                  ? `A Cyber Monday da Zibrand foi estendida até ${c.dia}, às 23h59`
                  : `A Cyber Monday da Zibrand termina em ${c.data}, às 23h59`}
            </p>
            <div className="flex items-center gap-1.5" aria-label={`Faltam ${d} dias, ${h} horas, ${m} minutos e ${s} segundos`}>
              {d > 0 && pill(d, d === 1 ? "dia" : "dias")}
              {pill(h, "horas")}
              {pill(m, "min")}
              {pill(s, "seg")}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ─── Herói ────────────────────────────────────────────────────────
function HeroMidia({
  className = "",
  sizes = "360px",
  flutuar = true,
}: {
  className?: string;
  sizes?: string;
  flutuar?: boolean;
}) {
  if (HERO_MIDIA.tipo === "video") {
    return (
      <div className="relative aspect-video rounded-2xl overflow-hidden border-2 border-white/15 shadow-[0_0_60px_-10px_rgba(255,97,0,0.5)]">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${HERO_MIDIA.youtubeId}?rel=0`}
          title={`Vídeo: ${KIT_NOME_COMPLETO}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
    );
  }
  // PNG sem fundo: o brilho laranja atrás e o esfumado embaixo fundem a zebra
  // no fundo escuro da hero, sem corte reto na camiseta.
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease }}
      className={`relative mx-auto w-full aspect-square ${className}`}
    >
      <div className="absolute inset-[12%] rounded-full bg-[#FF6100]/35 blur-[70px]" aria-hidden />
      <motion.div
        className="absolute inset-0"
        animate={flutuar ? { y: [0, -8, 0] } : undefined}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <Image
          src={HERO_MIDIA.src}
          alt={HERO_MIDIA.alt}
          fill
          priority
          sizes={sizes}
          className="object-contain"
          style={{
            maskImage: "linear-gradient(to bottom, black 84%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 84%, transparent 100%)",
          }}
        />
      </motion.div>
    </motion.div>
  );
}

const pecasChips = [
  { icon: "🖥️", label: "Página de vendas" },
  { icon: "🔗", label: "Link da bio personalizado" },
  { icon: "🤖", label: "WhatsApp no automático com IA" },
  { icon: "🌐", label: "Domínio próprio incluso" },
];

function Chips({ className = "" }: { className?: string }) {
  return (
    <ul className={`grid gap-2 ${className}`}>
      {pecasChips.map((p) => (
        <li
          key={p.label}
          className="flex items-center gap-2 text-left bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-[12px] lg:text-sm font-bold text-white"
        >
          <span aria-hidden className="text-base lg:text-xl">
            {p.icon}
          </span>
          {p.label}
        </li>
      ))}
    </ul>
  );
}

function Selos({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {["Plataforma BotConversa inclusa", "Manutenção inclusa", "Garantia: WhatsApp no ar em 15 dias úteis"].map((s) => (
        <li
          key={s}
          className="flex items-center gap-2 bg-white/10 border border-white/15 rounded-full pl-2 pr-4 py-2 text-[13px] sm:text-sm font-bold text-white"
        >
          <Check />
          {s}
        </li>
      ))}
    </ul>
  );
}

function CardPreco({ c, className = "" }: { c: Campanha; className?: string }) {
  return (
    <div
      className={`bg-white rounded-2xl border-2 border-[#1A1A1A] p-5 text-left ${className}`}
      style={{ boxShadow: `5px 5px 0px 0px ${ORANGE}` }}
    >
      <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#FF6100] mb-2">
        {c.terminou ? KIT_NOME : `${KIT_NOME} na Cyber Monday`}
      </p>
      {c.terminou ? (
        <>
          <p className="font-display text-sm">
            Implantação <strong className="text-2xl font-black whitespace-nowrap">R$ {brl(PRECOS.normal.implantacao)}</strong>
          </p>
          <p className="font-display text-sm mt-1">
            + Manutenção <strong className="text-lg font-black whitespace-nowrap">R$ {brl(PRECOS.normal.mensal)}/mês</strong>
          </p>
        </>
      ) : (
        <>
          <p className="font-display text-sm text-[#1A1A1A]/50">
            Implantação <s className="whitespace-nowrap">R$ {brl(PRECOS.normal.implantacao)}</s>
          </p>
          <p className="font-display leading-none mt-1">
            <strong className="text-4xl font-black text-[#1A1A1A] whitespace-nowrap">R$ {brl(PRECOS.cyber.implantacao)}</strong>{" "}
            <span className="text-sm text-[#1A1A1A]/60 whitespace-nowrap">
              ou {PRECOS.cyber.parcelas}x de R$ {brl(PRECOS.cyber.parcela)}
            </span>
          </p>
          <p className="font-display text-sm mt-3 text-[#1A1A1A]">
            + Manutenção <s className="text-[#1A1A1A]/40 whitespace-nowrap">R$ {brl(PRECOS.normal.mensal)}</s>{" "}
            <strong className="text-lg font-black text-[#FF6100] whitespace-nowrap">R$ {brl(PRECOS.cyber.mensal)}/mês</strong>
          </p>
        </>
      )}
      <CtaGirando full className="mt-5" />
      <a
        href="#kit"
        className="block text-center text-[12px] font-bold uppercase tracking-widest text-[#1A1A1A]/60 hover:text-[#FF6100] mt-3"
      >
        Ver o que vem no kit ↓
      </a>
    </div>
  );
}

// No celular: zebra → título → texto → peças → preço → selos.
// No desktop: texto e selos à esquerda; a zebra "em pé" sobre o card de preço
// à direita; as 4 peças numa linha só, ocupando a largura toda.
function Heroi({ c }: { c: Campanha }) {
  return (
    <section className="relative bg-[#1A1A1A] overflow-hidden">
      <FundoEscuro />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-16 lg:pb-20">
        <Link href="/" className="relative z-10 inline-block mb-4 lg:mb-6" aria-label="Zibrand — página inicial">
          <Logo variant="claro" height={32} className="h-7" priority />
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="lg:hidden -mt-2 -mb-3 -mx-2">
              <HeroMidia className="max-w-[400px]" sizes="(max-width: 640px) 100vw, 400px" />
            </div>

            <Reveal className="relative z-10">
              <p className="text-[11px] font-black uppercase tracking-[0.25em] text-[#FF6100] mb-4">
                Cyber Monday Zibrand · {KIT_NOME_COMPLETO}
              </p>
              <h1 className="font-display font-black text-[2.05rem] leading-[1.02] sm:text-5xl lg:text-[2.9rem] xl:text-[3.2rem] text-white uppercase tracking-tight">
                Página de vendas <span className="text-[#FF6100]">+</span> link da bio{" "}
                <span className="text-[#FF6100]">+</span> WhatsApp no automático com&nbsp;IA
              </h1>
              <p className="mt-3 font-display text-base lg:text-lg font-semibold text-white/90 leading-snug">
                Seu cliente entende o serviço, clica e é atendido <span className="text-[#FF6100]">em segundos</span>.
              </p>
              <div className="mt-5 flex justify-center lg:justify-start">
                <span className="inline-block -rotate-2 bg-[#FF6100] text-white font-display font-black text-xl sm:text-2xl uppercase px-4 py-1.5 rounded-lg border-2 border-white shadow-[4px_4px_0_0_#ffffff]">
                  {c.terminou ? "Encerrada" : `${soAte(c)}.`}
                </span>
              </div>
              {c.prorrogada && !c.terminou && (
                <div className="mt-4 flex justify-center lg:justify-start">
                  <span className="inline-flex items-center gap-1.5 bg-white text-[#1A1A1A] rounded-full px-3 py-1 font-display font-black text-xs uppercase tracking-wider animate-pulse-glow">
                    ⏰ {c.hoje ? "Prorrogada · último dia" : `Prorrogada até ${c.dia.split(",")[0]}`}
                  </span>
                </div>
              )}
            </Reveal>

            <Reveal delay={0.1}>
              <p className="font-display text-base lg:text-lg text-white/65 leading-relaxed mt-8 lg:mt-6">
                O básico bem feito pra sua operação de eventos: uma página que explica seu serviço e seus produtos, um
                link da bio que dá vontade de clicar (sem Linktree e sem propaganda de outra marca) e um WhatsApp que
                responde o cliente na hora, pergunta data, cidade e convidados, e já manda o preço de referência.
              </p>
            </Reveal>

            {/* Celular: peças, preço e selos em sequência */}
            <div className="lg:hidden">
              <Chips className="grid-cols-2 mt-6" />
              <CardPreco c={c} className="mt-6" />
              <Selos className="justify-center mt-6" />
            </div>

            {/* Desktop: selos logo abaixo do texto */}
            <Selos className="hidden lg:flex mt-6" />
          </div>

          {/* Desktop: zebra apoiada no card de preço */}
          <div className="hidden lg:block">
            <HeroMidia className="max-w-[380px] -mb-6" sizes="380px" flutuar={false} />
            <CardPreco c={c} className="relative z-10 max-w-[420px] mx-auto" />
          </div>
        </div>

        <Chips className="hidden lg:grid grid-cols-4 mt-12" />
      </div>
    </section>
  );
}

// ─── Faixas inclinadas correndo ───────────────────────────────────
function Faixas({ c }: { c: Campanha }) {
  const a = `Cyber Monday Zibrand ★ ${KIT_NOME_COMPLETO} ★ ${soAte(c)} ★ `;
  const b = "Página de vendas ★ Link da bio ★ WhatsApp no automático ★ Domínio próprio ★ ";
  return (
    <div className="relative h-36 lg:h-40 overflow-hidden bg-[#1A1A1A]" aria-hidden>
      {/* Mesma grade das seções escuras, sem o brilho, pra emendar com a hero e o kit */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="absolute inset-x-[-25%] top-5 lg:top-9 -rotate-3 lg:-rotate-1 bg-[#FF6100] border-y-2 border-[#1A1A1A] py-2.5">
        <div className="cm-marquee flex whitespace-nowrap font-display font-black text-sm uppercase tracking-widest text-white">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="pr-2">
              {a}
            </span>
          ))}
        </div>
      </div>
      <div className="absolute inset-x-[-25%] top-[4.5rem] lg:top-20 rotate-2 lg:rotate-1 bg-white border-y-2 border-[#1A1A1A] py-2.5">
        <div className="cm-marquee cm-marquee-reverse flex whitespace-nowrap font-display font-black text-sm uppercase tracking-widest text-[#1A1A1A]">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="pr-2">
              {b}
            </span>
          ))}
        </div>
      </div>
      <style>{`
        .cm-marquee { animation: cm-marquee 32s linear infinite; width: max-content; }
        .cm-marquee-reverse { animation-direction: reverse; }
        @keyframes cm-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @media (prefers-reduced-motion: reduce) { .cm-marquee { animation: none; } }
      `}</style>
    </div>
  );
}

// ─── Preço normal x Cyber Monday ──────────────────────────────────
function LinhaPreco({ label, valor, dark }: { label: string; valor: string; dark?: boolean }) {
  return (
    <div className={`flex justify-between gap-3 py-2.5 border-b text-sm ${dark ? "border-white/10" : "border-[#1A1A1A]/10"}`}>
      <span className={dark ? "text-white/60" : "text-[#1A1A1A]/60"}>{label}</span>
      <span className="font-bold text-right">{valor}</span>
    </div>
  );
}

function Comparativo() {
  return (
    <section className="bg-[#F5F5F0] py-16 lg:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-10">
          <Etiqueta>Preço normal x Cyber Monday</Etiqueta>
          <Titulo>
            Menos da metade do preço <span className="text-[#FF6100]">no primeiro ano</span>
          </Titulo>
          <p className="mt-4 text-base text-[#1A1A1A]/60 max-w-xl mx-auto">
            A mesma entrega, com o mesmo contrato de 12 meses. Só muda o quanto você paga.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 md:gap-6 items-center">
          <Reveal className="bg-white border-2 border-[#1A1A1A]/15 rounded-2xl p-6">
            <span className="inline-block text-[10px] font-black uppercase tracking-widest text-[#1A1A1A]/50 bg-[#1A1A1A]/5 rounded-full px-3 py-1 mb-3">
              Preço normal
            </span>
            <LinhaPreco label="Implantação" valor={`R$ ${brl(PRECOS.normal.implantacao)}`} />
            <LinhaPreco label="Manutenção" valor={`R$ ${brl(PRECOS.normal.mensal)}/mês`} />
            <p className="mt-4 font-display text-lg text-[#1A1A1A]/50">
              12 meses: <s className="font-black">R$ {brl(PRECOS.normal.ano)}</s>
            </p>
          </Reveal>
          <span
            className="mx-auto w-10 h-10 rounded-full bg-[#1A1A1A] text-white font-black flex items-center justify-center"
            aria-hidden
          >
            ×
          </span>
          <Reveal delay={0.1} className="bg-[#1A1A1A] text-white border-2 border-[#1A1A1A] rounded-2xl p-6 shadow-brutal-laranja">
            <span className="inline-block text-[10px] font-black uppercase tracking-widest text-white bg-[#FF6100] rounded-full px-3 py-1 mb-3">
              Na Cyber Monday
            </span>
            <LinhaPreco
              dark
              label="Implantação"
              valor={`R$ ${brl(PRECOS.cyber.implantacao)} ou ${PRECOS.cyber.parcelas}x de R$ ${brl(PRECOS.cyber.parcela)}`}
            />
            <LinhaPreco dark label="Manutenção" valor={`R$ ${brl(PRECOS.cyber.mensal)}/mês`} />
            <p className="mt-4 font-display text-lg">
              12 meses: <strong className="font-black text-[#FF6100]">R$ {brl(PRECOS.cyber.ano)}</strong>
            </p>
          </Reveal>
        </div>
        <Reveal className="text-center font-display text-lg mt-8">
          Você economiza <strong className="font-black text-[#FF6100]">R$ {brl(PRECOS.economia)}</strong> no primeiro ano.
        </Reveal>
      </div>
    </section>
  );
}

// ─── O que vem no kit ─────────────────────────────────────────────
const pecas = [
  {
    n: "01",
    selo: "Página de vendas",
    titulo: "Uma página que explica e vende o seu serviço",
    texto: "Uma página só do seu serviço, pra mandar pra todo mundo que pedir orçamento.",
    itens: [
      "O que você faz, fotos reais e o que está incluso",
      "Preço \"a partir de\" e região atendida",
      "Botão direto pro seu WhatsApp",
      "No seu domínio, ex.: carrinhosgourmet.com.br (1º ano por nossa conta)",
    ],
    celular: (
      <Celular>
        <TelaPaginaVendas />
      </Celular>
    ),
    legenda: "Página real da Churruts, o nosso carrinho de churros",
    link: "https://www.churruts.com.br/carrinhodechurros",
  },
  {
    n: "02",
    selo: "Link da bio personalizado",
    titulo: "Um link que dá vontade de clicar",
    texto: "Chega de link genérico. Uma página de links com a identidade do seu negócio.",
    itens: [
      "Sem Linktree e sem propaganda de outra marca",
      "Leva pra sua página de vendas e pro WhatsApp",
      "Espaço pros seus outros links: catálogo de Natal, cardápio, portfólio, avaliações",
      "Pixel da Meta instalado pra você saber quem clicou",
      "Até 6 links, que você troca quando quiser (vale como alteração)",
    ],
    celular: <LinkBioAlternando />,
    legenda: "Links da bio reais: o da Churruts e o da Zibrand",
    link: "https://www.churruts.com.br/links",
  },
  {
    n: "03",
    selo: "WhatsApp no automático com IA",
    titulo: "Seu cliente com o orçamento na mão, em segundos",
    texto: "Responde na hora, de dia, de noite e no fim de semana, e faz as perguntas que você faria.",
    itens: [
      "Pergunta tipo de evento, data, cidade e número de convidados",
      "Manda portfólio, cardápio e preço de referência",
      "Te entrega o resumo do pedido pronto pra fechar",
    ],
    celular: (
      <Celular>
        <TelaWhatsApp />
      </Celular>
    ),
    legenda: "Fotos reais da Churruts · orçamento ilustrativo",
    link: undefined,
  },
];

function Kit({ c }: { c: Campanha }) {
  return (
    <section id="kit" className="relative bg-[#1A1A1A] py-16 lg:py-24 overflow-hidden scroll-mt-14">
      <FundoEscuro />
      {/* Emenda suave com as faixas: o brilho laranja só aparece depois do topo */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#1A1A1A] to-transparent pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-12">
          <Etiqueta>O que você recebe</Etiqueta>
          <Titulo dark>
            As 3 peças que você precisa <span className="text-[#FF6100]">no dia a dia</span>
          </Titulo>
          <p className="mt-4 text-base text-white/55 max-w-xl mx-auto">
            Trabalhando juntas: o cliente te acha, entende o seu serviço e recebe resposta na hora.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pecas.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.08} className="bg-white/[0.04] border border-white/10 rounded-3xl p-5 flex flex-col gap-5">
              <div className="rounded-2xl bg-gradient-to-b from-[#FF6100]/25 to-transparent pt-6 pb-3 px-4">
                {p.celular}
                <p className="text-center text-[11px] text-white/50 mt-3">
                  {p.legenda}
                  {p.link && (
                    <>
                      {" · "}
                      <a href={p.link} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
                        ver ao vivo
                      </a>
                    </>
                  )}
                </p>
              </div>
              <span className="self-start inline-flex items-center gap-2 bg-[#FF6100] text-white rounded-lg pl-1 pr-3 py-1 font-display font-black text-[11px] uppercase tracking-wider">
                <span className="bg-[#1A1A1A] rounded-md px-1.5 py-0.5">{p.n}</span>
                {p.selo}
              </span>
              <h3 className="font-display font-black text-xl text-white leading-tight">{p.titulo}</h3>
              <p className="text-sm text-white/60 -mt-2">{p.texto}</p>
              <ul className="flex flex-col gap-2">
                {p.itens.map((it) => (
                  <li key={it} className="flex gap-2 text-[13px] text-white/75 leading-relaxed">
                    <Check />
                    {it}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 bg-[#FF6100] rounded-2xl border-2 border-white p-5 flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <span className="text-3xl" aria-hidden>
            🌐
          </span>
          <p className="font-display text-white">
            <strong className="font-black uppercase">Bônus: domínio próprio incluso no 1º ano.</strong> A página de
            vendas e o link da bio ficam no seu domínio, ex.: carrinhosgourmet.com.br.
          </p>
        </Reveal>
        <CtaMeio c={c} />
      </div>
    </section>
  );
}

// ─── Plataforma BotConversa inclusa ───────────────────────────────
const colunasKanban = ["Pediu orçamento", "Orçamento enviado", "Data reservada", "Fechado"];
const fixosKanban: { coluna: number; nome: string; nota: string }[] = [
  { coluna: 0, nome: "Lucas Prado", nota: "15 anos · 80 pessoas" },
  { coluna: 1, nome: "Ana Ribeiro", nota: "Corporativo · 200 pessoas" },
  { coluna: 3, nome: "Fernanda Luz", nota: "Aniversário · sinal pago" },
];

function KanbanAnimado() {
  const reduce = useReducedMotion();
  const [col, setCol] = useState(reduce ? 2 : 0);
  const quadro = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setCol((c) => (c + 1) % colunasKanban.length), 1800);
    return () => clearInterval(id);
  }, [reduce]);
  // No celular o quadro não cabe inteiro: acompanha o cartão que está andando.
  useEffect(() => {
    const el = quadro.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    el.scrollTo({ left: (el.scrollWidth / colunasKanban.length) * Math.max(0, col - 1), behavior: "smooth" });
  }, [col]);
  return (
    <div ref={quadro} className="bg-[#F5F5F0] rounded-xl p-2 overflow-x-auto no-scrollbar">
      <div className="grid grid-cols-4 gap-2 min-w-[520px]">
        {colunasKanban.map((nome, i) => (
          <div key={nome} className="bg-white rounded-lg p-2 flex flex-col gap-1.5 min-h-[150px]">
            <p className="text-[10px] font-black uppercase tracking-wider text-[#1A1A1A]/50">{nome}</p>
            {fixosKanban
              .filter((k) => k.coluna === i)
              .map((k) => (
                <div key={k.nome} className="rounded-md border border-black/10 p-1.5 text-[10px]">
                  <p className="font-bold text-[#1A1A1A]">{k.nome}</p>
                  <p className="text-[#1A1A1A]/50">{k.nota}</p>
                </div>
              ))}
            {col === i && (
              <motion.div
                layoutId="cartao-mariana"
                transition={{ type: "spring", stiffness: 260, damping: 26 }}
                className="rounded-md border-2 border-[#FF6100] bg-[#FFF3EB] p-1.5 text-[10px] shadow-brutal-sm"
              >
                <p className="font-black text-[#1A1A1A]">Mariana Souza</p>
                <p className="text-[#1A1A1A]/60">Casamento · 13/03 · 120 pessoas</p>
                <span className="inline-block mt-1 text-[8px] font-black uppercase bg-[#FF6100] text-white rounded px-1">
                  IA moveu
                </span>
              </motion.div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function AgendaAnimada() {
  // Março/2027 começa numa segunda: 1 casa vazia no domingo.
  const ocupados = [6, 7, 14, 20, 21, 27];
  const dia = 13;
  return (
    <div className="bg-[#F5F5F0] rounded-xl p-3 flex flex-col gap-3">
      <div className="bg-white rounded-lg p-2">
        <p className="text-[10px] font-black uppercase tracking-wider text-[#1A1A1A]/50 mb-1.5 flex items-center gap-1.5">
          <span aria-hidden>📅</span> Google Agenda · março 2027
        </p>
        <div className="grid grid-cols-7 gap-0.5 text-center text-[9px]">
          {["D", "S", "T", "Q", "Q", "S", "S"].map((d, i) => (
            <span key={i} className="font-bold text-[#1A1A1A]/40">
              {d}
            </span>
          ))}
          <span />
          {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
            <span
              key={d}
              className={`rounded py-0.5 ${
                d === dia
                  ? "bg-[#25D366] text-white font-black animate-pulse-glow"
                  : ocupados.includes(d)
                    ? "bg-[#1A1A1A]/80 text-white/80"
                    : "text-[#1A1A1A]/70"
              }`}
            >
              {d}
            </span>
          ))}
        </div>
        <p className="mt-1.5 text-[8px] text-[#1A1A1A]/50 flex gap-3">
          <span>■ com evento</span>
          <span className="text-[#25D366] font-bold">■ livre</span>
        </p>
      </div>
      <div className="flex flex-col gap-1.5 text-[10px]">
        <span className="self-end bg-[#D9FDD3] rounded-lg px-2 py-1">Tem data dia 13/03?</span>
        <span className="self-start bg-white rounded-lg px-2 py-1 shadow-sm">
          Tenho sim! 13/03 está livre ✅ Quer que eu reserve pra você?
        </span>
      </div>
    </div>
  );
}

function AudioAnimado() {
  return (
    <div className="bg-[#ECE5DD] rounded-xl p-3 flex flex-col gap-2 text-[10px]">
      <div className="self-end bg-[#D9FDD3] rounded-lg px-2 py-1.5 flex items-center gap-2 w-[85%]">
        <span aria-hidden>▶</span>
        <span className="flex items-end gap-[2px] h-5 flex-1" aria-hidden>
          {Array.from({ length: 22 }).map((_, i) => (
            <motion.span
              key={i}
              className="w-[3px] rounded bg-[#075E54]"
              animate={{ height: ["30%", `${40 + ((i * 37) % 60)}%`, "30%"] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.05 }}
            />
          ))}
        </span>
        <span className="text-[#1A1A1A]/50">0:21</span>
      </div>
      <div className="self-end bg-[#D9FDD3] rounded-lg p-1 w-24">
        <div className="relative h-14 rounded overflow-hidden">
          <Image src="/images/cybermonday/churruts/festa-2.jpg" alt="Foto de referência enviada pelo cliente" fill sizes="96px" className="object-cover" />
        </div>
        <p className="mt-0.5">Quero igual a esse!</p>
      </div>
      <span className="self-start bg-white rounded-lg px-2 py-1.5 shadow-sm max-w-[90%]">
        Entendi seu áudio: casamento, 150 pessoas, em Jundiaí. E o carrinho da foto é o nosso modelo com
        personalização 😉 Já te mando o orçamento!
      </span>
    </div>
  );
}

function PlanilhaAnimada() {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-40px" });
  const reduce = useReducedMotion();
  const linhas = [
    ["13/03", "Mariana Souza", "Casamento", "120", "Data reservada"],
    ["20/03", "Lucas Prado", "15 anos", "80", "Orçamento enviado"],
    ["27/03", "Ana Ribeiro", "Corporativo", "200", "Pediu orçamento"],
  ];
  const [visiveis, setVisiveis] = useState(reduce ? linhas.length : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    setVisiveis(0);
    const id = setInterval(() => setVisiveis((v) => (v >= linhas.length + 1 ? 0 : v + 1)), 1300);
    return () => clearInterval(id);
  }, [inView, reduce, linhas.length]);
  return (
    <div ref={ref} className="bg-[#F5F5F0] rounded-xl p-2 overflow-x-auto no-scrollbar">
      <div className="bg-white rounded-lg overflow-hidden min-w-[460px] text-[10px]">
        <p className="px-2 py-1.5 font-black uppercase tracking-wider text-[#1A1A1A]/50 flex items-center gap-1.5 border-b border-black/5">
          <span aria-hidden>📊</span> Google Planilhas · Orçamentos 2027
        </p>
        <table className="w-full">
          <thead>
            <tr className="bg-[#0F9D58]/10 text-left text-[#1A1A1A]/70">
              {["Data", "Cliente", "Evento", "Convidados", "Status"].map((h) => (
                <th key={h} className="px-2 py-1 font-bold border-r border-black/5 last:border-0">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {linhas.map((l, i) => (
              <tr
                key={l[1]}
                className={`border-t border-black/5 transition-all duration-500 ${
                  i < visiveis ? "opacity-100" : "opacity-0 -translate-y-1"
                }`}
              >
                {l.map((cel, j) => (
                  <td key={j} className="px-2 py-1.5 border-r border-black/5 last:border-0 text-[#1A1A1A]/80">
                    {j === 4 ? (
                      <span className="inline-block rounded bg-[#FF6100]/15 text-[#C44A00] font-bold px-1">{cel}</span>
                    ) : (
                      cel
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const recursosBotConversa = [
  {
    selo: "CRM de orçamentos",
    titulo: "Cada pedido de orçamento vira um cartão",
    texto:
      "Pediu orçamento, recebeu proposta, reservou a data, fechou: cada cliente numa coluna. A IA cria e move os cartões sozinha, e você vê na hora quem está pronto pra fechar.",
    demo: <KanbanAnimado />,
    largo: true,
  },
  {
    selo: "Google Agenda",
    titulo: "A IA olha a sua agenda antes de responder",
    texto:
      "Integrada ao Google Agenda, ela confere se a data está livre e já reserva. Nada de prometer duas festas no mesmo sábado.",
    demo: <AgendaAnimada />,
  },
  {
    selo: "Áudio, foto e texto",
    titulo: "Entende até o áudio de 2 minutos",
    texto:
      "O cliente manda áudio ou foto de referência e a IA entende, responde por escrito e segue com o orçamento, sem pedir pra repetir.",
    demo: <AudioAnimado />,
  },
  {
    selo: "Google Planilhas",
    titulo: "Cada pedido anotado na sua planilha, sozinho",
    texto:
      "Integração nativa com o Google Planilhas: data, cliente, tipo de evento, convidados e status de cada orçamento entram numa planilha sua, sem copiar nada do WhatsApp.",
    demo: <PlanilhaAnimada />,
    largo: true,
  },
];

function BotConversa({ c }: { c: Campanha }) {
  return (
    <section className="relative bg-[#1A1A1A] py-16 lg:py-24 overflow-hidden">
      <FundoEscuro />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-12">
          <Etiqueta>Plataforma BotConversa inclusa</Etiqueta>
          <Titulo dark>
            Uma central de orçamentos <span className="text-[#FF6100]">no seu WhatsApp</span>
          </Titulo>
          <p className="mt-4 text-base text-white/55 max-w-2xl mx-auto">
            O seu WhatsApp automático roda no BotConversa, parceiro oficial da Meta usado por mais de 15 mil empresas. E
            junto vêm as ferramentas que todo fornecedor de eventos queria ter:
          </p>
        </Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {recursosBotConversa.map((r, i) => (
            <Reveal
              key={r.selo}
              delay={(i % 2) * 0.08}
              className={`bg-white rounded-3xl border-2 border-[#1A1A1A] p-5 flex flex-col gap-4 shadow-brutal-laranja ${
                r.largo ? "lg:col-span-2" : ""
              }`}
            >
              {r.demo}
              <span className="self-start text-[10px] font-black uppercase tracking-widest text-white bg-[#FF6100] rounded-full px-3 py-1">
                {r.selo}
              </span>
              <h3 className="font-display font-black text-xl text-[#1A1A1A] leading-tight -mt-1">{r.titulo}</h3>
              <p className="text-sm text-[#1A1A1A]/65 leading-relaxed -mt-2">{r.texto}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 flex flex-wrap justify-center gap-2">
          {["Você e sua equipe no mesmo número", "Caixa de entrada única", "Painel com conversas e orçamentos do dia"].map(
            (t) => (
              <span
                key={t}
                className="flex items-center gap-2 bg-white/10 border border-white/15 rounded-full pl-2 pr-4 py-2 text-sm font-bold text-white"
              >
                <Check />
                {t}
              </span>
            )
          )}
        </Reveal>
        <CtaMeio c={c} />
      </div>
    </section>
  );
}

// ─── Oficial ou não oficial? ──────────────────────────────────────
const apis = [
  {
    chave: "naoOficial" as const,
    titulo: "WhatsApp API Não Oficial",
    sub: "Pra quem responde quem chama",
    resumo: "Em poucas palavras: o WhatsApp que você já usa, conectado por QR Code, como no WhatsApp Web.",
    emoji: "📲",
    cor: "#AAFF00",
    itens: [
      "Conecta pelo QR Code, no número que você já usa hoje",
      "Sem custo por mensagem",
      "Ideal pra responder pedido de orçamento, mandar fotos, cardápio e proposta",
      "Não é pra disparo em massa: mandar mensagem pra lista fria aumenta o risco de bloqueio do número",
    ],
    bom: "carrinho gourmet, doces e bolos, DJ, foto e vídeo, recreação, bartender.",
    exemploLabel: "Exemplo real:",
    exemplo:
      "a Churruts usa o não oficial. A gente quase não dispara mensagem, só responde orçamento, e não paga nada por conversa.",
  },
  {
    chave: "oficial" as const,
    titulo: "WhatsApp API Oficial",
    sub: "Pro número que não pode cair",
    resumo: "Em poucas palavras: o WhatsApp da sua empresa ligado direto na Meta, feito pra quem anuncia e fala com muita gente.",
    emoji: "✅",
    cor: "#00C2FF",
    itens: [
      "Conexão direta com a Meta: número estável, sem risco de bloqueio por conexão",
      "Funciona com anúncios que levam direto pro WhatsApp",
      "Permite avisar a sua lista de clientes dentro das regras da Meta: confirmação de evento, lembrete de degustação, \"agenda de dezembro aberta\"",
      "Formulário de orçamento dentro do próprio WhatsApp (WhatsApp Flows)",
      "Instagram oficial conectado no mesmo painel",
      "A Meta cobra por mensagem enviada por você, direto na sua conta: hoje cerca de R$ 0,05 por aviso/confirmação e R$ 0,50 por mensagem de campanha. Responder quem te chamou sai bem mais barato ou de graça",
      "Precisa de CNPJ pra validar na Meta",
    ],
    bom: "buffet, espaço de festas, cerimonial, decoração e locação de mobiliário, quem anuncia e quem fala com uma lista grande de clientes.",
    exemploLabel: "Exemplo:",
    exemplo:
      "um buffet que anuncia no Instagram, recebe os leads no oficial e manda lembrete de degustação pra todos os casais da semana.",
  },
];

function OficialOuNao() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-10">
          <Etiqueta>Pra ligar a IA no seu WhatsApp</Etiqueta>
          <Titulo>
            Você sabe o que é <span className="text-[#FF6100]">API Oficial e Não Oficial?</span>
          </Titulo>
          <p className="mt-4 text-base text-[#1A1A1A]/60 max-w-2xl mx-auto">
            Pra uma IA responder no seu WhatsApp, o seu número precisa se conectar a ela de um desses dois jeitos. O bot
            funciona nos dois e o preço do kit é o mesmo. A diferença é como o número se conecta e o que você vai fazer
            com ele. A gente te ajuda a escolher.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 md:gap-6 items-stretch">
          {apis.map((cd, i) => (
            <Fragment key={cd.titulo}>
              {i === 1 && (
                <span
                  className="mx-auto self-center w-10 h-10 rounded-full bg-[#FF6100] text-white font-black text-xl flex items-center justify-center border-2 border-[#1A1A1A]"
                  aria-hidden
                >
                  ou
                </span>
              )}
              <Reveal delay={i * 0.1} className="bg-white rounded-2xl border-2 border-[#1A1A1A] p-6 flex flex-col gap-4 shadow-brutal overflow-hidden">
                <div
                  className="relative -mx-6 -mt-6 mb-1 h-64 rounded-t-[14px] overflow-hidden flex items-end justify-center"
                  style={{ background: `linear-gradient(180deg, ${cd.cor}55, ${cd.cor}10)` }}
                >
                  {API_ILUSTRACOES[cd.chave] ? (
                    <Image
                      src={API_ILUSTRACOES[cd.chave]!}
                      alt={`A zebra da Zibrand explicando a ${cd.titulo}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 480px"
                      className="object-contain object-bottom"
                    />
                  ) : (
                    <span className="mb-10 w-24 h-24 rounded-full bg-white border-2 border-[#1A1A1A] flex items-center justify-center text-5xl shadow-brutal" aria-hidden>
                      {cd.emoji}
                    </span>
                  )}
                </div>
                <div className="pb-3 border-b-4" style={{ borderColor: cd.cor }}>
                  <h3 className="font-display font-black text-xl uppercase tracking-tight text-[#1A1A1A]">{cd.titulo}</h3>
                  <p className="text-sm italic text-[#1A1A1A]/60">{cd.sub}</p>
                </div>
                <p className="text-sm font-semibold text-[#1A1A1A] bg-[#F5F5F0] rounded-xl px-4 py-3">{cd.resumo}</p>
                <ul className="flex flex-col gap-2 flex-1">
                  {cd.itens.map((it) => (
                    <li key={it} className="flex gap-2 text-sm text-[#1A1A1A]/75 leading-relaxed">
                      <Check color={DARK} />
                      {it}
                    </li>
                  ))}
                </ul>
                <div className="rounded-xl p-4 text-sm leading-relaxed" style={{ background: `${cd.cor}22` }}>
                  <p>
                    <strong>Bom pra:</strong> {cd.bom}
                  </p>
                  <p className="mt-2">
                    <strong>{cd.exemploLabel}</strong> {cd.exemplo}
                  </p>
                </div>
              </Reveal>
            </Fragment>
          ))}
        </div>

        <Reveal className="mt-10 bg-[#F5F5F0] border-2 border-[#1A1A1A] rounded-2xl p-6">
          <p className="text-[11px] font-black uppercase tracking-[0.25em] text-[#FF6100] mb-4">Como escolher</p>
          <ul className="flex flex-col gap-3 text-sm">
            <li>
              Você só responde quem te chama? → <strong>Não oficial</strong>
            </li>
            <li>
              Vai anunciar ou mandar mensagem pra sua lista de clientes? → <strong>Oficial</strong>
            </li>
            <li>Ficou em dúvida? → A gente escolhe com você no onboarding.</li>
          </ul>
        </Reveal>

        <p className="mt-6 text-center">
          <span className="inline-block bg-[#1A1A1A] text-white font-display font-bold text-sm px-5 py-2.5 rounded-full">
            🔥 Nesta Cyber Monday: {CYBER_VAGAS.oficial} vagas no oficial e {CYBER_VAGAS.naoOficial} no não oficial.
          </span>
        </p>
      </div>
    </section>
  );
}

// ─── Sem letra miúda ──────────────────────────────────────────────
function Transparencia({ c }: { c: Campanha }) {
  const impl = c.terminou ? PRECOS.normal.implantacao : PRECOS.cyber.implantacao;
  const mensal = c.terminou ? PRECOS.normal.mensal : PRECOS.cyber.mensal;
  return (
    <section className="bg-[#F5F5F0] py-16 lg:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-10">
          <Etiqueta>Sem letra miúda</Etiqueta>
          <Titulo>
            O que você paga, <span className="text-[#FF6100]">e pelo quê</span>
          </Titulo>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal className="bg-white border-2 border-[#1A1A1A] rounded-2xl p-6 shadow-brutal">
            <h3 className="font-display font-black text-lg uppercase text-[#1A1A1A]">
              Implantação: <span className="text-[#FF6100]">R$ {brl(impl)}</span> (uma vez só)
            </h3>
            <p className="text-sm text-[#1A1A1A]/70 leading-relaxed mt-3">
              A gente monta tudo do zero: página de vendas, link da bio, WhatsApp automático, conexão do seu número,
              pixel da Meta, registro do seu domínio no 1º ano, testes e uma chamada de 30 minutos pra te mostrar como
              funciona. Fica pronto em até 15 dias úteis depois que você manda o onboarding.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="bg-white border-2 border-[#1A1A1A] rounded-2xl p-6 shadow-brutal">
            <h3 className="font-display font-black text-lg uppercase text-[#1A1A1A]">
              Manutenção: <span className="text-[#FF6100]">R$ {brl(mensal)}/mês</span>
            </h3>
            <p className="text-sm text-[#1A1A1A]/70 leading-relaxed mt-3">
              Mantém tudo rodando e atualizado: plataforma BotConversa, hospedagem das páginas, monitoramento do bot e
              até 4 alterações por mês (1 por semana). Trocou preço, foto, cardápio ou quer colocar o catálogo de Natal
              no link da bio? Conta como uma alteração.
            </p>
          </Reveal>
        </div>
        <p className="text-center text-xs text-[#1A1A1A]/50 mt-6">
          Página nova, bot novo, redesenho ou fluxos novos são orçados à parte. Alterações não usadas não acumulam.
        </p>
      </div>
    </section>
  );
}

// ─── Garantia (só do WhatsApp automático) ─────────────────────────
// A página de vendas e o link da bio dependem de fotos e textos do cliente,
// por isso a garantia cobre só o WhatsApp, que é o que a gente controla.
function Garantia({ c }: { c: Campanha }) {
  const mensal = c.terminou ? PRECOS.normal.mensal : PRECOS.cyber.mensal;
  return (
    <section className="bg-[#F5F5F0] pb-16 lg:pb-24">
      <Reveal className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white border-2 border-[#1A1A1A] rounded-3xl p-6 lg:p-8 shadow-brutal-laranja flex flex-col md:flex-row gap-6 items-center">
          <div
            className="shrink-0 w-24 h-24 rounded-full bg-[#25D366] border-2 border-[#1A1A1A] flex flex-col items-center justify-center text-white shadow-brutal"
            aria-hidden
          >
            <span className="text-3xl leading-none">🛡️</span>
            <span className="font-display font-black text-[11px] uppercase mt-1">15 dias</span>
          </div>
          <div className="text-center md:text-left">
            <Etiqueta>Garantia de entrega</Etiqueta>
            <h3 className="font-display font-black text-2xl lg:text-3xl uppercase tracking-tight text-[#1A1A1A] leading-tight">
              Seu WhatsApp automático no ar em 15 dias úteis, <span className="text-[#FF6100]">ou a 1ª mensalidade é por nossa conta</span>
            </h3>
            <p className="text-sm text-[#1A1A1A]/70 leading-relaxed mt-3">
              Mandou o onboarding completo e conectou o seu número? A partir daí, a gente tem 15 dias úteis pra deixar o seu
              WhatsApp respondendo orçamento sozinho. Se atrasar, você não paga a primeira mensalidade de R$ {brl(mensal)}.
            </p>
            <p className="text-xs text-[#1A1A1A]/45 leading-relaxed mt-3">
              A garantia vale para o WhatsApp automático. A página de vendas e o link da bio dependem das suas fotos, textos e
              identidade visual, por isso o prazo deles acompanha o envio desse material.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

// ─── Calculadora ──────────────────────────────────────────────────
function Calculadora({ c }: { c: Campanha }) {
  const [valor, setValor] = useState(1500);
  const [eventos, setEventos] = useState(1);
  const investimento = c.terminou ? PRECOS.normal.ano : PRECOS.cyber.ano;
  const pagam = valor > 0 ? Math.ceil(investimento / valor) : 0;

  return (
    <section className="relative bg-[#1A1A1A] py-16 lg:py-24 overflow-hidden">
      <FundoEscuro />
      <div className="relative max-w-2xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-10">
          <Etiqueta>Faça a conta do seu negócio</Etiqueta>
          <Titulo dark>
            Quantos eventos <span className="text-[#FF6100]">pagam o kit?</span>
          </Titulo>
          <p className="mt-4 text-base text-white/55">
            Coloque quanto vale um evento seu e quantos eventos a mais você fecharia por mês respondendo todo mundo na
            hora.
          </p>
        </Reveal>

        <Reveal className="bg-white rounded-2xl border-2 border-[#1A1A1A] p-6 shadow-brutal-laranja">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="flex flex-col gap-1.5">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#1A1A1A]/50">
                Valor médio de um evento (R$)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                step={50}
                value={valor || ""}
                onChange={(e) => setValor(Math.max(0, Number(e.target.value)))}
                className="w-full px-3.5 py-2.5 border-2 border-[#1A1A1A]/15 rounded-xl text-[#1A1A1A] text-lg font-bold focus:border-[#FF6100] focus:outline-none"
              />
            </label>
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#1A1A1A]/50">
                Eventos a mais por mês
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEventos((n) => Math.max(1, n - 1))}
                  className="btn-secondary w-11 h-11 !p-0 text-lg"
                  aria-label="Diminuir eventos"
                >
                  −
                </button>
                <span className="flex-1 text-center text-2xl font-black text-[#1A1A1A] tabular-nums" aria-live="polite">
                  {eventos}
                </span>
                <button
                  type="button"
                  onClick={() => setEventos((n) => Math.min(20, n + 1))}
                  className="btn-secondary w-11 h-11 !p-0 text-lg"
                  aria-label="Aumentar eventos"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center bg-[#F5F5F0] rounded-xl p-5" aria-live="polite">
            <p className="font-display text-lg text-[#1A1A1A]">
              O kit se paga com{" "}
              <strong className="text-3xl font-black text-[#FF6100]">
                {pagam} {pagam === 1 ? "evento" : "eventos"}
              </strong>
            </p>
            <p className="text-sm text-[#1A1A1A]/65 mt-2">
              No ano, {eventos * 12} eventos a mais somam R$ {brl(valor * eventos * 12)}, contra R$ {brl(investimento)} de
              investimento.
            </p>
          </div>
          <p className="text-[11px] text-[#1A1A1A]/45 mt-4 text-center">
            O valor inicial é o de um evento de carrinho gourmet pra 30 pessoas. Troque pelo seu.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

// ─── Pra quem é ──────────────────────────────────────────────────
const selos = [
  "Buffet",
  "Decoração",
  "Foto e vídeo",
  "DJ e som",
  "Carrinho gourmet",
  "Doces e bolos",
  "Recreação infantil",
  "Cerimonial",
  "Espaço de festas",
  "Bartender e drinks",
  "Locação de mobiliário",
  "Lembrancinhas",
];

function PraQuem() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <Reveal>
          <Titulo>
            Pra quem vive de <span className="text-[#FF6100]">pedido de orçamento</span>
          </Titulo>
          <p className="mt-4 text-base text-[#1A1A1A]/60 max-w-xl mx-auto">
            Se o seu cliente te chama perguntando data, cidade, quantas pessoas e quanto custa, o kit foi feito pra você.
          </p>
        </Reveal>
        <ul className="flex flex-wrap justify-center gap-2 mt-8">
          {selos.map((s, i) => (
            <motion.li
              key={s}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="px-4 py-2 rounded-full border-2 border-[#1A1A1A] text-sm font-bold text-[#1A1A1A] bg-white shadow-brutal-sm"
            >
              {s}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ─── Quem faz ────────────────────────────────────────────────────
function QuemFaz() {
  return (
    <section className="bg-[#F5F5F0] py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <Reveal>
          <Titulo>
            A gente também <span className="text-[#FF6100]">empurra carrinho em festa</span>
          </Titulo>
          <p className="mt-5 text-base text-[#1A1A1A]/65 leading-relaxed">
            Antes de ser assessoria, a gente é a Churruts: carrinhos de churros em eventos desde 2016. A gente sabe o que
            é receber pedido de orçamento sábado à noite, no meio de outro evento, e ver o cliente fechar com quem
            respondeu primeiro.
          </p>
          <div className="flex gap-4 mt-6">
            {[
              ["2016", "Churruts em eventos"],
              ["3", "carrinhos rodando festas"],
            ].map(([n, l]) => (
              <div key={l} className="bg-white border-2 border-[#1A1A1A] rounded-2xl px-5 py-4 shadow-brutal">
                <p className="font-display font-black text-3xl text-[#FF6100] leading-none">{n}</p>
                <p className="text-xs font-semibold text-[#1A1A1A]/60 mt-1">{l}</p>
              </div>
            ))}
          </div>
          <blockquote className="mt-8 border-l-4 border-[#FF6100] pl-4 font-display font-bold text-lg text-[#1A1A1A]">
            A gente montou pros outros o kit que a gente queria ter tido na Churruts.
          </blockquote>
        </Reveal>
        <Reveal delay={0.1}>
          <Image
            src="/images/foto-guiebru-loja.png"
            alt="Gui e Bruna, fundadores da Zibrand e da Churruts"
            width={640}
            height={640}
            className="w-full h-auto object-contain"
          />
        </Reveal>
      </div>
    </section>
  );
}

// ─── Como funciona ───────────────────────────────────────────────
const passos = [
  ["Você fecha.", "Paga a implantação à vista ou em 3x e garante o preço da Cyber Monday."],
  ["Preenche o onboarding.", "Um formulário com seus serviços, preços, região, fotos, links e dúvidas frequentes."],
  ["A gente monta.", "Página de vendas, link da bio e WhatsApp automático no ar em até 15 dias úteis."],
  ["Você recebe pedidos.", "E pode pedir até 1 alteração por semana."],
];

function ComoFunciona() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-10">
          <Titulo>
            Como funciona <span className="text-[#FF6100]">depois que você fecha</span>
          </Titulo>
        </Reveal>
        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {passos.map(([t, d], i) => (
            <motion.li
              key={t}
              {...reveal}
              transition={{ duration: 0.5, ease, delay: i * 0.06 }}
              className="bg-white border-2 border-[#1A1A1A] rounded-2xl p-5 shadow-brutal flex gap-4"
            >
              <span className="w-10 h-10 shrink-0 rounded-full bg-[#FF6100] text-white font-display font-black flex items-center justify-center border-2 border-[#1A1A1A]">
                {i + 1}
              </span>
              <p className="text-sm text-[#1A1A1A]/70 leading-relaxed">
                <strong className="text-[#1A1A1A]">{t}</strong> {d}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// ─── Prazo ───────────────────────────────────────────────────────
function Prazo({ c }: { c: Campanha }) {
  return (
    <section className="bg-[#FF6100] border-y-2 border-[#1A1A1A] py-14 lg:py-20">
      <Reveal className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="font-display font-black text-3xl lg:text-5xl uppercase tracking-tight leading-[1.05] text-white">
          {c.terminou
            ? "A Cyber Monday terminou"
            : c.hoje
              ? "A Cyber Monday fecha hoje às 23h59"
              : c.prorrogada
                ? `A Cyber Monday foi estendida até ${c.dia}, às 23h59`
                : `A Cyber Monday fecha em ${c.data}, às 23h59`}
        </h2>
        <p className="mt-5 text-base text-white/90 leading-relaxed">
          {c.terminou
            ? `A condição especial e as 12 vagas foram encerradas. Chama a gente no WhatsApp pra saber como montar o seu ${KIT_NOME}.`
            : "São só 12 vagas, porque cada cliente usa uma licença de WhatsApp que a gente reservou pra essa condição. A implantação segue a ordem de fechamento: quem entra primeiro, fica pronto primeiro."}
        </p>
      </Reveal>
    </section>
  );
}

// ─── FAQ ─────────────────────────────────────────────────────────
function Faq({ c }: { c: Campanha }) {
  const contrato = c.terminou
    ? `12 meses. R$ ${brl(PRECOS.normal.implantacao)} de implantação e R$ ${brl(PRECOS.normal.mensal)} por mês de manutenção.`
    : `12 meses. R$ ${brl(PRECOS.cyber.implantacao)} de implantação (à vista ou em ${PRECOS.cyber.parcelas}x de R$ ${brl(PRECOS.cyber.parcela)}) e R$ ${brl(PRECOS.cyber.mensal)} por mês de manutenção.`;
  const faqs = [
    [
      "O bot fecha a venda sozinho?",
      "Não, e nem deveria. Ele responde na hora, faz as perguntas certas e te entrega o pedido já qualificado. Quem fecha é você, com o cliente quente.",
    ],
    [
      "Preciso trocar meu número de WhatsApp?",
      "Não. No onboarding a gente vê com você o melhor jeito de conectar o número que você já usa.",
    ],
    [
      "O que é uma alteração?",
      "Uma mudança pontual em algo que já existe: trocar preço, foto, texto ou item do cardápio, mudar um link do link da bio, ajustar uma resposta do bot. Você tem até 1 por semana, 4 por mês.",
    ],
    [
      "E se eu precisar de uma página nova ou de outro bot?",
      "Aí não é alteração, é um projeto novo. A gente te passa um orçamento à parte.",
    ],
    [
      "Quanto tempo leva pra ficar pronto?",
      "Até 15 dias úteis depois que você manda o onboarding completo. A ordem de implantação é a ordem de fechamento.",
    ],
    [
      "Já tenho site. Ainda faz sentido?",
      "Faz. A página de vendas foca numa coisa só: transformar visita em pedido de orçamento no WhatsApp. Ela convive com o site que você já tem.",
    ],
    ["Como é o contrato?", contrato],
    [
      "Posso usar o mesmo número no oficial e no não oficial?",
      "Não ao mesmo tempo. Cada tipo conecta um número. No onboarding a gente vê qual faz mais sentido pro seu.",
    ],
    [
      "Quem paga as mensagens do oficial?",
      `A Meta cobra direto na sua conta, só quando você manda aviso ou campanha. O ${KIT_NOME} (implantação e manutenção) não muda.`,
    ],
    ["O domínio é meu?", "É. Fica no seu nome, e o primeiro ano é por nossa conta."],
    [
      "E se o WhatsApp não ficar pronto no prazo?",
      "Depois que você manda o onboarding completo e conecta o seu número, a gente tem 15 dias úteis pra deixar o WhatsApp automático funcionando. Se atrasar, a primeira mensalidade é por nossa conta. A página de vendas e o link da bio dependem do seu material, por isso ficam fora dessa garantia.",
    ],
  ];
  return (
    <section className="bg-[#F5F5F0] py-16 lg:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-10">
          <Titulo>
            Perguntas <span className="text-[#FF6100]">frequentes</span>
          </Titulo>
        </Reveal>
        <div className="flex flex-col gap-3">
          {faqs.map(([q, a]) => (
            <details
              key={q}
              className="group bg-white border-2 border-[#1A1A1A] rounded-2xl px-5 py-4 shadow-brutal-sm open:shadow-brutal-laranja"
            >
              <summary className="cursor-pointer list-none flex justify-between items-center gap-4 font-display font-bold text-[#1A1A1A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF6100] rounded">
                {q}
                <span className="text-[#FF6100] text-xl transition-transform group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="text-sm text-[#1A1A1A]/70 leading-relaxed mt-3">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Chamada final ───────────────────────────────────────────────
function ChamadaFinal({ c }: { c: Campanha }) {
  return (
    <section className="relative bg-[#1A1A1A] py-16 lg:py-24 overflow-hidden">
      <FundoEscuro />
      <Reveal className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <Titulo dark>
          Pare de perder orçamento <span className="text-[#FF6100]">pra quem responde primeiro</span>
        </Titulo>
        <p className="mt-5 text-base text-white/65 leading-relaxed">
          {c.terminou
            ? `R$ ${brl(PRECOS.normal.implantacao)} de implantação mais R$ ${brl(PRECOS.normal.mensal)} por mês de manutenção.`
            : `R$ ${brl(PRECOS.cyber.implantacao)} de implantação, ou ${PRECOS.cyber.parcelas}x de R$ ${brl(PRECOS.cyber.parcela)}, mais R$ ${brl(PRECOS.cyber.mensal)} por mês de manutenção. ${c.hoje ? "Só hoje, até 23h59." : c.prorrogada ? `Estendida até ${c.dia}, às 23h59.` : `Só até ${c.data}, às 23h59.`}`}
        </p>
        <div className="mt-8 max-w-sm mx-auto">
          <CtaGirando full />
        </div>
      </Reveal>
    </section>
  );
}

// ─── Barra fixa de compra (celular) ───────────────────────────────
function BarraCompra({ c }: { c: Campanha }) {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#1A1A1A] border-t-2 border-[#FF6100] pl-4 pr-24 py-3 flex items-center gap-3">
      <div className="leading-tight text-white">
        <p className="font-display font-black text-lg whitespace-nowrap">
          R$ {brl(c.terminou ? PRECOS.normal.implantacao : PRECOS.cyber.implantacao)}
        </p>
        <p className="text-[10px] text-white/60 whitespace-nowrap">
          + R$ {brl(c.terminou ? PRECOS.normal.mensal : PRECOS.cyber.mensal)}/mês
        </p>
      </div>
      <Cta className="flex-1 !py-3 !px-3 !text-xs">Quero o kit</Cta>
    </div>
  );
}

// ─── Página ──────────────────────────────────────────────────────
export function CyberMondayPage() {
  const c = useCampanha();
  return (
    <MotionConfig reducedMotion="user">
      <main className="pb-20 lg:pb-0">
        <Contagem c={c} />
        <Heroi c={c} />
        <Faixas c={c} />
        <Kit c={c} />
        <PraQuem />
        {!c.terminou && <Comparativo />}
        <BotConversa c={c} />
        <OficialOuNao />
        <Transparencia c={c} />
        <Garantia c={c} />
        <Calculadora c={c} />
        <QuemFaz />
        <ComoFunciona />
        <Prazo c={c} />
        <Faq c={c} />
        <ChamadaFinal c={c} />
      </main>
      <BarraCompra c={c} />
    </MotionConfig>
  );
}
