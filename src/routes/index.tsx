import { createFileRoute } from "@tanstack/react-router";

import { Navbar } from "../components/forja/Navbar";
import { Hero } from "../components/forja/Hero";
import { About } from "../components/forja/About";
import { Modalidades } from "../components/forja/Modalidades";
import { WhyForja } from "../components/forja/WhyForja";
import { Planos } from "../components/forja/Planos";
import { Equipe } from "../components/forja/Equipe";
import { Galeria } from "../components/forja/Galeria";
import { Depoimentos } from "../components/forja/Depoimentos";
import { Faq } from "../components/forja/Faq";
import { CtaFinal } from "../components/forja/CtaFinal";
import { Contato } from "../components/forja/Contato";
import { Footer } from "../components/forja/Footer";
import { IMAGES } from "../components/forja/data";

// URL pública real deste projeto de portfólio (demo publicada em Cloudflare,
// conforme o README). A FORJA é uma academia fictícia e não possui domínio
// próprio. Canonical, og:url, JSON-LD, robots.txt e sitemap.xml dependem
// deste valor; se um domínio próprio for configurado, atualize os quatro.
const SITE_URL = "https://gym-landing-page.muryllodouglash-soares.workers.dev";

const TITLE = "FORJA Training Studio | Projeto conceitual de landing page";
const DESCRIPTION =
  "Projeto conceitual de portfólio: landing page de um studio de treinamento fictício em São Paulo.";

// Só descreve o site: a FORJA não existe, então não há dados de negócio local.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "FORJA Training Studio (projeto conceitual)",
      inLanguage: "pt-BR",
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
  ],
};

// `<` escapado para que nenhum conteúdo possa encerrar a tag <script>.
const jsonLdString = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:site_name", content: "FORJA Training Studio" },
      { property: "og:image", content: IMAGES.heroBg },
      { property: "og:locale", content: "pt_BR" },
      {
        property: "og:image:alt",
        content: "Interior de academia (foto ilustrativa)",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: IMAGES.heroBg },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    scripts: [{ type: "application/ld+json", children: jsonLdString }],
  }),
  component: Index,
});

function Index() {
  return (
    <div style={{ background: "#0a0a0a" }}>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-ember focus:text-charcoal focus:px-4 focus:py-2"
      >
        Pular para o conteúdo
      </a>
      <Navbar />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <About />
        <Modalidades />
        <WhyForja />
        <Planos />
        <Equipe />
        <Galeria />
        <Depoimentos />
        <Faq />
        <CtaFinal />
        <Contato />
      </main>
      <Footer />
    </div>
  );
}
