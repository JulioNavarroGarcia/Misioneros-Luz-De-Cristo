import MEDIDAS from "./medidas.json";

const driveImg = (id, _width) => `/img/${id}.webp`;

export const imagen = (src) => {
  const id = src.split("/").pop().replace(".webp", "");
  const medida = MEDIDAS[id];
  if (!medida) return { src };
  const mini = src.replace("/img/", "/img/m/");
  if (medida[0] <= 560) return { src: mini, srcset: `${mini} ${medida[0]}w` };
  return { src: mini, srcset: `${mini} 560w, ${src} ${medida[0]}w` };
};

export const imagenChica = (src) => {
  const grande = imagen(src);
  if (!grande.srcset || MEDIDAS[src.split("/").pop().replace(".webp", "")][0] <= 420) return grande;
  const chica = src.replace("/img/", "/img/s/");
  return { src: grande.src, srcset: `${chica} 420w, ${grande.srcset}` };
};

const driveVideo = (id) => `https://drive.google.com/file/d/${id}/preview`;

export const LOGO_URL = "/logo.png";
export const LOGO_MINI = "/img/logo.webp";
export const EMAIL_CONTACTO = "misionerosluzdecristo2012@gmail.com";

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

export const IDENTIDAD = {
  nombre: "Misioneros Luz de Cristo",
  anioInicio: 2012,
  fundador: "Johan Julio Montenegro Valencia",
  fundacion: "15 de diciembre de 2012",
  lugarFundacion: "Villa El Salvador, Lima",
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

export const COFUNDADORES = [
  { nombre: "Jhord Medrano", rol: "Cofundador" },
  { nombre: "Patricia Prado", rol: "Cofundadora" },
  { nombre: "Cindy Pereyra", rol: "Cofundadora" },
];

export const FUNDADOR = {
  nacimiento: "8 de abril de 1991",
  ciudad: "Lima, Perú",
  padres: "Hugo y Dora",
  estudios: "Administración de Negocios Internacionales, UTP",
  foto: "/img/johan-montenegro.webp",
};

export const LUGARES_MISION = [
  {
    anio: "2012",
    lugar: "Valle de Sondondo",
    region: "Ayacucho",
    nota: "Inicio de nuestra obra misionera",
  },
  {
    anio: "2013",
    lugar: "Bambamarca",
    region: "Cajamarca",
    nota: "Segundo año llevando la luz de Cristo a la sierra",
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
    nota: "Misión en la selva central (videos en galería)",
  },
  {
    anio: "2025",
    lugar: "San Pedro del Zapote",
    region: "Yurimaguas · Loreto",
    nota: "Campaña navideña en la Amazonía peruana",
  },
  {
    anio: "2026",
    lugar: "Centro Poblado Lanchez",
    region: "Distrito Niepos · San Miguel · Cajamarca",
    nota: "Regalos y panetones para los niños y familias de Lanchez",
  },
  {
    anio: "2026",
    lugar: "AA. HH. San José",
    region: "Piura",
    nota: "Regalos de padrinos y madrinas para los niños de San José",
  },
];

export const HERO_COLLAGE = {
  horizontales: [
    driveImg("lanchez-2026-08", 900),
    driveImg("lanchez-2026-10", 900),
    driveImg("1OiCEoOVNQ8_i8Yp3PIRHW7U0E4oZP9yn", 900),
    driveImg("17BDI_VDlF-CP8AscuVFiEOpv5JNKeakN", 900),
    driveImg("1mdDOkGbrh_GZhS96c5EYvAyLVlnKMlYi", 900),
    driveImg("160OjTGhBNDq7Ww6VZJ-MPep5kOqxss2y", 900),
    driveImg("1C0lc1zSQHVyNwadocwC8nKfevWfd6O7Y", 900),
    driveImg("1vt0hREY6rrDo4fPaiONMIexTqHl0wFlC", 900),
  ],
  verticales: [
    driveImg("lanchez-2026-18", 700),
    driveImg("1HRcQ0Sp3a0ArT4QW6gtoMoM0alK7knFq", 700),
  ],
};

export const POSTS_MISIONES = [
  {
    id: "san-jose-2026",
    autor: "Misioneros Luz de Cristo",
    fechaPublicacion: "AA. HH. San José · Piura",
    anio: "2026",
    titulo: "Misión 2026: AA. HH. San José, Piura",
    descripcion:
      "Llegamos al asentamiento humano San José, en el departamento de Piura. Entre globos y adornos navideños, los niños y sus familias recibieron los regalos que sus padrinos y madrinas prepararon para ellos.",
    verticales: [
      driveImg("san-jose-2026-07", 900),
      driveImg("san-jose-2026-11", 900),
      driveImg("san-jose-2026-17", 900),
      driveImg("san-jose-2026-15", 900),
      driveImg("san-jose-2026-12", 900),
      driveImg("san-jose-2026-20", 900),
      driveImg("san-jose-2026-13", 900),
      driveImg("san-jose-2026-05", 900),
      driveImg("san-jose-2026-06", 900),
      driveImg("san-jose-2026-08", 900),
      driveImg("san-jose-2026-19", 900),
      driveImg("san-jose-2026-14", 900),
      driveImg("san-jose-2026-10", 900),
      driveImg("san-jose-2026-16", 900),
      driveImg("san-jose-2026-02", 900),
      driveImg("san-jose-2026-09", 900),
      driveImg("san-jose-2026-01", 900),
      driveImg("san-jose-2026-18", 900),
      driveImg("san-jose-2026-04", 900),
      driveImg("san-jose-2026-03", 900),
    ],
    horizontales: [],
  },
  {
    id: "mision-2026",
    autor: "Misioneros Luz de Cristo",
    fechaPublicacion: "Centro Poblado Lanchez · Niepos · Cajamarca",
    anio: "2026",
    titulo: "Misión 2026: Centro Poblado Lanchez",
    descripcion:
      "Llegamos al Centro Poblado Lanchez, en el distrito de Niepos, provincia de San Miguel, Cajamarca. Niños y familias se reunieron en el local comunal para recibir regalos y panetones en esta Navidad.",
    verticales: [
      driveImg("lanchez-2026-18", 900),
      driveImg("lanchez-2026-28", 900),
      driveImg("lanchez-2026-12", 900),
      driveImg("lanchez-2026-16", 900),
      driveImg("lanchez-2026-19", 900),
      driveImg("lanchez-2026-03", 900),
      driveImg("lanchez-2026-02", 900),
      driveImg("lanchez-2026-04", 900),
    ],
    horizontales: [
      driveImg("lanchez-2026-08", 1100),
      driveImg("lanchez-2026-10", 1100),
      driveImg("lanchez-2026-13", 1100),
      driveImg("lanchez-2026-09", 1100),
      driveImg("lanchez-2026-01", 1100),
    ],
  },
  {
    id: "padrinos-2026",
    autor: "Misioneros Luz de Cristo",
    fechaPublicacion: "Centro Poblado Lanchez · Niepos · Cajamarca",
    anio: "2026",
    titulo: "Padrinos y ahijados en Lanchez",
    descripcion:
      "Cada regalo llegó con el nombre de su ahijado y de su padrino o madrina. Los entregamos uno por uno, llamando a cada niño y a cada familia de Lanchez.",
    verticales: [
      driveImg("lanchez-2026-15", 900),
      driveImg("lanchez-2026-27", 900),
      driveImg("lanchez-2026-14", 900),
      driveImg("lanchez-2026-30", 900),
      driveImg("lanchez-2026-17", 900),
      driveImg("lanchez-2026-07", 900),
      driveImg("lanchez-2026-24", 900),
      driveImg("lanchez-2026-11", 900),
      driveImg("lanchez-2026-22", 900),
      driveImg("lanchez-2026-26", 900),
      driveImg("lanchez-2026-20", 900),
      driveImg("lanchez-2026-29", 900),
      driveImg("lanchez-2026-21", 900),
      driveImg("lanchez-2026-31", 900),
      driveImg("lanchez-2026-06", 900),
      driveImg("lanchez-2026-05", 900),
      driveImg("lanchez-2026-25", 900),
      driveImg("lanchez-2026-23", 900),
    ],
    horizontales: [],
  },
  {
    id: "mision-2012",
    autor: "Misioneros Luz de Cristo",
    fechaPublicacion: "Valle de Sondondo · Ayacucho",
    anio: "2012",
    titulo: "Misión 2012: Valle de Sondondo",
    descripcion:
      "Llegamos al Valle de Sondondo, en Ayacucho, en nuestras primeras jornadas misioneras llevando alegría, alimentos, catequesis y fraternidad a los niños y familias de la comunidad.",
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
    fechaPublicacion: "Huarochirí · Lima",
    anio: "2023",
    titulo: "Misión 2023: Huarochirí",
    descripcion:
      "Visitamos las comunidades de Huarochirí, en la sierra de Lima, compartiendo regalos, ayuda solidaria y momentos de esperanza junto a cada familia.",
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
    fechaPublicacion: "San Pedro del Zapote · Yurimaguas · Loreto",
    anio: "2025",
    titulo: "Misión 2025: San Pedro del Zapote",
    descripcion:
      "Crónica fotográfica completa de la campaña navideña 2025: regalos, abrazos y momentos de fe junto a niños y adultos mayores.",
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
})).sort((a, b) => Number(b.anio) - Number(a.anio));

const VIDEOS_LANCHEZ = [
  { id: "1YdPAL7vCSJnaqG2NwEmZAUYDdcJCOouC", n: 1, descripcion: "Los niños y las familias de Lanchez reunidos en el local comunal." },
  { id: "1zHONkj4XVvZH3c9ZqOA6PRZBD87aG-Nx", n: 2, enfoque: "50% 78%", descripcion: "La comunidad de pie, acompañando el inicio de la jornada." },
  { id: "1kwtemzyB0gWiuc6XI449QrsH4b6-MBPq", n: 3, descripcion: "Unas palabras para las familias antes de la entrega." },
  { id: "1Jy7X81ygDXdVleu4eqqyzBRzWKP-r5CR", n: 4, descripcion: "Compartiendo en la mesa con las familias de la comunidad." },
  { id: "199ABzbGfS7QcWrEIzL12HDKZMzF5r9eH", n: 5, descripcion: "Una bolsa de regalo con flores para una de las ahijadas." },
  { id: "1hXRlbVR1Dnt0bh3apfLv6Ojj1FisAgh4", n: 6, descripcion: "Un regalo grande para uno de los chicos de Lanchez." },
  { id: "1NKHonpoiiTWfVsThK8LHChAbP47TFfwU", n: 7, descripcion: "Llamamos a cada ahijado por su nombre." },
  { id: "1uUnCxaO3m8ByzQdGvcEuBtxYmEILkr6o", n: 8, descripcion: "Otro regalo listo para su nuevo dueño." },
  { id: "1sFBLDvKRmLRXR3l59AhzHmChLc-DRQ-3", n: 9, descripcion: "La entrega continúa, familia por familia." },
  { id: "1oZGwy1FTt90pVjuJg7nfIRDkwzb25w6I", n: 10, descripcion: "Cada paquete lleva el nombre del ahijado y de su madrina." },
  { id: "13yhvLUSibG-tN6WWRrCi8TqC88nEWQQH", n: 11, descripcion: "Un paquete navideño enviado con cariño por sus padrinos." },
  { id: "1u0fLou6Q68vnuanFZGU8q7608AW7YqBR", n: 12, descripcion: "Seguimos con los regalos de los padrinos." },
  { id: "1d_nansumWUkzCiRtpyhEfIAQ8zngCnBg", n: 13, descripcion: "Leyendo la dedicatoria antes de entregar el regalo." },
  { id: "1MzX5-OjUl1CBw7dyl52q1irWRJx_6Pb9", n: 14, descripcion: "Un momento más de la entrega en Lanchez." },
  { id: "1AsKiu88eZAtwYibb7o416zfYUCNrF9Gk", n: 15, descripcion: "Regalos que viajaron hasta la sierra de Cajamarca." },
].map((v) => ({
  id: `lanchez-2026-${v.n}`,
  n: v.n,
  titulo: `Misión Lanchez, video ${v.n}`,
  anio: "2026",
  lugar: "Centro Poblado Lanchez · Niepos · Cajamarca",
  lugarCorto: "Lanchez",
  enfoque: v.enfoque,
  descripcion: v.descripcion,
  thumb: driveImg(v.id, 800),
  embedUrl: driveVideo(v.id),
}));

const VIDEOS_PAMPA_JULIAN = [
  { id: "1xymlkSybEFxpcmb0fnxdD_Z7IMdg4e98", n: 1, descripcion: "Llegada y encuentro con la Comunidad Nativa Pampa Julián en Pichanaki." },
  { id: "1MsbNIvURloXl3CGPYskic4WaOJaRqAWc", n: 2, descripcion: "Momentos de alegría compartiendo con los niños de Pampa Julián." },
  { id: "1pYog1mlpQ0SY1eUf7zjS3_2av3pseBs0", n: 3, descripcion: "Jornada solidaria y entrega de regalos en la selva central." },
  { id: "1nw2Q6S84mfSIm-fGUw0llTwSF48XAcBB", n: 4, descripcion: "Actividades comunitarias y sonrisas junto a las familias." },
  { id: "1taWYnLdBRpQztSzJklodwLwIhTeLRtSw", n: 5, descripcion: "Instantes de fe, unión y servicio fraterno en Pichanaki." },
  { id: "1iP9XF7iFZeH3fhVdJt0crwARS8Sug1kX", n: 6, descripcion: "Resumen de la jornada navideña en Comunidad Nativa Pampa Julián." },
  { id: "1YXWrpA1Qn59AUw4wWgybRlX3T4a_EboY", n: 7, descripcion: "Voluntarios compartiendo con niños y padres de familia." },
  { id: "1hu_L8j-m-bK2o7h0OQrFe1BBlpw0TOMU", n: 8, descripcion: "Cierre de misión y despedida llena de gratitud en Pampa Julián." },
].map((v) => ({
  id: `pampa-julian-2024-${v.n}`,
  n: v.n,
  titulo: `Misión Pampa Julián, video ${v.n}`,
  anio: "2024",
  lugar: "Comunidad Nativa Pampa Julián · Pichanaki",
  lugarCorto: "Pampa Julián",
  descripcion: v.descripcion,
  thumb: driveImg(v.id, 800),
  embedUrl: driveVideo(v.id),
}));

export const GRUPOS_VIDEOS = [
  { anio: "2026", titulo: "Centro Poblado Lanchez, Cajamarca", videos: VIDEOS_LANCHEZ },
  { anio: "2024", titulo: "Comunidad Nativa Pampa Julián, Pichanaki", videos: VIDEOS_PAMPA_JULIAN },
];

export const VIDEOS_MISION = GRUPOS_VIDEOS.flatMap((g) => g.videos);

export const MISIONES = [
  {
    id: "campanas-navidenas",
    titulo: "Campañas Navideñas Solidarias",
    categoria: "Caridad",
    ubicacion: "Comunidades del Perú",
    frecuencia: "Cada año desde 2012",
    imagen: driveImg("1qFLa9RsECzmCYGLZFyF0oUGfP-efbDDE", 900),
    resumen:
      "Compartimos regalos, chocolatadas, sonrisas y momentos de felicidad con niños y familias necesitadas.",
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