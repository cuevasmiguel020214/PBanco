# 🏦 PBanco — Portal Bancario

Aplicación web de simulación bancaria desarrollada con **Next.js**, **React 19** y **TypeScript**. Permite al usuario llenar un formulario de solicitud de tarjeta de crédito y visualizar en tiempo real una representación premium de la tarjeta.

## ✨ Características

- 🎴 **Tarjeta de crédito interactiva** con efectos 3D, shimmer y animaciones
- 📝 **Formulario reactivo** con validaciones en tiempo real
- 🎨 **Diseño premium** con glassmorphism, gradientes y micro-animaciones
- 📱 **Diseño responsive** (desktop y móvil)
- 🔄 **Binding en tiempo real** entre formulario y tarjeta
- 💳 **3 tipos de tarjeta:** Estándar, Gold y Platino

## 🛠️ Tecnologías

| Tecnología | Versión |
|---|---|
| Next.js | 16.x |
| React | 19.x |
| TypeScript | 5.x |
| TailwindCSS | 4.x |

## 🚀 Instalación

```bash
# Clonar el repositorio
git clone https://github.com/cuevasmiguel020214/PBanco.git

# Entrar al directorio
cd PBanco

# Instalar dependencias
npm install

# Iniciar el servidor de desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## 📁 Estructura del Proyecto

```
├── app/
│   ├── globals.css        # Sistema de diseño (variables, animaciones)
│   ├── layout.tsx         # Layout raíz (fuentes, metadata SEO)
│   └── page.tsx           # Página principal (estado global, layout)
├── components/
│   ├── Tarjeta.tsx        # Componente visual de la tarjeta de crédito
│   └── Formulario.tsx     # Formulario de solicitud con validaciones
├── types/
│   └── tarjeta.ts         # Interfaces TypeScript y configuraciones
└── public/
    └── assets/
        └── logobank.png   # Logo del banco
```

## 👤 Autor

**Ing. Miguel Cuevas** — Octavo Semestre, Ingeniería en Sistemas Computacionales · 2026
