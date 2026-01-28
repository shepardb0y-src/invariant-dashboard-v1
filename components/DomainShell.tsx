// components/DomainShell.tsx
"use client";

import React from "react";
import type { ControlRoomState } from "@/lib/storage";
import { pressureGate } from "@/lib/pressureGate";
import { codingExecutor } from "@/lib/executors/codingExecutor"; // Option A version that returns { action, steps }
import { loadLogs, saveLog } from "@/lib/logs";


type Domain = "Workout" | "Cannabis" | "Coding";
const domains: Domain[] = ["Workout", "Cannabis", "Coding"];


function msToMMSS(ms: number) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const mm = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const ss = String(totalSeconds % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

function durationForGate(mode: "GREEN" | "YELLOW" | "RED") {
  if (mode === "GREEN") return 60 * 60 * 1000; // 60m
  if (mode === "YELLOW") return 25 * 60 * 1000; // 25m
  return null; // RED = no execution
}

function CodingExecutionPanel({
  gate,
}: {
  gate: { mode: "GREEN" | "YELLOW" | "RED" };
}) {
  const durationMs = durationForGate(gate.mode);

  const [armed, setArmed] = React.useState(false); // friction
  const [started, setStarted] = React.useState(false); // running
  const [done, setDone] = React.useState(false); // ended
  const [remainingMs, setRemainingMs] = React.useState<number | null>(null);

  // Tick down once per second
  React.useEffect(() => {
    if (!started || done || remainingMs === null) return;

    const id = window.setInterval(() => {
      setRemainingMs((prev) => {
        if (prev === null) return prev;
        const next = prev - 1000;

        if (next <= 0) {
          setDone(true);
          setStarted(false);
          return 0;
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(id);
  }, [started, done, remainingMs]);

  // If gate becomes RED mid-session, hard stop (law > session)
  React.useEffect(() => {
    if (gate.mode !== "RED") return;
    setArmed(false);
    setStarted(false);
    setDone(false);
    setRemainingMs(null);
  }, [gate.mode]);

  if (gate.mode === "RED") {
    return (
      <div className="mt-3 rounded-lg border p-3">
        <div className="text-sm font-medium">Execution</div>
        <div className="text-sm text-gray-600 mt-1">
          Execution not permitted. Recovery only.
        </div>
      </div>
    );
  }

  return (
    <div className="mt-3 rounded-lg border p-3">
      <div className="text-sm font-medium">Execution</div>

      {!armed && !done && (
        <button
          type="button"
          className="mt-2 px-3 py-2 rounded-lg border"
          onClick={() => setArmed(true)}
        >
          Begin allowed action
        </button>
      )}

      {armed && !started && !done && (
        <button
          type="button"
          className="mt-2 px-3 py-2 rounded-lg border"
          onClick={() => {
            setStarted(true);
            setRemainingMs(durationMs); // durationMs is non-null here because RED returns early
          }}
        >
          Start {gate.mode === "GREEN" ? "60m" : "25m"} session
        </button>
      )}

      {started && remainingMs !== null && !done && (
        <div className="mt-2 text-sm">
          Remaining:{" "}
          <span className="font-semibold">{msToMMSS(remainingMs)}</span>
        </div>
      )}

      {done && (
        <div className="mt-2 text-sm font-semibold">
          Session complete. Stop. Stand up.
        </div>
      )}

      <div className="text-xs text-gray-500 mt-2">
        Refresh clears this session. No history is stored.
      </div>
    </div>
  );
}

export default function DomainShell({ state }: { state: ControlRoomState }) {
  const [active, setActive] = React.useState<Domain>("Workout");

  const gate = pressureGate(state);

  return (
    <section className="p-4 rounded-xl border border-gray-200 bg-white">
      <h2 className="text-lg font-semibold">Domains</h2>

      {/* Tabs */}
      <div className="mt-3 flex gap-2 flex-wrap">
        {domains.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setActive(d)}
            className={[
              "px-3 py-1 rounded-full border text-sm",
              active === d
                ? "bg-black text-white border-black"
                : "bg-white text-black border-gray-300",
            ].join(" ")}
          >
            {d}
          </button>
        ))}
      </div>

      {/* PRESSURE GATE — READ ONLY */}
      <div className="mt-4 rounded-lg border p-3">
        <div className="text-sm font-semibold">Pressure Gate: {gate.mode}</div>
        <div className="text-sm text-gray-600 mt-1">{gate.message}</div>

        <ul className="text-sm mt-2 list-disc list-inside">
          {gate.allowedActions.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </div>

      {/* Domain content */}
      <div className="mt-4 rounded-lg border border-gray-200 p-3">
        <div className="text-sm font-medium">{active} IDP</div>

        {/* CODING DOMAIN — Day 4 executor + Day 5 execution panel */}
        {active === "Coding" && (
          <div className="mt-3">
            <div className="text-sm font-medium">Coding Executor</div>

            {(() => {
              const plan = codingExecutor(gate);
              return (
                <>
                  <div className="text-sm mt-2">
                    <span className="font-semibold">Primary action:</span>{" "}
                    {plan.action}
                  </div>

                  <ul className="text-sm mt-2 list-disc list-inside">
                    {plan.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ul>

                  <CodingExecutionPanel gate={gate} />
                </>
              );
            })()}
          </div>
        )}

        {/* Placeholder shells for other domains (still Day 2/3 scope) */}
        {active !== "Coding" && (
          <div className="text-sm text-gray-600 mt-2">
            Shell only (executor later). Reading Control Room + Gate above.
          </div>
        )}
      </div>
    </section>
  );
}
