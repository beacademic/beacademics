/**
 * Los cuatro momentos de la landing de SyncroEdu. Textos tomados del dosier comercial del 16-12-2026:
 * no agregar funciones que el producto no tenga ni citar como resultados las cifras de las capturas
 * (el «Colegio Demo Araucarias» es ficticio).
 */
export type Imagen = { src: string; alt: string; width: number; height: number };
export type Funcion = { titulo: string; texto: string; plan: string; nuevo?: boolean };

export interface Momento {
    id: string;
    nombre: string;
    titulo: string;
    texto: string;
    funciones: Funcion[];
    imagenes: Imagen[];
    mensaje: string;
}

const TODOS = 'Todos los planes';
const ADICIONAL = 'Gestión y Red, o adicional en Horarios';
const GESTION = 'Gestión y Red';

export const MOMENTOS: Momento[] = [
    {
        id: 'planificar',
        nombre: 'Planificar',
        titulo: 'El horario y los contratos del año, cuadrados',
        texto: 'El colegio piloto pasó de unas 3 semanas a 1-3 días hábiles para armar su horario, según reportó. El motor propone el horario completo y usted hace el ajuste fino.',
        funciones: [
            { titulo: 'Generador de horarios', texto: 'Una propuesta sin choques según disponibilidad, topes por día, salas y co-docencia PIE. Se ajusta arrastrando bloques y pasa directo al horario de cada docente.', plan: TODOS },
            { titulo: 'Proporción 65/35 y 60/40', texto: 'Semáforo por docente con la tabla oficial: 65/35 como regla general y 60/40 en 1° a 4° básico con 80 % o más de alumnos prioritarios.', plan: TODOS },
            { titulo: 'Cargas horarias en masa', texto: 'La carga horaria de todos los docentes en un solo PDF, con el logo del colegio, el mensaje de Dirección y la firma del director o directora.', plan: TODOS, nuevo: true },
            { titulo: 'Contrato compuesto y Excel de contabilidad', texto: 'Horas base más otras piezas, como un complemento SEP, con su subvención. El detalle sale en Excel para remuneraciones.', plan: TODOS, nuevo: true },
        ],
        imagenes: [
            { src: '/syncroedu/cargas-horarias-en-masa.webp', alt: 'Tres cargas horarias docentes emitidas en una sola descarga, con la firma de la directora', width: 1400, height: 651 },
            { src: '/syncroedu/marco-legal.webp', alt: 'Marco Legal y Estado Horario de una docente: 26 horas de aula, contrato sugerido de 30 horas y bolsa no lectiva de 8 h 27 min', width: 1600, height: 597 },
        ],
        mensaje: 'Hola, quiero ver cómo SyncroEdu arma el horario y las cargas horarias de mi colegio',
    },
    {
        id: 'operar',
        nombre: 'Operar',
        titulo: 'Son las 7:45 y falta un docente',
        texto: 'El Modo Emergencia muestra sus clases del día y quién puede cubrir cada una. Durante la jornada, usted sabe qué cursos están cubiertos y dónde está cada persona.',
        funciones: [
            { titulo: 'Reemplazos y Modo Emergencia', texto: 'Asigne la jornada completa de una vez. Queda el registro en PDF y el balance de horas de cada docente.', plan: ADICIONAL },
            { titulo: 'Centro de mando y «¿Dónde está?»', texto: 'Continuidad del aula, personal disponible y ubicación de cada persona a la hora que elija.', plan: ADICIONAL },
            { titulo: 'Ronda de Aula y Radar de Patios', texto: 'Registre en un toque si la clase comenzó a la hora o si un patio quedó sin vigilancia.', plan: GESTION },
            { titulo: 'Asistentes de la educación', texto: 'Jornada, colaciones y turnos rotativos, incluso los que cruzan la medianoche.', plan: TODOS, nuevo: true },
            { titulo: 'App móvil para directivos', texto: 'En preparación. Aún no está en App Store ni Google Play.', plan: 'Gestión y Red, cuando se publique' },
        ],
        imagenes: [
            { src: '/syncroedu/modo-emergencia.webp', alt: 'Modo Emergencia: las cuatro clases de una docente ausente con un reemplazante sugerido para cada una', width: 1200, height: 1048 },
            { src: '/syncroedu/ronda-de-aula.webp', alt: 'Ronda de Aula: estado de cada curso en el bloque, con reemplazos y co-docencia PIE', width: 1400, height: 799 },
            { src: '/Dashboard-movil.webp', alt: 'App móvil de SyncroEdu, en preparación, con el resumen operativo y la cobertura de reemplazos del día', width: 1600, height: 1231 },
        ],
        mensaje: 'Hola, quiero ver cómo SyncroEdu gestiona reemplazos y la jornada diaria',
    },
    {
        id: 'acompanar',
        nombre: 'Acompañar',
        titulo: 'De la visita de aula a una conversación que sirve',
        texto: 'El Marco para la Buena Enseñanza ya está cargado. Observe, converse, acuerde mejoras y entregue un informe para firmar.',
        funciones: [
            { titulo: 'Agenda de visitas', texto: 'Propone a quién visitar y cuándo conversar según los horarios, sin usar la hora de preparación de la enseñanza.', plan: GESTION, nuevo: true },
            { titulo: 'Registro en pocos toques', texto: '105 descriptores del Marco para la Buena Enseñanza y 64 de Educación Parvularia, más los indicadores propios del colegio.', plan: GESTION, nuevo: true },
            { titulo: 'Compromisos con plazo', texto: 'Retroalimentación, acuerdos de mejora y seguimiento, con una pauta de co-docencia cuando hay docente PIE en la sala.', plan: GESTION, nuevo: true },
            { titulo: 'Informes', texto: 'Informe para firmar de cada docente y un insumo sin nombres para el plan de formación.', plan: GESTION, nuevo: true },
        ],
        imagenes: [
            { src: '/syncroedu/acompanamiento-visita.webp', alt: 'Registro de una visita de aula con indicadores del Marco para la Buena Enseñanza', width: 1400, height: 856 },
            { src: '/syncroedu/acompanamiento-agenda.webp', alt: 'Agenda de acompañamiento: visitas sugeridas, conversaciones pendientes y compromisos por vencer', width: 1400, height: 921 },
        ],
        mensaje: 'Hola, quiero ver el Acompañamiento Docente de SyncroEdu',
    },
    {
        id: 'decidir',
        nombre: 'Decidir',
        titulo: '¿Vamos mejor que el año pasado? ¿Y que colegios como el nuestro?',
        texto: 'Dotación, ausentismo, costos y PIE, calculados con los datos que el colegio ya registra.',
        funciones: [
            { titulo: 'Dotación Comparada', texto: 'Su dotación junto a la de colegios similares, con datos abiertos del Ministerio de Educación y un simulador. Es una referencia para conversar, no una recomendación de contratar o desvincular.', plan: GESTION, nuevo: true },
            { titulo: 'Comparativo Anual', texto: '99 indicadores calculados con la misma fórmula cada año, con mejoras y alertas, en PDF y CSV.', plan: GESTION, nuevo: true },
            { titulo: 'Analítica de personas', texto: 'Ausentismo, factor Bradford, clases perdidas, ocupación docente y proyección de costos.', plan: GESTION },
            { titulo: 'Auditoría PIE', texto: 'Horas que exige el Decreto 170 curso a curso, planificación financiera e informe técnico en PDF.', plan: ADICIONAL },
        ],
        imagenes: [
            { src: '/syncroedu/dotacion-comparada.webp', alt: 'Dotación Comparada: cada grupo de funcionarios frente a la mediana y el rango habitual de colegios similares', width: 1400, height: 1042 },
            { src: '/syncroedu/comparativo-anual.webp', alt: 'Comparativo Anual: mejoras, alertas y tendencia del ausentismo docente', width: 1400, height: 727 },
        ],
        mensaje: 'Hola, quiero ver la analítica y la Dotación Comparada de SyncroEdu',
    },
];
