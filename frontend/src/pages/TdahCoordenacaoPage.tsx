import type { ReactElement } from "react";
import {
  ArrowUpRight,
  Brain,
  Check,
  Compass,
  Focus,
  Hand,
  Move3d,
  Shapes,
  Target,
} from "lucide-react";
import ServicePageLayout from "@/components/ServicePageLayout";
import { curatedGoogleReviews, type FaqItem } from "@/lib/siteData";

const TDAH_FAQS: readonly FaqItem[] = [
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
];

const TDAH_AREAS = [
  {
    icon: Focus,
    title: "Autorregulação e controle da agitação",
    text: "Atividades com começo, meio e fim ajudam a criança a perceber o próprio corpo, alternar ritmo e modular a impulsividade motora.",
    tone: "sage",
  },
  {
    icon: Brain,
    title: "Atenção sustentada pelo movimento",
    text: "Desafios motores motivadores mantêm a criança engajada por mais tempo, fortalecendo memória de trabalho e planejamento.",
    tone: "honey",
  },
  {
    icon: Move3d,
    title: "Coordenação motora ampla e equilíbrio",
    text: "Saltar, correr, frear, desviar e se equilibrar ampliam a segurança nas brincadeiras, no recreio e nas aulas de Educação Física.",
    tone: "peach",
  },
  {
    icon: Hand,
    title: "Coordenação fina e base para a escrita",
    text: "Postura, estabilidade de tronco, força das mãos e destreza digital apoiam recorte, desenho e traçado no caderno.",
    tone: "sky",
  },
  {
    icon: Shapes,
    title: "Praxia e atraso motor / TDC",
    text: "Treino gradual de sequências motoras para crianças que encontram mais dificuldade ao aprender novos movimentos ou esportes.",
    tone: "lavender",
  },
  {
    icon: Compass,
    title: "Organização espaço-temporal",
    text: "Compreensão de sequência, ritmo, direita/esquerda, margens e espaço para ganhar mais autonomia em casa e na escola.",
    tone: "sage",
  },
] as const;

const SCHOOL_SIGNS = [
  "Dificuldade para permanecer em uma brincadeira ou concluir tarefas do início ao fim",
  "Agitação constante, inquietação motora ou dificuldade para desacelerar",
  "Tropeços frequentes, desajeitamento ou receio em circuitos e esportes",
  "Cansaço rápido, pega inadequada no lápis ou dificuldade com tesoura e cadarços",
  "Desorganização espacial no caderno, na escrita ou na noção de sequência e tempo",
] as const;

export default function TdahCoordenacaoPage(): ReactElement {
  return (
    <ServicePageLayout
      currentPath="/psicomotricidade-tdah-coordenacao-jundiai/"
      breadcrumbLabel="Psicomotricidade para TDAH e Coordenação Motora em Jundiaí"
      eyebrow="TDAH · Coordenação Motora · TDC e Praxia"
      h1={
        <>
          Psicomotricidade para <span className="text-[#2d6a4f]">TDAH e Coordenação Motora</span> em
          Jundiaí.
        </>
      }
      lead="Atendimento presencial individualizado em Jundiaí para crianças, adolescentes e adultos com TDAH, agitação motora, atraso motor, dificuldades de coordenação ampla ou fina e TDC (praxia). Transformamos desafios de foco, postura e movimento em evolução concreta para a vida e para a escola."
      primaryCtaLabel="Conversar sobre TDAH e coordenação"
      whatsappMessage="Olá! Gostaria de saber mais sobre Psicomotricidade para TDAH, coordenação motora ou dificuldades escolares em Jundiaí."
      secondaryLink={{
        href: "/avaliacao-psicomotora-jundiai/",
        label: "Ver como funciona a Avaliação Psicomotora",
      }}
      navItems={[
        { href: "/", label: "Início" },
        { href: "#como-ajuda", label: "Como ajuda" },
        { href: "#sinais-escola", label: "Sinais" },
        { href: "#abordagem-tdah", label: "Abordagem" },
        { href: "#duvidas", label: "Dúvidas" },
      ]}
      reviews={[curatedGoogleReviews[1], curatedGoogleReviews[2]]}
      faqs={TDAH_FAQS}
      faqHeading="Dúvidas frequentes sobre TDAH, Coordenação Motora e TDC."
      ctaTitle="Mais foco, confiança corporal e autonomia no dia a dia."
      ctaDescription="Conte o que você percebe em casa ou na escola. Vamos conversar com calma pelo WhatsApp para entender o melhor caminho."
    >
      <section id="como-ajuda" className="bg-[#f2f8f3] px-5 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="section-kicker">Áreas de atuação</p>
            <h2 className="section-title mt-4">
              Como a psicomotricidade apoia TDAH, atraso motor e dificuldades escolares.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#64748b] sm:text-lg">
              Movimento, atenção e emoção caminham juntos. Quando a criança ganha domínio sobre o
              próprio corpo, fica mais fácil sustentar o foco, organizar tarefas escolares, lidar com
              frustrações e participar com prazer das brincadeiras e do esporte.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {TDAH_AREAS.map(({ icon: Icon, title, text, tone }) => (
              <article
                key={title}
                className={`rounded-[26px] border border-white/80 p-6 shadow-[0_18px_35px_-28px_rgba(30,41,59,0.5)] card-${tone}`}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#2d6a4f] shadow-sm">
                  <Icon size={21} />
                </span>
                <h3 className="mt-5 font-heading text-xl font-bold leading-tight tracking-[-0.03em] text-[#1e293b]">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="sinais-escola" className="mx-auto max-w-7xl px-5 py-20 lg:px-10 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="section-kicker">Em casa e na escola</p>
            <h2 className="section-title mt-4">Sinais mais observados pelas famílias.</h2>
            <p className="mt-5 text-base leading-relaxed text-[#64748b] sm:text-lg">
              Esses comportamentos não fecham diagnóstico, mas mostram quando uma avaliação
              psicomotora pode trazer clareza e ajudar a criança a se sentir mais capaz.
            </p>
            <a
              href="/avaliacao-psicomotora-jundiai/"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#2d6a4f] underline underline-offset-4 hover:text-[#1e4e3a]"
            >
              <Target size={16} aria-hidden="true" />
              Saiba como funciona a Avaliação Psicomotora
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="grid gap-3">
            {SCHOOL_SIGNS.map((sign) => (
              <div
                key={sign}
                className="flex items-start gap-3.5 rounded-2xl border border-[#e1ebe3] bg-white p-4 shadow-[0_12px_28px_-24px_rgba(45,106,79,0.5)]"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#fff0df] text-[#a65b3d]">
                  <Check size={15} />
                </span>
                <p className="text-sm font-semibold leading-relaxed text-[#334155]">{sign}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="abordagem-tdah" className="bg-[#1e4e3a] px-5 py-20 text-white lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a9dfb8]">
              Na prática
            </p>
            <h2 className="mt-4 font-heading text-4xl font-extrabold leading-tight tracking-[-0.055em] sm:text-5xl">
              Sessões de 50 minutos com desafio na medida certa e vínculo.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-lg">
              Conduzido pelo Prof. Vinicius Corrêa Tafarelo (CREF 091220-G/SP, formado pela ESEFJ e
              especialista em Neuropsicomotricidade, Educação Inclusiva e TDC/praxia), cada encontro
              combina estrutura previsível, atividades motivadoras e respeito ao ritmo de cada
              criança — para que evoluir seja leve e consistente.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <div className="rounded-[24px] border border-white/15 bg-white/10 p-6 backdrop-blur-sm">
              <span className="font-mono text-xs font-bold text-[#ffcf53]">01</span>
              <h3 className="mt-4 font-heading text-xl font-bold">Previsibilidade e engajamento</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Rotina clara de tarefas lúdicas ajuda a criança a entender o que vem a seguir e
                sustentar a atenção sem sobrecarga.
              </p>
            </div>
            <div className="rounded-[24px] border border-white/15 bg-white/10 p-6 backdrop-blur-sm">
              <span className="font-mono text-xs font-bold text-[#ffcf53]">02</span>
              <h3 className="mt-4 font-heading text-xl font-bold">Evolução gradual</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Metas motoras alcançáveis elevam a autoconfiança, reduzem a frustração e estimulam o
                prazer por se movimentar.
              </p>
            </div>
            <div className="rounded-[24px] border border-white/15 bg-white/10 p-6 backdrop-blur-sm">
              <span className="font-mono text-xs font-bold text-[#ffcf53]">03</span>
              <h3 className="mt-4 font-heading text-xl font-bold">Orientação prática à família</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Dicas simples e reais para apoiar a autonomia, a postura e as brincadeiras ativas
                também fora do consultório.
              </p>
            </div>
          </div>
        </div>
      </section>
    </ServicePageLayout>
  );
}
