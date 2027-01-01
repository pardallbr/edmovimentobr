import { Routes, Route } from "react-router-dom";
import type { ReactElement } from "react";
import Home from "@/pages/Home";
import TeaPage from "@/pages/TeaPage";
import AvaliacaoPage from "@/pages/AvaliacaoPage";
import TdahCoordenacaoPage from "@/pages/TdahCoordenacaoPage";
import CookieBanner from "@/components/CookieBanner";

// One <Route> per page in src/pages; BrowserRouter already wraps this in main.tsx.
export default function App(): ReactElement {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/psicomotricidade-autismo-tea-jundiai" element={<TeaPage />} />
        <Route path="/psicomotricidade-autismo-tea-jundiai/" element={<TeaPage />} />
        <Route path="/avaliacao-psicomotora-jundiai" element={<AvaliacaoPage />} />
        <Route path="/avaliacao-psicomotora-jundiai/" element={<AvaliacaoPage />} />
        <Route path="/psicomotricidade-tdah-coordenacao-jundiai" element={<TdahCoordenacaoPage />} />
        <Route path="/psicomotricidade-tdah-coordenacao-jundiai/" element={<TdahCoordenacaoPage />} />
      </Routes>
      <CookieBanner />
    </>
  );
}
