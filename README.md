# Invitación de Boda Digital Premium — Arga & Nimas

Sitio web de invitación de boda digital interactiva y moderna construida con Next.js 15, Framer Motion, Tailwind CSS y soporte de backend integrado.

---

## Características Principales

- **Totalmente en Español**: Interfaz, secciones, validaciones y mensajes en español.
- **Formularios 100% Funcionales**:
  - **Confirmación de Asistencia (RSVP)**: Guarda respuestas en backend integrado (`/api/rsvp`) y permite enviar copia directa por WhatsApp.
  - **Libro de Visitas**: Muestra y permite publicar mensajes y felicitaciones en tiempo real (`/api/guestbook`).
- **Música de fondo**: Reproductor de audio integrado con controles para pausar/reanudar.
- **Cuenta Regresiva**: Contador en tiempo real hacia el día de la boda.
- **Detalles del Evento**: Fechas, horarios, direcciones y enlaces directos a Google Maps.
- **Galería Fotográfica**: Con visor lightbox interactivo.
- **Nuestra Historia**: Línea de tiempo interactiva con la historia de los novios.
- **Mesa de Regalos**: Datos bancarios con botón para copiar la cuenta con un solo clic.
- **Modo Oscuro / Claro**: Soporte completo con cambio de tema.
- **Diseño Responsive y Animaciones Fluidas**: Optimizado para móviles y escritorio con Framer Motion.

---

## Tecnologías Utilizadas

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS
- **Animaciones**: Framer Motion
- **Temas**: next-themes (soporte modo oscuro / claro)
- **Backend**: Rutas API integradas de Next.js (`/api/rsvp`, `/api/guestbook`) y compatibilidad opcional con Google Apps Script.

---

## Instalación y Uso Local

### 1. Clonar e instalar dependencias

```bash
git clone https://github.com/Kevin-Contreras/invitaciones.git
cd invitaciones
npm install
```

### 2. Iniciar el servidor de desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## Personalización de Datos

Todos los datos de la boda (nombres, fechas, lugares, historia, mesa de regalos) se pueden modificar fácilmente en el archivo:
- `data/invitation.ts`
