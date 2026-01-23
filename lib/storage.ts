// lib/storage.ts
export type Energy = "Low" | "Medium" | "High";
export type Load = "Light" | "Normal" | "Heavy";
export type Environment = "Home" | "Work" | "Public" | "Online";

export type ControlRoomState = {
  energy: Energy;
  load: Load;
  environment: Environment;
  anchor: string;
};

const KEY = "idp.controlRoom.v1";

export const defaultState: ControlRoomState = {
  energy: "Medium",
  load: "Normal",
  environment: "Home",
  anchor: "",
};

export function loadControlRoomState(): ControlRoomState {
  if (typeof window === "undefined") return defaultState;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<ControlRoomState>;
    return { ...defaultState, ...parsed };
  } catch {
    return defaultState;
  }
}

export function saveControlRoomState(state: ControlRoomState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // ignore (private mode/quota)
  }
}

export function resetControlRoomState() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}
