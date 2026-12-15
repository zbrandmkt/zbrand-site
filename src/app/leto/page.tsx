/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { Anton, Manrope } from "next/font/google";
import "./leto.css";

// Link da bio do personal Leto dos Anjos (cliente Zibrand).
// Também é o destino da tag NFC do chaveiro: o endereço /leto não pode mudar,
// mas os botões abaixo podem ser trocados à vontade sem regravar a tag.
// Imagens em public/leto/.

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "600", "800"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  title: { absolute: "Leto dos Anjos | Personal Trainer · Consultoria Online" },
  description:
    "Consultoria online com o personal Leto dos Anjos. Pós em Biomecânica e Cinesiologia, especialista em treinamento feminino. +200 alunos.",
  alternates: { canonical: "/leto" },
  openGraph: {
    title: "Leto dos Anjos | Personal Trainer",
    description: "Consultoria online: treino montado pra você, no app, com acompanhamento direto comigo.",
    url: "/leto",
    siteName: "Leto dos Anjos",
    images: [{ url: "/leto/leto-compartilhar.jpg", width: 1200, height: 630, alt: "Leto dos Anjos, personal trainer – consultoria online" }],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Leto dos Anjos | Personal Trainer",
    description: "Consultoria online: treino montado pra você, no app, com acompanhamento direto comigo.",
    images: ["/leto/leto-compartilhar.jpg"],
  },
  other: { "theme-color": "#0a0806" },
};

// ===== Fácil de trocar =====
const FRASE = "Seja você a sua maior motivação.";
const WHATS = "5513991029908";
const zap = (msg: string) => `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`;
const ZAP_CONSULTORIA = zap("Oi Leto, vim pelo seu link e quero saber mais sobre a consultoria online");
const ZAP_TREINO = zap("Oi Leto, vim pelo seu link e quero saber mais sobre o treino");
const MFIT = "https://client.mfitpersonal.com.br/out/signup-link/MjI0NjI2"; // maiúsculas importam
const INSTAGRAM = "https://www.instagram.com/personal_letodosanjos";

// faíscas do topo: posições fixas (sem Math.random, para o HTML do servidor bater com o do navegador)
const SPARKS = [
  [12, 5.2, 0.4, 1.1], [24, 7.8, 2.1, 0.8], [33, 4.6, 4.3, 1.4], [41, 8.6, 1.2, 0.7],
  [49, 6.1, 3.6, 1.2], [57, 5.5, 0.9, 0.9], [63, 7.2, 5.1, 1.5], [70, 4.9, 2.7, 0.8],
  [77, 8.1, 1.6, 1.1], [84, 6.4, 4.8, 0.7], [90, 5.8, 3.2, 1.3], [18, 8.9, 5.6, 0.9],
  [46, 6.9, 0.2, 1.0], [67, 7.5, 3.9, 0.6],
] as const;

const delay = (s: number) => ({ animationDelay: `${s}s` });

function Arrow() {
  return (
    <svg className="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function Pin() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
    </svg>
  );
}

export default function LetoPage() {
  return (
    <div className={`lt-root ${anton.variable} ${manrope.variable}`}>
      <main className="page">
        <div className="topbar">
          <div className="badge-online">
            <b />
            Vagas abertas
          </div>
        </div>

        <header className="hero">
          <div className="gym" aria-hidden="true" />
          <div className="glow" aria-hidden="true" />
          <div className="sparks" aria-hidden="true">
            {SPARKS.map(([left, dur, del, sc], i) => (
              <span
                key={i}
                style={{ left: `${left}%`, animationDuration: `${dur}s`, animationDelay: `${del}s`, transform: `scale(${sc})` }}
              />
            ))}
          </div>
          <img className="logo" src="/leto/logo-leto-branco.png" alt="Leto dos Anjos – Consultoria Online" />
          <picture>
            <source srcSet="/leto/leto-recorte.webp" type="image/webp" />
            <img
              className="leto"
              src="/leto/leto-recorte.png"
              alt="Leto dos Anjos, personal trainer, de braços cruzados"
              fetchPriority="high"
            />
          </picture>
          <div className="hero-fade" aria-hidden="true" />
        </header>

        <section className="intro">
          <div className="kicker reveal" style={delay(0.25)}>
            Personal Trainer · Consultoria Online
          </div>
          <h1 className="sr-only">Leto dos Anjos – Personal Trainer</h1>
          <p className="quote reveal" style={delay(0.4)}>
            “{FRASE}”
          </p>

          <div className="chips reveal" style={delay(0.55)}>
            <span className="chip">
              Pós em <strong>Biomecânica</strong> e Cinesiologia
            </span>
            <span className="chip">
              Especialista em <strong>treino feminino</strong>
            </span>
            <span className="chip">
              <strong>+200</strong> alunos
            </span>
          </div>
        </section>

        <nav className="links" aria-label="Links do Leto">
          <a className="btn primary reveal" style={delay(0.65)} href={ZAP_CONSULTORIA} target="_blank" rel="noopener">
            <span className="ic" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6.5 6.5h11M6.5 17.5h11" />
                <rect x="2" y="8" width="3" height="8" rx="1" />
                <rect x="19" y="8" width="3" height="8" rx="1" />
                <path d="M5 12h14" />
              </svg>
            </span>
            <span className="tx">
              Quero minha consultoria online<small>Treino feito pra você, onde estiver</small>
            </span>
            <Arrow />
          </a>

          <a className="btn reveal" style={delay(0.72)} href={MFIT} target="_blank" rel="noopener">
            <span className="ic" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="6" y="2" width="12" height="20" rx="3" />
                <path d="M10 18h4" />
                <path d="M9 9l2 2 4-4" />
              </svg>
            </span>
            <span className="tx">
              Acessar meu treino<small>Já é aluno? Entre no app MFit</small>
            </span>
            <Arrow />
          </a>

          <a className="btn reveal" style={delay(0.79)} href={ZAP_TREINO} target="_blank" rel="noopener">
            <span className="ic" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4C2.7 15.6 2.2 13.8 2.2 12 2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9 1.8 1.8 2.9 4.3 2.9 6.9 0 5.4-4.4 9.8-9.8 9.8zM20.5 3.5C18.2 1.2 15.2 0 12 0 5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.5-8.4z" />
              </svg>
            </span>
            <span className="tx">
              WhatsApp<small>(13) 99102-9908</small>
            </span>
            <Arrow />
          </a>

          <a className="btn reveal" style={delay(0.86)} href={INSTAGRAM} target="_blank" rel="noopener">
            <span className="ic" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            </span>
            <span className="tx">
              Instagram<small>@personal_letodosanjos</small>
            </span>
            <Arrow />
          </a>
        </nav>

        <section className="how reveal" style={delay(0.95)} aria-labelledby="como">
          <h2 id="como">
            Como funciona a <em>consultoria online</em>
          </h2>
          <p className="sub">Acompanhamento de perto, sem precisar estar na mesma cidade.</p>
          <ol className="steps">
            <li>
              <div>
                <b>Avaliação e objetivo</b>
                <span>A gente conversa sobre sua rotina, histórico e meta.</span>
              </div>
            </li>
            <li>
              <div>
                <b>Treino no app</b>
                <span>Seu treino personalizado chega no MFit, com vídeos de execução.</span>
              </div>
            </li>
            <li>
              <div>
                <b>Ajustes e suporte</b>
                <span>Acompanho sua evolução e ajusto o plano pelo WhatsApp.</span>
              </div>
            </li>
          </ol>
          <a className="cta2" href={ZAP_CONSULTORIA} target="_blank" rel="noopener">
            Quero começar agora →
          </a>
        </section>

        <section className="gyms reveal" style={delay(1)} aria-label="Academias onde atende presencialmente">
          <p className="gyms-t">Também presencial em</p>
          <div className="gyms-row">
            <a
              className="gym-card"
              href="https://share.google/BAQyn5b63VuYMRxy3"
              target="_blank"
              rel="noopener"
              aria-label="Academia Gaviões 24h, São Vicente – ver no mapa"
            >
              <img src="/leto/logo-gavioes.png" alt="Academia Gaviões 24 horas" style={{ height: 58, margin: "-6px 0 2px" }} />
              <span className="role">Professor e personal</span>
              <span className="where">
                <Pin />
                São Vicente
              </span>
            </a>
            <a
              className="gym-card"
              href="https://share.google/4AL0VNIun8GhVno6S"
              target="_blank"
              rel="noopener"
              aria-label="BlueFit unidade Tambores – ver no mapa"
            >
              <img src="/leto/logo-bluefit.svg" alt="BlueFit" style={{ height: 22, margin: "12px 0" }} />
              <span className="role">Personal</span>
              <span className="where">
                <Pin />
                Unidade Tambores
              </span>
            </a>
          </div>
        </section>

        <footer>
          <div className="tag">#TEAMLA</div>
          <a href="/?utm_source=leto&utm_medium=link_bio&utm_campaign=cliente" target="_blank" rel="noopener">
            Feito por <img src="/images/brand/logo-zibrand-branco.svg" alt="Zibrand" />
          </a>
        </footer>
      </main>
    </div>
  );
}
