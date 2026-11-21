import playaDelfines from '../assets/playa-delfines.webp'
import elRey from '../assets/el-rey.webp'
import mercado28 from '../assets/mercado-28.webp'
import lagunaNichupte from '../assets/laguna-nichupte.webp'

export type Categoria = 'Playa' | 'Cultura' | 'Gastronomía' | 'Aventura' | 'Naturaleza'

export interface Actividad {
  id: string
  categoria: Categoria
  titulo: string
  descripcion: string
  detalle: string
  /** Precio en pesos mexicanos. 0 = gratis. Para "Desde $X" se usa el precio base. */
  precioMXN: number
  precioEtiqueta: string
  /** Distancia aproximada desde el centro de Cancún. */
  distanciaKm: number
  calificacion: number
  imagen?: string
  horario: string
  duracion: string
  consejos: string[]
  /** Texto que se manda a Google Maps para "Cómo llegar". */
  busquedaMapa: string
  /** Palabras extra para que el buscador la encuentre. */
  etiquetas: string[]
  /** Punta del pin en el mapa ilustrado (viewBox 330x300). */
  pin: { x: number; y: number }
}

// NOTA: precios, horarios y distancias son aproximados y de ejemplo.
// Confírmalos antes de publicar la app.
export const ACTIVIDADES: Actividad[] = [
  {
    id: 'playa-delfines',
    categoria: 'Playa',
    titulo: 'Playa Delfines y El Mirador',
    descripcion: 'Arena clara, mar turquesa y una vista inolvidable desde el mirador.',
    detalle:
      'Una de las playas públicas más famosas de la Zona Hotelera. Tiene arena blanca, oleaje moderado y el letrero de colores de Cancún para tomarte la foto. Es gratis y se puede ir en transporte público.',
    precioMXN: 0,
    precioEtiqueta: 'Gratis',
    distanciaKm: 12.8,
    calificacion: 4.9,
    imagen: playaDelfines,
    horario: 'Todo el día (mejor temprano)',
    duracion: '2 a 4 horas',
    consejos: ['Llega antes de las 10:00 para evitar multitud.', 'Lleva bloqueador y agua, hay poca sombra.', 'Revisa la bandera: si es roja, no te metas al mar.'],
    busquedaMapa: 'Playa Delfines Cancún',
    etiquetas: ['playa delfines', 'mar', 'mirador', 'arena', 'gratis'],
    pin: { x: 239, y: 235 },
  },
  {
    id: 'el-rey',
    categoria: 'Cultura',
    titulo: 'Zona Arqueológica El Rey',
    descripcion: 'Camina entre vestigios mayas rodeados de palmeras y naturaleza.',
    detalle:
      'Pequeño sitio maya dentro de la Zona Hotelera, famoso por sus iguanas y por la estatua del "Rey". Se recorre con calma en poco tiempo y es ideal para combinar con una playa cercana.',
    precioMXN: 75,
    precioEtiqueta: '$75 MXN',
    distanciaKm: 11.2,
    calificacion: 4.7,
    imagen: elRey,
    horario: '8:00 a 16:30',
    duracion: '1 hora',
    consejos: ['Ve en la mañana, hace menos calor.', 'Usa repelente y calzado cómodo.', 'No toques ni alimentes a las iguanas.'],
    busquedaMapa: 'Zona Arqueológica El Rey Cancún',
    etiquetas: ['maya', 'ruinas', 'historia', 'arqueologia', 'iguanas'],
    pin: { x: 250, y: 150 },
  },
  {
    id: 'mercado-28',
    categoria: 'Gastronomía',
    titulo: 'Sabores y artesanías de Mercado 28',
    descripcion: 'Prueba antojitos locales y descubre coloridas piezas hechas a mano.',
    detalle:
      'Mercado tradicional en el centro, con puestos de artesanías, ropa, recuerdos y fondas de comida mexicana. Aquí es normal regatear en las artesanías.',
    precioMXN: 180,
    precioEtiqueta: 'Desde $180 MXN',
    distanciaKm: 2.4,
    calificacion: 4.6,
    imagen: mercado28,
    horario: '9:00 a 21:00',
    duracion: '1 a 2 horas',
    consejos: ['Lleva efectivo en pesos.', 'Pregunta el precio antes de pedir.', 'Regatea con respeto en artesanías.'],
    busquedaMapa: 'Mercado 28 Cancún',
    etiquetas: ['comida', 'antojitos', 'artesanias', 'compras', 'tacos', 'centro'],
    pin: { x: 112, y: 135 },
  },
  {
    id: 'laguna-nichupte',
    categoria: 'Aventura',
    titulo: 'Kayak en Laguna Nichupté',
    descripcion: 'Rema entre manglares tranquilos mientras cae la tarde caribeña.',
    detalle:
      'Recorrido en kayak entre manglares y aguas tranquilas. El atardecer es el mejor momento. Normalmente incluye chaleco salvavidas y guía.',
    precioMXN: 850,
    precioEtiqueta: 'Desde $850 MXN',
    distanciaKm: 7.1,
    calificacion: 4.8,
    imagen: lagunaNichupte,
    horario: 'Salidas de 9:00 a 17:00',
    duracion: '2 horas',
    consejos: ['Reserva con anticipación.', 'Lleva ropa que se pueda mojar.', 'Usa repelente al atardecer.'],
    busquedaMapa: 'Kayak Laguna Nichupté Cancún',
    etiquetas: ['kayak', 'manglar', 'laguna', 'atardecer', 'remo'],
    pin: { x: 193, y: 128 },
  },
  {
    id: 'snorkel-arrecife',
    categoria: 'Aventura',
    titulo: 'Snorkel en el arrecife',
    descripcion: 'Nada entre peces de colores y esculturas bajo el agua en aguas cristalinas.',
    detalle:
      'Salida en lancha a un arrecife cercano a Punta Nizuc, con equipo de snorkel incluido. Es una de las actividades más populares para ver peces tropicales sin necesidad de bucear.',
    precioMXN: 650,
    precioEtiqueta: 'Desde $650 MXN',
    distanciaKm: 14,
    calificacion: 4.8,
    horario: 'Salidas de 9:00 a 15:00',
    duracion: '2 a 3 horas',
    consejos: ['Usa bloqueador biodegradable.', 'No pises ni toques el coral.', 'Confirma que incluya chaleco y equipo.'],
    busquedaMapa: 'Snorkel arrecife Punta Nizuc Cancún',
    etiquetas: ['snorkel', 'arrecife', 'buceo', 'peces', 'lancha', 'mar'],
    pin: { x: 268, y: 182 },
  },
  {
    id: 'cenotes',
    categoria: 'Naturaleza',
    titulo: 'Tour en cenotes',
    descripcion: 'Date un chapuzón en aguas cristalinas dentro de cuevas y selva.',
    detalle:
      'Excursión de día por la Ruta de los Cenotes, al sur de Cancún. Normalmente incluye transporte, entradas y chaleco. Perfecto para un día completo de naturaleza.',
    precioMXN: 1600,
    precioEtiqueta: 'Desde $1,600 MXN',
    distanciaKm: 38,
    calificacion: 4.9,
    horario: 'Salida por la mañana',
    duracion: 'Día completo',
    consejos: ['Usa bloqueador y repelente biodegradables.', 'Lleva toalla y calzado para agua.', 'Pregunta si el transporte está incluido.'],
    busquedaMapa: 'Ruta de los Cenotes Puerto Morelos',
    etiquetas: ['cenote', 'cenotes', 'cueva', 'selva', 'nadar', 'naturaleza'],
    pin: { x: 44, y: 283 },
  },
  {
    id: 'parque-palapas',
    categoria: 'Gastronomía',
    titulo: 'Parque de las Palapas',
    descripcion: 'Plaza del centro con antojitos, música y ambiente local por la tarde-noche.',
    detalle:
      'Plaza pública en el corazón de Cancún donde se juntan puestos de comida, artesanías y eventos al aire libre. Entrar es gratis y se come barato.',
    precioMXN: 0,
    precioEtiqueta: 'Gratis',
    distanciaKm: 1.1,
    calificacion: 4.5,
    horario: 'Mejor de 17:00 a 23:00',
    duracion: '1 a 2 horas',
    consejos: ['Ve en la tarde-noche, hay más ambiente.', 'Lleva efectivo para los puestos.', 'Cuida tus pertenencias en zonas con mucha gente.'],
    busquedaMapa: 'Parque de las Palapas Cancún',
    etiquetas: ['plaza', 'parque', 'antojitos', 'centro', 'comida', 'noche', 'gratis'],
    pin: { x: 152, y: 108 },
  },
  {
    id: 'museo-maya',
    categoria: 'Cultura',
    titulo: 'Museo Maya de Cancún',
    descripcion: 'Piezas originales de la cultura maya y una zona arqueológica entre la selva.',
    detalle:
      'Museo con una colección de piezas mayas de la región y un jardín con el sitio arqueológico de San Miguelito dentro del mismo complejo.',
    precioMXN: 95,
    precioEtiqueta: '$95 MXN',
    distanciaKm: 16.5,
    calificacion: 4.6,
    horario: '9:00 a 17:00',
    duracion: '1.5 a 2 horas',
    consejos: ['Es un buen plan para días de lluvia.', 'Revisa si hay descuento para estudiantes.', 'Lleva repelente para el recorrido por la zona arqueológica.'],
    busquedaMapa: 'Museo Maya de Cancún',
    etiquetas: ['museo', 'maya', 'historia', 'arqueologia', 'cultura'],
    pin: { x: 258, y: 112 },
  },
]

export const CATEGORIA_ICONO: Record<Categoria, 'playa' | 'estrella' | 'aleta' | 'cenote' | 'mapa'> = {
  Playa: 'playa',
  Cultura: 'mapa',
  Gastronomía: 'estrella',
  Aventura: 'aleta',
  Naturaleza: 'cenote',
}

export const SUGERENCIAS = [
  { nombre: 'Snorkel en arrecife', icono: 'aleta' as const, consulta: 'snorkel' },
  { nombre: 'Tour en cenotes', icono: 'cenote' as const, consulta: 'cenote' },
  { nombre: 'Visita a Playa Delfines', icono: 'playa' as const, consulta: 'playa delfines' },
]
