import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo, { canonicalUrl } from '../components/Seo';
import RecursoLayout from '../components/RecursoLayout';
import { PrimaryButton } from '../components/ui/PrimaryButton';
import { StatusBadge } from '../components/ui/StatusBadge';
import { esquemasGuia } from '../lib/esquemasGuia';
import { TABLA_GENERAL } from '../data/jornadaDocente';
import { formatoHoras } from '../lib/horas';

const PATH = '/recursos/guia-horas-no-lectivas/';
const TITULO = 'Horas no lectivas docentes: qué dice la Ley 20.903';
const MIGA = 'Guía de horas no lectivas';

const [, , recreo, noLectivas] = TABLA_GENERAL[44];

const faqs = [
    {
        q: '¿Las horas no lectivas se cuentan en minutos de 45 o de 60?',
        a: 'En horas cronológicas, de 60 minutos. La docencia de aula se cuenta en horas de 45 minutos como máximo.',
    },
    {
        q: '¿El director puede asignar cualquier tarea en las horas no lectivas?',
        a: 'No. No puede encargar responsabilidades distintas de las que señala la ley que ocupen, en total, más de la mitad de las horas no lectivas contratadas.',
    },
    {
        q: '¿El recreo forma parte de las horas no lectivas?',
        a: 'La tabla oficial muestra el recreo en una columna separada de las horas no lectivas.',
    },
];

const FUENTES = [
    { url: 'https://www.bcn.cl/leychile/navegar?idNorma=60439', texto: 'DFL N° 1 de 1996, Estatuto Docente (LeyChile)' },
    { url: 'https://www.bcn.cl/leychile/navegar?idNorma=1087343', texto: 'Ley 20.903 (LeyChile)' },
];

const titulo = 'text-2xl font-bold mt-10 mb-4 font-display text-[#1D1D1F]';
const enlace = 'underline hover:text-[#1D1D1F]';

export default function GuiaHorasNoLectivas() {
    return (
        <RecursoLayout
            miga={MIGA}
            fuentes={FUENTES}
            seo={
                <Seo path={PATH}>
                    {esquemasGuia(PATH, TITULO, MIGA, faqs).map((esquema) => (
                        <script key={esquema['@type']} type="application/ld+json">{JSON.stringify(esquema)}</script>
                    ))}
                </Seo>
            }
        >
            <article className="max-w-3xl mb-12 text-[#515154] leading-relaxed">
                <StatusBadge label="GUÍA · NORMATIVA DOCENTE" variant="primary" pulse={false} className="mb-5" />
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] mb-5 font-display text-[#1D1D1F]" style={{ textWrap: 'balance' }}>
                    {TITULO}
                </h1>
                <p className="text-lg">
                    Las horas no lectivas son la parte del contrato docente que no se hace en clases. La Ley 20.903 amplió ese tiempo y el Estatuto Docente fija cómo debe usarse.
                </p>

                <h2 className={titulo}>Qué son las horas no lectivas</h2>
                <p>
                    El artículo 6° del Estatuto Docente las define como labores educativas complementarias a la docencia de aula. Se consideran con prioridad la preparación y el seguimiento de las clases, la evaluación de los aprendizajes y las gestiones que derivan de la función de aula. También incluyen el desarrollo profesional, el trabajo colaborativo, la atención de estudiantes y apoderados, la jefatura de curso cuando corresponda y las actividades complementarias al plan de estudios.
                </p>

                <h2 className={titulo}>Cuántas corresponden</h2>
                <p>
                    En una jornada de 44 horas, la docencia de aula no puede exceder de 28 horas y 30 minutos, excluidos los recreos; el horario restante se destina a actividades curriculares no lectivas (artículos 69 y 80). En contratos menores se aplica la proporción respectiva. Según la tabla oficial, 44 horas dejan {formatoHoras(noLectivas)} no lectivas y {formatoHoras(recreo)} de recreo. Revise su caso en la{' '}
                    <Link to="/recursos/calculadora-horas-docentes/" className={enlace}>calculadora de horas docentes</Link> o en la{' '}
                    <Link to="/recursos/tabla-horas-lectivas-no-lectivas/" className={enlace}>tabla 65/35</Link>.
                </p>

                <h2 className={titulo}>El 50 % reservado</h2>
                <p>
                    Al menos la mitad de las horas no lectivas se destina a preparar clases y evaluar aprendizajes, además de otras actividades profesionales relevantes para el establecimiento que determine el director, previa consulta al Consejo de Profesores. La norma incluye también la preparación de los instrumentos de la evaluación docente y, en el artículo 80, las actividades de inducción. El director no puede encargar responsabilidades distintas de las señaladas que ocupen, en total, más de la mitad de las horas no lectivas. La Superintendencia de Educación fiscaliza su cumplimiento.
                </p>

                <h2 className={titulo}>Bloques de tiempo suficiente</h2>
                <p>
                    La ley pide procurar que las horas no lectivas se asignen en bloques que permitan realizar las tareas de enseñanza y aprendizaje dentro de ellas. En la práctica, conviene revisarlo al armar el horario: muchos fragmentos cortos suman el tiempo, pero sirven poco.
                </p>

                <h2 className={titulo}>A quiénes se aplica</h2>
                <ul className="list-disc pl-5 space-y-2">
                    <li><strong className="text-[#1D1D1F]">Sector municipal y Servicios Locales:</strong> artículo 69.</li>
                    <li><strong className="text-[#1D1D1F]">Particulares subvencionados y administración delegada:</strong> artículo 80 y demás normas del Título IV.</li>
                    <li><strong className="text-[#1D1D1F]">Particulares pagados:</strong> el artículo 80 no se aplica a sus contratos.</li>
                </ul>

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
                <h2 className="text-2xl sm:text-3xl font-bold mb-3 font-display">Revise las horas no lectivas de toda la dotación</h2>
                <p className="text-[#A1A1A6] max-w-2xl mb-6 leading-relaxed">
                    SyncroEdu aplica la tabla oficial a cada docente, marca quién excede el máximo de aula y genera el horario respetando la proporción.
                </p>
                <PrimaryButton variant="green" size="lg" to="/syncroedu/" icon={<ArrowRight className="w-4 h-4" />}>
                    Conocer SyncroEdu
                </PrimaryButton>
            </section>
        </RecursoLayout>
    );
}
