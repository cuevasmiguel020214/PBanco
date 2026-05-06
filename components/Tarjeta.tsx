/**
 * components/Tarjeta.tsx
 * Componente visual de la tarjeta de crédito.
 *
 * Propósito:
 * - Renderiza una representación visual realista de una tarjeta de crédito
 * - Se actualiza en tiempo real cuando el usuario modifica el formulario
 * - Cambia de apariencia según el tipo de tarjeta (Estándar/Gold/Platino)
 *
 * Props recibidas:
 * - info: Cliente — objeto con todos los datos del cliente (solo lectura)
 *
 * Relación con otros archivos:
 * - Importa la interfaz Cliente y rangosCredito desde types/tarjeta.ts
 * - Es renderizado por page.tsx con los datos del estado global
 * - Los estilos de animación (shimmer, float, chip) están en globals.css
 */
"use client";
import React, { useState } from 'react';
import { Cliente, rangosCredito } from '../types/tarjeta';

// Interfaz de las props que recibe este componente
interface TarjetaProps {
  info: Cliente;  // Datos del cliente (nombre, tipo, monto, etc.)
}

// Opciones de color para la sección de personalización visual (solo UI)
const themeColors = [
  { id: 'default', label: 'Original', bg: 'transparent' },
  { id: 'ocean', label: 'Océano', bg: '#0ea5e9' },
  { id: 'emerald', label: 'Esmeralda', bg: '#10b981' },
  { id: 'violet', label: 'Violeta', bg: '#8b5cf6' },
  { id: 'rose', label: 'Rosa', bg: '#f43f5e' },
  { id: 'amber', label: 'Ámbar', bg: '#f59e0b' },
];

export const Tarjeta: React.FC<TarjetaProps> = ({ info }) => {
  // Estado local para el tema de color seleccionado (solo visual, no afecta lógica)
  const [selectedTheme, setSelectedTheme] = useState('default');

  // Retorna las clases de gradiente según el tipo de tarjeta
  const obtenerClaseFondo = () => {
    switch (info.tipoTarjeta) {
      case 'gold':
        return 'bg-gradient-to-br from-amber-300 via-yellow-500 to-amber-600';     // Dorado metálico
      case 'platino':
        return 'bg-gradient-to-br from-slate-200 via-gray-100 to-amber-100';       // Plateado con toque dorado
      default:
        return 'bg-gradient-to-br from-rose-500 via-red-600 to-red-800';           // Rojo elegante
    }
  };

  // Retorna la sombra CSS según el tipo (color de sombra = color de tarjeta)
  const obtenerSombra = () => {
    switch (info.tipoTarjeta) {
      case 'gold':
        return '0 20px 60px rgba(202,138,4,0.35), 0 8px 24px rgba(0,0,0,0.3)';
      case 'platino':
        return '0 20px 60px rgba(148,163,184,0.25), 0 8px 24px rgba(0,0,0,0.3)';
      default:
        return '0 20px 60px rgba(220,38,38,0.3), 0 8px 24px rgba(0,0,0,0.3)';
    }
  };

  // El texto de platino es oscuro (fondo claro), los demás son blancos
  const colorTexto = info.tipoTarjeta === 'platino' ? 'text-slate-800' : 'text-white';
  const subTexto = info.tipoTarjeta === 'platino' ? 'text-slate-500' : 'text-white/60';

  // Si el nombre es muy largo, reduce el tamaño de fuente para que quepa
  const nombreCompleto = `${info.nombre} ${info.apellido}`.trim();
  const esNombreMuyLargo = nombreCompleto.length > 20;

  // Retorna el label en inglés del tipo de tarjeta para el badge
  const tipoLabel = () => {
    switch (info.tipoTarjeta) {
      case 'gold': return 'GOLD';
      case 'platino': return 'PLATINUM';
      default: return 'STANDARD';
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 w-full animate-fade-in animate-delay-1">

      {/* Contenedor con perspectiva 3D — al hacer hover la tarjeta rota */}
      <div className="card-perspective w-full flex justify-center">
        <div
          className={`credit-card relative w-[380px] h-[230px] rounded-[20px] p-7 ${obtenerClaseFondo()} ${colorTexto} overflow-hidden flex flex-col justify-between`}
          style={{ boxShadow: obtenerSombra() }}
        >

          {/* Overlay glossy — da profundidad visual a la tarjeta */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/10 pointer-events-none rounded-[20px]" />

          {/* Círculos decorativos de fondo */}
          <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/[0.07] pointer-events-none" />
          <div className="absolute -bottom-20 -left-12 w-40 h-40 rounded-full bg-black/[0.06] pointer-events-none" />

          {/* === HEADER: Logo del banco + badge del tipo === */}
          <div className="flex justify-between items-start relative z-10">
            <div className="flex items-center gap-2.5">
              {/* Logo circular del banco */}
              <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center overflow-hidden ${info.tipoTarjeta === 'platino' ? 'border-slate-400' : 'border-white/60'}`}>
                <img
                  src="/assets/logobank.png"
                  alt="Logo del banco"
                  className="w-8 h-8 rounded-full object-cover"
                />
              </div>
              <div>
                <h2 className="font-bold tracking-widest uppercase text-sm leading-none">Banco X</h2>
                <p className={`text-[9px] ${subTexto} tracking-wider mt-0.5`}>WORLDWIDE</p>
              </div>
            </div>
            {/* Badge con el tipo de tarjeta */}
            <div className={`text-[10px] uppercase font-semibold tracking-wider px-3 py-1.5 rounded-full ${info.tipoTarjeta === 'platino'
              ? 'bg-slate-800/10 text-slate-600 border border-slate-300'
              : 'bg-white/15 text-white/90 border border-white/20'
              }`}>
              {tipoLabel()}
            </div>
          </div>

          {/* === CHIP + contactless indicator === */}
          <div className="flex items-center gap-4 relative z-10">
            {/* Chip dorado con animación metálica (clase card-chip en CSS) */}
            <div className="card-chip w-[52px] h-[38px] rounded-lg shadow-inner" />
            {/* Indicador contactless (círculo decorativo) */}
            <div className={`w-8 h-8 rounded-full border ${info.tipoTarjeta === 'platino' ? 'border-slate-300' : 'border-white/30'}`} />
          </div>

          {/* === NÚMERO DE TARJETA (enmascarado) === */}
          <div className="relative z-10">
            {/* Usa fuente monoespaciada JetBrains Mono */}
            <p className={`font-[var(--font-jetbrains,'Courier_New',monospace)] text-[17px] tracking-[0.2em] ${info.tipoTarjeta === 'platino' ? 'text-slate-700' : 'text-white/90'}`}>
              ••••  ••••  ••••  4512
            </p>
          </div>

          {/* === FOOTER: Nombre del titular + Límite de crédito === */}
          <div className="flex justify-between items-end relative z-10">
            {/* Nombre — se actualiza en tiempo real desde el formulario */}
            <div>
              <p className={`text-[9px] uppercase tracking-[0.15em] ${subTexto} mb-0.5`}>Titular</p>
              {/* Si el nombre excede 20 caracteres, reduce el tamaño */}
              <h3 className={`font-bold uppercase leading-tight break-words tracking-wider ${esNombreMuyLargo ? 'text-sm' : 'text-base'}`}>
                {nombreCompleto || "NOMBRE DEL TITULAR"}
              </h3>
            </div>
            {/* Monto del límite — muestra "SIN LIMITE" para Platino */}
            <div className="text-right">
              <p className={`text-[9px] uppercase ${subTexto} tracking-wider`}>Límite</p>
              <p className="text-lg font-black leading-tight">
                {info.tipoTarjeta === 'platino'
                  ? rangosCredito.platino.texto
                  : `$${info.montoCredito.toLocaleString()}`}
              </p>
            </div>
          </div>

          {/* Efecto de brillo diagonal */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rotate-45 translate-x-20 -translate-y-20 pointer-events-none" />
        </div>
      </div>

      {/* === SECCIÓN DE PERSONALIZACIÓN DE COLOR (solo visual) === */}
      {/* Los swatches son interactivos visualmente pero no alteran la lógica de la tarjeta */}
      <div className="w-full max-w-[380px] animate-fade-in animate-delay-4">
        <div className="glass-card p-5">
          <p className="text-[11px] font-semibold text-slate-400 tracking-widest uppercase mb-4">
            Personalizar tema
          </p>
          <div className="flex items-center gap-3 justify-center">
            {/* Renderiza un swatch circular por cada color del array themeColors */}
            {themeColors.map((theme) => (
              <button
                key={theme.id}
                onClick={() => setSelectedTheme(theme.id)}
                title={theme.label}
                className={`color-swatch ${selectedTheme === theme.id ? 'active' : ''}`}
                style={{
                  background: theme.bg === 'transparent'
                    ? 'linear-gradient(135deg, #ef4444, #f59e0b, #3b82f6)'
                    : theme.bg,
                  color: theme.bg === 'transparent' ? '#fff' : theme.bg
                }}
              />
            ))}
          </div>
          {/* Muestra el nombre del tema seleccionado */}
          <p className="text-[10px] text-slate-600 text-center mt-3">
            {themeColors.find(t => t.id === selectedTheme)?.label || 'Original'}
          </p>
        </div>
      </div>
    </div>
  );
}