import {
  Activity,
  Car,
  CircleDot,
  Cog,
  Compass,
  Disc,
  ShieldAlert,
  Sparkles,
  Tractor,
  Truck,
  Wrench,
} from 'lucide-react';

export const BUSINESS_INFO = {
  name: 'Servicio Automotriz Don Tito',
  shortName: 'Don Tito',
  tagline: 'Los mismos de siempre ahora con otra cara',
  location: {
    route: 'Ruta H66, Km 62',
    locality: 'El Manzano, Las Cabras',
    region: "Región de O'Higgins, Chile",
    fullAddress: "Ruta H66, Km 62, El Manzano, Las Cabras, Región de O'Higgins, Chile",
    reference: '200 metros al sur de la estación de servicio Copec',
    shortReference: '200 m al sur de Copec · El Manzano',
    googleMapsUrl: 'https://maps.app.goo.gl/NghrJUqFUvNd5CMXA',
    wazeUrl:
      'https://waze.com/ul?q=Ruta%20H66%20Km%2062%2C%20El%20Manzano%2C%20Las%20Cabras%2C%20Chile&navigate=yes',
  },
  contact: {
    phoneDisplay: '+56 9 8721 6443',
    phoneHref: 'tel:+56987216443',
    whatsappPhone: '56987216443',
    whatsappBaseUrl: 'https://wa.me/56987216443',
    instagramHandle: '@dontitocarservice',
    instagramUrl: 'https://www.instagram.com/dontitocarservice/',
  },
};

/**
 * Genera el enlace directo a WhatsApp del taller con mensaje opcional codificado.
 *
 * @param {string} [message]
 * @returns {string}
 */
export function buildWhatsAppUrl(message) {
  if (!message) {
    return BUSINESS_INFO.contact.whatsappBaseUrl;
  }
  return `${BUSINESS_INFO.contact.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { href: '#sintomas', label: '¿Qué pasó?' },
  { href: '#cotizador', label: 'Servicios' },
  { href: '#ubicacion', label: 'Ubicación y horarios' },
  { href: '#faq', label: 'Preguntas' },
];

export const VEHICLES = [
  {
    id: 'auto',
    label: 'Vehículo',
    hint: 'Autos, SUV y camionetas',
    icon: Car,
  },
  {
    id: 'camion',
    label: 'Camión',
    hint: 'Transporte y carga en ruta',
    icon: Truck,
  },
  {
    id: 'agricola',
    label: 'Maquinaria agrícola',
    hint: 'Tractores y equipos de faena',
    icon: Tractor,
  },
];

export const SERVICES = [
  {
    id: 'mantencion',
    title: 'Mantención completa',
    description:
      'Revisión general, cambios de aceite y filtros para mantener tu unidad respondiendo en ruta.',
    icon: Wrench,
    supportedVehicles: ['Vehículo', 'Camión', 'Maquinaria agrícola'],
    supportedVehicleIds: ['auto', 'camion', 'agricola'],
  },
  {
    id: 'neumaticos',
    title: 'Neumáticos',
    description:
      'Opciones y montaje según exigencia de carretera, carga o trabajo agrícola.',
    icon: CircleDot,
    supportedVehicles: ['Vehículo', 'Camión', 'Maquinaria agrícola'],
    supportedVehicleIds: ['auto', 'camion', 'agricola'],
  },
  {
    id: 'alineacion',
    title: 'Alineación',
    description:
      'Ajuste de dirección para evitar desgaste irregular y mejorar el control en la H66.',
    icon: Compass,
    supportedVehicles: ['Vehículo', 'Camión'],
    supportedVehicleIds: ['auto', 'camion'],
  },
  {
    id: 'balanceo',
    title: 'Balanceo',
    description:
      'Corrección de vibraciones en rueda para un rodaje parejo y mayor vida útil.',
    icon: Disc,
    supportedVehicles: ['Vehículo', 'Camión'],
    supportedVehicleIds: ['auto', 'camion'],
  },
  {
    id: 'vulcanizacion',
    title: 'Vulcanización',
    description:
      'Reparación rápida de pinchazos y daños en neumáticos para seguir avanzando.',
    icon: ShieldAlert,
    supportedVehicles: ['Vehículo', 'Camión', 'Maquinaria agrícola'],
    supportedVehicleIds: ['auto', 'camion', 'agricola'],
  },
  {
    id: 'repuestos',
    title: 'Repuestos',
    description:
      'Piezas y componentes de recambio para resolver mantenciones y fallas sin perder tiempo.',
    icon: Cog,
    supportedVehicles: ['Vehículo', 'Camión', 'Maquinaria agrícola'],
    supportedVehicleIds: ['auto', 'camion', 'agricola'],
  },
  {
    id: 'accesorios',
    title: 'Accesorios',
    description:
      'Equipamiento complementario y detalles prácticos para tu vehículo o equipo.',
    icon: Sparkles,
    supportedVehicles: ['Vehículo', 'Camión', 'Maquinaria agrícola'],
    supportedVehicleIds: ['auto', 'camion', 'agricola'],
  },
];

export const SYMPTOMS = [
  {
    id: 'pinchazo',
    title: 'Pinchazo o pérdida de aire',
    description: 'Neumático bajo, corte o pinchazo en plena ruta o faena.',
    serviceLabel: 'Vulcanización',
    serviceIds: ['vulcanizacion'],
    icon: ShieldAlert,
  },
  {
    id: 'vibracion',
    title: 'Vibra el volante en carretera',
    description: 'Vibración al acelerar o mantener velocidad en ruta.',
    serviceLabel: 'Balanceo + Alineación',
    serviceIds: ['balanceo', 'alineacion'],
    icon: Activity,
  },
  {
    id: 'direccion',
    title: 'Se carga hacia un lado',
    description: 'El vehículo tiende a desviarse o gasta disparejo los neumáticos.',
    serviceLabel: 'Alineación',
    serviceIds: ['alineacion'],
    icon: Compass,
  },
  {
    id: 'desgaste',
    title: 'Neumáticos gastados o resecos',
    description: 'Necesitas recambio o montaje acorde al uso y carga.',
    serviceLabel: 'Neumáticos',
    serviceIds: ['neumaticos'],
    icon: CircleDot,
  },
  {
    id: 'kilometraje',
    title: 'Toca mantención o chequeo',
    description: 'Revisión periódica antes de salir a trabajar o viajar.',
    serviceLabel: 'Mantención completa',
    serviceIds: ['mantencion'],
    icon: Wrench,
  },
  {
    id: 'recambio',
    title: 'Necesito un repuesto o accesorio',
    description: 'Buscas un componente específico o equipamiento para tu unidad.',
    serviceLabel: 'Repuestos + Accesorios',
    serviceIds: ['repuestos', 'accesorios'],
    icon: Cog,
  },
];

export const WEEKLY_SCHEDULE = [
  {
    dayIndex: 1,
    day: 'Lunes',
    morning: '09:00 – 14:00',
    afternoon: '15:00 – 18:30',
    note: null,
    isClosed: false,
  },
  {
    dayIndex: 2,
    day: 'Martes',
    morning: '09:00 – 14:00',
    afternoon: '15:00 – 18:30',
    note: null,
    isClosed: false,
  },
  {
    dayIndex: 3,
    day: 'Miércoles',
    morning: '09:00 – 14:00',
    afternoon: '15:00 – 17:00',
    note: 'Cierre 17:00',
    isClosed: false,
  },
  {
    dayIndex: 4,
    day: 'Jueves',
    morning: '09:00 – 14:00',
    afternoon: '15:00 – 18:30',
    note: null,
    isClosed: false,
  },
  {
    dayIndex: 5,
    day: 'Viernes',
    morning: '09:00 – 14:00',
    afternoon: '15:00 – 18:30',
    note: null,
    isClosed: false,
  },
  {
    dayIndex: 6,
    day: 'Sábado',
    morning: '09:00 – 14:00',
    afternoon: '—',
    note: 'Solo mañana',
    isClosed: false,
  },
  {
    dayIndex: 0,
    day: 'Domingo',
    morning: 'Cerrado',
    afternoon: 'Cerrado',
    note: null,
    isClosed: true,
  },
];

export const FAQ_ITEMS = [
  {
    id: 'unidades',
    question: '¿Qué tipo de vehículos atienden en el taller?',
    answer:
      'Atendemos Vehículos particulares, Camiones de transporte/carga y Maquinaria agrícola. Puedes elegir tu tipo de unidad en el armador de cotización para enviar el detalle exacto por WhatsApp.',
  },
  {
    id: 'ubicacion',
    question: '¿Dónde están ubicados exactamente en El Manzano?',
    answer:
      'Estamos en la Ruta H66, Km 62, El Manzano, Las Cabras, Región de O’Higgins. Como referencia rápida, nos encuentras 200 metros al sur de la estación de servicio Copec.',
  },
  {
    id: 'horarios',
    question: '¿Tienen horario de colación o días con cierre distinto?',
    answer:
      'Sí. De lunes a viernes hacemos pausa de colación entre 14:00 y 15:00. Lunes, martes, jueves y viernes cerramos a las 18:30; los miércoles cerramos a las 17:00; los sábados atendemos en jornada continua de 09:00 a 14:00 y los domingos permanece cerrado.',
  },
  {
    id: 'cotizar',
    question: '¿Cómo funciona la cotización por WhatsApp?',
    answer:
      'Selecciona tu unidad (Vehículo, Camión o Maquinaria agrícola) y marca uno o más servicios de la lista. Se habilitará la barra inferior con el resumen listo para abrir WhatsApp al +56 9 8721 6443 sin tener que escribir todo desde cero.',
  },
  {
    id: 'urgencia',
    question: '¿Puedo escribir o llamar si tuve un pinchazo en la Ruta H66?',
    answer:
      'Sí. Si estás en ruta o faena con un pinchazo o problema urgente, usa el botón de WhatsApp o llama directo al +56 9 8721 6443 dentro del horario de atención para coordinar tu llegada al taller.',
  },
];
