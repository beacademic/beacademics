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
            'SyncroEdu es un software de horarios escolares que genera el horario de su colegio según la disponibilidad, las salas y las reglas que usted define, y ayuda a revisar la proporción lectiva y no lectiva de cada docente según la Ley 20.903. El motor propone el horario completo y la UTP hace el ajuste fino.',
        imagen: {
            src: '/syncroedu/generador-panorama.webp',
            alt: 'Horario de todos los docentes en el generador de SyncroEdu, editable arrastrando bloques',
            width: 1600,
            height: 1222,
        },
        problemaTitulo: 'Por qué armar el horario a mano es un riesgo',
        problemas: [
            {
                titulo: 'La UTP colapsada al inicio del año',
                texto: 'Elaborar la malla horaria a mano toma semanas, con fórmulas frágiles en Excel y revisiones repetitivas que no consideran el contrato de cada docente.',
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
            'Usted define la carga de cada docente, las salas y las restricciones, obligatorias o preferentes. Antes de calcular, SyncroEdu avisa si la disponibilidad marcada hace imposible el horario. Después propone un horario sin choques, que usted ajusta arrastrando bloques y traspasa a los horarios de los docentes sin volver a digitarlo.',
        funciones: [
            'Restricciones de docentes, cursos, actividades y salas, obligatorias o preferentes.',
            'Aviso previo cuando la disponibilidad no alcanza para armar el horario.',
            'Ajuste manual arrastrando bloques, con un banco de espera para lo que aún no tiene lugar.',
            'Versiones guardadas por año y cálculo en segundo plano: puede cerrar la pestaña.',
            'Comparación de dos docentes o cursos para encontrar choques y horas en común.',
            'Reportes en PDF por docente, curso y sala, uno o todos.',
        ],
        detalles: [
            {
                titulo: 'Revise el horario curso por curso',
                texto: 'La misma propuesta se puede ver por docente o por curso, en panorama o en detalle. Mueva una clase y compare versiones antes de elegir la definitiva. El resultado depende de que las restricciones se puedan cumplir.',
                imagen: {
                    src: '/syncroedu/generador-curso.webp',
                    alt: 'Horario propuesto de 3° medio A, con la asignatura y el docente de cada bloque',
                    width: 1400,
                    height: 803,
                },
            },
            {
                titulo: 'Las cargas horarias de todos, en un solo PDF',
                texto: 'Con el horario listo, cada docente tiene su carga horaria con el logo del colegio, el mensaje de Dirección y la firma del director o directora. La firma es una imagen que registra el colegio: no reemplaza a una firma electrónica avanzada.',
                imagen: {
                    src: '/syncroedu/cargas-horarias-en-masa.webp',
                    alt: 'Tres cargas horarias docentes emitidas en una sola descarga, con la firma de la directora',
                    width: 1400,
                    height: 651,
                },
            },
        ],
        planes: ['Horarios', 'Gestión'],
        planNota: 'También en el Plan Red. El generador viene desde el Plan Horarios, junto con las cargas horarias y los horarios de cursos.',
        faqs: [
            {
                q: '¿Reemplaza a Excel y a generadores como aSc Horarios?',
                a: 'Sí. SyncroEdu une la generación de la malla horaria con la validación de las Leyes 20.903, 21.625 y 19.070 y con la gestión de reemplazos, así se evita digitar lo mismo en varias planillas.',
            },
            {
                q: '¿SyncroEdu sirve para optimizar los horarios docentes?',
                a: 'Sí. Usted puede fijar la disponibilidad, las horas máximas por día, las horas consecutivas y las ventanas de cada docente. La UTP ajusta la propuesta a mano antes de usarla.',
            },
            {
                q: '¿Qué datos se necesitan para generar el horario?',
                a: 'La dotación y sus contratos, las salas, las asignaturas de cada curso y las restricciones, como la disponibilidad docente y los bloques de co-docencia PIE.',
            },
            {
                q: '¿Cuánto se demora en tener el horario?',
                a: 'En el colegio piloto (particular subvencionado con JEC, 62 docentes y más de 900 alumnos) la confección pasó de unas 3 semanas a entre 1 y 3 días hábiles, según reportó el colegio.',
            },
            {
                q: '¿Qué pasa si hay que cambiar el horario a mitad de año?',
                a: 'Puede editar el horario del docente, y SyncroEdu avisa si hay un choque de curso o si las horas dejan de calzar con el contrato. El Registro de Cambios indica quién hizo cada modificación y cuándo.',
            },
        ],
    },
    {
        slug: 'cumplimiento-normativo',
        nombre: 'Cumplimiento normativo',
        badge: 'MÓDULO · VALIDACIÓN NORMATIVA',
        h1: 'Revise la proporción 65/35 de cada docente según la Ley 20.903',
        intro:
            'SyncroEdu compara el horario de cada docente con su contrato y con la tabla oficial de horas lectivas y no lectivas (Leyes 20.903, 21.625 y 19.070). Le ayuda a corregir a tiempo y a tener la evidencia a mano si hay una fiscalización.',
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
                texto: 'La Ley 20.903 fija distribuciones estrictas (65 % lectivas y 35 % no lectivas, aproximadamente). Un solo docente con sobrecarga de aula puede exponer al colegio a multas de la Superintendencia de Educación.',
            },
            {
                titulo: 'Reglas distintas según el establecimiento',
                texto: 'En establecimientos con 80 % o más de alumnos prioritarios, los docentes de 1° a 4° básico tienen un tope de aula menor. Llevar ambas reglas en planillas es propenso a errores.',
            },
            {
                titulo: 'Desconexión entre UTP y Administración',
                texto: 'La información horaria llega tarde a remuneraciones y sin concordancia contractual, lo que facilita anexos fuera de plazo y errores en liquidaciones.',
            },
        ],
        solucionTitulo: 'Cómo lo revisa SyncroEdu',
        solucionTexto:
            'SyncroEdu calcula horas de aula, recreos y horas no lectivas según el contrato de cada docente, con la regla general 65/35 y la 60/40 de 1° a 4° básico en establecimientos con 80 % o más de alumnos prioritarios. La dirección ve qué horarios no calzan y por cuánto. El colegio sigue siendo el responsable de cumplir.',
        funciones: [
            'Estado de cada docente: cuadrado, faltan horas o sobran horas.',
            'Cálculo con la tabla oficial, para 65/35 y 60/40.',
            'Horas no lectivas separadas entre preparación de la enseñanza y otras actividades.',
            'Contrato compuesto: horas base más otras piezas, con su subvención.',
            'Excel de contabilidad con las horas por función y subvención.',
            'Auditoría 65/35 de todo el colegio en los planes Gestión y Red.',
        ],
        detalles: [
            {
                titulo: 'La auditoría de toda la dotación, en una lista',
                texto: 'Contrato, régimen, horas lectivas y horas de preparación de cada docente. Al abrir una fila aparece el desglose con la regla que se aplica. Viene en los planes Gestión y Red.',
                imagen: {
                    src: '/syncroedu/auditoria-65-35.webp',
                    alt: 'Auditoría 65/35: contrato, régimen, horas lectivas y de preparación de cada docente',
                    width: 1400,
                    height: 860,
                },
            },
            {
                titulo: 'Contratos con más de una pieza',
                texto: 'Un complemento SEP o una asesoría no siempre son horas de aula. Usted define cada tipo de hora, si cuenta para el tope lectivo y qué subvención la paga. Así el horario, el contrato y remuneraciones usan el mismo dato.',
                imagen: {
                    src: '/syncroedu/horas-contrato.webp',
                    alt: 'Tipos de horas de contrato en SyncroEdu, con su subvención y si cuentan para aula',
                    width: 1400,
                    height: 663,
                },
            },
        ],
        planes: ['Horarios', 'Gestión'],
        planNota: 'También en el Plan Red. La alerta 65/35 de cada docente viene desde el Plan Horarios; la auditoría de todo el colegio, en Gestión y Red.',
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
            'Son las 7:45 y falta un docente. El Modo Emergencia muestra sus clases del día y quién puede cubrir cada una. Usted asigna la jornada completa de una vez y cada cobertura queda registrada.',
        imagen: {
            src: '/syncroedu/modo-emergencia.webp',
            alt: 'Modo Emergencia: las cuatro clases de una docente ausente con un reemplazante sugerido para cada una',
            width: 1200,
            height: 1048,
        },
        problemaTitulo: 'El problema de los reemplazos improvisados',
        problemas: [
            {
                titulo: 'Reemplazos por WhatsApp sin respaldo',
                texto: 'Ante ausencias de última hora, las coberturas se coordinan por mensajería informal. Sin un registro, después cuesta demostrar quién cubrió cada clase.',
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
            'SyncroEdu revisa el horario de cada persona y ordena las opciones: primero quien ya está en la sala, luego los docentes de reemplazo y después quienes tienen una hora no lectiva. Usted decide a quién asignar y qué actividad hará el curso.',
        funciones: [
            'Ausencias por bloque, por día o por rango de fechas.',
            'Modo Emergencia para asignar los reemplazos de toda la jornada.',
            'Actividad del curso registrada junto al reemplazo.',
            'Motivos y formas de compensación definidos por el colegio.',
            'Motivo de ausencia reservado para las cuentas que usted no autorice.',
            'Reporte de cobertura y ficha individual en PDF.',
            'También para asistentes de la educación, con la tarea que queda sin cubrir.',
        ],
        detalles: [
            {
                titulo: 'Las horas a favor y por compensar, a la vista',
                texto: 'El balance muestra cuántas horas cubrió cada docente y cuántas debe compensar. Ayuda a repartir los reemplazos y a reconocer a quienes más apoyan.',
                imagen: {
                    src: '/syncroedu/balance-docente.webp',
                    alt: 'Balance docente: ausencias, reemplazos hechos y horas a favor de cada persona',
                    width: 1400,
                    height: 913,
                },
            },
            {
                titulo: 'Ronda de Aula: sepa si la clase comenzó',
                texto: 'En los planes Gestión y Red, registre en un toque si cada clase partió a la hora, con atraso o si la sala está sola. La ronda reconoce a quien reemplaza y a la docente PIE que está en la sala.',
                imagen: {
                    src: '/syncroedu/ronda-de-aula.webp',
                    alt: 'Ronda de Aula: estado de cada curso en el bloque, con reemplazos y co-docencia PIE',
                    width: 1400,
                    height: 799,
                },
            },
            {
                titulo: 'Radar de Patios: cada recreo con su responsable',
                texto: 'También en Gestión y Red: vea qué sectores están cubiertos, parciales o desiertos en cada recreo y quién está a cargo.',
                imagen: {
                    src: '/syncroedu/radar-de-patios.webp',
                    alt: 'Radar de Patios: sectores cubiertos en el recreo, con su asistente a cargo',
                    width: 1400,
                    height: 708,
                },
            },
        ],
        planes: ['Gestión'],
        planNota: 'También en el Plan Red y como adicional de 1 UF más IVA al mes en el Plan Horarios. Ronda de Aula y Radar de Patios vienen solo en Gestión y Red.',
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
            'SyncroEdu convierte la operación diaria en indicadores de recursos humanos: dotación, ausentismo, clases perdidas y costos. El sostenedor y la dirección conversan sobre los mismos datos.',
        imagen: {
            src: '/syncroedu/personas-dotacion.webp',
            alt: 'Gestión de Personas en SyncroEdu: alumnos por docente, ocupación docente y composición del personal',
            width: 1400,
            height: 964,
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
            'La analítica de personas usa los datos que ya están en la plataforma (horarios, contratos, ausencias y reemplazos) para calcular indicadores de gestión. Cada indicador explica qué mide. El colegio agrega la matrícula y los montos que la plataforma no conoce, como las remuneraciones.',
        funciones: [
            'Ausentismo, frecuencia y duración de las ausencias, con factor Bradford.',
            'Clases perdidas por curso y cobertura de reemplazos.',
            'Índice de ocupación docente y alumnos por docente y por asistente.',
            'Costos de personal y planificación curricular (ICFP).',
            'Aviso de coeficientes de educación parvularia (D.S. 315).',
        ],
        detalles: [
            {
                titulo: 'Cuántas clases se perdieron, no solo cuántos días',
                texto: 'Un día de ausencia no pesa igual en todos los cursos. SyncroEdu separa las clases cubiertas de las que quedaron sin docente y muestra qué cursos acumulan más.',
                imagen: {
                    src: '/syncroedu/personas-ausentismo.webp',
                    alt: 'Ausencias docentes: clases cubiertas, clases sin cubrir y cobertura de reemplazos',
                    width: 1400,
                    height: 837,
                },
            },
        ],
        planes: ['Gestión'],
        planNota: 'También en el Plan Red, para sostenedores con 3 o más colegios.',
        faqs: [
            {
                q: '¿Qué es el Factor de Bradford?',
                a: 'Es un indicador de ausentismo que pondera más las ausencias cortas y frecuentes que una sola ausencia larga, porque son las que más desordenan la operación. Es una señal para conversar, no una causal de sanción.',
            },
            {
                q: '¿De dónde salen los datos?',
                a: 'De la misma plataforma: horarios, contratos, ausencias y reemplazos. El colegio completa lo que la plataforma no puede saber, como la matrícula y el gasto en remuneraciones.',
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
        h1: 'Auditoría de horas PIE (Decreto 170), curso a curso',
        intro:
            'SyncroEdu calcula las horas que el Decreto 170 pide en cada curso con Programa de Integración Escolar y las compara con las que están en los horarios. Le ayuda a ver dónde faltan y a tener el respaldo ordenado.',
        imagen: {
            src: '/syncroedu/pie-horas-por-curso.webp',
            alt: 'Planilla PIE: horas docentes, apoyo de asistentes y articulación que pide cada curso según el Decreto 170',
            width: 1400,
            height: 1124,
        },
        problemaTitulo: 'Por qué las horas PIE son un riesgo',
        problemas: [
            {
                titulo: 'Riesgo en la subvención PIE',
                texto: 'Si el colegio no puede acreditar las horas del programa, arriesga tener que reintegrar subvención.',
            },
            {
                titulo: 'Coordinación difícil de demostrar',
                texto: 'Cada curso con PIE necesita 3 horas cronológicas semanales de trabajo colaborativo. Encontrar un momento común entre docentes de aula y especialistas es difícil con planillas.',
            },
            {
                titulo: 'Costos del programa sin proyección',
                texto: 'Sin un simulador, es difícil anticipar el costo de la dotación PIE frente a la subvención que recibe el colegio.',
            },
        ],
        solucionTitulo: 'De la matrícula PIE a las horas que necesita',
        solucionTexto:
            'Usted ingresa los estudiantes con necesidades educativas transitorias y permanentes de cada curso y su jornada. SyncroEdu calcula las horas de educadores diferenciales, de asistentes y de trabajo colaborativo, y las compara con los horarios registrados.',
        funciones: [
            'Horas de docentes PIE y de asistentes que pide cada curso, con y sin JEC.',
            'Comparación con las horas que están en los horarios, con aviso de diferencias.',
            'Horas de articulación y coordinación del programa.',
            'Planificación financiera: subvención estimada frente al costo de contratación.',
            'Informe técnico PIE en PDF.',
        ],
        detalles: [
            {
                titulo: 'Un informe para la dirección y el sostenedor',
                texto: 'El informe técnico reúne la matrícula PIE, las horas que pide el decreto y la planificación financiera. Los ingresos y costos son una proyección: dependen de los valores de subvención y del costo por hora que ingrese el colegio.',
                imagen: {
                    src: '/syncroedu/doc-reporte-pie.webp',
                    alt: 'Informe técnico PIE en PDF con matrícula, horas requeridas y planificación financiera',
                    width: 1400,
                    height: 946,
                },
            },
        ],
        planes: ['Gestión'],
        planNota: 'También en el Plan Red y como adicional de 1 UF más IVA al mes en el Plan Horarios.',
        faqs: [
            {
                q: '¿Cómo funciona para colegios con PIE?',
                a: 'Usted registra la matrícula PIE de cada curso y SyncroEdu calcula las horas que pide el Decreto 170. Luego las compara con los horarios de docentes y asistentes, para que el equipo corrija lo que falta.',
            },
            {
                q: '¿Las 3 horas PIE son lectivas o no lectivas?',
                a: 'Depende del docente. Para el profesor de educación regular, las 3 horas cronológicas del artículo 86 letra b) del Decreto 170 (planificación, evaluación y seguimiento del PIE) se imputan dentro de su docencia de aula, es decir, como horas lectivas, según el dictamen N° 17.810 de 2016 de la Contraloría. Para el educador diferencial o profesional PIE, el trabajo colaborativo se considera dentro de sus horas no lectivas, que la dirección debe asignar en bloques suficientes.',
            },
            {
                q: '¿En qué plan está?',
                a: 'Viene incluida, con planificación financiera, en los planes Gestión y Red. En el Plan Horarios es un adicional de 1 UF más IVA al mes.',
            },
        ],
    },
    {
        slug: 'acompanamiento-docente',
        nombre: 'Acompañamiento docente',
        badge: 'MÓDULO · ACOMPAÑAMIENTO DOCENTE',
        h1: 'Acompañamiento docente: de la visita de aula a una conversación que sirve',
        intro:
            'SyncroEdu trae cargado el Marco para la Buena Enseñanza. El equipo directivo organiza las visitas, registra lo observado, conversa con cada docente y acuerda mejoras con plazo. Todo con un propósito formativo.',
        imagen: {
            src: '/syncroedu/acompanamiento-visita.webp',
            alt: 'Registro de una visita de aula con indicadores del Marco para la Buena Enseñanza',
            width: 1400,
            height: 856,
        },
        problemaTitulo: 'Por qué las visitas de aula se pierden en el camino',
        problemas: [
            {
                titulo: 'La agenda siempre gana',
                texto: 'Sin una planificación, las visitas se postergan y algunos docentes terminan el año sin que nadie haya visto una clase suya.',
            },
            {
                titulo: 'La pauta queda en una carpeta',
                texto: 'Se observa y se anota, pero la retroalimentación llega tarde o no llega, y el docente no sabe qué hacer distinto.',
            },
            {
                titulo: 'Los acuerdos no se siguen',
                texto: 'Sin un plazo ni un responsable, el compromiso de mejora se olvida antes de la siguiente visita.',
            },
        ],
        solucionTitulo: 'Observar, conversar, acordar y seguir',
        solucionTexto:
            'La visita parte con la clase tomada del horario y se registra en pocos toques. Después vienen la retroalimentación, los compromisos y su seguimiento. SyncroEdu puede sugerir un nivel según lo observado, pero siempre lo confirma una persona del equipo directivo, y nadie confirma los suyos.',
        funciones: [
            '105 descriptores del Marco para la Buena Enseñanza y 64 de Educación Parvularia.',
            'Indicadores propios del colegio, además de los del marco.',
            'Retroalimentación y compromisos de mejora con plazo.',
            'Pauta de co-docencia cuando hay un docente PIE en la sala.',
            'Informe de cada docente para conversar y firmar en papel.',
            'Insumo sin nombres para el plan de formación del colegio.',
        ],
        detalles: [
            {
                titulo: 'Una agenda que respeta el tiempo docente',
                texto: 'Propone a quién visitar y cuándo conversar según los horarios, y recuerda los compromisos por vencer. Nunca propone la hora de preparación de la enseñanza.',
                imagen: {
                    src: '/syncroedu/acompanamiento-agenda.webp',
                    alt: 'Agenda de acompañamiento: visitas sugeridas, conversaciones pendientes y compromisos por vencer',
                    width: 1400,
                    height: 921,
                },
            },
            {
                titulo: 'Un panorama para decidir en qué formarse',
                texto: 'Vea cuántos docentes fueron visitados, cuántas visitas se conversaron y qué estándares conviene reforzar como equipo. El insumo de formación no lleva nombres y omite los indicadores con menos de 5 docentes.',
                imagen: {
                    src: '/syncroedu/acompanamiento-panorama.webp',
                    alt: 'Panorama de acompañamiento: visitas, conversaciones, compromisos y niveles por estándar',
                    width: 1400,
                    height: 720,
                },
            },
        ],
        planes: ['Gestión'],
        planNota: 'También en el Plan Red, para sostenedores con 3 o más colegios.',
        faqs: [
            {
                q: '¿Reemplaza a la evaluación docente?',
                a: 'No. Es una herramienta formativa interna del colegio. Usa los textos del Marco para la Buena Enseñanza publicados por el Ministerio de Educación, sin relación ni patrocinio de esa institución.',
            },
            {
                q: '¿Entrega una nota?',
                a: 'Sí. A partir de los niveles confirmados, calcula una nota y un lugar dentro del colegio para cada ciclo. Son cálculos internos y formativos: no son una evaluación de desempeño ni deben usarse como tal. Tampoco corresponde usarlos para sanciones, desvinculaciones o cambios de remuneración. Sirven para orientar el apoyo a cada docente y la formación del equipo.',
            },
            {
                q: '¿Quién ve los resultados?',
                a: 'Quienes el colegio autorice. Hay dos permisos separados: quien solo observa ve sus propias visitas, y las notas y el panorama requieren otra autorización. Cada docente conoce sus resultados en el informe que recibe.',
            },
            {
                q: '¿Qué pasa con los datos de los estudiantes?',
                a: 'No corresponde registrarlos. La visita describe el trabajo docente, por lo que no se deben anotar nombres ni diagnósticos de estudiantes.',
            },
            {
                q: '¿Se firma en la plataforma?',
                a: 'El informe puede salir con la imagen de la firma del director o directora. La firma del docente se completa en papel e indica que conoció el informe.',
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
