import type { InvitationData, QuinceañeraInfo } from "@/types/invitation";

const quinceaneraData: QuinceañeraInfo = {
  name: "Perla María",
  fullName: "Perla María",
  parents: "Patricia Bernardo y Pedro Antonio Rodríguez",
  godparents: "Familiares y Amigos",
  // Campos de compatibilidad
  groom: "Perla María",
  bride: "Perla María",
  groomFull: "Perla María",
  brideFull: "Perla María",
  groomParents: "Patricia Bernardo y Pedro Antonio Rodríguez",
  brideParents: "Patricia Bernardo y Pedro Antonio Rodríguez",
};

const misaEvent = {
  name: "Misa de Acción de Gracias",
  date: "2026-12-12",
  day: "Sábado",
  time: "12:00 hrs (12:00 pm)",
  venue: "Catedral Metropolitana",
  address: "Centro Histórico",
  city: "Guatemala",
  mapsUrl: "https://maps.google.com/?q=Catedral+Metropolitana",
  mapsLabel: "Catedral Metropolitana",
};

const recepcionEvent = {
  name: "Recepción y Celebración",
  date: "2026-12-12",
  day: "Sábado",
  time: "13:00 a 18:00 hrs",
  venue: "Salón de Eventos Puertas Viejas",
  address: "Zona 2",
  city: "Guatemala",
  mapsUrl: "https://maps.google.com/?q=Salon+de+Eventos+Puertas+Viejas+Zona+2",
  mapsLabel: "Salón de Eventos Puertas Viejas (Zona 2)",
};

export const invitationData: InvitationData = {
  quinceanera: quinceaneraData,
  couple: quinceaneraData,
  event: {
    misa: misaEvent,
    recepcion: recepcionEvent,
    akad: misaEvent,
    reception: recepcionEvent,
  },
  gift: {
    bankName: "BBVA",
    accountHolder: "Kevin Contreras",
    accountNumber: "1234 5678 9012 3456",
  },
  story: [
    {
      year: "2011",
      title: "Mi Llegada al Mundo",
      description:
        "El día en que llegué para iluminar y transformar con inmensa alegría la vida de mis amados padres y mi familia.",
    },
    {
      year: "2015",
      title: "Mis Primeros Pasos",
      description:
        "Entre juegos, risas y descubrimientos, comencé a explorar el mundo dando mis primeros grandes pasos con curiosidad infinita.",
    },
    {
      year: "2019",
      title: "Creciendo y Aprendiendo",
      description:
        "Años maravillosos de infancia, construyendo amistades incondicionales y momentos felices que siempre atesoro en mi corazón.",
    },
    {
      year: "2023",
      title: "Soñando en Grande",
      description:
        "Descubriendo mis pasiones y nuevos horizontes, siempre guiada por el amor incondicional y el ejemplo de mi familia.",
    },
    {
      year: "2026",
      title: "¡Mis XV Años!",
      description:
        "Sábado, 20 de Diciembre de 2026. El momento tan esperado ha llegado: dar gracias por mis 15 años de vida y celebrar este sueño junto a ti.",
    },
  ],
  gallery: [
    {
      src: "https://res.cloudinary.com/doacdf3gx/image/upload/v1781535659/wedding_gallery_bulk/1_ze7wz8.jpg",
      alt: "Valeria — Sesión Fotográfica XV Años 1",
      width: 800,
      height: 600,
    },
    {
      src: "https://res.cloudinary.com/doacdf3gx/image/upload/v1781535663/wedding_gallery_bulk/2_xduyqw.jpg",
      alt: "Valeria — Sesión Fotográfica XV Años 2",
      width: 800,
      height: 1000,
    },
    {
      src: "https://res.cloudinary.com/doacdf3gx/image/upload/v1781535665/wedding_gallery_bulk/3_rysxlu.jpg",
      alt: "Valeria — Sesión Fotográfica XV Años 3",
      width: 800,
      height: 600,
    },
    {
      src: "https://res.cloudinary.com/doacdf3gx/image/upload/v1781535668/wedding_gallery_bulk/4_jl5m62.jpg",
      alt: "Valeria — Sesión Fotográfica XV Años 4",
      width: 800,
      height: 1000,
    },
    {
      src: "https://res.cloudinary.com/doacdf3gx/image/upload/v1781535669/wedding_gallery_bulk/5_emal8l.jpg",
      alt: "Valeria — Sesión Fotográfica XV Años 5",
      width: 800,
      height: 600,
    },
    {
      src: "https://res.cloudinary.com/doacdf3gx/image/upload/v1781535671/wedding_gallery_bulk/6_d6mmvs.jpg",
      alt: "Valeria — Sesión Fotográfica XV Años 6",
      width: 800,
      height: 1000,
    },
  ],
  hashtag: "#PerlaMariaFrozenXV",
  themeColor: "#38BDF8",
};
