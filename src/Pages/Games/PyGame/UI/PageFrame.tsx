import type { ReactNode } from "react";
import { useGame } from "../State/GameContext";
import LanguageSwitch from "./LanguageSwitch";

type Props = { title: string; className: string; onBack: () => void; children: ReactNode };

export default function PageFrame({ title, className, onBack, children }: Props) {
  const { ui } = useGame();
  return (
    <main className={`screen page ${className}`}>
      <header className="page-bar">
        <button type="button" className="button button-quiet" onClick={onBack}>
          {ui("back")}
        </button>
        <LanguageSwitch />
      </header>
      <div className="page-body">
        <h1>{title}</h1>
        {children}
      </div>
    </main>
  );
}
