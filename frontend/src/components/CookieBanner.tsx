import { useEffect, useState } from "react";
import type { ReactElement } from "react";

const STORAGE_KEY = "edmovimento-consent";

type Choice = "granted" | "denied";
type GtagFn = (...args: unknown[]) => void;

function readChoice(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveChoice(choice: Choice): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Sem armazenamento disponível: a escolha vale só para esta visita.
  }
}

function sendConsent(choice: Choice): void {
  const gtag = (window as unknown as { gtag?: GtagFn }).gtag;
  if (!gtag) return;
  gtag("consent", "update", {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
    analytics_storage: choice,
  });
}

export default function CookieBanner(): ReactElement | null {
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    if (readChoice() === null) {
      setVisible(true);
    }
  }, []);

  function choose(choice: Choice): void {
    saveChoice(choice);
    sendConsent(choice);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Aviso de cookies"
      data-testid="cookie-banner"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-[#dce8df] bg-white/95 px-4 py-3 text-[#1e293b] shadow-[0_-10px_30px_-15px_rgba(30,41,59,0.2)] backdrop-blur-md sm:px-6"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-[#475569] sm:text-sm">
          Usamos cookies para medir se nossos anúncios geram contatos. Você escolhe se aceita ou
          recusa.{" "}
          <a
            data-testid="cookie-privacy-link"
            href="/privacidade/"
            className="font-semibold text-[#2D6A4F] underline underline-offset-4"
          >
            Política de privacidade
          </a>
        </p>
        <div className="flex shrink-0 gap-2.5">
          <button
            type="button"
            data-testid="cookie-accept"
            onClick={() => choose("granted")}
            className="rounded-full bg-[#2D6A4F] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1e4e3a] sm:px-5 sm:py-2 sm:text-sm"
          >
            Aceitar
          </button>
          <button
            type="button"
            data-testid="cookie-decline"
            onClick={() => choose("denied")}
            className="rounded-full border border-[#cbd5e1] px-4 py-1.5 text-xs font-semibold text-[#334155] transition-colors hover:bg-[#f1f5f9] sm:px-5 sm:py-2 sm:text-sm"
          >
            Recusar
          </button>
        </div>
      </div>
    </div>
  );
}
