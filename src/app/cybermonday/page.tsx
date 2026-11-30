import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import { CYBER_ORIGEM } from "@/lib/cybermonday";
import { CyberMondayPage } from "./cybermonday-page";

export const metadata: Metadata = {
  title: { absolute: "Cyber Monday Zibrand: Kit Essencial pra fornecedores de eventos" },
  description:
    "Página de vendas, link da bio personalizado e WhatsApp no automático com IA pra fornecedores de eventos. Implantação R$ 1.497 (ou 3x de R$ 499) + R$ 297/mês. Só 12 vagas.",
  alternates: { canonical: "/cybermonday" },
  openGraph: {
    title: "Cyber Monday Zibrand: Kit Essencial pra fornecedores de eventos",
    description:
      "Página de vendas + link da bio + WhatsApp no automático com IA. Só 12 vagas.",
    url: "/cybermonday",
  },
};

export default function Page() {
  return (
    <>
      <CyberMondayPage />
      <Footer />
      <WhatsAppFloat service="cybermonday" origem={CYBER_ORIGEM} />
    </>
  );
}
