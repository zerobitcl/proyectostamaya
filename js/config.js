/**
 * Proyectos Tamaya — Configuración centralizada
 * Edita aquí WhatsApp, correo, comunas y rangos referenciales por m².
 */
window.TAMAYA_CONFIG = {
  brand: {
    name: "Proyectos Tamaya",
    legalName: "Ingeniería y Construcción Tamaya",
    tagline: "Ingeniería y Construcción",
    region: "IV Región de Coquimbo"
  },

  /* Número WhatsApp en formato internacional sin + ni espacios */
  whatsapp: "56985704352",

  email: "contacto@proyectostamaya.cl",
  /* Teléfono de llamadas en formato E.164 (con +). Si usas DNI, el script externo reemplaza el texto de .dni-phone */
  phone: "+56985704352",
  phoneDisplay: "+56 9 8570 4352",

  /* Mapa liviano: el iframe solo se crea al hacer click (ver initMaps en main.js) */
  map: {
    embedUrl: "https://www.google.com/maps?q=Tamaya+386%2C+Ovalle%2C+Regi%C3%B3n+de+Coquimbo%2C+Chile&z=9&output=embed",
    linkUrl: "https://www.google.com/maps/search/?api=1&query=Tamaya+386%2C+Ovalle%2C+Regi%C3%B3n+de+Coquimbo%2C+Chile"
  },

  address: {
    street: "Tamaya 386, Of. 4",
    locality: "Ovalle",
    region: "Coquimbo",
    country: "CL"
  },

  siteUrl: "https://proyectostamaya.cl",

  comunas: [
    "La Serena",
    "Coquimbo",
    "Ovalle",
    "Vicuña",
    "Illapel",
    "Salamanca",
    "Los Vilos",
    "Andacollo",
    "Paiguano",
    "Río Hurtado",
    "Monte Patria",
    "Combarbalá",
    "Punitaqui",
    "Canela"
  ],

  /* Rangos referenciales CLP por m² — editables */
  pricing: {
    base: {
      id: "base",
      label: "Nivel Base / Obra Gruesa",
      from: 250000,
      to: 350000,
      unit: "CLP/m²",
      summary: "Estructura (Vulcometal / albañilería / madera impregnada), radier base y techumbre funcional."
    },
    estandar: {
      id: "estandar",
      label: "Nivel Estándar",
      from: 450000,
      to: 650000,
      unit: "CLP/m²",
      summary: "Terminaciones interiores/exteriores, cerámica, ventanas termopanel estándar, instalaciones eléctricas y sanitarias."
    },
    premium: {
      id: "premium",
      label: "Nivel Premium / Llave en Mano",
      from: 750000,
      to: 1100000,
      unit: "CLP/m²",
      summary: "Porcelanato, PVC termopanel, aislación térmica reforzada, protección anticorrosiva costera, artefactos y grifería superior."
    }
  },

  services: [
    {
      slug: "construccion-casas", path: "/servicios/construccion-casas/",
      name: "Construcción de casas",
      short: "Casas desde cero"
    },
    {
      slug: "ampliaciones", path: "/servicios/ampliaciones/",
      name: "Ampliaciones de casas",
      short: "Ampliaciones"
    },
    {
      slug: "remodelacion-casas", path: "/servicios/remodelacion-casas/",
      name: "Remodelación de casas",
      short: "Remodelaciones"
    },
    {
      slug: "piscinas", path: "/servicios/piscinas/",
      name: "Piscinas",
      short: "Piscinas"
    },
    {
      slug: "quinchos", path: "/servicios/quinchos/",
      name: "Quinchos",
      short: "Quinchos"
    },
    {
      slug: "techumbres", path: "/servicios/techumbres/",
      name: "Techumbres",
      short: "Techumbres"
    },
    {
      slug: "banos-cocinas", path: "/servicios/banos-cocinas/",
      name: "Baños y cocinas",
      short: "Baños y cocinas"
    },
    {
      slug: "radieres-cierres", path: "/servicios/radieres-cierres/",
      name: "Radieres y cierres",
      short: "Radieres y cierres"
    },
    {
      slug: "cobertizos-pergolas", path: "/servicios/cobertizos-pergolas/",
      name: "Cobertizos y pérgolas",
      short: "Cobertizos"
    },
    {
      slug: "reparaciones", path: "/servicios/reparaciones/",
      name: "Reparaciones y obras menores",
      short: "Obras menores"
    }
  ]
};
