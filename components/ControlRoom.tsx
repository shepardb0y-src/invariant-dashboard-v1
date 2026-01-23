"use client";

import React from "react";
import type {
  ControlRoomState,
  Energy,
  Load,
  Environment,
} from "@/lib/storage";

const energies: Energy[] = ["Low", "Medium", "High"];
const loads: Load[] = ["Light", "Normal", "Heavy"];
const environments: Environment[] = ["Home", "Work", "Public", "Online"];

function Pill<T extends string>({
  value,
  active,
  onClick,
}: {
  value: T;
  active: boolean;
  onClick: (v: T) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onClick(value)}
      className={[
        "rounded-full px-4 py-2 text-sm font-semibold",
        "border border-white/10 active:scale-[0.99]",
        active ? "bg-white/10 text-white" : "bg-white/5 text-white/70",
      ].join(" ")}
    >
      {value}
    </button>
  );
}

export default function ControlRoom({
  state,
  onChange,
  onReset,
}: {
  state: ControlRoomState;
  onChange: (next: ControlRoomState) => void;
  onReset: () => void;
}) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Control Room</h2>
        <button
          type="button"
          onClick={onReset}
          className="text-sm text-white/60 underline underline-offset-4"
        >
          reset
        </button>
      </div>

      <div className="mt-4 space-y-5">
        <div>
          <div className="mb-2 text-sm font-semibold text-white/80">Energy</div>
          <div className="flex flex-wrap gap-2">
            {energies.map((e) => (
              <Pill
                key={e}
                value={e}
                active={state.energy === e}
                onClick={(v) => onChange({ ...state, energy: v })}
              />
            ))}
          </div>
        </div>

        <div>
          <div className="mb-2 text-sm font-semibold text-white/80">Load</div>
          <div className="flex flex-wrap gap-2">
            {loads.map((l) => (
              <Pill
                key={l}
                value={l}
                active={state.load === l}
                onClick={(v) => onChange({ ...state, load: v })}
              />
            ))}
          </div>
        </div>

        <div>
          <div className="mb-2 text-sm font-semibold text-white/80">
            Environment
          </div>
          <div className="flex flex-wrap gap-2">
            {environments.map((env) => (
              <Pill
                key={env}
                value={env}
                active={state.environment === env}
                onClick={(v) =>
                  onChange({ ...state, environment: v })
                }
              />
            ))}
          </div>
        </div>

        <div>
          <div className="mb-2 text-sm font-semibold text-white/80">Anchor</div>
          <input
            value={state.anchor}
            onChange={(e) =>
              onChange({ ...state, anchor: e.target.value })
            }
            placeholder='e.g. "calm + structural"'
            className="w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm text-white placeholder:text-white/40 outline-none focus:border-white/20"
          />
          <div className="mt-1 text-xs text-white/50">
            One sentence. No story. Just direction.
          </div>
        </div>
      </div>
    </section>
  );
}
