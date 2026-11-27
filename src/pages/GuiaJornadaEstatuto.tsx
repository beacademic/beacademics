import { Link } from 'react-router-dom';
import Guia, { tituloGuia } from '../components/Guia';

const enlace = 'underline hover:text-[#1D1D1F]';

const faqs = [
    {
        q: '¿Cuál es la jornada máxima de un docente?',
        a: 'La jornada semanal no puede exceder de 44 horas cronológicas para un mismo empleador.',
    },
    {
        q: '¿Cuánto dura una hora de clase según el Estatuto Docente?',
        a: 'La hora docente de aula es de 45 minutos como máximo.',
    },
    {
        q: '¿El contrato debe separar las horas de aula?',
        a: 'Sí. El artículo 79 pide determinar la jornada semanal diferenciando las funciones docentes de aula de las otras actividades contratadas.',
    },
];

export default function GuiaJornadaEstatuto() {
    return (
        <Guia
            path="/recursos/estatuto-docente-jornada/"
            titulo="Estatuto Docente: cómo se organiza la jornada"
            miga="Estatuto Docente: jornada"
            etiqueta="GUÍA · NORMATIVA DOCENTE"
            intro="El Estatuto Docente (DFL N° 1 de 1996, que contiene la Ley 19.070) fija cuántas horas puede tener un contrato y cómo se reparten entre clases y trabajo no lectivo."
            faqs={faqs}
            fuentes={[{ url: 'https://www.bcn.cl/leychile/navegar?idNorma=60439', texto: 'DFL N° 1 de 1996, Estatuto Docente (LeyChile)' }]}
            cierre={{ titulo: 'Revise la jornada de toda la dotación', texto: 'SyncroEdu compara cada contrato con las horas asignadas en el horario y marca quién excede el máximo.' }}
        >
            <h2 className={tituloGuia}>Jornada semanal</h2>
            <p>La jornada se fija en horas cronológicas y no puede exceder de 44 semanales con un mismo empleador. Se compone de docencia de aula y actividades curriculares no lectivas (artículos 69 y 80).</p>

            <h2 className={tituloGuia}>Máximo de docencia de aula</h2>
            <p>
                Con 44 horas, la docencia de aula no puede exceder de 28 horas y 30 minutos, excluidos los recreos. En contratos menores se aplica la proporción respectiva; los valores por contrato están en la{' '}
                <Link to="/recursos/tabla-horas-lectivas-no-lectivas/" className={enlace}>tabla 65/35</Link> y en la{' '}
                <Link to="/recursos/calculadora-horas-docentes/" className={enlace}>calculadora</Link>.
            </p>

            <h2 className={tituloGuia}>Horas no lectivas</h2>
            <p>
                Se procura asignarlas en bloques suficientes. Al menos el 50 % se destina a preparar clases, evaluar y otras actividades profesionales relevantes que determine el director, previa consulta al Consejo de Profesores. La Superintendencia de Educación fiscaliza su cumplimiento. Más detalle en la{' '}
                <Link to="/recursos/guia-horas-no-lectivas/" className={enlace}>guía de horas no lectivas</Link>.
            </p>

            <h2 className={tituloGuia}>Según el tipo de establecimiento</h2>
            <ul className="list-disc pl-5 space-y-2">
                <li><strong className="text-[#1D1D1F]">Municipal y Servicios Locales:</strong> artículo 69. Con 30 o más años de servicio, la docencia de aula efectiva puede reducirse, a petición del docente, a un máximo de hasta 24 horas.</li>
                <li><strong className="text-[#1D1D1F]">Particular subvencionado y administración delegada:</strong> relación regida por el Código del Trabajo en lo que el Título IV no establezca; incluye el artículo 80.</li>
                <li><strong className="text-[#1D1D1F]">Particular pagado:</strong> el artículo 80 no se aplica a sus contratos.</li>
            </ul>

            <h2 className={tituloGuia}>Qué revisar en cada contrato</h2>
            <ul className="list-disc pl-5 space-y-2">
                <li>Labores encomendadas y jornada semanal, separando aula y otras actividades.</li>
                <li>Lugar y horario. El traslado en un mismo día entre establecimientos por una misma relación laboral se considera trabajado.</li>
                <li>Duración: plazo fijo, indefinido o de reemplazo.</li>
            </ul>
        </Guia>
    );
}
