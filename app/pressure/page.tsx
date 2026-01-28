// app/pressure/page.tsx

type PressureMode = "GREEN" | "YELLOW" | "RED";

const POWER_AWARENESS = {
  commonTypes: [
    {
      title: "Visibility & Perception",
      desc:
        "Power shifts toward how things appear, not how they are. Risk: overexposure, early signaling, reputation errors.",
    },
    {
      title: "Control & Dependency",
      desc:
        "Power concentrates around leverage and reliance. Risk: coercion, manipulation, loss of autonomy.",
    },
    {
      title: "Timing & Restraint",
      desc:
        "Power favors patience and selective action. Risk: premature moves driven by urgency.",
    },
  ],
  byPressure: {
    GREEN: {
      title: "GREEN — Low Pressure",
      bullets: [
        "Visibility feels safe but can dilute leverage.",
        "Patience is cheap; observation is high-value.",
      ],
      risk: "Acting before conditions converge.",
    },
    YELLOW: {
      title: "YELLOW — Moderate Pressure",
      bullets: [
        "Control and perception pressures increase.",
        "Urgency begins to distort judgment.",
      ],
      risk: "Over-committing to regain certainty.",
    },
    RED: {
      title: "RED — High Pressure",
      bullets: [
        "Control impulses dominate; time horizons collapse.",
        "Visibility becomes dangerous.",
      ],
      risk: "Irreversible actions under fear.",
    },
  },
  counterMeasures: [
    "Always say less than necessary",
    "Do not commit prematurely",
    "Use absence to preserve leverage",
    "Avoid emotional contagion",
    "Plan beyond the immediate moment",
    "Know who you are dealing with",
    "Keep your hands clean (avoid irreversible harm)",
    "Make strain invisible",
    "Avoid isolation as a defensive reflex",
    "Remember: urgency distorts perception",
  ],
} as const;

export default function Pressure() {
  // TEMP: hardcode until you wire gate.mode from Control Room state
  const mode: PressureMode = "YELLOW";

  return (
    <main className="min-h-screen p-4 pb-24">
      <h1 className="text-2xl font-bold">Pressure</h1>
      <p className="text-white/70 mt-1">
        Reference-only. Decisions remain governed by the Pressure Gate.
      </p>

      <PressureAwareness mode={mode} />
    </main>
  );
}

function PressureAwareness({ mode }: { mode: PressureMode }) {
  const state = POWER_AWARENESS.byPressure[mode];

  return (
    <details className="mt-4 rounded-lg border p-3">
      <summary className="cursor-pointer text-sm font-semibold">
        Pressure Awareness · Power Dynamics (Reference Only)
      </summary>

      <p className="mt-2 text-xs text-gray-600">
        This section describes power dynamics that commonly activate under
        pressure. It does not recommend actions. Decisions remain governed by
        the Gate.
      </p>

      <div className="mt-3">
        <div className="text-sm font-medium">Common Law Types Activated</div>
        <ul className="mt-2 space-y-1 text-sm">
          {POWER_AWARENESS.commonTypes.map((t) => (
            <li key={t.title}>
              <span className="font-semibold">{t.title}:</span> {t.desc}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4">
        <div className="text-sm font-medium">{state.title}</div>
        <ul className="mt-2 list-disc list-inside text-sm">
          {state.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <div className="mt-1 text-sm">
          <span className="font-semibold">Primary risk:</span> {state.risk}
        </div>
      </div>

      <div className="mt-4">
        <div className="text-sm font-medium">
          Power Counter-Measures (48 Laws · Defensive Lens)
        </div>
        <p className="mt-1 text-xs text-gray-600">
          Damage-reduction principles only. Not tactics.
        </p>
        <ul className="mt-2 list-disc list-inside text-sm">
          {POWER_AWARENESS.counterMeasures.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>

      <p className="mt-3 text-xs text-gray-600">
        Awareness does not grant permission to act. All action remains
        constrained by the Pressure Gate.
      </p>
    </details>
  );
}
