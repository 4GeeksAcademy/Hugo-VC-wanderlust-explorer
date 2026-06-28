import { Suspense } from "react";
import { ExperiencesExplorer } from "@/components/ExperiencesExplorer";

export default function ExperiencesPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-slate-600">
          Cargando explorador...
        </div>
      }
    >
      <ExperiencesExplorer />
    </Suspense>
  );
}
