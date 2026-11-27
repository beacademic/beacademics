import { Link } from 'react-router-dom';
import Guia, { tituloGuia } from '../components/Guia';
import DescargaPlantilla from '../components/DescargaPlantilla';

const enlace = 'underline hover:text-[#1D1D1F]';

const faqs = [
    {
        q: '¿Por dónde conviene empezar el horario escolar?',
        a: 'Por la dotación: horas de contrato, máximo de horas lectivas de cada docente y bloques que no se pueden mover, como la coordinación PIE.',
    },
    {
        q: '¿El horario puede dejar a un docente sobre el máximo de aula?',
        a: 'No debería. En un contrato de 44 horas la docencia de aula no puede exceder de 28 horas y 30 minutos, excluidos los recreos, y en contratos menores se aplica la proporción respectiva.',
    },
    {
        q: '¿Cuándo revisar el horario?',
        a: 'Antes de publicarlo y cada vez que cambie un contrato, una asignación o la disponibilidad de un docente.',
    },
];

export default function GuiaHorarioChile() {
    return (
        <Guia
            path="/recursos/como-hacer-horario-escolar-chile/"
            titulo="Cómo hacer el horario escolar en Chile: 65/35 y PIE"
            miga="Cómo hacer el horario escolar"
            etiqueta="GUÍA · HORARIOS ESCOLARES"
            intro="En Chile el horario escolar, además de evitar topes, tiene que respetar la distribución de la jornada docente y dejar espacio para el Programa de Integración Escolar. Este es un orden de trabajo para lograrlo."
            faqs={faqs}
            fuentes={[
                { url: 'https://www.bcn.cl/leychile/navegar?idNorma=60439', texto: 'DFL N° 1 de 1996, Estatuto Docente (LeyChile)' },
                { url: 'https://www.bcn.cl/leychile/navegar?idNorma=1012570', texto: 'Decreto 170 de Educación (LeyChile)' },
            ]}
            cierre={{ titulo: 'Genere el horario con la norma incluida', texto: 'SyncroEdu genera el horario respetando disponibilidad, salas y bloques PIE, y valida la proporción 65/35 de cada docente.' }}
        >
            <h2 className={tituloGuia}>1. Ordene la dotación</h2>
            <p>
                Reúna las horas de contrato de cada docente y calcule su máximo de horas lectivas con la{' '}
                <Link to="/recursos/tabla-horas-lectivas-no-lectivas/" className={enlace}>tabla 65/35</Link>. Identifique quiénes están en la regla 60/40. En colegios particulares pagados el artículo 80 del Estatuto Docente no se aplica.
            </p>
            <DescargaPlantilla />

            <h2 className={tituloGuia}>2. Fije la jornada</h2>
            <p>Defina días, bloques, duración de las clases (la hora de aula dura 45 minutos como máximo) y recreos. Cambiar esta grilla después obliga a rehacer buena parte del horario.</p>

            <h2 className={tituloGuia}>3. Reserve primero lo que no se mueve</h2>
            <ul className="list-disc pl-5 space-y-2">
                <li>Disponibilidad de docentes que trabajan en más de un establecimiento.</li>
                <li>Salas únicas: laboratorios, gimnasio y computación.</li>
                <li>
                    Apoyo del PIE en la sala y coordinación con el profesor de aula; revise los mínimos en la{' '}
                    <Link to="/recursos/guia-horas-pie-decreto-170/" className={enlace}>guía del Decreto 170</Link>.
                </li>
            </ul>

            <h2 className={tituloGuia}>4. Asigne las clases y proteja las horas no lectivas</h2>
            <p>
                Comience por las asignaturas y cursos con menos alternativas. Procure dejar las horas no lectivas en bloques utilizables: al menos la mitad se destina a preparar clases, evaluar y otras actividades relevantes que determine el director. Vea la{' '}
                <Link to="/recursos/guia-horas-no-lectivas/" className={enlace}>guía de horas no lectivas</Link>.
            </p>

            <h2 className={tituloGuia}>5. Revise antes de publicar</h2>
            <ol className="list-decimal pl-5 space-y-2">
                <li>Ningún docente, curso o sala quedan en dos actividades a la vez.</li>
                <li>Ningún docente supera su máximo de horas lectivas.</li>
                <li>Todos los cursos cumplen su plan de estudio.</li>
                <li>Los bloques PIE coinciden entre especialista y profesor de aula.</li>
                <li>Queda guardada la versión aprobada.</li>
            </ol>
        </Guia>
    );
}
