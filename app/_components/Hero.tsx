import { ArrowRight } from "lucide-react";
import { LOGIN_URL } from "@/lib/constants";
import { Button } from "./ui/Button";
import { Pill } from "./ui/Pill";
import { Wordmark } from "./Wordmark";

export function Hero() {
  return (
    <section className="hero-bg relative overflow-hidden">
      <header className="max-w-6xl mx-auto px-6 md:px-8 pt-6 md:pt-7 flex items-center justify-between">
        <Wordmark />
        <a
          href={LOGIN_URL}
          className="text-sm font-semibold text-ink hover:text-accent transition-colors"
        >
          Iniciar sesión →
        </a>
      </header>

      <div className="max-w-4xl mx-auto px-6 md:px-8 pt-16 md:pt-24 pb-24 md:pb-32 text-center">
        <div className="fade-in d1 badge mb-8">
          <span aria-hidden="true">⦿</span>
          <span>Fase de validación temprana</span>
        </div>

        <h1 className="h-display fade-in d2 text-[clamp(2.5rem,5vw+1rem,5rem)]">
          <span className="text-ink">Decidir a quién pagar primero</span>
          <br />
          <span className="text-ink-soft">
            sin perder la semana en hojas de cálculo.
          </span>
        </h1>

        <p className="body-lg fade-in d3 mt-7 max-w-2xl mx-auto text-[1.0625rem] md:text-[1.125rem]">
          Consolidamos Excel, ERP y correo en un solo lugar. La red neuronal
          prioriza con criterios visibles y editables — y tú conservas la
          decisión final.
        </p>

        <div className="fade-in d4 mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button href={LOGIN_URL}>
            Iniciar sesión <ArrowRight size={16} aria-hidden="true" />
          </Button>
          <Button href="#como-funciona" variant="secondary">
            Ver cómo funciona
          </Button>
        </div>

        <div className="fade-in d4 mt-10 flex flex-wrap items-center justify-center gap-2.5">
          <Pill>Lógica visible, no caja negra</Pill>
          <Pill>Humano en la decisión final</Pill>
          <Pill>Trazabilidad del 100% de decisiones</Pill>
        </div>
      </div>

      <div
        className="absolute inset-x-0 bottom-0 h-24 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0) 0%, #FFFFFF 100%)",
        }}
      />
    </section>
  );
}
