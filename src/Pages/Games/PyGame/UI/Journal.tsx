import { levels } from "../Levels";
import { useGame } from "../State/GameContext";
import PageFrame from "./PageFrame";
import RichText from "./RichText";

export default function Journal({ onBack }: { onBack: () => void }) {
  const { game, ui, say } = useGame();
  const finished = levels.filter((level) => game.completed.includes(level.id));

  return (
    <PageFrame title={ui("journal")} className="journal" onBack={onBack}>
      {finished.length === 0 && <p className="page-lead">{ui("journalEmpty")}</p>}
      {finished.map((level) => (
        <article key={level.id} className="journal-entry">
          <h2>
            {ui("level")} {level.id}. {say(level.title)}
          </h2>
          <p>{say(level.summary.change)}</p>
          <h3>{ui("summary")}</h3>
          <ul>
            {level.summary.skills.map((skill) => (
              <li key={skill.en}>
                <RichText value={say(skill)} />
              </li>
            ))}
          </ul>
        </article>
      ))}
    </PageFrame>
  );
}
