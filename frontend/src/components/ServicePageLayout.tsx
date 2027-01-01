import { useEffect, useState, type ReactElement, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  Compass,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Sparkles,
  Star,
  Waves,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  DEFAULT_GOOGLE_RATING,
  DEFAULT_GOOGLE_REVIEWS_TOTAL,
  SERVICE_LINKS,
  googleProfileUrl,
  instagramUrl,
  type FaqItem,
  type GoogleReviewItem,
} from "@/lib/siteData";
import { cn } from "@/lib/utils";
import { whatsappDisplayPhone, whatsappUrl } from "@/lib/whatsapp";

export type ServiceNavItem = {
  href: string;
  label: string;
};

type ServicePageLayoutProps = {
  currentPath: string;
  breadcrumbLabel: string;
  eyebrow: string;
  h1: ReactNode;
  lead: string;
  primaryCtaLabel: string;
  whatsappMessage: string;
  secondaryLink: { href: string; label: string };
  navItems: readonly ServiceNavItem[];
  children: ReactNode;
  reviews: readonly GoogleReviewItem[];
  faqs: readonly FaqItem[];
  faqHeading: string;
  ctaTitle: string;
  ctaDescription: string;
};

function ServiceFloatingWhatsapp({ message }: { message: string }): ReactElement | null {
  const [hidden, setHidden] = useState<boolean>(false);

  useEffect(() => {
    const footer = document.querySelector('[data-testid="site-footer"]');
    if (!footer || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => setHidden(entries.some((entry) => entry.isIntersecting)),
      { threshold: 0.01 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  if (hidden) return null;

  return (
    <a
      data-testid="floating-whatsapp-button"
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale diretamente pelo WhatsApp"
      className="whatsapp-float group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-[#0c3b25] shadow-[0_12px_30px_-10px_#0c3b25] transition-transform duration-300 hover:scale-105 sm:bottom-7 sm:right-7"
    >
      <MessageCircle size={25} />
      <span className="pointer-events-none absolute right-[calc(100%+12px)] hidden whitespace-nowrap rounded-full bg-[#1e293b] px-3 py-2 text-xs font-bold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:block">
        Fale diretamente com o Prof. Vinicius
      </span>
    </a>
  );
}

export default function ServicePageLayout({
  currentPath,
  breadcrumbLabel,
  eyebrow,
  h1,
  lead,
  primaryCtaLabel,
  whatsappMessage,
  secondaryLink,
  navItems,
  children,
  reviews,
  faqs,
  faqHeading,
  ctaTitle,
  ctaDescription,
}: ServicePageLayoutProps): ReactElement {
  const otherServices = SERVICE_LINKS.filter((item) => item.href !== currentPath);

  return (
    <div className="min-h-screen overflow-hidden bg-[#fbfaf7] text-[#1e293b]">
      <header
        data-testid="site-header"
        className="fixed inset-x-0 top-0 z-50 border-b border-[#dbe9df]/70 bg-[#fbfaf7]/85 backdrop-blur-xl"
      >
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-[#2d6a4f] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
        >
          Pular para o conteúdo principal
        </a>
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-10">
          <a href="/" data-testid="brand-link" className="group flex items-center gap-2.5">
            <span className="relative flex h-10 w-10 items-center justify-center rounded-[14px] bg-[#2d6a4f] text-white shadow-[0_8px_18px_-10px_#2d6a4f] transition-transform duration-300 group-hover:-rotate-6">
              <Waves size={20} strokeWidth={2.5} />
              <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-[#ffb703]" />
            </span>
            <span className="font-heading text-lg font-extrabold tracking-[-0.04em] text-[#2d6a4f]">
              EdMovimento
            </span>
          </a>
          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-7 text-sm font-semibold text-[#64748b] lg:flex"
          >
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>
          <a
            data-testid="header-whatsapp-button"
            href={whatsappUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ size: "sm" }),
              "gap-2 rounded-full bg-[#25d366] px-4 text-[#0c3b25] shadow-[0_8px_20px_-12px_#25d366] hover:bg-[#1eae52] hover:text-white",
            )}
          >
            <MessageCircle size={16} />
            <span className="hidden sm:inline">Falar no WhatsApp</span>
            <span className="sm:hidden">Contato</span>
          </a>
        </div>
      </header>

      <main id="conteudo-principal">
        <section className="relative isolate mx-auto max-w-7xl px-5 pb-16 pt-32 lg:px-10 lg:pb-24 lg:pt-36">
          <div className="soft-grid pointer-events-none absolute -left-44 top-16 -z-10 h-[460px] w-[460px] rounded-full opacity-70" />
          <nav aria-label="Caminho de navegação" className="mb-7 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#64748b]">
            <a href="/" className="inline-flex items-center gap-1 transition-colors hover:text-[#2d6a4f]">
              <ArrowLeft size={13} aria-hidden="true" /> Início
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#2d6a4f]">{breadcrumbLabel}</span>
          </nav>

          <div className="max-w-4xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d9e8dc] bg-white/75 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#2d6a4f] shadow-sm">
              <Sparkles size={14} className="text-[#ffb703]" />
              {eyebrow}
            </div>
            <h1 className="font-heading text-[length:clamp(2rem,6vw,3.9rem)] font-extrabold leading-[1.06] tracking-[-0.055em] text-[#1e293b]">
              {h1}
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-relaxed text-[#64748b] sm:text-xl">
              {lead}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={whatsappUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "group gap-2 rounded-full bg-[#2d6a4f] px-6 text-white shadow-[0_16px_30px_-16px_#2d6a4f] hover:bg-[#24583f]",
                )}
              >
                {primaryCtaLabel}
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <a
                href={secondaryLink.href}
                className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-[#2d6a4f] transition-colors duration-300 hover:bg-[#eef6ef]"
              >
                {secondaryLink.label}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#dce8df] pt-5 text-xs font-semibold text-[#64748b]">
              <span>
                <MapPin size={14} className="mr-1 inline text-[#e07a5f]" />
                Jundiaí e região
              </span>
              <span>
                <Check size={14} className="mr-1 inline text-[#52b788]" />
                CREF 091220-G/SP
              </span>
              <a
                href={googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#2d6a4f] transition-colors hover:text-[#1e4e3a]"
              >
                <Star size={14} className="fill-[#ffb703] text-[#ffb703]" />
                {`${DEFAULT_GOOGLE_RATING.toFixed(1).replace(".", ",")} no Google (${DEFAULT_GOOGLE_REVIEWS_TOTAL} avaliações)`}
              </a>
            </div>
          </div>
        </section>

        {children}

        <section className="border-y border-[#dce8df] bg-[#f2f8f3] px-5 py-20 lg:px-10 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
            <div>
              <p className="section-kicker">Avaliações reais no Google</p>
              <h2 className="section-title mt-4">O que dizem as famílias atendidas em Jundiaí.</h2>
              <p className="mt-5 text-base leading-relaxed text-[#64748b]">
                Nota {DEFAULT_GOOGLE_RATING.toFixed(1).replace(".", ",")} de 5 com{" "}
                {DEFAULT_GOOGLE_REVIEWS_TOTAL} avaliações verificadas no Perfil da Empresa no Google.
              </p>
              <a
                href={googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#2d6a4f] underline underline-offset-4 transition-colors hover:text-[#1e4e3a]"
              >
                Ver todas as {DEFAULT_GOOGLE_REVIEWS_TOTAL} avaliações no Google
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
            <div className={cn("grid gap-4", reviews.length > 1 && "sm:grid-cols-2")}>
              {reviews.map((review, index) => (
                <article
                  key={`${review.author}-${index}`}
                  className="flex flex-col rounded-[24px] border border-white bg-white p-6 shadow-[0_18px_35px_-28px_rgba(45,106,79,0.6)]"
                >
                  <div
                    className="flex items-center gap-0.5 text-[#ffb703]"
                    aria-label={`Avaliação ${review.rating} de 5 estrelas`}
                  >
                    {Array.from({ length: Math.min(5, Math.max(1, review.rating)) }).map(
                      (_, starIndex) => (
                        <Star
                          key={starIndex}
                          size={15}
                          className="fill-[#ffb703] text-[#ffb703]"
                        />
                      ),
                    )}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#334155]">“{review.text}”</p>
                  <div className="mt-auto border-t border-[#eef5ef] pt-4">
                    <p className="font-heading text-sm font-bold text-[#2d6a4f]">{review.author}</p>
                    <p className="mt-0.5 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-[#94a99a]">
                      Avaliação verificada no Google
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="duvidas" className="mx-auto max-w-4xl px-5 py-20 lg:py-28">
          <div className="text-center">
            <p className="section-kicker">Perguntas frequentes</p>
            <h2 className="section-title mx-auto mt-4">{faqHeading}</h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#64748b]">
              Se a sua dúvida não estiver aqui, fale diretamente com o Prof. Vinicius pelo WhatsApp.
            </p>
          </div>
          <div className="mt-10 divide-y divide-[#e1ebe3] border-y border-[#e1ebe3]">
            {faqs.map((faq, index) => (
              <details key={faq.question} data-testid={`faq-item-${index}`} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-heading text-base font-bold text-[#1e293b] outline-none transition-colors duration-300 group-open:text-[#2d6a4f] [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <ChevronDown
                    size={19}
                    className="shrink-0 text-[#52b788] transition-transform duration-300 group-open:rotate-180"
                  />
                </summary>
                <p className="max-w-3xl pt-3 text-sm leading-relaxed text-[#64748b]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-10">
          <div className="rounded-[28px] border border-[#dce8df] bg-white p-6 sm:p-8">
            <p className="section-kicker">Explore também</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <a
                href="/"
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#e1ebe3] bg-[#fbfaf7] px-5 py-4 text-sm font-bold text-[#2d6a4f] transition-colors hover:border-[#2d6a4f] hover:bg-[#eef6ef]"
              >
                <span>Página inicial — Psicomotricidade</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              {otherServices.map((service) => (
                <a
                  key={service.href}
                  href={service.href}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[#e1ebe3] bg-[#fbfaf7] px-5 py-4 text-sm font-bold text-[#2d6a4f] transition-colors hover:border-[#2d6a4f] hover:bg-[#eef6ef]"
                >
                  <span>{service.label}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contato"
          className="relative overflow-hidden bg-[#2d6a4f] px-5 py-20 text-white lg:px-10 lg:py-24"
        >
          <div className="absolute -right-24 -top-32 h-80 w-80 rounded-full border-[44px] border-white/10" />
          <div className="absolute -bottom-28 left-1/4 h-64 w-64 rounded-full bg-[#52b788]/25 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a9dfb8]">
                Vamos conversar?
              </p>
              <h2 className="mt-4 max-w-2xl font-heading text-4xl font-extrabold leading-tight tracking-[-0.055em] sm:text-5xl">
                {ctaTitle}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                {ctaDescription}
              </p>
            </div>
            <div className="rounded-[26px] border border-white/15 bg-white/10 p-6 backdrop-blur-md sm:p-7">
              <div className="flex gap-3 border-b border-white/15 pb-5">
                <MapPin className="mt-0.5 shrink-0 text-[#ffcf53]" size={20} />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/55">
                    Atendimento
                  </p>
                  <p className="mt-1 font-semibold">
                    Presencial com hora marcada · Jundiaí e região
                  </p>
                </div>
              </div>
              <div className="flex gap-3 border-b border-white/15 py-5">
                <Compass className="mt-0.5 shrink-0 text-[#a9dfb8]" size={20} />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/55">
                    Orientações
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-white/75">
                    O endereço completo em Jundiaí e as orientações de chegada são informados na
                    confirmação pelo WhatsApp.
                  </p>
                </div>
              </div>
              <div className="flex gap-3 py-5">
                <MessageCircle className="mt-0.5 shrink-0 text-[#6bea91]" size={20} />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/55">
                    WhatsApp e Telefone
                  </p>
                  <a
                    href="tel:+5511995415005"
                    className="mt-1 inline-block font-semibold underline-offset-4 hover:underline"
                  >
                    {whatsappDisplayPhone}
                  </a>
                </div>
              </div>
              <a
                href={whatsappUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "w-full gap-2 rounded-full bg-[#25d366] text-[#0c3b25] hover:bg-[#6bea91]",
                )}
              >
                {primaryCtaLabel} <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer data-testid="site-footer" className="bg-[#1e4e3a] px-5 py-8 text-white/70 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-heading text-lg font-extrabold text-white">EdMovimento</p>
            <p className="mt-1 text-xs">A vida em movimento.</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <a href="/" className="text-xs underline underline-offset-4 transition-colors hover:text-white">
              Início
            </a>
            {SERVICE_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs underline underline-offset-4 transition-colors hover:text-white"
              >
                {link.shortLabel}
              </a>
            ))}
            <p className="text-xs">Vinicius Corrêa Tafarelo · CREF 091220-G/SP</p>
            <a
              href="/privacidade/"
              className="text-xs underline underline-offset-4 transition-colors duration-300 hover:text-white"
            >
              Política de privacidade
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram EdMovimento"
              className="inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-xs transition-colors duration-300 hover:bg-white/10 hover:text-white"
            >
              <Instagram size={18} />
              <span>@edmovimento</span>
            </a>
          </div>
        </div>
      </footer>

      <ServiceFloatingWhatsapp message={whatsappMessage} />
    </div>
  );
}
