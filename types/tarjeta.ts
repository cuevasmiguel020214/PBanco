/**
 * types/tarjeta.ts
 * Archivo de definiciones de tipos TypeScript para la aplicación.
 * Define la estructura de datos del cliente, los rangos de crédito
 * por tipo de tarjeta y los colores asociados.
 * Es importado por: Tarjeta.tsx, Formulario.tsx y page.tsx
 */

// Interfaz principal del cliente — define todos los campos del formulario
export interface Cliente {
  nombre: string;                                  // Nombre del titular
  apellido: string;                                // Apellido del titular
  tipoTarjeta: 'estandar' | 'gold' | 'platino';   // Tipo de tarjeta seleccionada
  montoCredito: number;                            // Monto de crédito solicitado (controlado por slider)
  aceptaHistorial: boolean;                        // Si acepta consulta al buró de crédito
  genero: 'hombre' | 'mujer' | 'otro' | '';        // Género seleccionado (vacío = sin selección)
  telefono: string;                                // Teléfono de 10 dígitos (validado)
  email: string;                                   // Correo electrónico
  curp: string;                                    // Clave Única de Registro de Población
  rfc: string;                                     // Registro Federal de Contribuyentes
}

// Tipo auxiliar para el formulario — reutiliza Cliente sin cambios reales
export type FormularioState = Omit<Cliente, 'aceptaHistorial'> & {
  aceptaHistorial: boolean;
};

// Mapa de colores descriptivos por tipo de tarjeta (usado como referencia)
export const coloresTarjeta = {
  estandar: 'rojo',
  gold: 'dorado',
  platino: 'plateado con reflejos dorados'
};

// Rangos mínimos y máximos de crédito por tipo de tarjeta
// Estos valores alimentan el slider del formulario
export const rangosCredito = {
  estandar: { min: 500, max: 25000 },              // Estándar: $500 a $25,000
  gold: { min: 25000, max: 200000 },               // Gold: $25,000 a $200,000
  platino: { min: 0, max: 0, texto: 'SIN LIMITE' } // Platino: sin límite (no usa slider)
};