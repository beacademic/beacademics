import { Link } from 'react-router-dom';
import Guia, { tituloGuia } from '../components/Guia';
import { SYNCROTIME_URL } from '../config/contact';

const enlace = 'underline hover:text-[#1D1D1F]';

/** Datos de aSc: solo lo publicado en asctimetables.com. Al actualizar la tabla, actualizar también la fecha. */
const REVISADO = '8 de diciembre de 2026';

const FILAS = [
    ['Para quién es', 'Colegios chilenos', 'Colegios de distintos países'],
    ['Cómo se usa', 'En la nube, desde el navegador; app directiva aún no publicada en las tiendas', 'En línea o programa para Windows que funciona sin internet; tiene aplicación móvil'],
    ['Generación automática', 'Sí, desde el Plan Horarios', 'Sí'],
    ['Regla 65/35', 'Alerta por docente desde el Plan Horarios', 'No aparece en su sitio'],
    ['Horas PIE (Decreto 170)', 'Auditoría PIE en el Plan Gestión o como módulo opcional del Plan Horarios', 'No aparece en su sitio'],
    ['Reemplazos', 'Sugiere a quién asignar y deja registro en PDF (Plan Gestión o módulo opcional)', 'Módulo de sustituciones que sugiere al docente'],
    ['Libro de clases', 'No es un libro de clases', 'Incluye registro de clases'],
    ['Para probarlo', 'Demostración guiada', 'Prueba gratuita sin la función de exportar y con marca de agua en las impresiones'],
    ['Precio', 'Publicado: Plan Horarios desde 2 UF + IVA al mes por colegio', 'No publicado en su sitio'],
];

const faqs = [
    {
        q: '¿Qué alternativa a aSc Horarios hay en Chile?',
        a: 'SyncroEdu, si el colegio necesita el horario junto con la revisión de la regla 65/35 y las horas PIE. Si solo necesita generar el horario, SyncroTime, también de BE Academic, funciona en línea y cuesta USD 42 al mes o USD 400 al año.',
    },
    {
        q: '¿aSc Horarios revisa la regla 65/35?',
        a: `Su sitio no menciona la normativa chilena (revisado el ${REVISADO}). Si usa aSc, confírmelo con el proveedor o revise cada contrato con la calculadora gratuita de horas docentes de BE Academic.`,
    },
    {
        q: '¿aSc Horarios es gratis?',
        a: 'Tiene una prueba gratuita que no permite exportar y pone marca de agua en las impresiones. Para usarlo sin esas restricciones hay que comprar la licencia.',
    },
    {
        q: '¿Conviene usar una versión de aSc Horarios con crack?',
        a: 'No. Es una copia sin licencia y puede traer programas maliciosos que expongan los datos de docentes y estudiantes.',
    },
];

export default function SyncroEduAsc() {
    return (
        <Guia
            path="/recursos/syncroedu-y-asc-horarios/"
            titulo="aSc Horarios en Chile: comparación con SyncroEdu"
            miga="aSc Horarios en Chile"
            etiqueta="COMPARATIVA · ASC HORARIOS"
            intro="aSc Horarios (aSc TimeTables) es un generador de horarios escolares que se usa en distintos países. SyncroEdu está hecho para colegios chilenos: además de generar el horario, revisa la regla 65/35 y las horas PIE de cada docente. Si solo necesita generar el horario, SyncroTime es otra alternativa en línea."
            faqs={faqs}
            fuentes={[
                { url: 'https://www.asctimetables.com/', texto: 'aSc TimeTables' },
                { url: 'https://www.asctimetables.com/a/prices', texto: 'prueba y precios de aSc TimeTables' },
            ]}
            cierre={{ titulo: 'Compare SyncroEdu con su horario actual', texto: 'Vea en una demostración cómo se genera el horario y se detecta a los docentes que quedan fuera de la proporción 65/35.' }}
        >
            <p className="text-sm mt-4">
                Aviso: BE Academic, autora de esta página, desarrolla SyncroEdu y SyncroTime. Datos de aSc revisados en su sitio el {REVISADO}; que una función no aparezca ahí no significa que el producto no la tenga. Las marcas pertenecen a sus dueños.
            </p>

            <h2 className={tituloGuia}>Comparación punto por punto</h2>
            <div className="overflow-x-auto rounded-2xl border border-black/5 bg-white" tabIndex={0} role="region" aria-label="Tabla comparativa">
                <table className="w-full min-w-[36rem] text-sm text-left">
                    <caption className="sr-only">Comparación entre SyncroEdu y aSc TimeTables</caption>
                    <thead className="text-[#1D1D1F]">
                        <tr>
                            {['Aspecto', 'SyncroEdu', 'aSc Horarios'].map((t) => <th key={t} scope="col" className="p-4">{t}</th>)}
                        </tr>
                    </thead>
                    <tbody>
                        {FILAS.map(([aspecto, syncroedu, asc]) => (
                            <tr key={aspecto} className="border-t border-black/5 align-top">
                                <th scope="row" className="p-4 font-semibold text-[#1D1D1F]">{aspecto}</th>
                                <td className="p-4">{syncroedu}</td>
                                <td className="p-4">{asc}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <h2 className={tituloGuia}>Cuándo conviene aSc Horarios</h2>
            <p>Si necesita trabajar sin internet en un computador con Windows, si quiere el registro de clases en el mismo producto o si ya revisa las horas de contrato por otra vía.</p>

            <h2 className={tituloGuia}>Cuándo conviene SyncroEdu</h2>
            <ul className="list-disc pl-5 space-y-2">
                <li>Si la UTP revisa aparte, en planillas, que cada docente cumpla la <Link to="/recursos/guia-regla-65-35/" className={enlace}>regla 65/35</Link>.</li>
                <li>Si el colegio tiene PIE y debe ubicar las <Link to="/recursos/guia-horas-pie-decreto-170/" className={enlace}>horas de coordinación</Link> en el horario.</li>
                <li>Si quiere <Link to="/recursos/programa-cargas-horarias-docentes/" className={enlace}>cargas horarias</Link>, horario y <Link to="/syncroedu/reemplazos-docentes/" className={enlace}>reemplazos</Link> en un solo lugar.</li>
            </ul>

            <h2 className={tituloGuia}>Si solo necesita generar el horario</h2>
            <p>
                <a href={`${SYNCROTIME_URL}alternativa-asc-horarios/`} className={enlace}>SyncroTime frente a aSc Horarios</a> compara ambos generadores. También puede ver la{' '}
                <Link to="/recursos/comparativa-programas-horarios-escolares/" className={enlace}>comparativa de ocho programas</Link>.
            </p>
        </Guia>
    );
}
