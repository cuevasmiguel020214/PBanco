/**
 * app/page.tsx
 * Página principal de la aplicación — punto de entrada del usuario.
 *
 * Responsabilidades:
 * - Mantiene el estado global "datosCliente" con useState
 * - Pasa los datos como props a <Tarjeta> (solo lectura) y <Formulario> (lectura/escritura)
 * - Define el layout de dos columnas: formulario (izquierda) + tarjeta (derecha)
 * - Incluye el fondo con grid pattern y efecto radial glow
 *
 * Flujo de datos:
 * datosCliente (state) → se pasa a <Tarjeta info={datosCliente}>
 *                       → se pasa a <Formulario datos={datosCliente} setDatos={...}>
 * Cuando el usuario escribe en el formulario, setDatos actualiza el estado,
 * y React re-renderiza la tarjeta automáticamente (binding en tiempo real).
 */
"use client"; // Directiva para habilitar hooks (useState) — componente del lado del cliente

import { useState } from "react";
import { Cliente } from "@/types/tarjeta";         // Interfaz TypeScript del cliente
import { Tarjeta } from "@/components/Tarjeta";     // Componente visual de la tarjeta de crédito
import { Formulario } from "@/components/Formulario"; // Componente del formulario de solicitud

export default function Home() {
  // Estado principal — contiene todos los datos del cliente
  // Se inicializa con valores vacíos y tipo "estandar" por defecto
  const [datosCliente, setDatosCliente] = useState<Cliente>({
    nombre: "",
    apellido: "",
    tipoTarjeta: "estandar",
    montoCredito: 500,        // Monto inicial mínimo para tarjeta estándar
    aceptaHistorial: false,
    genero: "",
    telefono: "",
    email: "",
    curp: "",
    rfc: "",
  });

  return (
    // Contenedor principal — flex-col en móvil, flex-row en desktop, gap para separación
    <div className="flex flex-col lg:flex-row lg:gap-6 min-h-screen bg-[var(--bg-deep)] font-[var(--font-inter,Inter,sans-serif)] text-white bg-grid-pattern">

      {/* Efecto de brillo radial azul decorativo (fijo, no interactivo) */}
      <div className="fixed inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 75% 50%, rgba(59,130,246,0.07) 0%, transparent 55%)' }} />

      {/* === SECCIÓN IZQUIERDA: Formulario de solicitud === */}
      <main className="lg:w-[55%] w-full p-6 md:p-12 lg:p-16 xl:p-20 relative z-10 flex items-center">
        <div className="max-w-xl mx-auto w-full">
          {/* Encabezado con barra decorativa azul */}
          <header className="mb-10 animate-fade-in">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-1 h-10 rounded-full bg-gradient-to-b from-blue-400 to-blue-600" />
              <div>
                <h1 className="text-3xl font-black tracking-tight text-white">
                  Portal Bancario
                </h1>
                <p className="text-sm text-slate-500 font-medium mt-0.5">
                  Sistemas Computacionales · Práctica T1-1
                </p>
              </div>
            </div>
          </header>

          {/* Componente de formulario — recibe datos y función para actualizarlos */}
          <Formulario
            datos={datosCliente}
            setDatos={setDatosCliente}
          />

          {/* Footer con créditos del proyecto */}
          <footer className="mt-16 pt-8 border-t border-white/[0.06]">
            <p className="text-[10px] text-slate-600 text-center uppercase tracking-[0.2em]">
              Ing. Miguel Cuevas — Octavo Semestre — 2026
            </p>
          </footer>
        </div>
      </main>

      {/* === SECCIÓN DERECHA: Vista previa de la tarjeta === */}
      <aside className="lg:w-[45%] w-full flex items-center justify-center p-8 lg:p-12 lg:sticky lg:top-0 lg:h-screen relative order-first lg:order-last">
        {/* Línea divisoria con gradiente (borde izquierdo del aside, solo en desktop) */}
        <div className="absolute left-0 top-[10%] bottom-[10%] w-px bg-gradient-to-b from-transparent via-blue-500/20 to-transparent hidden lg:block" />

        <div className="flex flex-col items-center gap-10 w-full max-w-md relative z-10">

          {/* Branding del banco — título y slogan */}
          <div className="text-center animate-fade-in">
            <h2 className="text-2xl font-bold tracking-tight text-white/90">
              Banco <span className="text-blue-400">X</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1 tracking-[0.2em] uppercase">
              Tu futuro financiero comienza aquí
            </p>
          </div>

          {/* Componente de tarjeta — recibe datos del cliente como prop de lectura */}
          <Tarjeta info={datosCliente} />

          {/* Indicador de "Vista previa en tiempo real" con punto verde animado */}
          <div className="text-center animate-fade-in animate-delay-3">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.06]">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <p className="text-[11px] font-medium text-slate-400 tracking-widest uppercase">
                Vista previa en tiempo real
              </p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}