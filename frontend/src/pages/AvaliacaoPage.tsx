import type { ReactElement } from "react";
import {
  Activity,
  ArrowUpRight,
  Compass,
  Hand,
  Move3d,
  Scale,
  Shapes,
  Sparkles,
  Target,
} from "lucide-react";
import ServicePageLayout from "@/components/ServicePageLayout";
import { curatedGoogleReviews, type FaqItem } from "@/lib/siteData";

const AVALIACAO_FAQS: readonly FaqItem[] = [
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
    question: "Quanto tempo dura cada encontro e onde acontecem os atendimentos em Jundiaí?",
    answer:
      "Cada sessão dura 50 minutos e acontece presencialmente em Jundiaí (SP), com hora marcada previamente. O endereço completo e as orientações de chegada são informados na confirmação pelo WhatsApp.",
  },
];

const DOMAINS = [
  {
    icon: Move3d,
    title: "Coordenação motora ampla (global)",
    text: "Como a criança corre, salta, arremessa, sobe, desce e coordena grandes grupos musculares com fluidez.",
    tone: "sage",
  },
  {
    icon: Hand,
    title: "Coordenação motora fina",
    text: "Destreza manual, preensão do lápis, recorte, encaixe e habilidades que dão base para a escrita e autonomia.",
    tone: "honey",
  },
  {
    icon: Scale,
    title: "Equilíbrio e postura",
    text: "Estabilidade corporal em movimento e em repouso, ajuste postural e segurança em novos desafios físicos.",
    tone: "peach",
  },
  {
    icon: Activity,
    title: "Tônus muscular",
    text: "Observação do tônus e da modulação da força durante atividades lúdicas, postura e sustentação do corpo.",
    tone: "sky",
  },
  {
    icon: Sparkles,
    title: "Esquema e imagem corporal",
    text: "Reconhecimento das partes do corpo, percepção dos próprios limites e confiança ao se movimentar.",
    tone: "lavender",
  },
  {
    icon: Compass,
    title: "Lateralidade e espaço-tempo",
    text: "Noções de direita e esquerda, direção, distância, ritmo e organização no espaço da sala e do caderno.",
    tone: "sage",
  },
  {
    icon: Shapes,
    title: "Praxia (planejamento motor)",
    text: "Capacidade de planejar, iniciar, ajustar e concluir sequências motoras com intenção e eficiência.",
    tone: "honey",
  },
] as const;

const COMMON_REASONS = [
  "Quedas frequentes, dificuldade para correr, saltar ou se equilibrar",
  "Desafios com recorte, desenho, escrita ou coordenação motora fina",
  "Insegurança ou pouca confiança para experimentar movimentos novos",
  "Agitação motora ou dificuldade para sustentar uma brincadeira",
  "Indicação da escola, pediatra ou neuropediatra para investigar o desenvolvimento motor",
  "Apoio complementar em quadros de TEA (autismo), TDAH ou atraso motor / TDC",
] as const;

export default function AvaliacaoPage(): ReactElement {
  return (
    <ServicePageLayout
      currentPath="/avaliacao-psicomotora-jundiai/"
      breadcrumbLabel="Avaliação Psicomotora Infantil em Jundiaí"
      eyebrow="Avaliação e devolutiva · A partir dos 3 anos"
      h1={
        <>
          Avaliação Psicomotora <span className="text-[#2d6a4f]">Infantil</span> em Jundiaí.
        </>
      }
      lead="Na EdMovimento, a avaliação psicomotora em Jundiaí começa com uma escuta acolhedora da família e observação lúdica estruturada. Mapeamos coordenação motora ampla e fina, equilíbrio, tônus, esquema corporal, lateralidade, praxia e organização espaço-temporal para entregar uma devolutiva clara e um plano individualizado."
      primaryCtaLabel="Agendar conversa sobre avaliação"
      whatsappMessage="Olá! Gostaria de agendar ou entender como funciona a Avaliação Psicomotora em Jundiaí."
      secondaryLink={{
        href: "/psicomotricidade-autismo-tea-jundiai/",
        label: "Ver Psicomotricidade para TEA",
      }}
      navItems={[
        { href: "/", label: "Início" },
        { href: "#o-que-avaliamos", label: "O que avaliamos" },
        { href: "#etapas", label: "Etapas" },
        { href: "#sinais", label: "Quando buscar" },
        { href: "#duvidas", label: "Dúvidas" },
      ]}
      reviews={[curatedGoogleReviews[0], curatedGoogleReviews[1]]}
      faqs={AVALIACAO_FAQS}
      faqHeading="Dúvidas frequentes sobre Avaliação Psicomotora em Jundiaí."
      ctaTitle="Clareza e direcionamento para o desenvolvimento do seu filho."
      ctaDescription="Conte o que você tem observado em casa ou na escola. A primeira conversa pelo WhatsApp é simples, direta e sem compromisso."
    >
      <section id="o-que-avaliamos" className="bg-[#f2f8f3] px-5 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="section-kicker">Pilares observados</p>
            <h2 className="section-title mt-4">O que é observado na avaliação psicomotora.</h2>
            <p className="mt-5 text-base leading-relaxed text-[#64748b] sm:text-lg">
              Cada fator psicomotor se conecta ao aprendizado escolar, à autonomia nas tarefas
              diárias e à autoconfiança. Por isso, olhamos a criança como um todo — respeitando sua
              história, idade e ritmo.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {DOMAINS.map(({ icon: Icon, title, text, tone }, index) => (
              <article
                key={title}
                className={`rounded-[26px] border border-white/80 p-6 shadow-[0_18px_35px_-28px_rgba(30,41,59,0.5)] card-${tone} ${index === 6 ? "md:col-span-2 lg:col-span-3" : ""}`}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#2d6a4f] shadow-sm">
                  <Icon size={21} />
                </span>
                <h3 className="mt-5 font-heading text-xl font-bold leading-tight tracking-[-0.03em] text-[#1e293b]">
                  {title}
                </h3>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#475569]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="etapas" className="bg-[#1e4e3a] px-5 py-20 text-white lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a9dfb8]">
              Como funciona
            </p>
            <h2 className="mt-4 font-heading text-4xl font-extrabold leading-tight tracking-[-0.055em] sm:text-5xl">
              As 3 etapas da avaliação até o plano individual.
            </h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <div className="rounded-[24px] border border-white/15 bg-white/10 p-6 backdrop-blur-sm">
              <span className="font-mono text-xs font-bold text-[#ffcf53]">01</span>
              <h3 className="mt-4 font-heading text-xl font-bold">
                Escuta inicial com a família (anamnese)
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Conversa sobre o histórico de desenvolvimento, rotina em casa e na escola, queixas
                principais e objetivos esperados pelos responsáveis.
              </p>
            </div>
            <div className="rounded-[24px] border border-white/15 bg-white/10 p-6 backdrop-blur-sm">
              <span className="font-mono text-xs font-bold text-[#ffcf53]">02</span>
              <h3 className="mt-4 font-heading text-xl font-bold">
                Observação e avaliação lúdica (50 min)
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Encontros presenciais em Jundiaí com circuitos, jogos e atividades motoras pensadas
                para avaliar cada fator psicomotor com leveza e rigor técnico.
              </p>
            </div>
            <div className="rounded-[24px] border border-white/15 bg-white/10 p-6 backdrop-blur-sm">
              <span className="font-mono text-xs font-bold text-[#ffcf53]">03</span>
              <h3 className="mt-4 font-heading text-xl font-bold">
                Devolutiva clara e plano individual
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Explicamos com transparência os achados da avaliação, orientamos a família e
                construímos as metas do acompanhamento individualizado.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="sinais" className="mx-auto max-w-7xl px-5 py-20 lg:px-10 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="section-kicker">Quando procurar</p>
            <h2 className="section-title mt-4">
              Sinais comuns que levam famílias a buscar a avaliação.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#64748b] sm:text-lg">
              Perceber um ou mais desses pontos não significa um diagnóstico — é um convite para
              observar com carinho e entender como apoiar o desenvolvimento motor e emocional desde
              cedo.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="/psicomotricidade-autismo-tea-jundiai/"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2d6a4f] underline underline-offset-4 hover:text-[#1e4e3a]"
              >
                Ver página sobre TEA / Autismo <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a
                href="/psicomotricidade-tdah-coordenacao-jundiai/"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2d6a4f] underline underline-offset-4 hover:text-[#1e4e3a]"
              >
                Ver página sobre TDAH e Coordenação <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="grid gap-3">
            {COMMON_REASONS.map((reason) => (
              <div
                key={reason}
                className="flex items-start gap-3.5 rounded-2xl border border-[#e1ebe3] bg-white p-4 shadow-[0_12px_28px_-24px_rgba(45,106,79,0.5)]"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#eef6ef] text-[#2d6a4f]">
                  <Target size={15} />
                </span>
                <p className="text-sm font-semibold leading-relaxed text-[#334155]">{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </ServicePageLayout>
  );
}
