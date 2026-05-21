import { ArrowRight } from "lucide-react";
import { LOGIN_URL } from "@/lib/constants";

export function SectionCierre() {
  return (
    <section className="py-24 md:py-32 bg-bg">
      <div className="max-w-3xl mx-auto px-6 md:px-8">
        <div
          className="rounded-[1.25rem] border text-center bg-bg-soft border-border"
          style={{ padding: "4rem 2rem" }}
        >
          <h2 className="h-section text-[clamp(1.875rem,2.5vw+1rem,2.75rem)] text-ink">
            Tu próximo miércoles puede verse diferente.
          </h2>
          <p className="body-lg mt-5 max-w-xl mx-auto">
            Entra al sistema, revisa el ciclo abierto y deja que el prereporte
            semanal haga el primer recorrido por ti.
          </p>
          <div className="mt-9 flex justify-center">
            <a
              href={LOGIN_URL}
              className="btn-primary text-[1rem]"
              style={{ padding: "1rem 1.75rem" }}
            >
              Iniciar sesión <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <p className="mt-5 text-[0.8125rem] text-ink-muted">
            Acceso solo para usuarios autorizados de la fase de validación.
          </p>
        </div>
      </div>
    </section>
  );
}
