"use client";

import React from "react";
import Link from "next/link";
import ControlRoom from "@/components/ControlRoom";
import DomainShell from "@/components/DomainShell";
import {
  defaultState,
  loadControlRoomState,
  saveControlRoomState,
  resetControlRoomState,
  type ControlRoomState,
} from "@/lib/storage";

export default function ControlRoomPage() {
  const [state, setState] = React.useState<ControlRoomState>(defaultState);
  const [hydrated, setHydrated] = React.useState(false);

  // Load once on mount
  React.useEffect(() => {
    setState(loadControlRoomState());
    setHydrated(true);
  }, []);

  // Save on changes (after hydration)
  React.useEffect(() => {
    if (!hydrated) return;
    saveControlRoomState(state);
  }, [state, hydrated]);

  return (
    <main className="min-h-screen p-4 pb-28">
      <header className="mb-4">
        <h1 className="text-2xl font-bold">Control Room</h1>
        <p className="mt-1 text-sm text-white/70">
          Day 4 Complete: Orientation + Persistence + Domain Shell + Pressure Gates + Obedience
        </p>
      </header>

      <div className="space-y-4">
        <ControlRoom
          state={state}
          onChange={setState}
          onReset={() => {
            resetControlRoomState();
            setState(defaultState);
          }}
        />

        <DomainShell state={state} />

        {/* Under Pressure Gate (routes to your existing /pressure) */}
        <Link
          href="/pressure"
          className="block w-full rounded-2xl bg-white/10 p-4 text-center text-base font-bold text-white border border-white/15 active:scale-[0.99]"
        >
          UNDER PRESSURE
        </Link>
        <p className="text-center text-xs text-white/50">
          Pressing this should feel like a gate, not a button.
        </p>
      </div>
    </main>
  );
}
