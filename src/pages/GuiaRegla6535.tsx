import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo, { canonicalUrl } from '../components/Seo';
import RecursoLayout from '../components/RecursoLayout';
import { PrimaryButton } from '../components/ui/PrimaryButton';
import { StatusBadge } from '../components/ui/StatusBadge';
import { TABLA_GENERAL, TABLA_PRIORITARIOS } from '../data/jornadaDocente';
import { formatoHoras } from '../lib/horas';

const PATH = '/recursos/guia-regla-65-35/';
const pageUrl = canonicalUrl(PATH);

const [lectivas, aula, recreo, noLectivas] = TABLA_GENERAL[44];
const [lectivasPrioritarios, aulaPrioritarios] = TABLA_PRIORITARIOS[44];

const faqs = [
    {
        q: '¿La regla 65/35 se calcula multiplicando el contrato por 0,65?',
        a: 'No conviene. La tabla oficial redondea a clases completas de 45 minutos, por lo que el valor correcto es el de la fila que corresponde a las horas de contrato.',
    },
    {
        q: '¿El recreo cuenta como hora lectiva?',
        a: 'No. El máximo de docencia de aula se fija excluidos los recreos, y la tabla muestra el recreo en una columna aparte.',
    },
    {
        q: '¿Cuántas horas lectivas tiene un contrato de 44 horas?',
        a: `Como máximo ${lectivas} horas lectivas de 45 minutos en la regla general, es decir, ${formatoHoras(aula)} de docencia de aula.`,
    },
];

const schemaArticle = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Regla 65/35 docente: qué es y cómo se aplica (Ley 20.903)',
    inLanguage: 'es-CL',
    mainEntityOfPage: pageUrl,
    author: { '@id': 'https://beacademics.com/#organization' },
    publisher: { '@id': 'https://beacademics.com/#organization' },
};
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
        { '@type': 'ListItem', position: 3, name: 'Guía de la regla 65/35', item: pageUrl },
    ],
};

const titulo = 'text-2xl font-bold mt-10 mb-4 font-display text-[#1D1D1F]';
const enlace = 'underline hover:text-[#1D1D1F]';

export default function GuiaRegla6535() {
    return (
        <RecursoLayout
            miga="Guía de la regla 65/35"
            seo={
                <Seo path={PATH}>
                    <script type="application/ld+json">{JSON.stringify(schemaArticle)}</script>
                    <script type="application/ld+json">{JSON.stringify(schemaFaq)}</script>
                    <script type="application/ld+json">{JSON.stringify(schemaBreadcrumb)}</script>
                </Seo>
            }
        >
            <article className="max-w-3xl mb-12 text-[#515154] leading-relaxed">
                <StatusBadge label="GUÍA · NORMATIVA DOCENTE" variant="primary" pulse={false} className="mb-5" />
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] mb-5 font-display text-[#1D1D1F]" style={{ textWrap: 'balance' }}>
                    Regla 65/35 docente: qué es y cómo se aplica (Ley 20.903)
                </h1>
                <p className="text-lg">
                    La regla 65/35 es la distribución de la jornada docente que rige desde el año escolar 2019 por la Ley 20.903: la docencia de aula se limita a cerca del 65 % de las horas de contrato y el resto se destina a recreos y actividades curriculares no lectivas.
                </p>
                <p className="mt-4">
                    <Link to="/recursos/tabla-horas-lectivas-no-lectivas/" className={enlace}>Ver la tabla 65/35 para contratos de 1 a 44 horas</Link>.
                </p>

                <h2 className={titulo}>Los tres tiempos de la jornada</h2>
                <ul className="list-disc pl-5 space-y-2">
                    <li><strong className="text-[#1D1D1F]">Horas lectivas:</strong> la docencia de aula, contada en clases de 45 minutos.</li>
                    <li><strong className="text-[#1D1D1F]">Recreo:</strong> no es lectivo ni no lectivo.</li>
                    <li><strong className="text-[#1D1D1F]">Horas no lectivas:</strong> actividades curriculares fuera del aula, expresadas en tiempo cronológico.</li>
                </ul>

                <h2 className={titulo}>Ejemplo con un contrato de 44 horas</h2>
                <p>
                    En la regla general corresponden hasta {lectivas} horas lectivas ({formatoHoras(aula)} de aula), {formatoHoras(recreo)} de recreo y {formatoHoras(noLectivas)} no lectivas. Para cualquier otro contrato, consulte la{' '}
                    <Link to="/recursos/tabla-horas-lectivas-no-lectivas/" className={enlace}>tabla de horas lectivas y no lectivas</Link> o use la{' '}
                    <Link to="/recursos/calculadora-horas-docentes/" className={enlace}>calculadora de horas docentes</Link>.
                </p>

                <h2 className={titulo}>La excepción 60/40</h2>
                <p>
                    Para docentes de 1° a 4° básico en establecimientos con 80 % o más de alumnos prioritarios, el artículo cuarto transitorio de la Ley 20.903 fija un tope menor: en 44 horas, hasta {lectivasPrioritarios} horas lectivas ({formatoHoras(aulaPrioritarios)} de aula).
                </p>

                <h2 className={titulo}>Cómo se usan las horas no lectivas</h2>
                <p>
                    Al menos la mitad de las horas no lectivas se destina a preparar clases, evaluar aprendizajes y otras actividades profesionales relevantes que determine el director, previa consulta al Consejo de Profesores. Vea el detalle en la{' '}
                    <Link to="/recursos/guia-horas-no-lectivas/" className={enlace}>guía de horas no lectivas</Link>.
                </p>

                <h2 className={titulo}>Horas PIE</h2>
                <p>
                    Para el profesor de educación regular, las 3 horas cronológicas de planificación, evaluación y seguimiento del PIE se imputan dentro de su docencia de aula, según el dictamen N° 17.810 de 2016 de la Contraloría. El educador diferencial o profesional PIE realiza el trabajo colaborativo en sus horas no lectivas. Más en la{' '}
                    <Link to="/recursos/guia-horas-pie-decreto-170/" className={enlace}>guía de horas PIE del Decreto 170</Link>.
                </p>

                <h2 className={titulo}>Cómo revisar la dotación de su colegio</h2>
                <ol className="list-decimal pl-5 space-y-2">
                    <li>Reúna las horas de contrato de cada docente.</li>
                    <li>Identifique quiénes están en la situación 60/40.</li>
                    <li>Busque en la tabla el máximo de horas lectivas de cada contrato.</li>
                    <li>Compare ese máximo con las clases asignadas en el horario.</li>
                    <li>Corrija los excesos y verifique que las horas no lectivas queden en bloques utilizables.</li>
                </ol>

                <h2 className={titulo}>Preguntas frecuentes</h2>
                <div className="space-y-3">
                    {faqs.map((faq) => (
                        <details key={faq.q} className="rounded-2xl border border-black/5 bg-white p-5">
                            <summary className="cursor-pointer font-semibold text-[#1D1D1F]">{faq.q}</summary>
                            <p className="mt-3">{faq.a}</p>
                        </details>
                    ))}
                </div>
            </article>

            <section className="rounded-3xl bg-[#1C1C1E] text-white p-6 sm:p-10 mb-12">
                <h2 className="text-2xl sm:text-3xl font-bold mb-3 font-display">Revise toda la dotación a la vez</h2>
                <p className="text-[#A1A1A6] max-w-2xl mb-6 leading-relaxed">
                    SyncroEdu aplica la tabla a cada docente, marca quién excede el máximo y genera el horario respetando la proporción 65/35 y las horas PIE.
                </p>
                <PrimaryButton variant="green" size="lg" to="/syncroedu/" icon={<ArrowRight className="w-4 h-4" />}>
                    Conocer SyncroEdu
                </PrimaryButton>
            </section>
        </RecursoLayout>
    );
}
