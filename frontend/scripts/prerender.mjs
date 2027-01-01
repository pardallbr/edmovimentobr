import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");
const templatePath = path.join(distDir, "index.html");
const serverEntryPath = path.join(ssrDir, "entry-server.js");

const SEO_START = "<!-- SEO_META_START -->";
const SEO_END = "<!-- SEO_META_END -->";

const BASE_BUSINESS_NODE = {
  "@type": ["ProfessionalService", "LocalBusiness"],
  "@id": "https://www.edmovimento.com/#business",
  name: "EdMovimento — Educação do Movimento",
  alternateName: [
    "EdMovimento",
    "Educação do Movimento (EdMovimento)",
    "Psicomotricidade - Educação do movimento",
  ],
  url: "https://www.edmovimento.com/",
  image: "https://www.edmovimento.com/og-image.png",
  logo: "https://www.edmovimento.com/favicon.svg",
  telephone: "+55-11-99541-5005",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+55-11-99541-5005",
    contactType: "customer service",
    availableLanguage: ["Portuguese"],
    areaServed: "BR",
  },
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jundiaí",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -23.1857,
    longitude: -46.8978,
  },
  areaServed: [
    { "@type": "City", name: "Jundiaí" },
    { "@type": "AdministrativeArea", name: "Região de Jundiaí, SP" },
  ],
  hasMap:
    "https://www.google.com/maps/place/Psicomotricidade+-+Educa%C3%A7%C3%A3o+do+movimento/data=!4m2!3m1!1s0x0:0x8b07a5f92757dc0e",
  sameAs: [
    "https://www.instagram.com/edmovimento/",
    "https://www.google.com/maps/place/Psicomotricidade+-+Educa%C3%A7%C3%A3o+do+movimento/data=!4m2!3m1!1s0x0:0x8b07a5f92757dc0e",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: 5.0,
    reviewCount: 79,
    bestRating: 5,
    worstRating: 1,
  },
  founder: {
    "@type": "Person",
    "@id": "https://www.edmovimento.com/#vinicius",
    name: "Vinicius Corrêa Tafarelo",
    jobTitle: "Professor de Educação Física e especialista em Psicomotricidade",
    identifier: "CREF 091220-G/SP",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Escola Superior de Educação Física de Jundiaí (ESEFJ)",
    },
  },
};

function buildServiceSeoBlock({
  url,
  title,
  description,
  breadcrumbName,
  serviceName,
  serviceDescription,
  faqs,
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      BASE_BUSINESS_NODE,
      {
        "@type": "WebSite",
        "@id": "https://www.edmovimento.com/#website",
        url: "https://www.edmovimento.com/",
        name: "EdMovimento",
        inLanguage: "pt-BR",
        publisher: { "@id": "https://www.edmovimento.com/#business" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Início",
            item: "https://www.edmovimento.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: breadcrumbName,
            item: url,
          },
        ],
      },
      {
        "@type": "Service",
        name: serviceName,
        description: serviceDescription,
        provider: { "@id": "https://www.edmovimento.com/#business" },
        areaServed: { "@type": "City", name: "Jundiaí" },
        url,
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return `
    <meta name="description" content="${description}" />
    <title>${title}</title>
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:site_name" content="EdMovimento" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="https://www.edmovimento.com/og-image.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="https://www.edmovimento.com/og-image.png" />
    <script type="application/ld+json">
    ${JSON.stringify(jsonLd, null, 2)}
    </script>`;
}

const ROUTES = [
  {
    path: "/",
    outFile: path.join(distDir, "index.html"),
    seoHtml: null, // keeps Home default SEO block from index.html
  },
  {
    path: "/psicomotricidade-autismo-tea-jundiai/",
    outFile: path.join(distDir, "psicomotricidade-autismo-tea-jundiai", "index.html"),
    seoHtml: buildServiceSeoBlock({
      url: "https://www.edmovimento.com/psicomotricidade-autismo-tea-jundiai/",
      title: "Psicomotricidade para Autismo (TEA) em Jundiaí | EdMovimento",
      description:
        "Psicomotricidade clínica, Neuropsicomotricidade e ABA (780h) para TEA em Jundiaí. Atendimento individual a partir dos 3 anos. Nota 5,0 no Google.",
      breadcrumbName: "Psicomotricidade para Autismo (TEA) em Jundiaí",
      serviceName: "Psicomotricidade para Autismo (TEA) em Jundiaí",
      serviceDescription:
        "Avaliação e intervenção psicomotora individualizada integrando psicomotricidade clínica, neuropsicomotricidade e fundamentos de ABA para crianças, adolescentes e adultos com TEA.",
      faqs: [
        {
          question: "Como a psicomotricidade ajuda uma criança com autismo (TEA)?",
          answer:
            "A psicomotricidade clínica ajuda a desenvolver coordenação motora ampla e fina, planejamento motor (praxia), equilíbrio, consciência corporal, regulação emocional e autonomia nas atividades do dia a dia. Por meio de atividades lúdicas e estruturadas, o movimento vira uma ponte concreta para o vínculo, a comunicação e a aprendizagem.",
        },
        {
          question: "Qual a diferença entre psicomotricidade clínica e terapia ABA no TEA?",
          answer:
            "A psicomotricidade tem foco no desenvolvimento motor, corporal, emocional e relacional por meio do movimento. A Análise do Comportamento Aplicada (ABA) oferece estratégias baseadas em evidências para ensinar habilidades, organizar contingências e ampliar repertórios. Na EdMovimento, os fundamentos de ABA são integrados às sessões psicomotoras para oferecer previsibilidade, motivação e evolução mensurável.",
        },
        {
          question:
            "A psicomotricidade substitui terapia ocupacional, fonoaudiologia ou psicologia?",
          answer:
            "Não. A psicomotricidade atua de forma complementar dentro do cuidado ao TEA. Sempre que a criança é acompanhada por outros profissionais — como terapeuta ocupacional, fonoaudióloga, psicóloga ou neuropediatra — o plano individual busca somar esforços e manter uma comunicação clara com a família.",
        },
        {
          question: "A partir de qual idade posso iniciar o atendimento para TEA em Jundiaí?",
          answer:
            "O atendimento na EdMovimento é realizado a partir dos 3 anos de idade, sem limite máximo. Crianças, adolescentes e adultos no espectro autista recebem um plano individualizado adequado ao seu perfil motor, nível de suporte, interesses e rotina familiar.",
        },
        {
          question:
            "Preciso ter laudo ou encaminhamento médico para agendar a primeira conversa?",
          answer:
            "Você pode entrar em contato com ou sem laudo fechado ou encaminhamento médico. Na conversa inicial pelo WhatsApp entendemos o momento da criança, os objetivos da família e orientamos os detalhes para agendar a avaliação psicomotora.",
        },
        {
          question:
            "Onde acontecem os atendimentos para TEA em Jundiaí e quanto tempo dura cada sessão?",
          answer:
            "Os atendimentos são presenciais em Jundiaí (SP), com hora marcada previamente, e cada sessão dura 50 minutos. Para preservar a privacidade das famílias e organizar a agenda, o endereço completo e as orientações de chegada são informados na confirmação pelo WhatsApp.",
        },
      ],
    }),
  },
  {
    path: "/avaliacao-psicomotora-jundiai/",
    outFile: path.join(distDir, "avaliacao-psicomotora-jundiai", "index.html"),
    seoHtml: buildServiceSeoBlock({
      url: "https://www.edmovimento.com/avaliacao-psicomotora-jundiai/",
      title: "Avaliação Psicomotora Infantil em Jundiaí | EdMovimento",
      description:
        "Avaliação psicomotora infantil em Jundiaí a partir dos 3 anos. Escuta familiar, observação lúdica, devolutiva e plano individual. Nota 5,0 no Google.",
      breadcrumbName: "Avaliação Psicomotora Infantil em Jundiaí",
      serviceName: "Avaliação Psicomotora Infantil em Jundiaí",
      serviceDescription:
        "Avaliação psicomotora completa com anamnese familiar, observação lúdica estruturada (coordenação ampla e fina, equilíbrio, tônus, esquema corporal, lateralidade e praxia) e devolutiva.",
      faqs: [
        {
          question: "O que é uma avaliação psicomotora infantil?",
          answer:
            "A avaliação psicomotora é um processo técnico e acolhedor que investiga como a criança utiliza o próprio corpo para se movimentar, brincar, aprender e se expressar. Observamos coordenação motora ampla e fina, equilíbrio, tônus muscular, esquema corporal, lateralidade, praxia e organização espaço-temporal.",
        },
        {
          question: "A partir de qual idade é possível fazer a avaliação psicomotora?",
          answer:
            "A EdMovimento realiza avaliação e intervenção psicomotora a partir dos 3 anos de idade, sem limite máximo. As propostas são sempre adaptadas à idade, ao ritmo e ao momento de desenvolvimento de cada pessoa.",
        },
        {
          question: "A criança passa por testes difíceis ou a avaliação é lúdica?",
          answer:
            "A avaliação é conduzida por meio de atividades lúdicas, circuitos e brincadeiras estruturadas. Assim, a criança se sente segura e confortável para mostrar suas habilidades reais sem pressão ou clima de prova.",
        },
        {
          question: "Preciso de encaminhamento médico para agendar a avaliação em Jundiaí?",
          answer:
            "Não é obrigatório ter encaminhamento médico para iniciar a conversa. Famílias chegam tanto por indicação de pediatra, neuropediatra ou escola quanto por observação própria no dia a dia.",
        },
        {
          question: "O que a família recebe na devolutiva da avaliação psicomotora?",
          answer:
            "Na devolutiva, apresentamos de forma clara e acessível os pontos fortes observados, as áreas que merecem atenção e os próximos passos recomendados — incluindo objetivos e metas do plano individual de intervenção, quando indicado.",
        },
        {
          question:
            "Quanto tempo dura cada encontro e onde acontecem os atendimentos em Jundiaí?",
          answer:
            "Cada sessão dura 50 minutos e acontece presencialmente em Jundiaí (SP), com hora marcada previamente. O endereço completo e as orientações de chegada são informados na confirmação pelo WhatsApp.",
        },
      ],
    }),
  },
  {
    path: "/psicomotricidade-tdah-coordenacao-jundiai/",
    outFile: path.join(distDir, "psicomotricidade-tdah-coordenacao-jundiai", "index.html"),
    seoHtml: buildServiceSeoBlock({
      url: "https://www.edmovimento.com/psicomotricidade-tdah-coordenacao-jundiai/",
      title: "Psicomotricidade para TDAH e Coordenação | EdMovimento",
      description:
        "Psicomotricidade para TDAH, coordenação motora ampla e fina, TDC/praxia e dificuldades escolares em Jundiaí. Sessões de 50 min com hora marcada.",
      breadcrumbName: "Psicomotricidade para TDAH e Coordenação Motora em Jundiaí",
      serviceName: "Psicomotricidade para TDAH e Coordenação Motora em Jundiaí",
      serviceDescription:
        "Intervenção psicomotora individualizada para crianças, adolescentes e adultos com TDAH, agitação motora, atraso motor, TDC (praxia) e dificuldades na escrita e rotina escolar.",
      faqs: [
        {
          question: "Como a psicomotricidade ajuda crianças com TDAH?",
          answer:
            "A psicomotricidade clínica e a neuropsicomotricidade ajudam a canalizar a energia motora em atividades estruturadas com início, meio e fim. Trabalhamos autorregulação, atenção sustentada, controle inibitório, noção temporal, equilíbrio e consciência corporal em um ambiente acolhedor e previsível.",
        },
        {
          question: "A psicomotricidade ajuda na coordenação motora fina e na escrita escolar?",
          answer:
            "Sim. A escrita fluida depende tanto da postura e do controle do ombro e do tronco quanto da destreza fina dos dedos e da organização espaço-temporal. Fortalecemos essas bases por meio de desafios lúdicos que refletem diretamente na rotina escolar.",
        },
        {
          question: "O que é TDC (Transtorno do Desenvolvimento da Coordenação) e praxia?",
          answer:
            "Praxia é a capacidade de planejar e executar movimentos coordenados. No TDC, a criança pode demonstrar desajeitamento motor, quedas frequentes ou dificuldade para aprender tarefas como andar de bicicleta, amarrar o cadarço, recortar ou praticar esportes. O acompanhamento psicomotor oferece treinos graduais e respeitosos para ampliar a confiança.",
        },
        {
          question: "A partir de qual idade e até qual idade o atendimento é indicado?",
          answer:
            "Na EdMovimento, os atendimentos acontecem a partir dos 3 anos de idade, sem limite máximo. Cada plano individual é ajustado para a fase escolar, adolescência ou vida adulta.",
        },
        {
          question: "Preciso ter diagnóstico fechado de TDAH ou encaminhamento para agendar?",
          answer:
            "Não é necessário ter diagnóstico fechado ou encaminhamento para conversar com a gente. Muitas famílias procuram o atendimento justamente ao notar agitação, dificuldade de foco nas brincadeiras ou desafios na coordenação motora.",
        },
        {
          question: "Quanto tempo dura cada sessão e como agendar em Jundiaí?",
          answer:
            "Cada sessão dura 50 minutos, com atendimento presencial em Jundiaí (SP) e hora marcada previamente. Você pode iniciar uma conversa pelo WhatsApp para tirar dúvidas e confirmar os horários disponíveis; o endereço completo é informado na confirmação.",
        },
      ],
    }),
  },
];

const { render } = await import(pathToFileURL(serverEntryPath).href);
const template = fs.readFileSync(templatePath, "utf-8");

if (!template.includes('<div id="root"></div>')) {
  throw new Error('Could not find <div id="root"></div> in dist/index.html');
}
if (!template.includes(SEO_START) || !template.includes(SEO_END)) {
  throw new Error("Could not find SEO_META markers in dist/index.html");
}

for (const route of ROUTES) {
  const appHtml = render(route.path);
  let html = template;

  if (route.seoHtml) {
    const startIdx = html.indexOf(SEO_START);
    const endIdx = html.indexOf(SEO_END) + SEO_END.length;
    html = `${html.slice(0, startIdx)}${route.seoHtml}\n    ${html.slice(endIdx)}`;
  } else {
    html = html.replace(SEO_START, "").replace(SEO_END, "");
  }

  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  fs.mkdirSync(path.dirname(route.outFile), { recursive: true });
  fs.writeFileSync(route.outFile, html, "utf-8");
  console.log(
    `[prerender] ${route.path} -> ${path.relative(distDir, route.outFile)} (${appHtml.length} chars body)`,
  );
}

fs.rmSync(ssrDir, { recursive: true, force: true });
