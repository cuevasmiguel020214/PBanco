/**
 * components/Formulario.tsx
 * Componente del formulario de solicitud de tarjeta de crédito.
 *
 * Propósito:
 * - Captura todos los datos del cliente mediante inputs interactivos
 * - Actualiza el estado global en tiempo real (lo que actualiza la tarjeta)
 * - Implementa validaciones visuales (teléfono de 10 dígitos)
 * - Maneja el modal de contrato legal para autorización del buró de crédito
 *
 * Props recibidas:
 * - datos: Cliente — estado actual del cliente (lectura)
 * - setDatos: función para actualizar el estado (escritura)
 *
 * Relación con otros archivos:
 * - Importa Cliente y rangosCredito desde types/tarjeta.ts
 * - Es renderizado por page.tsx
 * - Los estilos de inputs, pills, modal y botones están en globals.css
 */
"use client";
import React, { useState } from 'react';
import { Cliente, rangosCredito } from '../types/tarjeta';

// Props del componente: recibe el estado del cliente y la función para modificarlo
interface FormularioProps {
  datos: Cliente;
  setDatos: React.Dispatch<React.SetStateAction<Cliente>>;
}

export const Formulario: React.FC<FormularioProps> = ({ datos, setDatos }) => {
  // Estado local para controlar la visibilidad del modal legal
  const [showModal, setShowModal] = useState(false);

  /**
   * handleTelefono — Valida que solo se ingresen dígitos y máximo 10 caracteres.
   * Usa regex /^[0-9]*$/ para rechazar letras y caracteres especiales.
   */
  const handleTelefono = (e: React.ChangeEvent<HTMLInputElement>) => {
    const regex = /^[0-9]*$/;
    const valor = e.target.value;
    if (regex.test(valor) && valor.length <= 10) {
      setDatos({ ...datos, telefono: valor });
    }
  };

  /**
   * getGenderPillClass — Retorna la clase CSS para el pill de género.
   * Si el género está seleccionado, agrega la clase de color correspondiente:
   * - hombre → active-male (azul)
   * - mujer → active-female (rosa)
   * - otro → active-other (gris)
   */
  const getGenderPillClass = (g: string) => {
    if (datos.genero !== g) return 'gender-pill';
    if (g === 'hombre') return 'gender-pill active-male';
    if (g === 'mujer') return 'gender-pill active-female';
    return 'gender-pill active-other';
  };

  // true cuando el teléfono tiene entre 1 y 9 dígitos (incompleto)
  const esTelefonoInvalido = datos.telefono.length > 0 && datos.telefono.length < 10;

  return (
    // Contenedor glassmorphism con animación de entrada
    <div className="glass-card p-8 space-y-7 animate-fade-in animate-delay-2">

      {/* === TÍTULO DE SECCIÓN === */}
      <div className="pb-5 border-b border-white/[0.06]">
        <h2 className="text-xl font-bold text-white tracking-tight">
          Registro de Solicitud
        </h2>
        <p className="text-xs text-slate-500 mt-1">Complete sus datos para solicitar su tarjeta de crédito</p>
      </div>

      {/* === NOMBRE Y APELLIDO (grid 2 columnas) === */}
      {/* Estos valores actualizan el nombre en la tarjeta en tiempo real */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="form-label">Nombre</label>
          <input
            type="text" placeholder="Ej. Miguel" className="form-input"
            value={datos.nombre} onChange={(e) => setDatos({ ...datos, nombre: e.target.value })}
          />
        </div>
        <div>
          <label className="form-label">Apellido</label>
          <input
            type="text" placeholder="Ej. Cuevas" className="form-input"
            value={datos.apellido} onChange={(e) => setDatos({ ...datos, apellido: e.target.value })}
          />
        </div>
      </div>

      {/* === TIPO DE TARJETA + SLIDER DE MONTO === */}
      <div className="space-y-4">
        <label className="form-label">Tipo de Tarjeta</label>
        {/* Al cambiar tipo, se resetea el monto a 500 y la tarjeta cambia de color */}
        <select
          className="form-select"
          value={datos.tipoTarjeta}
          onChange={(e) => setDatos({ ...datos, tipoTarjeta: e.target.value as any, montoCredito: 500 })}
        >
          <option value="estandar">Estándar</option>
          <option value="gold">Gold</option>
          <option value="platino">Platino</option>
        </select>

        {/* Renderizado condicional: slider para Estándar/Gold, texto para Platino */}
        {datos.tipoTarjeta !== 'platino' ? (
          // Slider de rango — los min/max vienen de rangosCredito según el tipo
          <div className="p-5 rounded-2xl bg-[var(--bg-surface)]/40 border border-white/[0.04]">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Monto deseado</span>
              {/* Monto formateado con separador de miles */}
              <span className="text-2xl text-blue-400 font-black tracking-tight amount-display">
                ${datos.montoCredito.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min={rangosCredito[datos.tipoTarjeta].min}
              max={rangosCredito[datos.tipoTarjeta].max}
              step="500"
              className="premium-slider"
              value={datos.montoCredito}
              onChange={(e) => setDatos({ ...datos, montoCredito: Number(e.target.value) })}
            />
            {/* Indicadores de rango mínimo y máximo */}
            <div className="flex justify-between mt-2">
              <span className="text-[10px] text-slate-600">${rangosCredito[datos.tipoTarjeta].min.toLocaleString()}</span>
              <span className="text-[10px] text-slate-600">${rangosCredito[datos.tipoTarjeta].max.toLocaleString()}</span>
            </div>
          </div>
        ) : (
          // Mensaje especial para tarjeta Platino (sin slider)
          <div className="p-5 rounded-2xl border border-dashed border-amber-500/20 bg-amber-500/[0.03] text-center">
            <p className="text-amber-400/80 font-bold text-lg tracking-wider">✦ SIN LÍMITE ✦</p>
            <p className="text-xs text-slate-500 mt-1">Beneficio exclusivo Platinum</p>
          </div>
        )}
      </div>

      {/* === GÉNERO (Pills interactivos) === */}
      {/* Al hacer clic se asigna la clase de color correspondiente */}
      <div className="space-y-3">
        <label className="form-label">Género</label>
        <div className="flex flex-wrap gap-3">
          {[
            { key: 'hombre', label: 'Hombre', icon: '♂' },
            { key: 'mujer', label: 'Mujer', icon: '♀' },
            { key: 'otro', label: 'Otro', icon: '◐' },
          ].map((g) => (
            <button
              key={g.key}
              type="button"
              className={getGenderPillClass(g.key)}
              onClick={() => setDatos({ ...datos, genero: g.key as any })}
            >
              <span className="mr-1.5">{g.icon}</span>
              {g.label}
            </button>
          ))}
        </div>
      </div>

      {/* === TELÉFONO CON VALIDACIÓN VISUAL === */}
      {/* Si tiene entre 1-9 dígitos: label rojo, input con glow rojo, mensaje de error */}
      <div>
        <label className={`form-label ${esTelefonoInvalido ? 'form-label-error' : ''}`}>
          Teléfono (10 dígitos) {esTelefonoInvalido && <span className="inline-block ml-1 animate-pulse">⚠</span>}
        </label>
        <input
          type="text" value={datos.telefono} onChange={handleTelefono}
          placeholder="Ej. 9811234567"
          className={`form-input ${esTelefonoInvalido ? 'form-input-error' : ''}`}
        />
        {/* Mensaje de error con contador de dígitos */}
        {esTelefonoInvalido && (
          <p className="text-[11px] text-red-400 mt-2 flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-red-400 inline-block" />
            Ingrese los 10 dígitos completos ({datos.telefono.length}/10)
          </p>
        )}
      </div>

      {/* === EMAIL, CURP Y RFC === */}
      <div className="space-y-4">
        <div>
          <label className="form-label">E-mail</label>
          <input type="email" placeholder="correo@ejemplo.com" className="form-input"
            onChange={(e) => setDatos({ ...datos, email: e.target.value })} />
        </div>
        {/* CURP y RFC en grid de 2 columnas — clase uppercase para mayúsculas */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="form-label">CURP</label>
            <input type="text" placeholder="XXXX000000XXXXXX00" className="form-input uppercase"
              onChange={(e) => setDatos({ ...datos, curp: e.target.value })} />
          </div>
          <div>
            <label className="form-label">RFC</label>
            <input type="text" placeholder="XXXX000000XXX" className="form-input uppercase"
              onChange={(e) => setDatos({ ...datos, rfc: e.target.value })} />
          </div>
        </div>
      </div>

      {/* === CHECKBOX DE AUTORIZACIÓN === */}
      {/* Al marcar, abre el modal. No marca directamente — requiere confirmación */}
      <div className="flex items-center gap-3 pt-6 border-t border-white/[0.06]">
        <div className="relative flex items-center">
          <input
            type="checkbox" id="historial"
            className="premium-checkbox"
            checked={datos.aceptaHistorial}
            onChange={(e) => { if (e.target.checked) setShowModal(true); else setDatos({ ...datos, aceptaHistorial: false }); }}
          />
          {/* Checkmark visual superpuesto */}
          {datos.aceptaHistorial && (
            <span className="absolute text-white text-xs left-[5px] top-[3px] pointer-events-none font-bold">✓</span>
          )}
        </div>
        <label htmlFor="historial" className="text-sm text-slate-400 cursor-pointer hover:text-slate-200 transition-colors leading-snug">
          Autorizo al Banco X la consulta de mi historial crediticio
        </label>
      </div>

      {/* === MODAL DE CONTRATO LEGAL === */}
      {/* Se muestra cuando el usuario marca el checkbox. Tiene dos opciones: */}
      {/* - "Declinar" → cierra modal y desmarca checkbox */}
      {/* - "Autorizar" → cierra modal y marca checkbox definitivamente */}
      {showModal && (
        <div className="modal-overlay fixed inset-0 bg-black/70 backdrop-blur-xl flex items-center justify-center z-50 p-4">
          <div className="modal-content glass-card max-w-lg w-full p-8 border-white/[0.08]">

            {/* Header del modal con icono legal */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 text-lg">
                §
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Contrato de Consulta Legal</h3>
                <p className="text-xs text-slate-500">Autorización de historial crediticio</p>
              </div>
            </div>

            {/* Texto legal con scroll */}
            <div className="text-sm text-slate-400 space-y-4 max-h-60 overflow-y-auto mb-8 pr-2 leading-relaxed">
              <p>Este documento autoriza legalmente a Banco X para realizar las investigaciones pertinentes...</p>
              <p>Se consultará el Buró de Crédito y Círculo de Crédito conforme a las leyes vigentes.</p>
            </div>

            {/* Botones de acción */}
            <div className="flex gap-4">
              <button
                onClick={() => { setShowModal(false); setDatos({ ...datos, aceptaHistorial: false }); }}
                className="btn-secondary flex-1"
              >
                Declinar
              </button>
              <button
                onClick={() => { setShowModal(false); setDatos({ ...datos, aceptaHistorial: true }); }}
                className="btn-primary flex-1"
              >
                Autorizar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};