import { ArrowRight } from "lucide-react";
import { Card } from "./ui/Card";
import { ScoreWheel } from "./ScoreWheel";

type Step = { n: string; title: string; desc: string };

const steps: Step[] = [
  {
    n: "01",
    title: "Recepción del reporte",
    desc: "Sube el aging report semanal (XLSX o CSV). El sistema infiere el formato, valida campos y muestra una preview antes de tocar nada.",
  },
  {
    n: "02",
    title: "Clasificación de proveedores",
    desc: "El router asigna cada factura a una de tres rutas: priorizable, requiere revisión documental o excepción manual.",
  },
  {
    n: "03",
    title: "Cálculo del score",
    desc: "Para las priorizables, la red neuronal genera un score por cinco bloques visibles. Mismo input, mismo output. Reproducible.",
  },
  {
    n: "04",
    title: "Prereporte semanal",
    desc: "El miércoles a las 09:00 el ciclo se crea automáticamente. Recibes una lista priorizada con razón explicable por cada recomendación.",
  },
  {
    n: "05",
    title: "Validación humana",
    desc: "Apruebas, ajustas o rechazas. Cualquier divergencia frente al sistema queda registrada con contexto completo para auditoría.",
  },
];

const scoreBlocks = [
  "Criticidad Operativa",
  "Urgencia Financiera",
  "Calidad Documental",
  "Riesgo / Excepción",
  "Ajuste por Presupuesto",
];

function FlowNode({ n, title, desc }: Step) {
  return (
    <Card
      className="mx-auto"
      style={{ maxWidth: "640px", padding: "1.5rem 1.75rem" }}
    >
      <div className="flex items-start gap-5">
        <span
          className="font-extrabold tracking-tight shrink-0 text-accent"
          style={{ fontSize: "2.25rem", lineHeight: 1 }}
        >
          {n}
        </span>
        <div className="flex-1 min-w-0">
          <h3 className="text-[1.0625rem] font-bold tracking-tight text-ink">
            {title}
          </h3>
          <p className="mt-1.5 text-[0.9375rem] leading-[1.55] text-ink-soft">
            {desc}
          </p>
        </div>
      </div>
    </Card>
  );
}

function Trunk({
  accent = false,
  height = "2rem",
}: {
  accent?: boolean;
  height?: string;
}) {
  return (
    <div className="flex justify-center" style={{ height }} aria-hidden="true">
      <div
        style={{
          width: 0,
          height: "100%",
          borderLeft: `1.5px ${accent ? "solid" : "dashed"} ${
            accent ? "var(--accent)" : "var(--border-strong)"
          }`,
        }}
      />
    </div>
  );
}

function RouteChip({
  label,
  active = false,
}: {
  label: string;
  active?: boolean;
}) {
  return (
    <div className="flex justify-center">
      <div
        className="inline-flex items-center gap-2 rounded-[10px] border w-full justify-center"
        style={{
          padding: "0.65rem 0.9rem",
          borderColor: active ? "var(--accent)" : "var(--border)",
          background: active ? "var(--accent-soft)" : "#FFFFFF",
          color: active ? "var(--accent-deep)" : "var(--ink-soft)",
          boxShadow: active ? "0 0 0 4px rgba(37,99,235,0.08)" : "none",
        }}
      >
        {active ? (
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: 99,
              background: "var(--accent)",
            }}
            aria-hidden="true"
          />
        ) : (
          <span
            style={{
              width: 8,
              height: 8,
              transform: "rotate(45deg)",
              background: "var(--bg-soft)",
              border: "1px solid var(--border-strong)",
            }}
            aria-hidden="true"
          />
        )}
        <span className="text-[0.875rem] font-semibold">{label}</span>
        {active && (
          <ArrowRight size={14} color="var(--accent-deep)" aria-hidden="true" />
        )}
      </div>
    </div>
  );
}

function ForkSplit() {
  const leg = (which: "l" | "c" | "r") => {
    const isCenter = which === "c";
    return (
      <div className="relative">
        {which === "l" && (
          <div
            className="absolute top-0 left-1/2 right-0"
            style={{
              height: 0,
              borderTop: "1.5px dashed var(--border-strong)",
            }}
          />
        )}
        {which === "r" && (
          <div
            className="absolute top-0 left-0 right-1/2"
            style={{
              height: 0,
              borderTop: "1.5px dashed var(--border-strong)",
            }}
          />
        )}
        <div
          className="absolute top-0 left-1/2 bottom-0"
          style={{
            width: 0,
            borderLeft: `1.5px ${
              isCenter
                ? "solid var(--accent)"
                : "dashed var(--border-strong)"
            }`,
          }}
        />
      </div>
    );
  };
  return (
    <div className="mx-auto" style={{ maxWidth: "720px" }} aria-hidden="true">
      <div className="grid grid-cols-3" style={{ height: "2rem" }}>
        {leg("l")}
        {leg("c")}
        {leg("r")}
      </div>
    </div>
  );
}

function FlowTree() {
  return (
    <div className="mt-14">
      <div className="hidden md:block">
        <FlowNode {...steps[0]} />
        <Trunk />
        <FlowNode {...steps[1]} />
        <ForkSplit />
        <div
          className="mx-auto grid grid-cols-3 gap-4"
          style={{ maxWidth: "720px" }}
        >
          <RouteChip label="Requiere revisión documental" />
          <RouteChip label="Priorizable" active />
          <RouteChip label="Excepción manual" />
        </div>
        <div
          className="mx-auto grid grid-cols-3"
          style={{ maxWidth: "720px" }}
        >
          <div />
          <Trunk accent height="2.5rem" />
          <div />
        </div>
        <FlowNode {...steps[2]} />
        <Trunk accent />
        <FlowNode {...steps[3]} />
        <Trunk accent />
        <FlowNode {...steps[4]} />
      </div>

      <div className="md:hidden space-y-3">
        <FlowNode {...steps[0]} />
        <Trunk height="1.25rem" />
        <FlowNode {...steps[1]} />
        <Trunk height="1.25rem" />
        <div className="space-y-2">
          <RouteChip label="Requiere revisión documental" />
          <RouteChip label="Priorizable" active />
          <RouteChip label="Excepción manual" />
        </div>
        <Trunk accent height="1.25rem" />
        <FlowNode {...steps[2]} />
        <Trunk accent height="1.25rem" />
        <FlowNode {...steps[3]} />
        <Trunk accent height="1.25rem" />
        <FlowNode {...steps[4]} />
      </div>
    </div>
  );
}

export function SectionComoFunciona() {
  return (
    <section
      id="como-funciona"
      className="relative py-24 md:py-32 bg-bg"
    >
      <div className="absolute inset-0 dot-grid pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-6 md:px-8">
        <div className="max-w-2xl">
          <div className="eyebrow mb-4">CÓMO FUNCIONA</div>
          <h2 className="h-section text-[clamp(2rem,3vw+1rem,3.5rem)]">
            Cinco pasos.{" "}
            <span className="text-ink-soft">Un ciclo semanal. Cero magia.</span>
          </h2>
          <p className="body-lg mt-5 max-w-xl">
            En el paso 02 el flujo se ramifica: solo las facturas{" "}
            <span className="text-accent-deep font-semibold">priorizables</span>{" "}
            avanzan al cálculo del score. Las otras dos rutas siguen su
            tratamiento por separado.
          </p>
        </div>

        <FlowTree />

        <div className="mt-20 md:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="eyebrow mb-4">SCORE EXPLICABLE</div>
            <h3 className="h-section text-[1.875rem] md:text-[2.25rem]">
              Cinco bloques.{" "}
              <span className="text-ink-soft">
                Cada uno visible y editable.
              </span>
            </h3>
            <p className="body-lg mt-5">
              Para las facturas priorizables, la red neuronal calcula un score
              por cinco bloques. Mismo input, mismo output. Cada bloque es
              auditable de forma independiente.
            </p>
            <ul className="mt-7 space-y-3">
              {scoreBlocks.map((b, i) => (
                <li key={b} className="flex items-baseline gap-3">
                  <span className="text-[0.72rem] font-bold tracking-[0.14em] text-accent">
                    {`0${i + 1}`}
                  </span>
                  <span className="text-[1rem] font-semibold text-ink">
                    {b}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <Card className="!p-6 md:!p-10">
              <ScoreWheel />
            </Card>
          </div>
        </div>

        <p className="mt-14 text-[0.8125rem] max-w-3xl text-ink-muted">
          El sistema no toma la decisión final de pago. Genera una recomendación
          asistida y explicable que el revisor humano aprueba, ajusta o rechaza.
        </p>
      </div>
    </section>
  );
}
