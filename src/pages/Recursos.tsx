import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo, { canonicalUrl } from '../components/Seo';
import RecursoLayout from '../components/RecursoLayout';
import DescargaPlantilla from '../components/DescargaPlantilla';
import { StatusBadge } from '../components/ui/StatusBadge';

const PATH = '/recursos/';

const RECURSOS = [
    {
        to: '/recursos/guia-regla-65-35/',
        titulo: 'Guía de la regla 65/35',
        texto: 'Qué es, a quién se aplica, la excepción 60/40, las horas PIE y cómo revisar la dotación del colegio.',
    },
    {
        to: '/recursos/guia-horas-no-lectivas/',
        titulo: 'Guía de horas no lectivas',
        texto: 'Qué son según el Estatuto Docente, cuántas corresponden, el 50 % reservado y a qué colegios se aplica.',
    },
    {
        to: '/recursos/guia-horas-pie-decreto-170/',
        titulo: 'Guía de horas PIE (Decreto 170)',
        texto: 'Horas de coordinación y de apoyo por curso, cupos e informe anual, y cómo llevarlas al horario.',
    },
    {
        to: '/recursos/guia-codocencia-pie/',
        titulo: 'Guía de codocencia',
        texto: 'Los enfoques de co-enseñanza, las 3 horas de trabajo colaborativo del PIE y cómo ubicarlas en el horario.',
    },
    {
        to: '/recursos/comparativa-programas-horarios-escolares/',
        titulo: 'Comparativa de programas de horarios',
        texto: 'Ocho alternativas para hacer el horario escolar y qué revisar antes de elegir.',
    },
    {
        to: '/recursos/syncroedu-y-asc-horarios/',
        titulo: 'SyncroEdu y aSc Horarios',
        texto: 'Comparación para colegios chilenos: horario, regla 65/35, horas PIE, reemplazos y precio.',
    },
    {
        to: '/recursos/programa-cargas-horarias-docentes/',
        titulo: 'Programa para cargas horarias docentes',
        texto: 'Qué debe hacer un programa de cargas horarias, el método paso a paso y una plantilla Excel.',
    },
    {
        to: '/recursos/como-hacer-horario-escolar-chile/',
        titulo: 'Guía para hacer el horario escolar',
        texto: 'Pasos para armar el horario con la regla 65/35 y los bloques PIE, con plantilla de dotación.',
    },
    {
        to: '/recursos/estatuto-docente-jornada/',
        titulo: 'Estatuto Docente: la jornada',
        texto: 'Máximos de jornada y de aula, horas no lectivas y diferencias según el tipo de establecimiento.',
    },
    {
        to: '/recursos/calculadora-horas-docentes/',
        titulo: 'Calculadora de horas docentes',
        texto: 'Ingrese las horas de contrato de un docente y obtenga sus horas lectivas, recreo y horas no lectivas.',
    },
    {
        to: '/recursos/tabla-horas-lectivas-no-lectivas/',
        titulo: 'Tabla 65/35 de horas lectivas y no lectivas',
        texto: 'La distribución oficial para contratos de 1 a 44 horas, junto con la tabla 60/40 para alumnos prioritarios.',
    },
    {
        to: '/recursos/conversor-horas-pedagogicas-cronologicas/',
        titulo: 'Conversor de horas pedagógicas y cronológicas',
        texto: 'Convierta horas de 45 minutos a horas de reloj, y al revés, con una tabla de equivalencias.',
    },
];

const schemaBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: canonicalUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Recursos', item: canonicalUrl(PATH) },
    ],
};

export default function Recursos() {
    return (
        <RecursoLayout
            miga="Recursos"
            esIndice
            seo={
                <Seo path={PATH}>
                    <script type="application/ld+json">{JSON.stringify(schemaBreadcrumb)}</script>
                </Seo>
            }
        >
            <StatusBadge label="RECURSOS GRATUITOS · NORMATIVA DOCENTE" variant="primary" pulse={false} className="mb-5" />
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] mb-5 font-display" style={{ textWrap: 'balance' }}>
                Recursos sobre jornada docente y horarios
            </h1>
            <p className="text-lg text-[#515154] max-w-3xl leading-relaxed mb-10">
                Herramientas para directivos, jefes de UTP y docentes que necesitan revisar la proporción de horas lectivas y no lectivas de la Ley 20.903.
            </p>
            <ul className="grid gap-4 sm:grid-cols-2 mb-12">
                {RECURSOS.map((recurso) => (
                    <li key={recurso.to}>
                        <Link to={recurso.to} className="flex h-full flex-col rounded-3xl bg-white border border-black/5 p-6 shadow-sm hover:shadow-md transition-shadow">
                            <h2 className="text-lg font-bold mb-2 font-display">{recurso.titulo}</h2>
                            <p className="text-sm text-[#515154] leading-relaxed mb-4">{recurso.texto}</p>
                            <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-[#0066CC]">
                                Abrir
                                <ArrowRight className="w-4 h-4" aria-hidden="true" />
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
            <DescargaPlantilla />
        </RecursoLayout>
    );
}
