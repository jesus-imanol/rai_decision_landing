import type { ReactNode } from "react";

type PillProps = {
  children: ReactNode;
  withDot?: boolean;
};

export function Pill({ children, withDot = true }: PillProps) {
  return (
    <span className="pill-plain">
      {withDot && <span className="dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
