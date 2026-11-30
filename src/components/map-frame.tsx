import { ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense, type ComponentProps } from "react";

const EcoMap = lazy(() => import("./eco-map"));
type Props = ComponentProps<typeof EcoMap>;

export function MapFrame(props: Props) {
  const fb = <div className="h-full w-full animate-pulse bg-muted" />;
  return <ClientOnly fallback={fb}><Suspense fallback={fb}><EcoMap {...props} /></Suspense></ClientOnly>;
}
