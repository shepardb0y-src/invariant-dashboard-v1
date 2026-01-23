import type { ControlRoomState } from "@/lib/storage";

export type GateResult = {
  mode: "GREEN" | "YELLOW" | "RED";
  message: string;
  allowedActions: string[];
};

export function pressureGate(state: ControlRoomState): GateResult {
  const { energy, load } = state;

  // RED: low energy + heavy load
  if (energy === "Low" && load === "Heavy") {
    return {
      mode: "RED",
      message: "System overloaded. Recovery or maintenance only.",
      allowedActions: [
        "Sleep / nap",
        "Light mobility",
        "Environment cleanup",
        "No decisions",
      ],
    };
  }

  // YELLOW: mismatch states
  if (
    (energy === "Low" && load === "Normal") ||
    (energy === "Medium" && load === "Heavy")
  ) {
    return {
      mode: "YELLOW",
      message: "Proceed with caution. Reduce scope.",
      allowedActions: [
        "Low-intensity workout",
        "Shallow coding",
        "Planning only",
      ],
    };
  }

  // GREEN: everything else
  return {
    mode: "GREEN",
    message: "System stable. Execute.",
    allowedActions: [
      "Hard training",
      "Deep coding",
      "Strategic decisions",
    ],
  };
}
