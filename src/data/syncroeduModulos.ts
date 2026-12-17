/**
 * Páginas por módulo de SyncroEdu (/syncroedu/<slug>/). Cada una apunta a una búsqueda distinta de
 * colegios chilenos. El texto sale de lo que ya publica la página principal de SyncroEdu y de sus
 * preguntas frecuentes (planes, funciones, caso piloto): no agregar funciones que el producto no tenga.
 *
 * Los títulos y descripciones para buscadores están en src/seo/routes.json.
 */
export type Plan = 'Horarios' | 'Gestión';

export interface ModuloSyncroEdu {
    slug: string;
    /** Nombre corto para enlaces y migas de pan. */
    nombre: string;
    badge: string;
    h1: string;
    intro: string;
    imagen: { src: string; alt: string; width: number; height: number };
    problemaTitulo: string;
    problemas: { titulo: string; texto: string }[];
    solucionTitulo: string;
    solucionTexto: string;
    funciones: string[];
    /** Funciones que merecen su propia captura. */
    detalles?: { titulo: string; texto: string; imagen: ModuloSyncroEdu['imagen'] }[];
    planes: Plan[];
    planNota: string;
    faqs: { q: string; a: string }[];
}

export const MODULOS: ModuloSyncroEdu[] = [
    {
        slug: 'horarios-escolares',
        nombre: 'Horarios escolares',
        badge: 'MÓDULO · GENERACIÓN DE HORARIOS',
        h1: 'Generador de horarios para colegios en Chile, con validación normativa',
        intro:
            'SyncroEdu es un software de horarios escolares que genera el horario de su colegio respetando las variables pedagógicas y, al mismo tiempo, revisa que cada docente cumpla la proporción lectiva y no lectiva de la Ley 20.903. La UTP pasa de semanas de planillas a un horario listo en días.',
        imagen: {
            src: '/Generador.webp',
            alt: 'Pantalla de generación de horario de SyncroEdu con barra de progreso',
            width: 1600,
            height: 880,
        },
        problemaTitulo: 'Por qué armar el horario a mano es un riesgo',
        problemas: [
            {
                titulo: 'La UTP colapsada al inicio del año',
                texto: 'Elaborar la malla horaria a mano toma semanas, con fórmulas frágiles en Excel y revisiones repetitivas que no contemplan las exigencias contractuales de la legislación chilena.',
            },
            {
                titulo: 'Horarios que no cuadran con los contratos',
                texto: 'Un horario hecho en planillas no muestra si un docente quedó con más horas de aula de las permitidas. El error aparece recién en la fiscalización o en remuneraciones.',
            },
            {
                titulo: 'Doble traspaso de datos',
                texto: 'El horario se arma en una herramienta y se copia a otra para cargas horarias y contratos, con errores de transcripción en cada cambio.',
            },
        ],
        solucionTitulo: 'Cómo genera el horario SyncroEdu',
        solucionTexto:
            'El motor de optimización resuelve el horario en minutos considerando disponibilidad docente, topes de asignaturas por día, salas especializadas y bloques de co-docencia PIE. Después, el editor permite mover bloques y cambiar salas, y el sistema avisa al instante si el cambio genera un conflicto legal o pedagógico.',
        funciones: [
            'Generación automática respetando disponibilidad docente, topes por día y salas especializadas.',
            'Bloques de co-docencia PIE coordinados entre profesores de aula y especialistas.',
            'Validación de la proporción 65/35 de cada docente mientras se arma el horario.',
            'Editor interactivo con registro auditable de cada modificación.',
            'Envío automático de la malla horaria aprobada a los docentes.',
        ],
        planes: ['Horarios', 'Gestión'],
        planNota: 'El generador de horarios viene desde el Plan Horarios, junto con las cargas horarias y los horarios de cursos.',
        faqs: [
            {
                q: '¿Reemplaza a Excel y a generadores como aSc Horarios?',
                a: 'Sí. SyncroEdu une la generación de la malla horaria con la validación de las Leyes 20.903, 21.625 y 19.070 y con la gestión de reemplazos, así se evita duplicar planillas y el riesgo de error humano.',
            },
            {
                q: '¿SyncroEdu sirve para optimizar los horarios docentes?',
                a: 'Sí. El generador considera la disponibilidad, las horas máximas por día y las horas consecutivas de cada docente, y reduce las horas muertas. La UTP puede ajustar la propuesta a mano antes de aprobarla.',
            },
            {
                q: '¿Qué datos se necesitan para generar el horario?',
                a: 'La dotación y sus contratos, las salas, las asignaturas de cada curso y las restricciones, como la disponibilidad docente y los bloques de co-docencia PIE.',
            },
            {
                q: '¿Cuánto se demora en tener el horario?',
                a: 'En el colegio piloto (particular subvencionado con JEC, 62 docentes y más de 900 alumnos) la confección pasó de 3 semanas a entre 1 y 3 días hábiles.',
            },
            {
                q: '¿Qué pasa si hay que cambiar el horario a mitad de año?',
                a: 'El editor permite mover bloques y cambiar salas en segundos. El sistema revisa si el cambio genera un conflicto legal o pedagógico y guarda un registro de cada modificación.',
            },
        ],
    },
    {
        slug: 'cumplimiento-normativo',
        nombre: 'Cumplimiento normativo',
        badge: 'MÓDULO · VALIDACIÓN NORMATIVA',
        h1: 'Cumplimiento normativo docente: Ley 20.903 y proporción 65/35',
        intro:
            'SyncroEdu revisa en tiempo real que cada docente mantenga la proporción de horas lectivas y no lectivas que exige la legislación chilena (Leyes 20.903, 21.625 y 19.070), para corregir a tiempo y no enterarse en una fiscalización de la Superintendencia de Educación.',
        imagen: {
            src: '/syncroedu/marco-legal.webp',
            alt: 'Marco Legal y Estado Horario de una docente en SyncroEdu, según la tabla oficial 65/35',
            width: 1600,
            height: 597,
        },
        problemaTitulo: 'Dónde se generan los incumplimientos',
        problemas: [
            {
                titulo: 'Contratos docentes con descalce legal',
                texto: 'La Ley 20.903 fija distribuciones estrictas (65 % lectivas y 35 % no lectivas, aproximadamente). Un solo docente con sobrecarga de aula expone al colegio a multas de la Superintendencia de Educación.',
            },
            {
                titulo: 'Reglas distintas según el establecimiento',
                texto: 'En establecimientos con 80 % o más de alumnos prioritarios, los docentes de 1° a 4° básico tienen un tope de aula menor. Llevar ambas reglas en planillas es propenso a errores.',
            },
            {
                titulo: 'Desconexión entre UTP y Administración',
                texto: 'La información horaria llega tarde a remuneraciones y sin concordancia contractual, lo que produce anexos fuera de plazo y errores en liquidaciones.',
            },
        ],
        solucionTitulo: 'Cómo valida la normativa SyncroEdu',
        solucionTexto:
            'Cada docente aparece con un semáforo de cumplimiento según su contrato y su carga de aula, con la regla general 65/35 y la regla para primer ciclo en establecimientos con 80 % o más de alumnos prioritarios. Así la dirección ve de inmediato quién está fuera de norma y por cuánto.',
        funciones: [
            'Semáforo de cumplimiento verde, amarillo o rojo por cada docente.',
            'Regla general 65/35 y regla de primer ciclo para establecimientos con 80 % o más de prioritarios.',
            'Clasificación MINEDUC automática para anexos contractuales.',
            'Validación continua cada vez que cambia el horario o un contrato.',
        ],
        planes: ['Horarios', 'Gestión'],
        planNota: 'La alerta 65/35 viene desde el Plan Horarios. La auditoría 65/35 para fiscalización es parte del Plan Gestión.',
        faqs: [
            {
                q: '¿Qué leyes revisa SyncroEdu?',
                a: 'La distribución de la jornada docente de la Ley 20.903 y el Estatuto Docente (Ley 19.070), junto con las exigencias sobre horas no lectivas de la Ley 21.625.',
            },
            {
                q: '¿Puedo revisar un docente sin contratar SyncroEdu?',
                a: 'Sí: la calculadora gratuita de horas docentes de BE Academic entrega el máximo de horas lectivas, el recreo y las horas no lectivas de un contrato según la tabla oficial del Mineduc.',
            },
            {
                q: '¿SyncroEdu reemplaza la asesoría legal?',
                a: 'No. Es una herramienta de apoyo que detecta descalces a tiempo; las decisiones contractuales siguen siendo del sostenedor y su asesoría jurídica.',
            },
        ],
    },
    {
        slug: 'reemplazos-docentes',
        nombre: 'Reemplazos docentes',
        badge: 'MÓDULO · CONTINUIDAD EN TERRENO',
        h1: 'Gestión de reemplazos docentes para colegios',
        intro:
            'Cuando falta un docente, SyncroEdu busca en toda la dotación quién está disponible según su especialidad y sugiere el reemplazo idóneo. La dirección lo resuelve en el momento y cada cobertura queda registrada.',
        imagen: {
            src: '/Dashboard-movil.webp',
            alt: 'App móvil de SyncroEdu con el resumen operativo y la cobertura de reemplazos del día',
            width: 1600,
            height: 1231,
        },
        problemaTitulo: 'El problema de los reemplazos improvisados',
        problemas: [
            {
                titulo: 'Reemplazos por WhatsApp sin respaldo',
                texto: 'Ante ausencias de última hora, las coberturas se coordinan por mensajería informal. Sin una bitácora, el colegio queda expuesto en fiscalizaciones y reclamos laborales.',
            },
            {
                titulo: 'Cursos sin profesor',
                texto: 'Sin saber quién está libre en ese bloque, encontrar a la persona adecuada toma tiempo y el curso queda sin clase.',
            },
            {
                titulo: 'Sobrecarga que nadie mide',
                texto: 'Los reemplazos tienden a caer siempre en las mismas personas, y esa carga extra no se ve en las planillas.',
            },
        ],
        solucionTitulo: 'Cómo gestiona los reemplazos SyncroEdu',
        solucionTexto:
            'El buscador revisa en tiempo real la disponibilidad de docentes y asistentes de la educación según el horario y la especialidad, y sugiere a quién asignar. Cada reemplazo genera un registro oficial en PDF listo para fiscalizaciones.',
        funciones: [
            'App móvil para directivos, en preparación (aún no está en App Store ni Google Play).',
            'Buscador de personal disponible en tiempo real según especialidad.',
            'Reemplazos de docentes y de asistentes de la educación.',
            'Bitácora oficial en PDF lista para fiscalizaciones del MINEDUC.',
            'Ronda de Aula y Radar de Patios para el seguimiento en terreno.',
        ],
        planes: ['Gestión'],
        planNota: 'La gestión de reemplazos es parte del Plan Gestión y un módulo opcional de 1 UF al mes en el Plan Horarios. La app móvil es parte de Gestión cuando se publique.',
        faqs: [
            {
                q: '¿Funciona para asistentes de la educación?',
                a: 'Sí. El Plan Gestión, igual que el módulo opcional del Plan Horarios, incluye la gestión de reemplazos y ausencias de docentes y de asistentes de la educación.',
            },
            {
                q: '¿Queda registro de cada reemplazo?',
                a: 'Sí. Cada cobertura queda en un registro en PDF, útil como respaldo ante fiscalizaciones.',
            },
            {
                q: '¿Se necesita instalar algo?',
                a: 'La plataforma funciona en la nube desde el navegador, sin instalar nada. La app directiva para iOS y Android aún no está publicada en las tiendas.',
            },
        ],
    },
    {
        slug: 'gestion-de-personas',
        nombre: 'Gestión de personas',
        badge: 'MÓDULO · ANALÍTICA DE PERSONAS',
        h1: 'Gestión de personas y RRHH para colegios',
        intro:
            'SyncroEdu convierte la operación diaria en indicadores de recursos humanos: ausentismo reiterado, ocupación docente y proyecciones de costos. El sostenedor y la dirección toman decisiones de dotación con datos y no con intuición.',
        imagen: {
            src: '/Gestion-de-personas.webp',
            alt: 'Panel de analítica de personas de SyncroEdu: ausentismo, ocupación docente y simulador de costos',
            width: 1600,
            height: 1122,
        },
        problemaTitulo: 'Lo que no se ve sin indicadores',
        problemas: [
            {
                titulo: 'Ausentismo no detectado',
                texto: 'Las ausencias cortas y frecuentes desordenan el año escolar, pero en una planilla se ven como casos aislados y no como un patrón.',
            },
            {
                titulo: 'Horas ociosas y dotación descalzada',
                texto: 'Sin un índice de ocupación, es difícil saber si la dotación está bien dimensionada o si hay horas contratadas sin uso.',
            },
            {
                titulo: 'Presupuestos a ciegas',
                texto: 'Proyectar el costo de un cambio de dotación o del programa PIE suele hacerse con estimaciones manuales.',
            },
        ],
        solucionTitulo: 'Qué mide SyncroEdu',
        solucionTexto:
            'La analítica de personas usa los datos que ya están en la plataforma (horarios, contratos, ausencias y reemplazos) para calcular indicadores de gestión y simular el impacto financiero de las decisiones de dotación.',
        funciones: [
            'Cálculo automático del Factor de Bradford (ausentismo corto y frecuente).',
            'Índice de ocupación docente y razón de alumnos por profesional.',
            'Simulador de costos y proyecciones presupuestarias para sostenedores.',
            'Simulador financiero del programa PIE.',
        ],
        planes: ['Gestión'],
        planNota: 'La analítica de personas es parte del Plan Gestión.',
        faqs: [
            {
                q: '¿Qué es el Factor de Bradford?',
                a: 'Es un indicador de ausentismo que pondera más las ausencias cortas y frecuentes que una sola ausencia larga, porque son las que más desordenan la operación.',
            },
            {
                q: '¿De dónde salen los datos?',
                a: 'De la misma plataforma: horarios, contratos, ausencias y reemplazos. No hay que llenar planillas aparte.',
            },
            {
                q: '¿El precio depende del número de funcionarios?',
                a: 'Sí, un poco. Se cobra por colegio, en UF más IVA al mes y sin cobro por usuario: el Plan Horarios cuesta lo mismo para cualquier tamaño y el Plan Gestión sube a partir de 61 funcionarios. Los precios de lista están en beacademics.com/syncroedu/planes/.',
            },
        ],
    },
    {
        slug: 'auditoria-pie',
        nombre: 'Auditoría PIE',
        badge: 'MÓDULO · PIE · DECRETO 170',
        h1: 'Auditoría de horas PIE (Decreto 170) para proteger la subvención',
        intro:
            'SyncroEdu incorpora un módulo para el Programa de Integración Escolar: revisa que los bloques de co-docencia de 3 horas cronológicas queden asignados de forma coordinada entre profesores de aula y especialistas, para no arriesgar la subvención PIE.',
        imagen: {
            src: '/Dashboard.webp',
            alt: 'Centro de mando de SyncroEdu: continuidad del aula, mapa de disponibilidad docente e indicadores de dotación',
            width: 1600,
            height: 1231,
        },
        problemaTitulo: 'Por qué las horas PIE son un riesgo',
        problemas: [
            {
                titulo: 'Riesgo en la subvención PIE',
                texto: 'Una asignación incorrecta de las horas de co-docencia puede obligar a reintegrar la subvención especial PIE del curso.',
            },
            {
                titulo: 'Coordinación difícil de demostrar',
                texto: 'Las 3 horas cronológicas de trabajo colaborativo deben coincidir en el horario del profesor de aula y del especialista, y eso es difícil de controlar a mano.',
            },
            {
                titulo: 'Costos del programa sin proyección',
                texto: 'Sin un simulador, es difícil anticipar el costo de la dotación PIE frente a la subvención que recibe el colegio.',
            },
        ],
        solucionTitulo: 'Cómo audita el PIE SyncroEdu',
        solucionTexto:
            'Al generar el horario, SyncroEdu coordina los bloques de co-docencia del Decreto 170 entre los profesionales que corresponden, y la auditoría PIE muestra qué cursos cumplen y cuáles necesitan ajustes. El simulador financiero proyecta el costo del programa.',
        funciones: [
            'Bloques de co-docencia de 3 horas cronológicas coordinados en el horario.',
            'Auditoría por curso de las horas PIE asignadas.',
            'Simulador financiero del programa PIE.',
            'Integración con el horario general y con la validación 65/35.',
        ],
        planes: ['Gestión'],
        planNota: 'La Auditoría PIE con simulador financiero es parte del Plan Gestión. En el Plan Horarios es un módulo opcional de 1 UF al mes.',
        faqs: [
            {
                q: '¿Cómo funciona para colegios con PIE?',
                a: 'SyncroEdu asegura que los bloques de co-docencia de 3 horas cronológicas se asignen de forma coordinada entre profesores de aula y especialistas, para proteger la subvención.',
            },
            {
                q: '¿Las 3 horas PIE son lectivas o no lectivas?',
                a: 'Depende del docente. Para el profesor de educación regular, las 3 horas cronológicas del artículo 86 letra b) del Decreto 170 (planificación, evaluación y seguimiento del PIE) se imputan dentro de su docencia de aula, es decir, como horas lectivas, según el dictamen N° 17.810 de 2016 de la Contraloría. Para el educador diferencial o profesional PIE, el trabajo colaborativo se considera dentro de sus horas no lectivas, que la dirección debe asignar en bloques suficientes. SyncroEdu aplica cada criterio al revisar la proporción 65/35.',
            },
            {
                q: '¿En qué plan está?',
                a: 'La Auditoría PIE con simulador financiero es parte del Plan Gestión. En el Plan Horarios es un módulo opcional de 1 UF al mes.',
            },
        ],
    },
    {
        slug: 'dotacion-comparada',
        nombre: 'Dotación y comparativo anual',
        badge: 'MÓDULO · DOTACIÓN COMPARADA',
        h1: 'Compare la dotación de su colegio con colegios similares',
        intro:
            'SyncroEdu muestra sus docentes y asistentes junto a los de colegios parecidos al suyo, con datos abiertos del Ministerio de Educación. Y cada año calcula los mismos indicadores, para que el sostenedor y la dirección vean qué mejoró y qué requiere atención.',
        imagen: {
            src: '/syncroedu/dotacion-comparada.webp',
            alt: 'Dotación Comparada: cada grupo de funcionarios frente a la mediana y el rango habitual de colegios similares',
            width: 1400,
            height: 1042,
        },
        problemaTitulo: 'Preguntas difíciles de responder con una planilla',
        problemas: [
            {
                titulo: '¿Mi dotación es razonable?',
                texto: 'Comparar con el promedio nacional dice poco: un colegio de 300 estudiantes no se organiza como uno de 1.200, ni uno con PIE como uno sin él.',
            },
            {
                titulo: '¿Qué pasa si cambia la matrícula?',
                texto: 'Un curso más o 40 estudiantes menos cambian la proporción de todo el equipo. Conviene verlo antes de definir los contratos del año.',
            },
            {
                titulo: '¿Vamos mejor que el año pasado?',
                texto: 'Si cada año el indicador se calcula de otra forma, la comparación no sirve para rendir cuentas ni para decidir.',
            },
        ],
        solucionTitulo: 'Una referencia para conversar, con fuentes a la vista',
        solucionTexto:
            'Dotación Comparada busca hasta 40 colegios similares en matrícula, niveles, dependencia y proporción de alumnos prioritarios. Para cada grupo muestra la mediana y el rango habitual, llevados al tamaño de su colegio. Estar fuera de ese rango no prueba que sobre o falte personal: indica dónde conviene preguntar. No es una recomendación de contratar o desvincular.',
        funciones: [
            'Diez grupos: docentes de aula, equipo directivo, planta técnica, profesionales, técnicos y paradocentes, administrativos, auxiliares y más.',
            'En jornadas de 44 horas o en personas, por alumno o por curso.',
            'Usted ve con qué colegios se compara, ajusta los criterios o elige los colegios.',
            'Cruce con lo que pide su plan de estudio y con las horas PIE, si están registrados.',
            'Contraste con lo que su colegio informó en SIGE.',
            'Informe en PDF para el sostenedor.',
        ],
        detalles: [
            {
                titulo: 'Pruebe un cambio antes de decidirlo',
                texto: 'En el simulador usted cambia la matrícula, los cursos o el personal de cada grupo y ve cómo quedaría frente al rango habitual. No guarda ni modifica nada en su colegio. Tampoco recalcula el plan de estudio ni las horas PIE: eso se revisa en sus propios módulos.',
                imagen: {
                    src: '/syncroedu/dotacion-simulador.webp',
                    alt: 'Simulador de Dotación Comparada: matrícula y cursos supuestos, personas y horas por grupo, y lectura antes y después',
                    width: 1400,
                    height: 904,
                },
            },
            {
                titulo: 'Comparativo Anual: la misma fórmula todos los años',
                texto: 'Reúne 99 indicadores, como ausentismo, reemplazos, cobertura, costos y PIE. Resume las mejoras y las alertas, muestra la tendencia de cada uno y permite comparar el año en curso con el mismo tramo de los anteriores. Se descarga en PDF y CSV. Necesita al menos dos años escolares registrados en SyncroEdu.',
                imagen: {
                    src: '/syncroedu/comparativo-anual.webp',
                    alt: 'Comparativo Anual: mejoras, alertas y tendencia del ausentismo docente en tres años',
                    width: 1400,
                    height: 727,
                },
            },
        ],
        planes: ['Gestión'],
        planNota: 'También en el Plan Red, para sostenedores con 3 o más colegios.',
        faqs: [
            {
                q: '¿De dónde salen los datos de los otros colegios?',
                a: 'De los datos abiertos del Ministerio de Educación: docentes y asistentes informados al 30 de junio, matrícula y cursos al 30 de abril, y el directorio oficial de establecimientos. Nunca se usan datos de otros colegios clientes de SyncroEdu.',
            },
            {
                q: '¿Me dice cuánto personal sobra o falta?',
                a: 'No. Muestra si cada grupo está bajo, dentro o sobre lo habitual en colegios similares. Las causas pueden ser muchas, como el PIE, la jornada o un proyecto propio. La decisión es del colegio.',
            },
            {
                q: '¿Sirve desde el primer año?',
                a: 'Dotación Comparada, sí: además de la comparación actual, muestra la evolución que su colegio informó al Ministerio, desde 2015 para docentes y 2016 para asistentes. El Comparativo Anual usa los datos registrados en SyncroEdu, por lo que muestra la evolución desde el segundo año escolar.',
            },
            {
                q: '¿Qué tiene que ingresar el colegio?',
                a: 'La matrícula del año y, una vez al año, la función principal de cada docente: aula, equipo directivo, planta técnica u otra. Los contratos y cursos se toman de lo que ya está en la plataforma.',
            },
            {
                q: '¿Quién puede ver esta información?',
                a: 'Quien usted autorice. El colegio define en Usuarios y Permisos qué cuentas limitadas ven este módulo. Las cuentas con acceso completo lo ven siempre.',
            },
        ],
    },
];
