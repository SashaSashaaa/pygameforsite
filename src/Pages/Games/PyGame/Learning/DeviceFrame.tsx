import type { ComponentType, ReactNode } from "react";
import { createContext, useCallback, useContext, useState } from "react";
import type { DeviceState } from "../types";

type Show = (next: Partial<Omit<DeviceState, "turn">>) => void;

const DeviceContext = createContext<Show | null>(null);

export function useDevice() {
  return useContext(DeviceContext);
}

type Props = { Device?: ComponentType<DeviceState>; asleep?: boolean; children: ReactNode };

export default function DeviceFrame({ Device, asleep = false, children }: Props) {
  const [state, setState] = useState<DeviceState>({ power: asleep ? 0 : 1, lines: [], failed: false, turn: 0 });
  const show = useCallback<Show>((next) => {
    setState((current) => ({ ...current, ...next, turn: next.lines ? current.turn + 1 : current.turn }));
  }, []);

  if (!Device) return children;
  return (
    <DeviceContext value={show}>
      <Device {...state} />
      {children}
    </DeviceContext>
  );
}
