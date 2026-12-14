
import type { ReactNode } from "react";

export const instant = false;

export default function VehiclesLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
