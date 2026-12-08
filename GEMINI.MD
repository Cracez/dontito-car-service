# GEMINI.md — Especificación Maestra: Servicio Automotriz Don Tito

## 1. Propósito y Contexto
- **Proyecto:** Landing page comercial y MVP frontend en React + Tailwind CSS para **Servicio Automotriz Don Tito** (`@dontitocarservice`), desplegable en Vercel y documentable como caso de estudio en Behance.
- **Lema:** "Los mismos de siempre ahora con otra cara".
- **Público:** Conductores particulares, transportistas (camiones) y operadores de maquinaria agrícola en El Manzano, Las Cabras y Ruta H66.

## 2. Datos Reales del Negocio (Fuente Única de Verdad)
- **Ubicación:** Ruta H66, Km 62, El Manzano, Las Cabras, Región de O'Higgins, Chile.
- **Referencia:** 200 metros al sur de la estación de servicio Copec.
- **Teléfono / WhatsApp:** `+56 9 8721 6443` (`https://wa.me/56987216443`).
- **Instagram:** `@dontitocarservice`.
- **Unidades atendidas:** `Vehículo`, `Camión`, `Maquinaria agrícola`.
- **Servicios (7):**
  1. `Mantención completa`
  2. `Neumáticos`
  3. `Alineación`
  4. `Balanceo`
  5. `Vulcanización`
  6. `Repuestos`
  7. `Accesorios`
- **Horarios (Hora de Chile / `America/Santiago`):**
  - Lunes, Martes, Jueves y Viernes: `09:00 – 14:00` y `15:00 – 18:30`.
  - Miércoles: `09:00 – 14:00` y `15:00 – 17:00`.
  - Sábado: `09:00 – 14:00`.
  - Domingo: Cerrado.

## 3. Design Tokens y Tipografía (No Modificar)
- **Colores:**
  - Fondo principal: `#0D0F12`
  - Superficie: `#161A20`
  - Superficie elevada / hover: `#1F242D`
  - Borde sutil: `#2A313D`
  - Acento primario: `#E63926` (Hover: `#C82D1C`, tintado selección: `rgba(230, 57, 38, 0.08)`)
  - Estados operativos: Abierto `#22C55E` | Colación `#F59E0B` | Cerrado `#EF4444`
  - Texto primario: `#F8FAFC` | Texto secundario: `#94A3B8` | Texto atenuado: `#64748B`
- **Tipografías:**
  - Display / Títulos: `Barlow Condensed` (Bold 700 / SemiBold 600, uppercase, `.font-display`).
  - Cuerpo / UI: `Plus Jakarta Sans`.
- **Contenedor base:** `max-w-[1216px] mx-auto px-5 md:px-8`.

## 4. Arquitectura de Componentes y Módulos
Conserva y amplía los componentes ya creados en `src/components/`:
- `src/data/workshopData.js`: Catálogo de servicios, tipos de unidad, síntomas/situaciones rápidas, horarios, preguntas frecuentes y enlaces de mapas/WhatsApp.
- `src/utils/scheduleStatus.js`: Función pura según hora de `America/Santiago` que determina estado `open` (abierto), `break` (colación 14:00–15:00) o `closed` (cerrado), devolviendo `status`, `label` y `detail`.
- `src/components/WorkshopStatusBadge.jsx` (ya creado).
- `src/components/VehicleTypeTab.jsx` (ya creado).
- `src/components/ServiceItemCard.jsx` (ya creado).
- `src/components/QuoteSummaryBar.jsx` (ya creado).
- `src/components/Navbar.jsx`: Navegación sticky, marca, badge de estado en vivo y acceso rápido a WhatsApp.
- `src/components/Hero.jsx`: Titular, referencia Ruta H66 Km 62, CTAs principales y acceso rápido a cotización o urgencia en ruta.
- `src/components/SymptomHelper.jsx`: Tarjetas de situaciones/síntomas comunes que al seleccionarse pre-marcan el servicio correspondiente en el cotizador y desplazan al armador.
- `src/components/LocationHours.jsx`: Ubicación con referencia a 200 m al sur de Copec, enlaces a Google Maps y Waze, y grilla/tabla de horarios reales.
- `src/components/FaqAccordion.jsx`: Preguntas frecuentes concisas en acordeón.
- `src/components/Footer.jsx`: Cierre limpio con datos de contacto, ubicación e Instagram.

## 5. Criterios de Calidad (Inspirado en Referentes, Evitando Sus Errores)
- **Sí:** Escaneabilidad rápida en móvil (`390px`), jerarquía visual clara, microinteracciones útiles (`150ms–200ms`), mensaje de WhatsApp pre-armado con unidad y servicios elegidos, y estado de horario en tiempo real.
- **No:** Párrafos largos tipo folleto corporativo, texto de relleno (*Lorem ipsum*), precios/estadísticas/reseñas inventadas, ni alterar los tokens o tipografías definidos.