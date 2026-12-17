import { Link } from 'react-router-dom';
import { ArrowRight, Calculator } from 'lucide-react';
import Seo, { canonicalUrl } from '../components/Seo';
import RecursoLayout from '../components/RecursoLayout';
import DescargaPlantilla from '../components/DescargaPlantilla';
import CtaDotacion from '../components/CtaDotacion';
import TablaJornada from '../components/TablaJornada';
import { PrimaryButton } from '../components/ui/PrimaryButton';
import { StatusBadge } from '../components/ui/StatusBadge';
import { TABLA_GENERAL, TABLA_PRIORITARIOS } from '../data/jornadaDocente';
import { formatoHoras } from '../lib/horas';

const PATH = '/recursos/tabla-horas-lectivas-no-lectivas/';
const pageUrl = canonicalUrl(PATH);

/** Contratos que se explican con frase, además de aparecer en la tabla. */
const EJEMPLOS = [44, 37, 33, 30, 28, 22];

const faqs = [
    {
        q: '¿Qué muestra la tabla 65/35?',
        a: 'Para cada contrato de 1 a 44 horas cronológicas semanales, el máximo de horas lectivas de 45 minutos, el tiempo de docencia de aula, el recreo y las horas no lectivas, según la proporción que rige desde el año escolar 2019 por la Ley 20.903.',
    },
    {
        q: '¿Por qué la docencia de aula no es exactamente el 65 % del contrato?',
        a: 'Porque la tabla oficial redondea a clases completas de 45 minutos. Por eso conviene leer el valor de la fila que corresponde al contrato en lugar de multiplicar por 0,65.',
    },
    {
        q: '¿Cuándo se usa la tabla 60/40?',
        a: 'Para docentes de 1° a 4° básico en establecimientos con 80 % o más de alumnos prioritarios, según el artículo cuarto transitorio de la Ley 20.903.',
    },
    {
        q: '¿Las horas no lectivas están en horas pedagógicas o cronológicas?',
        a: 'En horas cronológicas (de 60 minutos). Solo las horas lectivas se cuentan en clases de 45 minutos.',
    },
];

const schemaFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })),
};

const schemaBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: canonicalUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Recursos', item: canonicalUrl('/recursos/') },
        { '@type': 'ListItem', position: 3, name: 'Tabla de horas lectivas y no lectivas', item: pageUrl },
    ],
};

export default function TablaHorasDocentes() {
    return (
        <RecursoLayout
            miga="Tabla de horas lectivas y no lectivas"
            origenDemo="Tabla: menú"
            seo={
                <Seo path={PATH}>
                    <script type="application/ld+json">{JSON.stringify(schemaFaq)}</script>
                    <script type="application/ld+json">{JSON.stringify(schemaBreadcrumb)}</script>
                </Seo>
            }
        >
            <StatusBadge label="RECURSO GRATUITO · NORMATIVA DOCENTE" variant="primary" pulse={false} className="mb-5" />
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] mb-5 font-display" style={{ textWrap: 'balance' }}>
                Tabla 65/35 docentes 2026: horas lectivas y no lectivas
            </h1>
            <p className="text-lg text-[#515154] max-w-3xl leading-relaxed mb-6">
                Busque las horas de contrato y lea el máximo de horas lectivas, la docencia de aula, el recreo y las horas no lectivas que corresponden según la Ley 20.903. Valores de las tablas oficiales del Mineduc.
            </p>
            <p className="mb-6 rounded-2xl bg-white border border-black/5 p-4 text-[#1D1D1F] leading-relaxed max-w-3xl">
                <strong>Respuesta rápida:</strong> con 44 horas de contrato corresponden hasta 38 horas lectivas (28 h 30 min de aula), 3 h de recreo y 12 h 30 min no lectivas. Para otro contrato, búsquelo en la tabla:{' '}
                {[44, 40, 38, 36, 30, 22].map((n, i) => (
                    <span key={n}>{i > 0 && ' · '}<a href="#tabla-65-35" className="underline font-semibold">{n} horas</a></span>
                ))}
                . <span className="text-[#515154]">Actualizada a 2026.</span>
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold mb-10">
                <a href="#tabla-65-35" className="underline">Tabla 65/35</a>
                <a href="#tabla-60-40" className="underline">Tabla 60/40 (alumnos prioritarios)</a>
                <Link to="/recursos/calculadora-horas-docentes/" className="inline-flex items-center gap-1 underline">
                    <Calculator className="w-4 h-4" aria-hidden="true" />
                    Calcular un contrato
                </Link>
                <Link to="/recursos/conversor-horas-pedagogicas-cronologicas/" className="underline">Convertir horas pedagógicas</Link>
            </div>

            <section id="tabla-65-35" className="mb-12 scroll-mt-20">
                <h2 className="text-2xl font-bold mb-2 font-display">Tabla de horas lectivas y no lectivas 65/35</h2>
                <p className="text-sm text-[#515154] mb-5 max-w-3xl">
                    Regla general para contratos de 1 a 44 horas, vigente desde el año escolar 2019 (arts. 69 y 80 del DFL N° 1 de 1996).
                </p>
                <TablaJornada tabla={TABLA_GENERAL} caption="Distribución de la jornada docente, regla general 65/35" />
            </section>

            <CtaDotacion
                enLinea
                origen="Tabla: después de la tabla 65/35"
                titulo="¿Tiene que revisar esta tabla para todo su equipo docente?"
                texto="SyncroEdu aplica la tabla a cada docente de su colegio y marca a quien excede su máximo de horas lectivas."
                mensaje="Hola, vi la tabla 65/35 y quiero ver cómo SyncroEdu la aplica a todos los docentes de mi colegio"
            />

            <DescargaPlantilla />

            <section className="mb-12 max-w-3xl">
                <h2 className="text-2xl font-bold mb-4 font-display">¿Cuántas horas no lectivas corresponden según el contrato?</h2>
                <p className="mb-4 text-[#515154] leading-relaxed">Ejemplos con la regla general 65/35:</p>
                <ul className="space-y-3 text-[#515154] leading-relaxed">
                    {EJEMPLOS.map((contrato) => {
                        const [lectivas, aula, recreo, noLectivas] = TABLA_GENERAL[contrato];
                        return (
                            <li key={contrato}>
                                <strong className="text-[#1D1D1F]">Con {contrato} horas de contrato:</strong> {formatoHoras(noLectivas)} no lectivas, hasta {lectivas} horas lectivas ({formatoHoras(aula)} de aula) y {formatoHoras(recreo)} de recreo.
                            </li>
                        );
                    })}
                </ul>
                <p className="mt-4 text-[#515154] leading-relaxed">
                    Al menos la mitad de las horas no lectivas se destina a preparar clases, evaluar aprendizajes y otras actividades relevantes que determine el director, previa consulta al Consejo de Profesores.
                </p>
            </section>

            <section id="tabla-60-40" className="mb-12 scroll-mt-20">
                <h2 className="text-2xl font-bold mb-2 font-display">Tabla 60/40: 1° a 4° básico con 80 % o más de alumnos prioritarios</h2>
                <p className="text-sm text-[#515154] mb-5 max-w-3xl">Art. cuarto transitorio de la Ley 20.903.</p>
                <TablaJornada tabla={TABLA_PRIORITARIOS} caption="Distribución de la jornada docente, establecimientos con 80 % o más de alumnos prioritarios" />
            </section>

            <section className="mb-12 max-w-3xl">
                <h2 className="text-2xl font-bold mb-5 font-display">Preguntas frecuentes sobre la tabla</h2>
                <div className="space-y-3">
                    {faqs.map((faq) => (
                        <details key={faq.q} className="rounded-2xl border border-black/5 bg-white p-5">
                            <summary className="cursor-pointer font-semibold">{faq.q}</summary>
                            <p className="mt-3 text-[#515154] leading-relaxed">{faq.a}</p>
                        </details>
                    ))}
                </div>
            </section>

            <CtaDotacion
                origen="Tabla: cierre"
                titulo="¿Tiene 30 docentes? Son 30 filas que revisar."
                texto="Esta tabla le da el máximo de un contrato. SyncroEdu la aplica a cada docente de su colegio y marca a quien excede su máximo de horas lectivas."
                mensaje="Hola, vi la tabla 65/35 y quiero ver cómo SyncroEdu la aplica a todos los docentes de mi colegio"
            />
        </RecursoLayout>
    );
}
