import type { ReactNode } from "react";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { DeviceSetup, DeviceState } from "../types";

type Shown = Omit<DeviceState, "place">;
type Show = (next: Partial<Omit<Shown, "turn" | "before">>, sameTurn?: boolean) => void;

const DeviceContext = createContext<{ show: Show; slow: boolean } | null>(null);

export function useDevice() {
  return useContext(DeviceContext);
}

type Props = { device: DeviceSetup; asleep?: boolean; children: ReactNode };

export default function DeviceFrame({ device: { View, slow = false, place }, asleep = false, children }: Props) {
  const [state, setState] = useState<Shown>({ power: asleep ? 0 : 1, lines: [], failed: false, turn: 0, jars: {}, before: {} });
  const show = useCallback<Show>((next, sameTurn = false) => {
    setState((current) => ({ ...current, ...next, before: next.jars ? current.jars : current.before, turn: next.lines && !sameTurn ? current.turn + 1 : current.turn }));
  }, []);
  const control = useMemo(() => ({ show, slow }), [show, slow]);

  if (!View) return children;
  return (
    <DeviceContext value={control}>
      <div className={slow ? "device device-slow" : "device"}>
        <View {...state} place={place} />
      </div>
      {children}
    </DeviceContext>
  );
}
