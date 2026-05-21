import { EyeOff, FileSpreadsheet, Repeat, Scale } from "lucide-react";
import type { ComponentType } from "react";
import { Card } from "./ui/Card";

type AntesCard = {
  Icon: ComponentType<{ size?: number; className?: string; color?: string }>;
  title: string;
  desc: string;
};

const antesCards: AntesCard[] = [
  {
    Icon: FileSpreadsheet,
    title: "Datos fragmentados",
    desc: "El reporte de antigüedad, las facturas en Excel, las órdenes de compra y los acuerdos con el proveedor viven en lugares distintos. Reconciliarlos toma horas.",
  },
  {
    Icon: Scale,
    title: "Criterios inconsistentes",
    desc: "Lo que esta semana fue “urgente” la próxima ya no lo es. La priorización depende del estado de ánimo y de quién pregunte más fuerte.",
  },
  {
    Icon: EyeOff,
    title: "Cero trazabilidad",
    desc: "Si alguien pregunta por qué se pagó a un proveedor antes que a otro, la respuesta es “porque sí”. No queda registro de cómo se decidió.",
  },
  {
    Icon: Repeat,
    title: "Sin memoria entre semanas",
    desc: "Cada lunes se empieza desde cero. Lo que pasó la semana anterior — montos que cambiaron, buckets que avanzaron, pagos completados — no se ve en ningún lado.",
  },
];

export function SectionAntes() {
  return (
    <section className="bg-bg py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="max-w-2xl">
          <div className="eyebrow mb-4">EL ANTES</div>
          <h2 className="h-section text-[clamp(2rem,3vw+1rem,3.5rem)]">
            Cada miércoles,{" "}
            <span className="text-ink-soft">la misma película.</span>
          </h2>
          <p className="body-lg mt-6">
            El presupuesto no alcanza para pagar todo lo vencido. La información
            está dispersa entre el ERP, el reporte de antigüedad, correos del
            proveedor y mensajes de WhatsApp. El equipo prioriza proveedor por
            proveedor, con criterios que cambian según quién esté revisando esa
            semana.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 mt-14">
          {antesCards.map(({ Icon, title, desc }) => (
            <Card key={title}>
              <Icon size={24} color="var(--ink-muted)" aria-hidden="true" />
              <h3 className="mt-5 text-[1.25rem] font-bold tracking-tight text-ink">
                {title}
              </h3>
              <p className="mt-2.5 body-lg">{desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
