import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Link, Navigate, Route, Routes } from "react-router";
import PyGame from "@/Pages/Games/PyGame";
import "./standalone.css";

function Home() {
  return (
    <main className="standalone-page">
      <h1>Голос глибини</h1>
      <p>Сюжетна гра для вивчення Python</p>
      <Link to="/py-game">Увійти в гру</Link>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/py-game" element={<PyGame />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
