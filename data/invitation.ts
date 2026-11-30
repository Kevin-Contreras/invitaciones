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
  venue: "Catedral Metropolitana de Santiago de Guatemala",
  address: "Centro Histórico, 7a Avenida 6-73",
  city: "Ciudad de Guatemala",
  mapsUrl: "https://www.google.com/maps/place/Catedral+Metropolitana+de+Santiago+de+Guatemala/@14.6415606,-90.514677,17z/data=!3m1!4b1!4m6!3m5!1s0x8589a211453a1ea7:0xfbc8d420478501d7!8m2!3d14.6415554!4d-90.5121021!16s%2Fm%2F0bbts72?entry=ttu",
  mapsLabel: "Catedral Metropolitana de Santiago de Guatemala",
};

const recepcionEvent = {
  name: "Recepción y Celebración",
  date: "2026-12-12",
  day: "Sábado",
  time: "13:00 a 18:00 hrs",
  venue: "Salón de Eventos Puertas Viejas",
  address: "Zona 2",
  city: "Ciudad de Guatemala",
  mapsUrl: "https://www.google.com/maps/place/Eventos+Puertas+Viejas/@14.6482529,-90.514273,17z/data=!4m10!1m2!2m1!1ssalon+de+eventos+puertas+viejas+!3m6!1s0x8589a36af34abe79:0xcdfdbb6cd9a061e!8m2!3d14.6482482!4d-90.5117173!15sCh9zYWxvbiBkZSBldmVudG9zIHB1ZXJ0YXMgdmllamFzWiEiH3NhbG9uIGRlIGV2ZW50b3MgcHVlcnRhcyB2aWVqYXOSAQ1wYXJ0eV9wbGFubmVymgEkQ2hkRFNVaE5NRzluUzBWSlEwRm5TVU5hTjAxdFlqQkJSUkFC4AEA-gEECAAQHA!16s%2Fg%2F11q4gg3j73?entry=ttu",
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
