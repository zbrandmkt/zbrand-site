"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";
import { CYBER_DEADLINE, CYBER_PRORROGADA, PRECOS, brl, ehUltimoDia, prazoData, prazoDia } from "@/lib/cybermonday";

// Card de destaque da Cyber Monday no link da bio. Some sozinho depois do prazo.

const HREF = "/cybermonday?utm_source=instagram&utm_medium=bio&utm_campaign=cybermonday";

const confetes = Array.from({ length: 16 }, (_, i) => {
  const angulo = (i / 16) * Math.PI * 2;
  const raio = 70 + (i % 4) * 22;
  return {
    x: Math.cos(angulo) * raio,
    y: Math.sin(angulo) * raio * 0.8 - 20,
    cor: i % 3 === 0 ? "#FFFFFF" : i % 3 === 1 ? "#FF6100" : "#FFD600",
    giro: (i % 2 ? 1 : -1) * (90 + i * 20),
  };
});

function useRestante() {
  const [agora, setAgora] = useState<Date | null>(null);
  useEffect(() => {
    setAgora(new Date());
    const id = setInterval(() => setAgora(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return {
    restante: agora ? Math.max(0, CYBER_DEADLINE.getTime() - agora.getTime()) : null,
    hoje: agora ? ehUltimoDia(agora) : false,
  };
}

export function CyberCard() {
  const reduce = useReducedMotion();
  const { restante, hoje } = useRestante();
  if (restante === 0) return null;

  const r = restante ?? 0;
  const h = Math.floor(r / 3_600_000);
  const m = Math.floor((r % 3_600_000) / 60_000);
  const s = Math.floor((r % 60_000) / 1000);
  const dois = (n: number) => String(n).padStart(2, "0");

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: -40, rotate: -4, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.15 }}
        className="relative w-full mt-4 mb-6"
      >
        <Link
          href={HREF}
          className="cm-neon group relative block w-full rounded-2xl border-2 border-[#FF6100] bg-[#111] overflow-visible pt-5 pb-4 pl-4 pr-[42%] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          aria-label={`Cyber Monday Zibrand: página de vendas, link da bio e WhatsApp com IA por R$ ${brl(PRECOS.cyber.implantacao)}. Ver a oferta`}
        >
          {/* Brilho passando */}
          <span className="pointer-events-none absolute inset-0 rounded-2xl overflow-hidden" aria-hidden>
            <span className="cm-brilho absolute -inset-y-4 -left-1/2 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent rotate-12" />
          </span>

          <span className="inline-flex items-center gap-1.5 whitespace-nowrap bg-[#FF6100] text-white rounded-full px-2.5 py-1 font-display font-black text-[9px] uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse-glow" />
            {hoje
              ? CYBER_PRORROGADA
                ? "⏰ Prorrogada · último dia"
                : "Cyber Monday · só hoje"
              : CYBER_PRORROGADA
                ? `⏰ Prorrogada até ${prazoDia()}`
                : `Cyber Monday · até ${prazoData()}`}
          </span>

          <p className="font-display font-black text-white uppercase leading-[1.05] text-[17px] mt-2.5">
            Página de vendas + link da bio + WhatsApp com IA
          </p>

          <p className="mt-2 font-display text-white/50 text-[11px]">
            de <s>R$ {brl(PRECOS.normal.implantacao)}</s> por
          </p>
          <p className="font-display font-black text-[#FF6100] text-2xl leading-none">
            R$ {brl(PRECOS.cyber.implantacao)}
          </p>
          <p className="font-display text-white/70 text-xs font-bold mt-0.5 whitespace-nowrap">
            + R$ {brl(PRECOS.cyber.mensal)}/mês
          </p>

          <span className="mt-3 flex items-center gap-1" aria-hidden>
            {[
              [h, "h"],
              [m, "min"],
              [s, "seg"],
            ].map(([n, l]) => (
              <span key={l as string} className="bg-white text-[#1A1A1A] rounded-md px-1.5 py-0.5 font-display font-black text-xs tabular-nums">
                {dois(n as number)}
                <span className="text-[8px] ml-0.5 text-[#1A1A1A]/50">{l}</span>
              </span>
            ))}
          </span>

          <span className="mt-3 inline-flex items-center gap-1 font-display font-black text-xs uppercase tracking-widest text-white group-hover:gap-2 transition-all">
            Ver a oferta <span className="text-[#FF6100]">→</span>
          </span>

          {/* Zebra com a placa neon, saindo do card */}
          <motion.span
            initial={{ opacity: 0, y: 60, scale: 0.7, rotate: 8 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.55 }}
            className="absolute right-[-6px] bottom-0 w-[46%] aspect-square"
            aria-hidden
          >
            <motion.span
              className="absolute inset-0"
              animate={reduce ? undefined : { y: [0, -5, 0], rotate: [0, -1.5, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.4 }}
            >
              <span className="absolute inset-[18%] rounded-full bg-[#FF6100]/40 blur-2xl" />
              <Image
                src="/images/cybermonday/zebra-neon.webp"
                alt=""
                fill
                priority
                sizes="200px"
                className="object-contain object-bottom scale-[1.35] origin-bottom"
              />
            </motion.span>
          </motion.span>

          {/* Confetes na chegada */}
          {!reduce && (
            <span className="pointer-events-none absolute right-[22%] top-1/2" aria-hidden>
              {confetes.map((c, i) => (
                <motion.span
                  key={i}
                  className="absolute w-2 h-1 rounded-[1px]"
                  style={{ background: c.cor }}
                  initial={{ x: 0, y: 0, opacity: 0, rotate: 0 }}
                  animate={{ x: c.x, y: [0, c.y, c.y + 60], opacity: [0, 1, 0], rotate: c.giro }}
                  transition={{ duration: 1.6, delay: 0.75, ease: "easeOut" }}
                />
              ))}
            </span>
          )}
        </Link>

        <style>{`
          .cm-neon { box-shadow: 0 0 0 1px #FF6100, 0 0 18px rgba(255,97,0,0.55), inset 0 0 18px rgba(255,97,0,0.18); animation: cm-neon 4s infinite; }
          @keyframes cm-neon {
            0%, 18%, 22%, 25%, 53%, 57%, 100% { box-shadow: 0 0 0 1px #FF6100, 0 0 18px rgba(255,97,0,0.55), inset 0 0 18px rgba(255,97,0,0.18); }
            20%, 24%, 55% { box-shadow: 0 0 0 1px rgba(255,97,0,0.4), 0 0 4px rgba(255,97,0,0.2), inset 0 0 4px rgba(255,97,0,0.05); }
          }
          .cm-brilho { animation: cm-brilho 3.5s ease-in-out 1.2s infinite; }
          @keyframes cm-brilho { 0% { transform: translateX(0) rotate(12deg); } 60%, 100% { transform: translateX(450%) rotate(12deg); } }
          @media (prefers-reduced-motion: reduce) { .cm-neon, .cm-brilho { animation: none; } }
        `}</style>
      </motion.div>
    </MotionConfig>
  );
}
