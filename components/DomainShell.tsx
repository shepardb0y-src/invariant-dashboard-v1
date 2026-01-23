"use client";
import { pressureGate } from "@/lib/pressureGate";

import React from "react";
import type { ControlRoomState } from "@/lib/storage";

type Domain = "Workout" | "Cannabis" | "Coding";
const domains: Domain[] = ["Workout", "Cannabis", "Coding"];

export default function DomainShell({ state }: { state: ControlRoomState }) {
  const [active, setActive] = React.useState<Domain>("Workout");
  const gate = pressureGate(state);

  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <h2 className="text-lg font-semibold">Domains</h2>


      <div className="mt-4 rounded-lg border p-3">
  <div className="text-sm font-semibold">
    Pressure Gate: {gate.mode}
  </div>

  <div className="text-sm text-gray-600 mt-1">
    {gate.message}
  </div>

  <ul className="text-sm mt-2 list-disc list-inside">
    {gate.allowedActions.map((a) => (
      <li key={a}>{a}</li>
    ))}
  </ul>
</div>

      <div className="mt-3 flex flex-wrap gap-2">
        {domains.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setActive(d)}
            className={[
              "rounded-full px-4 py-2 text-sm font-semibold",
              "border border-white/10 active:scale-[0.99]",
              active === d
                ? "bg-white/10 text-white"
                : "bg-white/5 text-white/70",
            ].join(" ")}
          >
            {d}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-2xl border border-white/10 bg-black/30 p-4">
        <div className="text-sm font-semibold text-white/80">
          {active} IDP (Shell)
        </div>

        <div className="mt-2 text-sm text-white/60">
          Reading Control Room:
        </div>

        <ul className="mt-2 space-y-1 text-sm text-white/80">
          <li>
            <span className="font-semibold">Energy:</span> {state.energy}
          </li>
          <li>
            <span className="font-semibold">Load:</span> {state.load}
          </li>
          <li>
            <span className="font-semibold">Environment:</span>{" "}
            {state.environment}
          </li>
          <li>
            <span className="font-semibold">Anchor:</span>{" "}
            {state.anchor || "(none)"}
          </li>
        </ul>

        <div className="mt-3 text-xs text-white/50">
          Day 3: each domain maps this state → rules → next action.
        </div>
      </div>
    </section>
  );
}
