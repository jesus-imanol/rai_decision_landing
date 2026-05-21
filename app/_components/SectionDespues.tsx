import { Check } from "lucide-react";
import { Card } from "./ui/Card";

type DespuesCard = {
  title: string;
  desc: string;
};

const despuesCards: DespuesCard[] = [
  {
    title: "Una sola fuente",
    desc: "El sistema lee los reportes XLSX o CSV de tu ERP y permite añadir tus facturas tal como las tienes. Sin migración, sin pedirle nada nuevo al equipo. La capa de ingesta reconcilia automáticamente contra el estado de la semana anterior.",
  },
  {
    title: "Score explicable por 5 bloques",
    desc: "Cada recomendación se descompone en Criticidad Operativa, Urgencia Financiera, Calidad Documental, Riesgo/Excepción y Ajuste por Presupuesto. Ningún número es una caja negra.",
  },
  {
    title: "Humano siempre al frente",
    desc: "Aprobar, ajustar monto, cambiar prioridad, marcar excepción o pedir documentación. El sistema sugiere; tú decides. Cada acción queda registrada.",
  },
  {
    title: "Memoria entre semanas",
    desc: "Cada miércoles ves qué cambió desde el ciclo anterior: facturas nuevas, montos modificados, buckets que avanzaron, pagos completados. La operación deja de ser amnésica.",
  },
];

export function SectionDespues() {
  return (
    <section className="py-24 md:py-32 bg-bg-soft">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="max-w-2xl">
          <div className="eyebrow mb-4">EL DESPUÉS</div>
          <h2 className="h-section text-[clamp(2rem,3vw+1rem,3.5rem)]">
            Una sola lectura,{" "}
            <span className="text-ink-soft">clara y justificable.</span>
          </h2>
        </div>

        <figure className="quote-bar pl-6 md:pl-8 mt-12 max-w-4xl">
          <blockquote className="text-[1.5rem] md:text-[1.875rem] leading-snug font-medium tracking-tight text-ink">
            «Antes revisábamos proveedor por proveedor. Ahora llegamos a la
            sesión semanal con una primera lectura clara, ordenada y
            justificable.»
          </blockquote>
          <figcaption className="mt-4 text-sm font-semibold text-ink-muted">
            — Criterio rector del proyecto
          </figcaption>
        </figure>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 mt-14">
          {despuesCards.map(({ title, desc }) => (
            <Card key={title}>
              <div className="flex items-start gap-4">
                <span className="check-chip shrink-0" aria-hidden="true">
                  <Check size={16} />
                </span>
                <div>
                  <h3 className="text-[1.25rem] font-bold tracking-tight text-ink">
                    {title}
                  </h3>
                  <p className="mt-2 body-lg">{desc}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
