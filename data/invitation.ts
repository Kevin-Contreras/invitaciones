import type { InvitationData, QuinceañeraInfo } from "@/types/invitation";

const quinceaneraData: QuinceañeraInfo = {
  name: "Valeria",
  fullName: "Valeria Contreras",
  parents: "Roberto Contreras & Mariana Morales",
  godparents: "Carlos Mendoza & Sofía Herrera",
  // Campos de compatibilidad
  groom: "Valeria",
  bride: "Valeria",
  groomFull: "Valeria Contreras",
  brideFull: "Valeria Contreras",
  groomParents: "Roberto Contreras & Mariana Morales",
  brideParents: "Carlos Mendoza & Sofía Herrera",
};

const misaEvent = {
  name: "Misa de Acción de Gracias",
  date: "2026-12-20",
  day: "Sábado",
  time: "17:00 hrs",
  venue: "Parroquia San Francisco de Asís",
  address: "Av. Universidad No. 120",
  city: "Ciudad de México",
  mapsUrl: "https://maps.google.com/?q=Parroquia+San+Francisco+de+Asis",
  mapsLabel: "Parroquia San Francisco de Asís",
};

const recepcionEvent = {
  name: "Recepción y Fiesta",
  date: "2026-12-20",
  day: "Sábado",
  time: "19:30 hrs",
  venue: "Salón de Eventos Las Palmas",
  address: "Calzada de las Flores No. 450",
  city: "Ciudad de México",
  mapsUrl: "https://maps.google.com/?q=Salon+de+Eventos+Las+Palmas",
  mapsLabel: "Salón de Eventos Las Palmas",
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
  hashtag: "#MisXVAñosValeria",
  themeColor: "#D4AF37",
};
