const driveImg = (id, width = 1200) => `https://lh3.googleusercontent.com/d/${id}=w${width}`;

// Logo oficial de Misioneros Luz de Cristo (LOGO.jpeg en Google Drive)
export const LOGO_URL = driveImg("11eoq37GEd_K7nXA1uDrRs0j3WItbRV2g", 512);

// Redes activas (usadas en Navbar móvil, Footer y página de Contacto)
export const REDES_SOCIALES = [
  {
    id: "facebook",
    nombre: "Facebook",
    usuario: "Misioneros Luz de Cristo",
    descripcion: "Álbumes completos, campañas navideñas y avisos de cada jornada.",
    url: "https://www.facebook.com/share/198pSdhCJp/",
    etiqueta: "Seguir página",
    acento: "#1877F2",
  },
  {
    id: "tiktok",
    nombre: "TikTok",
    usuario: "@misioneros.luz.de",
    descripcion: "Momentos reales, sonrisas y resúmenes de nuestras misiones.",
    url: "https://www.tiktok.com/@misioneros.luz.de?_r=1&_t=ZS-9Bp2yrLLXpW",
    etiqueta: "Ver perfil",
    acento: "#00F2EA",
  },
];

// Carrusel iOS del inicio (en celular solo se muestran las activas)
export const REDES_IOS = [
  {
    id: "facebook",
    nombre: "Facebook",
    usuario: "Misioneros Luz de Cristo",
    detalle: "Álbumes completos y campañas solidarias",
    url: "https://www.facebook.com/share/198pSdhCJp/",
    color: "#1877F2",
    bloqueada: false,
  },
  {
    id: "tiktok",
    nombre: "TikTok",
    usuario: "@misioneros.luz.de",
    detalle: "Videos y crónicas breves de cada viaje",
    url: "https://www.tiktok.com/@misioneros.luz.de?_r=1&_t=ZS-9Bp2yrLLXpW",
    color: "#00F2EA",
    bloqueada: false,
  },
  {
    id: "instagram",
    nombre: "Instagram",
    usuario: "Próximamente",
    detalle: "Pronto abriremos nuestra galería oficial",
    url: "#",
    color: "#E4405F",
    bloqueada: true,
  },
  {
    id: "whatsapp",
    nombre: "WhatsApp",
    usuario: "Próximamente",
    detalle: "Canal oficial de coordinación en preparación",
    url: "#",
    color: "#25D366",
    bloqueada: true,
  },
];

// Identidad oficial de la organización
export const IDENTIDAD = {
  nombre: "Misioneros Luz de Cristo",
  anioInicio: 2012,
  lema: "“Llevamos la luz de Cristo donde más se necesita, sembrando amor y regalando sonrisas.”",
  mensajeCorazon:
    "No llevamos solamente regalos, llevamos amor, esperanza y la luz de Cristo a cada niño y familia que visitamos.",
  mision: [
    "Somos una organización de misioneros laicos comprometidos católicos en el amor de Dios y el servicio al prójimo. Nuestra misión es llevar alegría, esperanza y amor a los niños y familias más necesitadas de nuestro querido Perú, mediante campañas navideñas solidarias, compartiendo regalos, sonrisas y momentos de felicidad.",
    "Buscamos ser instrumentos de Dios, llevando la luz de Cristo a cada comunidad y demostrando que, cuando servimos con amor, podemos transformar vidas.",
  ],
  vision: [
    "Ser una gran familia misionera reconocida por su solidaridad, compromiso y amor al prójimo, llegando a cada rincón del Perú para llevar esperanza, alegría y bendiciones.",
    "Soñamos con que ningún niño se quede sin una sonrisa en Navidad y que, a través de nuestras obras, podamos sembrar amor, fe y unión en cada corazón.",
  ],
  valores: [
    { id: "amor", titulo: "Amor al prójimo" },
    { id: "fe", titulo: "Fe en Dios" },
    { id: "solidaridad", titulo: "Solidaridad y unión" },
    { id: "humildad", titulo: "Humildad y servicio" },
    { id: "generosidad", titulo: "Generosidad" },
    { id: "compromiso", titulo: "Compromiso misionero" },
  ],
};

// Lugares reales visitados en nuestras misiones
export const LUGARES_MISION = [
  {
    anio: "2012",
    lugar: "Valle de Sondondo",
    region: "Ayacucho",
    nota: "Inicio de nuestra obra misionera",
  },
  {
    anio: "2023",
    lugar: "Huarochirí",
    region: "Lima",
    nota: "Encuentro fraterno y jornada solidaria",
  },
  {
    anio: "2024",
    lugar: "Comunidad Nativa Pampa Julián",
    region: "Pichanaki · Junín",
    nota: "Misión en la selva central (video en galería)",
  },
];

// Fotos de la carpeta "div" para el fondo en movimiento del Hero
export const HERO_COLLAGE = {
  horizontales: [
    driveImg("1OiCEoOVNQ8_i8Yp3PIRHW7U0E4oZP9yn", 900),
    driveImg("17BDI_VDlF-CP8AscuVFiEOpv5JNKeakN", 900),
    driveImg("1mdDOkGbrh_GZhS96c5EYvAyLVlnKMlYi", 900),
    driveImg("160OjTGhBNDq7Ww6VZJ-MPep5kOqxss2y", 900),
    driveImg("1C0lc1zSQHVyNwadocwC8nKfevWfd6O7Y", 900),
    driveImg("1vt0hREY6rrDo4fPaiONMIexTqHl0wFlC", 900),
  ],
  verticales: [
    driveImg("1HRcQ0Sp3a0ArT4QW6gtoMoM0alK7knFq", 700),
  ],
};

// Publicaciones tipo Facebook conectadas a mision-2012, mision-2023 y mision-2025
export const POSTS_MISIONES = [
  {
    id: "mision-2012",
    autor: "Misioneros Luz de Cristo",
    fechaPublicacion: "Misión Histórica · Archivo",
    anio: "2012",
    titulo: "Misión 2012 — Donde Comenzó Todo",
    descripcion:
      "Nuestras primeras jornadas misioneras llevando alegría, alimentos, catequesis y fraternidad a los niños y familias más necesitadas del Perú.",
    reacciones: 54,
    verticales: [
      driveImg("1a6v-7PHEPdnBKztcRvrAdDCpPm-eNF_c", 900),
    ],
    horizontales: [
      driveImg("112de2WxpDXlCRlWtprHhMSZkRzqCEQeG", 1100),
      driveImg("1aRUCHAZyx4qULsCuPcsYP-MHk_Pupcja", 1100),
      driveImg("1lrDPmPpjxcDgtgLfffQyn2DPKvbURAaR", 1100),
      driveImg("1inLhmcGZsdrTI90RHoLzSokifje0ODs7", 1100),
      driveImg("1XsGSZXrVz8rZ_JTNyz_7CgGWR5h4_7vd", 1100),
      driveImg("1Sq2PDtLTsqA4BkOonzsCCO1pB16SV_ZA", 1100),
      driveImg("1meiLlTu6AugeKcKI91NQM3F8YVP6jmmD", 1100),
      driveImg("1--X_xJ4MhhXAG4zPrWspFGem5TfXkH8M", 1100),
      driveImg("1gU36ftm7FofSCJuSgRwoK939xXISRyQc", 1100),
      driveImg("1oeFBBmbv6kHJcXewsHiSvPHZN6QK8Nd5", 1100),
      driveImg("1yFAdPR66EwQbJdUkb_97ZCuLwqM2J266", 1100),
    ],
  },
  {
    id: "mision-2023",
    autor: "Misioneros Luz de Cristo",
    fechaPublicacion: "Campaña Solidaria 2023",
    anio: "2023",
    titulo: "Misión 2023 — Encuentro y Sonrisas",
    descripcion:
      "Acompañamiento comunitario, entrega de regalos y ayuda solidaria compartiendo esperanza con cada familia visitada.",
    reacciones: 68,
    verticales: [
      driveImg("1n4Lbhp2kRMpK3oUEG8kA7nAMmNQwcZI_", 900),
      driveImg("1FZYBHmHVANWzpeQR9JKdRcEEWjXwfQoE", 900),
      driveImg("1l940nykuUDiMkqxAret-Cq2fF6qTVlhe", 900),
      driveImg("16ppiAjVopn8C969et_5SAuYsAOA4v-AQ", 900),
      driveImg("1S91aCSuJ4Wa_uQTZLvObEQHirXG-kVYr", 900),
      driveImg("1aBMypevaypPpTTJiwo_ZI3UMLxsLDwWN", 900),
    ],
    horizontales: [],
  },
  {
    id: "mision-2025",
    autor: "Misioneros Luz de Cristo",
    fechaPublicacion: "Campaña Solidaria 2025",
    anio: "2025",
    titulo: "Misión 2025 — Luz de Cristo en Acción",
    descripcion:
      "Crónica fotográfica completa de la misión 2025: campañas navideñas, regalos, abrazos y momentos de fe junto a niños y adultos mayores.",
    reacciones: 92,
    verticales: [
      driveImg("1Mt3m9rCqYEB3TqZB-MmSHxe3BIyo9FpV", 900),
      driveImg("1R0IBpJDT2BNo97g-sGgP5sfW2_cVimLf", 900),
      driveImg("1DlPvKp4FxFiIvNU_M8R0tBJ0Ocm23T5O", 900),
      driveImg("1It6gwD6pIsuAm84IWPNbBo-wYqRmmu72", 900),
      driveImg("1g3PWP_DE90y-Uf2zkvs0sDQlaWHT4Scj", 900),
      driveImg("1HTB4WSc-E69fFzNX_KxoQQU_7zOjWiQz", 900),
      driveImg("1pY3tHRurr-gpAfx1eiTqfB9Llfd5WXBE", 900),
      driveImg("1EWkks9iFz5hfKHWo_SPBIve4-5ozt2zS", 900),
      driveImg("17dGvOJfE3DnDmmpP7vs3jFAgQQUCVV9F", 900),
      driveImg("1oBH4QUkejOQJ9pJJEY0vicyd3I0qUmYb", 900),
    ],
    horizontales: [
      driveImg("1qFLa9RsECzmCYGLZFyF0oUGfP-efbDDE", 1100),
      driveImg("1Eo-9A-_Q9-lRM4vuCoMVgUD3hxjswnMG", 1100),
      driveImg("1pWunV2a-M-wd_nVext7-2JxByiToVgee", 1100),
      driveImg("1kZ4YPUlzKrTR88EY7Z6wPZzpikMrW8kp", 1100),
      driveImg("1wtsDTLMgvkBjOTi5PABCyskhmCS_TAV7", 1100),
      driveImg("1mweZibelKE4sgGptLe3sUEGTYXbQxcPj", 1100),
      driveImg("1pimGjOfIureBVkPAIIIg3ggiquQOy0zD", 1100),
      driveImg("1QPNpQcP1NGVake4cEGItRVF4ab99QIu8", 1100),
      driveImg("1Cp4o0YpD6Sy3gE-ou9ByzmiUDyawYDrq", 1100),
      driveImg("15H1ywqiuBeRf5dXhmqbFnMWSn1huxRzz", 1100),
      driveImg("1cVnMpKHftt_Z4GEZiirLhGqUJzaBOgqQ", 1100),
      driveImg("1gu2P6zWRvYMVTL0DYDHQanwawii7pXf2", 1100),
      driveImg("1VDOnvDhW6daBAnZaFIXRJHSfCMMtGyvS", 1100),
      driveImg("1Ld5lyrg22zcFsV3R7CgZXL0Ex_aPgbKk", 1100),
    ],
  },
].map((m) => ({
  ...m,
  fotos: [...m.verticales, ...m.horizontales],
  totalFotos: m.verticales.length + m.horizontales.length,
}));

// Datos para las páginas internas (/misiones y /galeria)
export const MISIONES = [
  {
    id: "campanas-navidenas",
    titulo: "Campañas Navideñas Solidarias",
    categoria: "Caridad",
    ubicacion: "Comunidades del Perú",
    frecuencia: "Cada año desde 2012",
    imagen: driveImg("1qFLa9RsECzmCYGLZFyF0oUGfP-efbDDE", 900),
    resumen:
      "Compartimos regalos, chocolotadas, sonrisas y momentos de felicidad con niños y familias necesitadas.",
    descripcion:
      "Soñamos con que ningún niño se quede sin una sonrisa en Navidad. Cada año movilizamos misioneros laicos para llevar alegría, esperanza y fe a rincones del Perú.",
    destacada: true,
  },
  {
    id: "evangelizacion-comunidad",
    titulo: "Luz de Cristo en Cada Comunidad",
    categoria: "Evangelización",
    ubicacion: "Zonas rurales y urbanas",
    frecuencia: "Jornadas anuales",
    imagen: driveImg("112de2WxpDXlCRlWtprHhMSZkRzqCEQeG", 900),
    resumen:
      "Llevamos la Palabra, oración en familia y acompañamiento cercano bajo el ejemplo de San José.",
    descripcion:
      "No llevamos solamente regalos: sembramos amor, unión y fe en Dios caminando junto a las familias con humildad y servicio.",
    destacada: true,
  },
  {
    id: "voluntariado-laico",
    titulo: "Familia Misionera y Voluntariado",
    categoria: "Juventud",
    ubicacion: "Perú",
    frecuencia: "Convocatoria abierta",
    imagen: driveImg("1Eo-9A-_Q9-lRM4vuCoMVgUD3hxjswnMG", 900),
    resumen:
      "Jóvenes y familias laicas unidos por la generosidad y el compromiso misionero.",
    descripcion:
      "Preparamos cada salida con meses de anticipación recolectando donaciones, organizando la logística y fortaleciendo nuestra vida espiritual.",
    destacada: true,
  },
];

export const GALERIA_FOTOS = [
  {
    src: driveImg("1qFLa9RsECzmCYGLZFyF0oUGfP-efbDDE", 1200),
    titulo: "Campaña Solidaria 2025",
    categoria: "Misión 2025",
    fecha: "2025",
    descripcion: "Misioneros Luz de Cristo compartiendo alegría y esperanza con la comunidad.",
  },
  {
    src: driveImg("112de2WxpDXlCRlWtprHhMSZkRzqCEQeG", 1200),
    titulo: "Primeras salidas misioneras",
    categoria: "Misión 2012",
    fecha: "2012",
    descripcion: "Recuerdos del inicio de nuestra misión ayudando cada año desde 2012.",
  },
  {
    src: driveImg("1n4Lbhp2kRMpK3oUEG8kA7nAMmNQwcZI_", 1200),
    titulo: "Jornada Misionera 2023",
    categoria: "Misión 2023",
    fecha: "2023",
    descripcion: "Encuentro fraterno y sonrisas compartidas junto a las familias.",
  },
  {
    src: driveImg("1Eo-9A-_Q9-lRM4vuCoMVgUD3hxjswnMG", 1200),
    titulo: "Trabajo en equipo y fe",
    categoria: "Misión 2025",
    fecha: "2025",
    descripcion: "Voluntarios comprometidos llevando la luz de Cristo donde más se necesita.",
  },
];

const driveVideo = (id) => (id ? `https://drive.google.com/file/d/${id}/preview` : "");

// Videos para la pestaña "Videos" en /galeria
// Cuando quieras activar un video de Drive, reemplaza "" por el ID que aparece en su enlace (/file/d/AQUI_EL_ID/view)
export const VIDEOS_MISION = [
  {
    id: "video-pampa-julian-2024",
    titulo: "Misión 2024 — Comunidad Nativa Pampa Julián",
    anio: "2024",
    lugar: "Pichanaki · Junín",
    orientacion: "horizontal", // "horizontal" (16:9) o "vertical" (9:16)
    descripcion:
      "Registro en video de nuestra jornada solidaria y navideña llevando alegría, regalos y la luz de Cristo a la selva central.",
    embedUrl: driveVideo(""),
  },
];