import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo, { canonicalUrl } from '../components/Seo';
import RecursoLayout from '../components/RecursoLayout';
import { PrimaryButton } from '../components/ui/PrimaryButton';
import { StatusBadge } from '../components/ui/StatusBadge';
import { esquemasGuia } from '../lib/esquemasGuia';

const PATH = '/recursos/guia-horas-pie-decreto-170/';
const TITULO = 'Horas PIE: qué exige el Decreto 170';
const MIGA = 'Guía de horas PIE (Decreto 170)';

const faqs = [
    {
        q: '¿Cuántas horas de apoyo PIE tiene un curso con jornada escolar completa?',
        a: 'Como mínimo 10 horas cronológicas semanales de apoyo de profesionales o recursos humanos especializados, por grupos de no más de 5 alumnos por curso (artículo 87).',
    },
    {
        q: '¿Cuántas de esas horas se hacen dentro de la sala?',
        a: 'El tiempo de apoyo en la sala de clases regular no puede ser inferior a 8 horas pedagógicas semanales con jornada escolar completa y a 6 sin ella (artículo 89).',
    },
    {
        q: '¿Cuántos estudiantes PIE puede haber por curso?',
        a: 'Como máximo 2 con necesidades permanentes y 5 con necesidades transitorias, salvo las excepciones del artículo 94.',
    },
];

const FUENTES = [
    { url: 'https://www.bcn.cl/leychile/navegar?idNorma=1012570', texto: 'Decreto 170 de Educación (LeyChile)' },
];

const titulo = 'text-2xl font-bold mt-10 mb-4 font-display text-[#1D1D1F]';
const enlace = 'underline hover:text-[#1D1D1F]';

export default function GuiaHorasPie() {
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
                <StatusBadge label="GUÍA · PROGRAMA DE INTEGRACIÓN ESCOLAR" variant="primary" pulse={false} className="mb-5" />
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] mb-5 font-display text-[#1D1D1F]" style={{ textWrap: 'balance' }}>
                    {TITULO}
                </h1>
                <p className="text-lg">
                    El Decreto 170 fija los mínimos de apoyo y de coordinación del Programa de Integración Escolar (PIE). Estos son los puntos que afectan al horario del colegio. Texto revisado según la última modificación publicada en LeyChile (Decreto 235, agosto de 2010).
                </p>

                <h2 className={titulo}>Las 3 horas del profesor de aula</h2>
                <p>
                    El artículo 86 letra b) exige que el programa de integración escolar contemple la asignación de 3 horas cronológicas para los profesores de educación regular, destinadas a planificar, evaluar y hacer seguimiento del programa, involucrando a la familia. Sobre cómo se imputan en la jornada, vea la{' '}
                    <Link to="/recursos/guia-regla-65-35/" className={enlace}>guía de la regla 65/35</Link>.
                    {' '}Para organizar ese trabajo conjunto, vea la{' '}
                    <Link to="/recursos/guia-codocencia-pie/" className={enlace}>guía de codocencia</Link>.
                </p>

                <h2 className={titulo}>Apoyo especializado por curso</h2>
                <div className="overflow-x-auto rounded-2xl border border-black/5 bg-white">
                    <table className="w-full text-sm text-left">
                        <caption className="sr-only">Mínimos semanales de apoyo según el Decreto 170</caption>
                        <thead className="text-[#1D1D1F]">
                            <tr><th scope="col" className="p-3">Mínimo semanal</th><th scope="col" className="p-3">Con jornada escolar completa</th><th scope="col" className="p-3">Sin jornada escolar completa</th></tr>
                        </thead>
                        <tbody>
                            <tr className="border-t border-black/5"><th scope="row" className="p-3 font-semibold">Apoyo de profesionales especializados (art. 87)</th><td className="p-3">10 horas cronológicas</td><td className="p-3">7 horas cronológicas</td></tr>
                            <tr className="border-t border-black/5"><th scope="row" className="p-3 font-semibold">De apoyo en la sala de clases regular (art. 89)</th><td className="p-3">8 horas pedagógicas</td><td className="p-3">6 horas pedagógicas</td></tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-3">Los mínimos del artículo 87 se disponen por grupos de no más de 5 alumnos por curso.</p>

                <h2 className={titulo}>Qué debe planificar el programa</h2>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Apoyo a los estudiantes en la sala de clases regular.</li>
                    <li>Planificación, evaluación y preparación de materiales en colaboración con los profesores de educación regular.</li>
                    <li>Trabajo individual o en grupos pequeños con el alumno, y con la familia, otros profesionales y el equipo directivo.</li>
                </ul>

                <h2 className={titulo}>Cupos por curso e informe anual</h2>
                <p>
                    Cada curso puede incluir como máximo 2 alumnos con necesidades educativas especiales permanentes y 5 con necesidades transitorias, con las excepciones que señala el artículo 94. Además, el artículo 92 pide un informe técnico de evaluación anual, entregado antes del 30 de enero, con detalle del uso de los recursos.
                </p>

                <h2 className={titulo}>Cómo llevarlo al horario</h2>
                <ol className="list-decimal pl-5 space-y-2">
                    <li>Identifique los cursos con estudiantes en el programa.</li>
                    <li>Reserve en el horario las horas de apoyo en aula de cada curso.</li>
                    <li>Haga coincidir al profesor de aula y al especialista en el tiempo de coordinación.</li>
                    <li>Revise que ningún especialista quede asignado a dos cursos en el mismo bloque.</li>
                    <li>Guarde el registro: sirve para el informe anual.</li>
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
                <h2 className="text-2xl sm:text-3xl font-bold mb-3 font-display">Coordine los bloques PIE en el horario</h2>
                <p className="text-[#A1A1A6] max-w-2xl mb-6 leading-relaxed">
                    SyncroEdu coordina los bloques de co-docencia PIE entre profesores de aula y especialistas y audita las horas PIE por curso.
                </p>
                <PrimaryButton variant="green" size="lg" to="/syncroedu/" icon={<ArrowRight className="w-4 h-4" />}>
                    Conocer SyncroEdu
                </PrimaryButton>
            </section>
        </RecursoLayout>
    );
}
