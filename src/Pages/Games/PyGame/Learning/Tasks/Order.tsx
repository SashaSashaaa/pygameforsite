import { useLayoutEffect, useRef, useState } from "react";
import { useGame } from "../../State/GameContext";
import type { OrderTask } from "../../types";
import RichText from "../../UI/RichText";
import { playSound } from "../../UI/sound";
import { useCalm } from "../../UI/useCalm";
import CodeView from "../CodeView";

type Props = { task: OrderTask; onSolved: () => void };

export default function Order({ task, onSolved }: Props) {
  const { ui, say } = useGame();
  const calm = useCalm();
  const [order, setOrder] = useState(task.start);
  const [wrong, setWrong] = useState<number | null>(null);
  const [solved, setSolved] = useState(false);
  const rows = useRef(new Map<number, HTMLLIElement>());
  const tops = useRef(new Map<number, number>());

  useLayoutEffect(() => {
    rows.current.forEach((row, item) => {
      const top = row.offsetTop;
      const before = tops.current.get(item);
      if (!calm && before !== undefined && before !== top) {
        row.animate([{ transform: `translateY(${before - top}px)` }, { transform: "none" }], {
          duration: 260,
          easing: "cubic-bezier(0.23, 1, 0.32, 1)",
        });
      }
      tops.current.set(item, top);
    });
  }, [order, calm]);

  function move(from: number, to: number) {
    const next = [...order];
    [next[from], next[to]] = [next[to], next[from]];
    setOrder(next);
    setWrong(null);
  }

  function check() {
    const mistake = order.find((item, place) => {
      const before = task.items[item].after ?? (item ? [item - 1] : []);
      return before.some((other) => order.indexOf(other) > place);
    });
    if (mistake === undefined) {
      setSolved(true);
      onSolved();
    } else {
      setWrong(mistake);
      playSound("wrong");
    }
  }

  return (
    <>
      <ol className={solved ? "order order-solved" : "order"} aria-label={ui("orderLabel")}>
        {order.map((item, index) => (
          <li
            key={item}
            ref={(row) => {
              if (row) rows.current.set(item, row);
              else rows.current.delete(item);
            }}
            className={wrong === item ? "order-wrong" : ""}
            style={{ animationDelay: `${index * 160}ms` }}
          >
            <b>{index + 1}</b>
            <pre>
              <CodeView code={say(task.items[item].code)} />
            </pre>
            {!solved && (
              <span>
                <button type="button" disabled={index === 0} aria-label={`${ui("moveUp")}: ${say(task.items[item].code)}`} onClick={() => move(index, index - 1)}>
                  ▲
                </button>
                <button type="button" disabled={index === order.length - 1} aria-label={`${ui("moveDown")}: ${say(task.items[item].code)}`} onClick={() => move(index, index + 1)}>
                  ▼
                </button>
              </span>
            )}
          </li>
        ))}
      </ol>
      <p className="feedback" role="status">
        {wrong !== null && <RichText value={say(task.items[wrong].early)} />}
      </p>
      {!solved && (
        <button type="button" className="button button-main" onClick={check}>
          {ui("check")}
        </button>
      )}
    </>
  );
}
