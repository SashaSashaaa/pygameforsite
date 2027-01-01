import { levels } from "../Levels";
import { cast } from "../Data/characters";
import { useGame } from "../State/GameContext";
import CommandList from "./CommandList";
import PageFrame from "./PageFrame";
import RichText from "./RichText";

export default function Journal({ onBack }: { onBack: () => void }) {
  const { game, ui, say } = useGame();
  const finished = levels.filter((level) => game.completed.includes(level.id));

  return (
    <PageFrame title={ui("journal")} className="journal" onBack={onBack}>
      <h2 className="journal-heading">👥 {ui("who")}</h2>
      <ul className="cast">
        {cast.map((person) => (
          <li key={person.id}>
            <img src={person.portrait} alt="" />
            <div>
              <h3>{say(person.name)}</h3>
              <p>{say(person.about)}</p>
            </div>
          </li>
        ))}
      </ul>
      {finished.length > 0 && (
        <>
          <h2 className="journal-heading">📖 {ui("guide")}</h2>
          <CommandList levels={finished} />
        </>
      )}
      <h2 className="journal-heading">🗒️ {ui("notes")}</h2>
      {finished.length === 0 && <p className="page-lead">{ui("journalEmpty")}</p>}
      {finished.map((level) => (
        <article key={level.id} className="journal-entry">
          <h2>
            {ui("level")} {level.id}. {say(level.title)}
          </h2>
          <p>
            <RichText value={say(level.summary.change)} />
          </p>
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
