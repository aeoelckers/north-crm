export type Empresa = {
  id: number;
  nombre: string;
  rubro: string;
  tipo_cliente: string;
  tamano: string;
  notas?: string;
};

export type Oportunidad = {
  id: number;
  empresa_id: number;
  empresa_nombre: string;
  nombre_oportunidad: string;
  descripcion_dolor: string;
  hipotesis_solucion: string;
  linea_negocio: "seguridad" | "modular" | "data" | "flota" | "otro";
  prioridad: "alta" | "media" | "baja";
  probabilidad: "alta" | "media" | "baja";
  tamano_estimado: "small" | "medium" | "large";
  estado:
    | "backlog"
    | "analizando"
    | "conversacion"
    | "propuesta"
    | "piloto"
    | "cerrado_ganado"
    | "cerrado_perdido";
};

export type Idea = {
  id: number;
  idea: string;
  categoria: "seguridad" | "modular" | "data" | "logistica" | "otro";
  potencial: "alto" | "medio" | "bajo";
  notas?: string;
};

export const mockEmpresas: Empresa[] = [
  {
    id: 1,
    nombre: "Sitrans",
    rubro: "Logística / Minería",
    tipo_cliente: "Operador logístico",
    tamano: "grande",
    notas: "Operación en puertos y logística minera. Contacto: Diego HSE.",
  },
  {
    id: 2,
    nombre: "Ceibo – Lomas Bayas",
    rubro: "Minería",
    tipo_cliente: "Contrato minería",
    tamano: "grande",
    notas: "Operación con 96 tractos y 150 semiremolques (dato del chat).",
  },
  {
    id: 3,
    nombre: "Fastmodular",
    rubro: "Infraestructura modular",
    tipo_cliente: "Proveedor",
    tamano: "mediano",
    notas: "Soluciones modulares de rápido montaje.",
  },
  {
    id: 4,
    nombre: "Bodega Económica Chile",
    rubro: "Infraestructura / bodegas",
    tipo_cliente: "Proveedor",
    tamano: "mediano",
    notas: "Bodegas económicas, probable competencia / referencia.",
  },
  {
    id: 5,
    nombre: "NewVanCity",
    rubro: "Transporte de personal y turismo",
    tipo_cliente: "Transporte",
    tamano: "mediano",
    notas: "Oportunidad para transporte personal / minería / turismo.",
  },
];

export const mockOportunidades: Oportunidad[] = [
  {
    id: 1,
    empresa_id: 1,
    empresa_nombre: "Sitrans",
    nombre_oportunidad: "Seguridad inteligente para patios y bodegas",
    descripcion_dolor:
      "Hoy no hay cámaras ni software inteligente en faenas logísticas. Seguridad muy manual y reactiva.",
    hipotesis_solucion:
      "Implementar sistema de cámaras con analíticos y panel de monitoreo remoto para reducir incidentes.",
    linea_negocio: "seguridad",
    prioridad: "alta",
    probabilidad: "alta",
    tamano_estimado: "large",
    estado: "analizando",
  },
  {
    id: 2,
    empresa_id: 2,
    empresa_nombre: "Ceibo – Lomas Bayas",
    nombre_oportunidad: "Optimización de mantenimiento de flota",
    descripcion_dolor:
      "96 tractos y 150 semiremolques con mantenimiento cada 6 meses y 300MM anuales de costo.",
    hipotesis_solucion:
      "Plataforma de seguimiento y optimización de mantenciones, priorizando criticidad y datos de uso.",
    linea_negocio: "flota",
    prioridad: "alta",
    probabilidad: "media",
    tamano_estimado: "large",
    estado: "backlog",
  },
  {
    id: 3,
    empresa_id: 3,
    empresa_nombre: "Fastmodular",
    nombre_oportunidad: "Partner de soluciones modulares para minería/logística",
    descripcion_dolor:
      "Clientes requieren bodegas y naves rápidas sin permisos municipales completos; se importan modulares desde China.",
    hipotesis_solucion:
      "NORTH como integrador: diseño, provisión y montaje de soluciones modulares llave en mano.",
    linea_negocio: "modular",
    prioridad: "media",
    probabilidad: "media",
    tamano_estimado: "medium",
    estado: "conversacion",
  },
  {
    id: 4,
    empresa_id: 5,
    empresa_nombre: "NewVanCity",
    nombre_oportunidad:
      "Servicio de transporte de personal para faenas mineras con analytics",
    descripcion_dolor:
      "Faenas requieren transporte seguro y trazable para personal, con cumplimiento HSE y reportabilidad.",
    hipotesis_solucion:
      "Servicio integrado: transporte más reportes automáticos y trazabilidad mediante app.",
    linea_negocio: "data",
    prioridad: "media",
    probabilidad: "baja",
    tamano_estimado: "medium",
    estado: "backlog",
  },
  {
    id: 5,
    empresa_id: 4,
    empresa_nombre: "Bodega Económica Chile",
    nombre_oportunidad: "Estudio de mercado bodegas modulares",
    descripcion_dolor:
      "Mercado de bodegas y carpas modulares está creciendo por rapidez y menor exigencia de permisos.",
    hipotesis_solucion:
      "Mapear precios, zonas y players para diseñar propuesta propia de NORTH o partnership.",
    linea_negocio: "modular",
    prioridad: "media",
    probabilidad: "media",
    tamano_estimado: "small",
    estado: "propuesta",
  },
];

export const mockIdeas: Idea[] = [
  {
    id: 1,
    idea: "CRM propio de oportunidades y empresas B2B para minería, logística e infraestructura modular (North CRM).",
    categoria: "data",
    potencial: "alto",
    notas: "El proyecto que estás empezando ahora.",
  },
  {
    id: 2,
    idea: "Servicio de diseño y arriendo de bodegas/carros modulares sin necesidad de recepción municipal.",
    categoria: "modular",
    potencial: "alto",
  },
  {
    id: 3,
    idea: "Implementación de cámaras con inteligencia artificial para seguridad en faenas logísticas.",
    categoria: "seguridad",
    potencial: "alto",
  },
  {
    id: 4,
    idea: "Analytics de mantenimiento de flota para contratos mineros grandes (costo anual alto en mantención).",
    categoria: "data",
    potencial: "medio",
  },
  {
    id: 5,
    idea: "Data room de empresas de transporte y logística B2B en Chile (mapa de players).",
    categoria: "logistica",
    potencial: "medio",
  },
];
