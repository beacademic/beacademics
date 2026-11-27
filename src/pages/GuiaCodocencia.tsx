import { Link } from 'react-router-dom';
import Guia, { tituloGuia } from '../components/Guia';

const PATH = '/recursos/guia-codocencia-pie/';

const faqs = [
    {
        q: '¿Qué es la codocencia?',
        a: 'Las orientaciones del Mineduc hablan de co-enseñanza: dos o más profesionales que comparten la responsabilidad de enseñar a algunos o a todos los alumnos de un aula, incluida la planificación, la instrucción y la evaluación del curso.',
    },
    {
        q: '¿Las 3 horas de trabajo colaborativo son lectivas o no lectivas?',
        a: 'Según la cartilla de trabajo colaborativo del Mineduc, son lectivas para el docente de aula regular y no lectivas para los profesionales del PIE.',
    },
    {
        q: '¿Las 3 horas son solo para los estudiantes con diagnóstico?',
        a: 'No. La cartilla indica que sirven para que el docente de aula planifique con los profesionales del PIE y mejoren los procesos pedagógicos del curso completo.',
    },
    {
        q: '¿Se pueden repartir entre varios docentes?',
        a: 'Sí. Las orientaciones de 2013 permiten organizarlas de forma flexible y dividirlas entre varios docentes, cuidando que existan tiempos de coordinación.',
    },
];

const FUENTES = [
    { url: 'https://especial.mineduc.cl/wp-content/uploads/sites/31/2025/06/Cartilla_2-Trabajo_Colaborativo-0625.pdf', texto: 'Mineduc, Cartilla 2: Trabajo colaborativo (actualización de orientaciones del DS 170)' },
    { url: 'https://especial.mineduc.cl/wp-content/uploads/sites/31/2016/09/Orientaciones-PIE-2013-3.pdf', texto: 'Mineduc, Orientaciones técnicas para Programas de Integración Escolar (2013)' },
    { url: 'https://www.bcn.cl/leychile/navegar?idNorma=1012570', texto: 'Decreto 170 de Educación (LeyChile)' },
];

const enlace = 'underline hover:text-[#1D1D1F]';
const fuerte = 'text-[#1D1D1F]';

export default function GuiaCodocencia() {
    return (
        <Guia
            path={PATH}
            titulo="Codocencia en el PIE: enfoques y horas de colaboración"
            miga="Guía de codocencia"
            etiqueta="GUÍA · PROGRAMA DE INTEGRACIÓN ESCOLAR"
            intro="La codocencia, o co-enseñanza, es una forma de trabajo colaborativo en la que dos o más profesionales comparten la responsabilidad de enseñar a un curso. Esta guía resume lo que dicen las orientaciones del Mineduc y cómo llevarlo al horario."
            faqs={faqs}
            fuentes={FUENTES}
            cierre={{
                titulo: 'Coordine la codocencia en el horario',
                texto: 'SyncroEdu coordina los bloques entre profesores de aula y especialistas y audita las horas PIE por curso.',
            }}
        >
            <h2 className={tituloGuia}>Los cuatro enfoques que mencionan las orientaciones</h2>
            <ul className="list-disc pl-5 space-y-2">
                <li><strong className={fuerte}>Enseñanza de apoyo:</strong> un docente lidera la clase y los demás circulan prestando apoyo.</li>
                <li><strong className={fuerte}>Enseñanza paralela:</strong> los co-enseñantes trabajan con grupos distintos en diferentes sectores de la sala.</li>
                <li><strong className={fuerte}>Enseñanza complementaria:</strong> cada uno cumple un rol distinto que complementa al otro, por ejemplo modelar lo que el otro explica.</li>
                <li><strong className={fuerte}>Enseñanza en equipo:</strong> planifican, enseñan y evalúan en conjunto, y comparten la responsabilidad por todo el curso.</li>
            </ul>
            <p className="mt-3">El documento de 2013 presenta estos enfoques según el grado de aprendizaje y confianza entre quienes trabajan juntos.</p>

            <h2 className={tituloGuia}>Las 3 horas de trabajo colaborativo</h2>
            <p>
                El Decreto 170, artículo 86 letra b), exige asignar 3 horas cronológicas a los profesores de educación regular para planificar, evaluar y hacer seguimiento del programa. La cartilla de trabajo colaborativo del Mineduc precisa que son 3 horas por curso, lectivas para el docente de aula y no lectivas para los profesionales del PIE. Su efecto en la jornada se explica en la{' '}
                <Link to="/recursos/guia-regla-65-35/" className={enlace}>guía de la regla 65/35</Link>.
            </p>
            <p className="mt-3">
                La misma cartilla señala que, si esas horas no se usan para planificar en conjunto, el equipo de gestión puede reasignarlas y el docente debe cumplirlas frente a curso.
            </p>

            <h2 className={tituloGuia}>Qué piden las orientaciones a sostenedores y directivos</h2>
            <ul className="list-disc pl-5 space-y-2">
                <li>Asignar las 3 horas por cada curso con PIE.</li>
                <li>Garantizar que los equipos de aula coincidan en horas sin atención a estudiantes.</li>
                <li>Velar por que las horas asignadas queden en el registro PIE.</li>
                <li>Dentro de lo posible, ubicarlas cuando haya terminado el horario lectivo de la mayoría del equipo docente.</li>
            </ul>

            <h2 className={tituloGuia}>Cómo llevarlo al horario</h2>
            <ol className="list-decimal pl-5 space-y-2">
                <li>Liste los cursos con PIE y quiénes integran cada equipo de aula.</li>
                <li>Decida cómo se reparten las 3 horas entre los docentes de cada curso.</li>
                <li>Fije un bloque en que el docente de aula y el especialista estén libres a la vez.</li>
                <li>Reserve aparte las horas de apoyo dentro de la sala; sus mínimos están en la{' '}
                    <Link to="/recursos/guia-horas-pie-decreto-170/" className={enlace}>guía de horas PIE</Link>.</li>
                <li>Revise que ningún especialista quede en dos cursos en el mismo bloque.</li>
            </ol>
            <p className="mt-3">
                Para cuadrar los bloques con el resto de las restricciones, siga la{' '}
                <Link to="/recursos/como-hacer-horario-escolar-chile/" className={enlace}>guía para hacer el horario escolar</Link>.
            </p>
        </Guia>
    );
}
