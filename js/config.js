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
  whatsapp: "56912345678",

  email: "contacto@proyectostamaya.cl",
  phoneDisplay: "+56 9 1234 5678",

  address: {
    street: "La Serena, Región de Coquimbo",
    locality: "La Serena",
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
      summary: "Estructura (Metalcon / albañilería / madera impregnada), radier base y techumbre funcional."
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
      slug: "construccion-casas-cuarta-region",
      name: "Construcción de casas",
      short: "Casas desde cero"
    },
    {
      slug: "ampliaciones-casas-cuarta-region",
      name: "Ampliaciones de casas",
      short: "Ampliaciones"
    },
    {
      slug: "remodelacion-casas-cuarta-region",
      name: "Remodelación de casas",
      short: "Remodelaciones"
    },
    {
      slug: "construccion-reparacion-piscinas-cuarta-region",
      name: "Piscinas",
      short: "Piscinas"
    },
    {
      slug: "construccion-quinchos-cuarta-region",
      name: "Quinchos",
      short: "Quinchos"
    },
    {
      slug: "instalacion-reparacion-techumbres-cuarta-region",
      name: "Techumbres",
      short: "Techumbres"
    },
    {
      slug: "remodelacion-banos-cocinas-cuarta-region",
      name: "Baños y cocinas",
      short: "Baños y cocinas"
    },
    {
      slug: "radieres-cierres-perimetrales-cuarta-region",
      name: "Radieres y cierres",
      short: "Radieres y cierres"
    },
    {
      slug: "cobertizos-pergolas-cuarta-region",
      name: "Cobertizos y pérgolas",
      short: "Cobertizos"
    },
    {
      slug: "reparaciones-obras-menores-cuarta-region",
      name: "Reparaciones y obras menores",
      short: "Obras menores"
    }
  ]
};
