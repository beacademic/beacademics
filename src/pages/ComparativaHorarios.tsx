import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import RecursoLayout from '../components/RecursoLayout';
import { PrimaryButton } from '../components/ui/PrimaryButton';
import { StatusBadge } from '../components/ui/StatusBadge';
import { esquemasGuia } from '../lib/esquemasGuia';
import { SYNCROTIME_URL } from '../config/contact';

const PATH = '/recursos/comparativa-programas-horarios-escolares/';
const TITULO = 'Programas para hacer horarios escolares en Chile: comparativa';
const MIGA = 'Comparativa de programas de horarios';
/** Fecha en que se revisaron los sitios de cada producto. Al actualizar la tabla, actualizar también la fecha. */
const REVISADO = '27 de noviembre y el 8 de diciembre de 2026';

/** Solo datos publicados por cada proveedor en las páginas enlazadas en FUENTES. */
const PRODUCTOS = [
    {
        nombre: 'SyncroEdu',
        uso: 'En la nube',
        prueba: 'Demostración guiada',
        destaca: 'Genera el horario, valida la regla 65/35 y las horas PIE y gestiona reemplazos.',
    },
    {
        nombre: 'SyncroTime',
        uso: 'En la nube, desde el navegador',
        prueba: 'Prueba de 7 días sin tarjeta; los PDF llevan sello de agua. USD 42 al mes o USD 400 al año.',
        destaca: 'Generación automática para colegios y universidades, comparación de horas de contrato con horas asignadas y exportación a PDF y Excel. No calcula horas lectivas ni valida la normativa chilena.',
    },
    {
        nombre: 'aSc TimeTables',
        uso: 'En línea o programa para Windows que funciona sin internet',
        prueba: 'Prueba sin la función de exportar y con marca de agua en las impresiones. Precio a pedido.',
        destaca: 'Generación automática, módulo de sustituciones y aplicación móvil.',
    },
    {
        nombre: 'Peñalara GHC',
        uso: 'Programa para Windows, con aplicación web y móvil complementaria',
        prueba: 'Demostración para 10 profesores; uso completo por suscripción.',
        destaca: 'Condiciones estrictas y preferentes, optimización y gestión de ausencias y suplencias.',
    },
    {
        nombre: 'Horaliza',
        uso: 'En línea; también ofrece confeccionar los horarios como servicio',
        prueba: 'Opción gratis con hasta 5 generaciones; Pro a $14.990 CLP por 90 días.',
        destaca: 'Importa cargas desde Excel y permite consultar por curso y profesor.',
    },
    {
        nombre: 'Rakizu',
        uso: 'En línea',
        prueba: 'Vista previa gratis; 1 UF por proyecto para exportar.',
        destaca: 'Generación automática para colegios chilenos con Jornada Escolar Completa.',
    },
    {
        nombre: 'La Hora del Horario',
        uso: 'En línea; también ofrece confeccionar el horario como servicio',
        prueba: 'Gratis hasta 25 cursos; el servicio cuesta $100.000 CLP.',
        destaca: 'Asignación arrastrando bloques, electivos entre cursos y varias jornadas.',
    },
    {
        nombre: 'DsHorario',
        uso: 'En línea',
        prueba: 'Plan gratis hasta 5 docentes; planes de pago.',
        destaca: 'Trabajo colaborativo, edición arrastrando bloques y exportación a Excel y PDF.',
    },
];

const faqs = [
    {
        q: '¿Qué programa sirve para crear horarios de colegio en Chile?',
        a: 'SyncroEdu está hecho para colegios chilenos: genera el horario, revisa la regla 65/35 y las horas PIE y gestiona reemplazos (el generador viene desde el Plan Horarios). Si solo necesita armar el horario, puede revisar SyncroTime, Horaliza, Rakizu o La Hora del Horario.',
    },
    {
        q: '¿Cuál es el mejor programa para hacer horarios escolares?',
        a: 'Depende del colegio: cuántos docentes tiene, si necesita revisar la normativa chilena, si trabaja en línea y cuánto apoyo requiere. Pruebe con sus propios datos antes de decidir.',
    },
    {
        q: '¿Qué alternativas en línea hay a aSc Horarios?',
        a: 'De esta comparativa, funcionan en línea SyncroTime, SyncroEdu, Horaliza, Rakizu, La Hora del Horario y DsHorario. aSc TimeTables también tiene versión en línea, además de su programa para Windows.',
    },
    {
        q: '¿En qué se diferencian SyncroEdu y SyncroTime?',
        a: 'Son dos productos distintos de BE Academic. SyncroTime genera horarios para colegios y universidades de cualquier país y se contrata en línea; no calcula horas lectivas y no lectivas. SyncroEdu es para colegios chilenos: además del horario, revisa la regla 65/35 y las horas PIE y gestiona reemplazos, con puesta en marcha acompañada.',
    },
    {
        q: '¿Hay opciones gratuitas?',
        a: 'Según sus sitios, Horaliza, La Hora del Horario y DsHorario tienen un nivel gratuito limitado, Rakizu ofrece una vista previa gratis, y aSc TimeTables y Peñalara GHC ofrecen versiones de prueba con restricciones.',
    },
];

const FUENTES = [
    { url: SYNCROTIME_URL, texto: 'SyncroTime' },
    { url: 'https://www.asctimetables.com/', texto: 'aSc TimeTables' },
    { url: 'https://www.penalara.com/es/queesghc', texto: 'Peñalara GHC' },
    { url: 'https://www.penalara.com/es/descargaghc', texto: 'descarga de GHC' },
    { url: 'https://horaliza.cl/generador', texto: 'Horaliza' },
    { url: 'https://www.rakizu.com/', texto: 'Rakizu' },
    { url: 'https://lahoradelhorario.cl/', texto: 'La Hora del Horario' },
    { url: 'https://www.dshorario.com/precios.php', texto: 'DsHorario' },
];

export default function ComparativaHorarios() {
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
            <StatusBadge label="COMPARATIVA · HORARIOS ESCOLARES" variant="primary" pulse={false} className="mb-5" />
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] mb-5 font-display" style={{ textWrap: 'balance' }}>
                {TITULO}
            </h1>
            <p className="text-lg text-[#515154] max-w-3xl leading-relaxed mb-4">
                Si su colegio debe cumplir la regla 65/35 y coordinar horas PIE, SyncroEdu genera el horario y revisa ambas cosas. Si solo necesita el horario, hay alternativas más simples. Aquí comparamos ocho, con lo que cada proveedor publica en su sitio.
            </p>
            <p className="text-sm text-[#515154] max-w-3xl leading-relaxed mb-8">
                Aviso: SyncroEdu y SyncroTime son productos de BE Academic, autora de esta página. Datos revisados entre el {REVISADO}; que una función no aparezca aquí no significa que el producto no la tenga. Confirme condiciones y precios con cada proveedor. Las marcas pertenecen a sus dueños.
            </p>

            <div className="overflow-x-auto rounded-2xl border border-black/5 bg-white mb-12" tabIndex={0} role="region" aria-label="Tabla comparativa">
                <table className="w-full min-w-[42rem] text-sm text-left">
                    <caption className="sr-only">Comparativa de programas para hacer horarios escolares</caption>
                    <thead>
                        <tr>
                            <th scope="col" className="p-4">Programa</th>
                            <th scope="col" className="p-4">Cómo se usa</th>
                            <th scope="col" className="p-4">Para probarlo</th>
                            <th scope="col" className="p-4">Qué destaca</th>
                        </tr>
                    </thead>
                    <tbody className="text-[#515154]">
                        {PRODUCTOS.map((p) => (
                            <tr key={p.nombre} className="border-t border-black/5 align-top">
                                <th scope="row" className="p-4 font-semibold text-[#1D1D1F]">{p.nombre}</th>
                                <td className="p-4">{p.uso}</td>
                                <td className="p-4">{p.prueba}</td>
                                <td className="p-4">{p.destaca}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <section className="mb-12 max-w-3xl text-[#515154] leading-relaxed">
                <h2 className="text-2xl font-bold mb-4 font-display text-[#1D1D1F]">Qué revisar antes de elegir</h2>
                <ul className="list-disc pl-5 space-y-2">
                    <li>¿Respeta la disponibilidad de cada docente, las salas y los bloques simultáneos?</li>
                    <li>¿Muestra si un docente supera el máximo de horas lectivas de su contrato? Puede comprobarlo con la{' '}
                        <Link to="/recursos/calculadora-horas-docentes/" className="underline">calculadora de horas docentes</Link>.</li>
                    <li>¿Permite reservar la coordinación del{' '}
                        <Link to="/recursos/guia-horas-pie-decreto-170/" className="underline">Programa de Integración Escolar</Link>?</li>
                    <li>¿Qué pasa cuando hay que cambiar el horario a mitad de año o cubrir una ausencia?</li>
                    <li>¿Quién carga los datos, qué soporte hay y en qué formatos se exporta?</li>
                </ul>
                <p className="mt-4">
                    Si su establecimiento no necesita validar la normativa chilena y quiere trabajar por su cuenta, BE Academic también ofrece{' '}
                    <a href={SYNCROTIME_URL} className="underline">SyncroTime</a>, un generador de horarios en línea. Si hoy usa aSc, vea la{' '}
                    <Link to="/recursos/syncroedu-y-asc-horarios/" className="underline">comparación entre SyncroEdu y aSc Horarios</Link>.
                </p>
            </section>

            <section className="mb-12 max-w-3xl">
                <h2 className="text-2xl font-bold mb-5 font-display">Preguntas frecuentes</h2>
                <div className="space-y-3">
                    {faqs.map((faq) => (
                        <details key={faq.q} className="rounded-2xl border border-black/5 bg-white p-5">
                            <summary className="cursor-pointer font-semibold">{faq.q}</summary>
                            <p className="mt-3 text-[#515154] leading-relaxed">{faq.a}</p>
                        </details>
                    ))}
                </div>
            </section>

            <section className="rounded-3xl bg-[#1C1C1E] text-white p-6 sm:p-10 mb-12">
                <h2 className="text-2xl sm:text-3xl font-bold mb-3 font-display">Pruebe SyncroEdu con su colegio</h2>
                <p className="text-[#A1A1A6] max-w-2xl mb-6 leading-relaxed">
                    Revise cómo genera el horario y controla la proporción 65/35 y las horas PIE.
                </p>
                <PrimaryButton variant="green" size="lg" to="/syncroedu/horarios-escolares/" icon={<ArrowRight className="w-4 h-4" />}>
                    Ver el generador de horarios
                </PrimaryButton>
            </section>
        </RecursoLayout>
    );
}
