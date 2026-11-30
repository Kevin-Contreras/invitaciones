# Invitación Digital para XV Años — Valeria Contreras

Sitio web de invitación digital interactiva, moderna y elegante para Quinceañera (XV Años), construida con Next.js 15, Framer Motion, Tailwind CSS y backend integrado.

---

## Características Principales

- **Diseño Exclusivo para XV Años**: Portada, ceremonia de acción de gracias, recepción/fiesta, 15 años de recuerdos (línea de tiempo), lluvia de sobres y libro de recuerdos.
- **Formularios 100% Funcionales**:
  - **Confirmación de Asistencia (RSVP)**: Almacena las confirmaciones en el servidor (`/api/rsvp`) y permite enviar copia por WhatsApp con los detalles del invitado.
  - **Libro de Recuerdos**: Los invitados pueden dejar mensajes y felicitaciones para la quinceañera en tiempo real (`/api/guestbook`).
- **Música de fondo**: Reproductor con opción para pausar/reanudar.
- **Cuenta Regresiva**: Contador en tiempo real hacia el día de los XV años.
- **Detalles del Evento**: Misa de Acción de Gracias y Recepción con enlaces directos a Google Maps.
- **Galería Fotográfica**: Visor lightbox interactivo para la sesión de fotos de la quinceañera.
- **Lluvia de Sobres / Regalos**: Con botón para copiar datos bancarios al portapapeles.
- **Modo Oscuro / Claro**: Selector de tema estético.

---

## Instalación y Uso Local

```bash
git clone https://github.com/Kevin-Contreras/invitaciones.git
cd invitaciones
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## Personalización de Datos

Todos los datos de la quinceañera (nombre, padres, padrinos, fechas, misa, fiesta, regalos e historia) se configuran en:
- `data/invitation.ts`
