import type { ReactNode } from "react";

/** Route-change fade: fast, opacity-first, CSS-only (без framer-motion в бандле маршрута) */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="route-fade">{children}</div>;
}
