import type { GateResult } from "@/lib/pressureGate";

export type CodingAction =
  | "Deep Work Block (45–90m)"
  | "Shallow Maintenance (≤30m)"
  | "Planning / Reading Only"
  | "No Coding (Recovery)";

export type CodingPlan = {
  action: CodingAction;
  steps: string[];
};

export function codingExecutor(gate: GateResult): CodingPlan {
  switch (gate.mode) {
    case "GREEN":
      return {
        action: "Deep Work Block (45–90m)",
        steps: [
          "Implement one feature",
          "Write zero notes while coding",
        ],
      };

    case "YELLOW":
      return {
        action: "Shallow Maintenance (≤30m)",
        steps: [
          "Refactor or cleanup only",
          "No new architecture decisions",
        ],
      };

    case "RED":
      return {
        action: "No Coding (Recovery)",
        steps: [
          "Environment cleanup",
          "Write down blockers only",
        ],
      };
  }
}