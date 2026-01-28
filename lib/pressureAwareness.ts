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
