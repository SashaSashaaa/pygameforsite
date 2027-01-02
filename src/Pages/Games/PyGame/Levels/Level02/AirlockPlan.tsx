import { useEffect } from "react";
import { useGame } from "../../State/GameContext";
import type { DeviceState } from "../../types";
import { playSound } from "../../UI/sound";
import { runAirlock } from "./airlockModel";
import "./airlock-plan.css";

const names = {
  sea: { ua: "море", en: "sea" },
  chamber: { ua: "шлюз", en: "airlock" },
  station: { ua: "станція", en: "station" },
  ready: { ua: "Це схема. Тут можна помилятися: справжній шлюз не зрушить.", en: "This is a model. Mistakes are safe here: the real airlock will not move." },
};
const bubbles = [22, 46, 74, 101, 124];

export default function AirlockPlan({ lines, failed, place, turn }: DeviceState) {
  const { ui, say } = useGame();
  const now = runAirlock(lines, place);
  const signs = [
    now.hatch && "plan-hatch-open",
    now.inside && "plan-inside",
    now.beam && "plan-beam-on",
    !now.water && "plan-dry",
    now.door && "plan-door-open",
    now.flooded && "plan-flooded",
    now.pressure && "plan-pressure",
    now.lamp && "plan-lamp-on",
    now.siren && "plan-siren-on",
    now.pump !== "off" && "plan-pump-on",
    now.pump === "late" && "plan-leak",
    (now.trouble || failed) && "plan-trouble",
  ];

  useEffect(() => {
    if (now.flooded) playSound("bubbles");
  }, [now.flooded]);

  return (
    <div className={`plan ${signs.filter(Boolean).join(" ")}`}>
      <svg viewBox="0 0 480 192" aria-hidden="true">
        <defs>
          <linearGradient id="plan-sea" x2="0" y2="1">
            <stop stopColor="#15808c" />
            <stop offset="1" stopColor="#07414c" />
          </linearGradient>
          <linearGradient id="plan-warm" x2="0" y2="1">
            <stop stopColor="#6b4a22" />
            <stop offset="1" stopColor="#35230f" />
          </linearGradient>
          <linearGradient id="plan-beam">
            <stop stopColor="#fff1c4" stopOpacity="0.75" />
            <stop offset="1" stopColor="#fff1c4" stopOpacity="0" />
          </linearGradient>
          <clipPath id="plan-chamber">
            <rect x="146" y="30" width="186" height="120" />
          </clipPath>
          <clipPath id="plan-station">
            <rect x="338" y="30" width="142" height="120" />
          </clipPath>
        </defs>
        <rect width="480" height="192" fill="#052c35" />
        <rect width="146" height="192" fill="url(#plan-sea)" />
        <rect x="140" y="24" width="340" height="132" fill="#143f45" />
        <rect className="plan-glow" x="146" y="30" width="186" height="120" />
        <rect x="338" y="30" width="142" height="120" fill="url(#plan-warm)" />
        <path d="M352 150v-38h44v38M360 112v-10h28v10M420 150V70h40v80M420 92h40M420 116h40" fill="none" stroke="#b58a4c" strokeWidth="3" />
        <circle cx="390" cy="52" r="7" fill="#ffd08a" />
        <g clipPath="url(#plan-chamber)">
          <rect className="plan-water" x="146" y="30" width="186" height="120" fill="url(#plan-sea)" />
        </g>
        <g clipPath="url(#plan-station)">
          <rect className="plan-flood" x="338" y="30" width="142" height="120" fill="url(#plan-sea)" />
        </g>
        {bubbles.map((x, index) => (
          <circle key={x} className="plan-bubble" cx={x} cy="176" r={3 + (index % 3)} style={{ animationDelay: `${index * -0.9}s` }} />
        ))}
        <g className="plan-lamp">
          <path d="M232 30h14v8h-14z" fill="#b58a4c" />
          <circle cx="239" cy="43" r="8" />
        </g>
        <circle className="plan-siren" cx="166" cy="44" r="8" />
        <g transform="translate(304 58)">
          <circle r="18" fill="#eadfc4" stroke="#b58a4c" strokeWidth="4" />
          <path className="plan-needle" d="M0 0V-12" stroke="#7a2f1c" strokeWidth="3" strokeLinecap="round" />
        </g>
        <g className="plan-sub">
          <path className="plan-beam" d="M38 -4L108 -28V28L38 6Z" fill="url(#plan-beam)" />
          <rect x="-34" y="-19" width="72" height="40" rx="20" fill="#e5ab35" />
          <path d="M-20 -19h34l-6 -10h-20zM-34 -4h-12v16h12z" fill="#b87a1c" />
          <circle cx="16" cy="0" r="12" fill="#bfeef0" stroke="#7c5318" strokeWidth="4" />
          <circle cx="-14" cy="2" r="6" fill="#bfeef0" stroke="#7c5318" strokeWidth="3" />
        </g>
        <rect className="plan-hatch" x="138" y="28" width="10" height="124" rx="3" />
        <rect className="plan-door" x="330" y="28" width="10" height="124" rx="3" />
        <path d="M130 24h350M130 156h350" stroke="#b58a4c" strokeWidth="6" />
        <path d="M220 158v14h-84" fill="none" stroke="#7c8f86" strokeWidth="8" />
        <g transform="translate(220 172)">
          <circle r="16" fill="#1d4a50" stroke="#b58a4c" strokeWidth="3" />
          <path className="plan-fan" d="M0 0C4 -6 4 -11 0 -13C-4 -11 -4 -6 0 0ZM0 0C7 0 11 3 11 7C7 9 2 6 0 0ZM0 0C-7 0 -11 3 -11 7C-7 9 -2 6 0 0Z" fill="#eadfc4" />
        </g>
        <g className="plan-names">
          <text x="66" y="18">{say(names.sea)}</text>
          <text x="239" y="18">{say(names.chamber)}</text>
          <text x="409" y="18">{say(names.station)}</text>
        </g>
      </svg>
      <div className="plan-log" role="status" aria-label={ui("terminal")}>
        {lines.map((line, index) => (
          <p key={`${turn}-${index}`}>{line || "\u00a0"}</p>
        ))}
        {failed && <p className="plan-note">{ui("deviceFailed")}</p>}
        {!failed && now.note && (
          <p key={lines.length} className="plan-note">
            {say(now.note)}
          </p>
        )}
        {!failed && lines.length === 0 && <p className="plan-wait">{say(names.ready)}</p>}
      </div>
    </div>
  );
}
