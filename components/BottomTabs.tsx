"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/control-room", label: "Control" },
  { href: "/pressure", label: "Pressure" },
  { href: "/library", label: "Library" },
  { href: "/reflect", label: "Reflect" },
];

export default function BottomTabs() {
  const pathname = usePathname();

  return (
    <nav
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        borderTop: "1px solid rgba(255,255,255,0.12)",
        background: "rgba(0,0,0,0.9)",
        backdropFilter: "blur(8px)",
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        padding: "10px 8px",
        zIndex: 50,
      }}
    >
      {tabs.map((t) => {
        const active = pathname === t.href;
        return (
          <Link
            key={t.href}
            href={t.href}
            style={{
              textAlign: "center",
              padding: "10px 6px",
              borderRadius: 12,
              fontWeight: 700,
              fontSize: 13,
              color: active ? "#2dd4bf" : "rgba(255,255,255,0.75)",
            }}
          >
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}
