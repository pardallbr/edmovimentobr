import type { ReactElement } from "react";
import {
  ArrowUpRight,
  Brain,
  Check,
  Compass,
  HeartHandshake,
  Move3d,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import ServicePageLayout from "@/components/ServicePageLayout";
import { curatedGoogleReviews, type FaqItem } from "@/lib/siteData";

const TEA_FAQS: readonly FaqItem[] = [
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
    question: "A psicomotricidade substitui terapia ocupacional, fonoaudiologia ou psicologia?",
    answer:
      "Não. A psicomotricidade atua de forma complementar dentro do cuidado ao TEA. Sempre que a criança é acompanhada por outros profissionais — como terapeuta ocupacional, fonoaudióloga, psicóloga ou neuropediatra — o plano individual busca somar esforços e manter uma comunicação clara com a família.",
  },
  {
    question: "A partir de qual idade posso iniciar o atendimento para TEA em Jundiaí?",
    answer:
      "O atendimento na EdMovimento é realizado a partir dos 3 anos de idade, sem limite máximo. Crianças, adolescentes e adultos no espectro autista recebem um plano individualizado adequado ao seu perfil motor, nível de suporte, interesses e rotina familiar.",
  },
  {
    question: "Preciso ter laudo ou encaminhamento médico para agendar a primeira conversa?",
    answer:
      "Você pode entrar em contato com ou sem laudo fechado ou encaminhamento médico. Na conversa inicial pelo WhatsApp entendemos o momento da criança, os objetivos da família e orientamos os detalhes para agendar a avaliação psicomotora.",
  },
  {
    question: "Onde acontecem os atendimentos para TEA em Jundiaí e quanto tempo dura cada sessão?",
    answer:
      "Os atendimentos são presenciais em Jundiaí (SP), com hora marcada previamente, e cada sessão dura 50 minutos. Para preservar a privacidade das famílias e organizar a agenda, o endereço completo e as orientações de chegada são informados na confirmação pelo WhatsApp.",
  },
];

const TEA_BENEFITS = [
  {
    icon: Move3d,
    title: "Planejamento motor (praxia) e coordenação",
    text: "Circuitos lúdicos e metas graduais ajudam a criança a organizar sequências de movimento, saltar, correr, se equilibrar e ganhar segurança no corpo.",
    tone: "sage",
  },
  {
    icon: Compass,
    title: "Esquema corporal e equilíbrio",
    text: "Experiências sensório-motoras estruturadas favorecem a consciência das partes do corpo, a noção de espaço e o controle postural.",
    tone: "honey",
  },
  {
    icon: HeartHandshake,
    title: "Regulação emocional e autonomia",
    text: "O atendimento respeita o ritmo e os interesses da criança, ajudando na tolerância a novos desafios, na previsibilidade e na independência diária.",
    tone: "peach",
  },
  {
    icon: Brain,
    title: "Fundamentos de ABA aplicados ao movimento",
    text: "Pós-graduação de 780h em ABA permite estruturar instruções claras, reforçamento positivo, registro de progresso e transições tranquilas.",
    tone: "lavender",
  },
  {
    icon: Users,
    title: "Interação social e vínculo",
    text: "Brincadeiras compartilhadas estimulam atenção conjunta, espera de vez, imitação e comunicação funcional com o adulto e com os pares.",
    tone: "sky",
  },
  {
    icon: ShieldCheck,
    title: "Parceria com a família e equipe",
    text: "A família recebe orientações práticas possíveis de levar para casa e para a escola, somando-se às demais terapias quando existentes.",
    tone: "sage",
  },
] as const;

const TEA_CREDENTIALS = [
  { label: "ABA aplicada ao Autismo", detail: "Pós-graduação · 780h" },
  { label: "Psicomotricidade Clínica, TGD e TEA", detail: "Pós-graduação · 720h" },
  { label: "Neuropsicomotricidade", detail: "Pós-graduação · 720h" },
  { label: "Psicomotricidade e Educação Inclusiva", detail: "Pós-graduação · 720h · Em andamento" },
] as const;

export default function TeaPage(): ReactElement {
  return (
    <ServicePageLayout
      currentPath="/psicomotricidade-autismo-tea-jundiai/"
      breadcrumbLabel="Psicomotricidade para Autismo (TEA) em Jundiaí"
      eyebrow="Especialização em TEA, TGD e ABA"
      h1={
        <>
          Psicomotricidade para <span className="text-[#2d6a4f]">Autismo (TEA)</span> em Jundiaí.
        </>
      }
      lead="Atendimento presencial individualizado em Jundiaí para crianças, adolescentes e adultos com Transtorno do Espectro Autista (TEA), a partir dos 3 anos. Integramos psicomotricidade clínica, neuropsicomotricidade e fundamentos de ABA para apoiar autonomia motora, planejamento motor (praxia), vínculo e regulação emocional."
      primaryCtaLabel="Conversar sobre atendimento para TEA"
      whatsappMessage="Olá! Gostaria de saber mais sobre a Psicomotricidade para TEA (autismo) em Jundiaí."
      secondaryLink={{
        href: "/avaliacao-psicomotora-jundiai/",
        label: "Ver como funciona a Avaliação Psicomotora",
      }}
      navItems={[
        { href: "/", label: "Início" },
        { href: "#como-ajuda", label: "Como ajuda" },
        { href: "#formacao", label: "Formação" },
        { href: "/avaliacao-psicomotora-jundiai/", label: "Avaliação" },
        { href: "#duvidas", label: "Dúvidas" },
      ]}
      reviews={[curatedGoogleReviews[2], curatedGoogleReviews[0]]}
      faqs={TEA_FAQS}
      faqHeading="Dúvidas frequentes sobre Psicomotricidade e TEA em Jundiaí."
      ctaTitle="Um espaço acolhedor e técnico para cada conquista no TEA."
      ctaDescription="Conte um pouco sobre a idade, o momento e o que você busca para seu filho(a). O primeiro passo é uma conversa clara e sem compromisso pelo WhatsApp."
    >
      <section id="como-ajuda" className="bg-[#f2f8f3] px-5 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="section-kicker">Como atuamos</p>
            <h2 className="section-title mt-4">
              Como a psicomotricidade clínica apoia crianças e jovens com TEA.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#64748b] sm:text-lg">
              No Transtorno do Espectro Autista (TEA), é comum observar desafios no planejamento
              motor (praxia), no equilíbrio, na consciência corporal e na organização durante as
              brincadeiras. Na EdMovimento, cada sessão de 50 minutos parte dos interesses da
              criança para transformar metas clínicas em experiências lúdicas, previsíveis e cheias
              de significado.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {TEA_BENEFITS.map(({ icon: Icon, title, text, tone }) => (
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

      <section id="formacao" className="mx-auto max-w-7xl px-5 py-20 lg:px-10 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="section-kicker">Formação e autoridade</p>
            <h2 className="section-title mt-4">
              Prof. Vinicius Corrêa Tafarelo — Especialista em TEA, ABA e Neuropsicomotricidade.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#64748b] sm:text-lg">
              Graduado em Educação Física pela{" "}
              <strong className="text-[#1e293b]">ESEFJ (2010)</strong> e registrado no{" "}
              <strong className="text-[#1e293b]">CREF 091220-G/SP</strong>, Vinicius atua com
              psicomotricidade em Jundiaí desde 2019. A base acadêmica reúne{" "}
              <strong className="text-[#1e293b]">5 pós-graduações concluídas e 6 especializações em andamento</strong> e formações práticas em
              estimulação precoce, TDC e praxia, comunicação alternativa e aprendizagem motora.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm font-semibold text-[#334155]">
              <li className="flex items-center gap-2.5">
                <Check size={16} className="shrink-0 text-[#2d6a4f]" />
                Atendimento individualizado a partir dos 3 anos, sem limite de idade
              </li>
              <li className="flex items-center gap-2.5">
                <Check size={16} className="shrink-0 text-[#2d6a4f]" />
                Sessões de 50 minutos com hora marcada e objetivos claros
              </li>
              <li className="flex items-center gap-2.5">
                <Check size={16} className="shrink-0 text-[#2d6a4f]" />
                Comunicação direta e orientação contínua à família
              </li>
            </ul>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {TEA_CREDENTIALS.map((cred) => (
              <div
                key={cred.label}
                className="rounded-[24px] border border-[#dce8df] bg-white p-5 shadow-[0_18px_35px_-28px_rgba(45,106,79,0.4)]"
              >
                <Sparkles size={18} className="text-[#ffb703]" />
                <h3 className="mt-4 font-heading text-lg font-bold leading-snug text-[#1e293b]">
                  {cred.label}
                </h3>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#2d6a4f]">
                  {cred.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="etapas" className="bg-[#1e4e3a] px-5 py-20 text-white lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a9dfb8]">
              Passo a passo
            </p>
            <h2 className="mt-4 font-heading text-4xl font-extrabold leading-tight tracking-[-0.055em] sm:text-5xl">
              Como iniciamos o acompanhamento psicomotor para TEA.
            </h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <div className="rounded-[24px] border border-white/15 bg-white/10 p-6 backdrop-blur-sm">
              <span className="font-mono text-xs font-bold text-[#ffcf53]">01</span>
              <h3 className="mt-4 font-heading text-xl font-bold">Escuta inicial com a família</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Conversa cuidadosa sobre rotina, interesses, hiperfocos, histórico e prioridades da
                família e da escola.
              </p>
            </div>
            <div className="rounded-[24px] border border-white/15 bg-white/10 p-6 backdrop-blur-sm">
              <span className="font-mono text-xs font-bold text-[#ffcf53]">02</span>
              <h3 className="mt-4 font-heading text-xl font-bold">
                Avaliação psicomotora lúdica
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Observação orientada do corpo em movimento: coordenação, equilíbrio, tônus,
                lateralidade, esquema corporal e praxia.
              </p>
            </div>
            <div className="rounded-[24px] border border-white/15 bg-white/10 p-6 backdrop-blur-sm">
              <span className="font-mono text-xs font-bold text-[#ffcf53]">03</span>
              <h3 className="mt-4 font-heading text-xl font-bold">
                Plano individual e orientação familiar
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Sessões de 50 minutos com metas claras, ajustes ao longo do processo e orientações
                práticas para a rotina.
              </p>
            </div>
          </div>
          <div className="mt-8">
            <a
              href="/avaliacao-psicomotora-jundiai/"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#ffcf53] underline underline-offset-4 transition-colors hover:text-white"
            >
              <Target size={16} aria-hidden="true" />
              Entenda todos os detalhes da Avaliação Psicomotora
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </ServicePageLayout>
  );
}
