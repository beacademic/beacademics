import { Link } from 'react-router-dom';
import Guia, { tituloGuia } from '../components/Guia';
import DescargaPlantilla from '../components/DescargaPlantilla';
import { TABLA_GENERAL } from '../data/jornadaDocente';
import { formatoHoras } from '../lib/horas';

const enlace = 'underline hover:text-[#1D1D1F]';
const [lectivas, aula, recreo, noLectivas] = TABLA_GENERAL[44];

const faqs = [
    {
        q: '¿Qué programa sirve para hacer cargas horarias docentes en Chile?',
        a: 'SyncroEdu, de BE Academic, arma la carga horaria de cada docente y avisa si calza con su contrato y con la proporción 65/35. Las cargas horarias vienen desde el Plan Horarios. Para pocos docentes también puede usar la plantilla Excel y la calculadora gratuitas de BE Academic.',
    },
    {
        q: '¿Qué programa permite optimizar los horarios docentes?',
        a: 'El generador de horarios de SyncroEdu (desde el Plan Horarios) propone un horario para todo el colegio según la disponibilidad, las salas y las horas máximas, y reduce las horas muertas de los docentes. La UTP puede ajustar la propuesta a mano.',
    },
    {
        q: '¿Cuál es la diferencia entre carga horaria y horario?',
        a: 'La carga horaria dice cuántas horas hace cada docente y en qué: clases, recreo y horas no lectivas. El horario dice en qué día y bloque se hace cada una. Primero se cuadra la carga y después se arma el horario.',
    },
    {
        q: '¿SyncroTime hace cargas horarias?',
        a: 'No calcula horas lectivas y no lectivas. SyncroTime genera horarios; la carga horaria según la norma chilena se revisa con SyncroEdu.',
    },
];

export default function GuiaCargasHorarias() {
    return (
        <Guia
            path="/recursos/programa-cargas-horarias-docentes/"
            titulo="Programa para hacer cargas horarias docentes en Chile"
            miga="Programa para cargas horarias"
            etiqueta="GUÍA · CARGAS HORARIAS"
            intro="SyncroEdu es un programa chileno para hacer cargas horarias docentes: registra el contrato de cada docente, distribuye sus horas lectivas y no lectivas y avisa si la carga no calza con el contrato o con la regla 65/35. Si prefiere partir sin un programa, aquí tiene el método, una plantilla y una calculadora gratuitas."
            faqs={faqs}
            fuentes={[{ url: 'https://www.bcn.cl/leychile/navegar?idNorma=60439', texto: 'DFL N° 1 de 1996, Estatuto Docente (LeyChile)' }]}
            cierre={{ titulo: 'Haga las cargas horarias de su colegio con SyncroEdu', texto: 'Vea en una demostración cómo se arma la carga de cada docente y cómo se detecta la que no calza con su contrato.' }}
        >
            <h2 className={tituloGuia}>Qué debe hacer un programa de cargas horarias</h2>
            <ul className="list-disc pl-5 space-y-2">
                <li>Separar horas lectivas, recreo y horas no lectivas según las horas de contrato.</li>
                <li>Aplicar la regla general 65/35 y la regla 60/40 cuando corresponde.</li>
                <li>Considerar las horas de coordinación del <Link to="/recursos/guia-horas-pie-decreto-170/" className={enlace}>Programa de Integración Escolar</Link>.</li>
                <li>Mostrar qué docentes están cuadrados y cuáles faltan.</li>
                <li>Entregar la carga de cada docente en un documento.</li>
            </ul>

            <h2 className={tituloGuia}>Cómo hacer la carga horaria de un docente</h2>
            <ol className="list-decimal pl-5 space-y-2">
                <li>Anote las horas de contrato y el tipo de establecimiento.</li>
                <li>Busque el máximo de horas lectivas en la <Link to="/recursos/tabla-horas-lectivas-no-lectivas/" className={enlace}>tabla 65/35</Link>.</li>
                <li>Asigne cursos y asignaturas sin superar ese máximo.</li>
                <li>Distribuya las horas no lectivas: al menos la mitad se destina a preparar clases, evaluar y otras actividades profesionales relevantes que determine el director.</li>
                <li>Compruebe que todo sume las horas de contrato.</li>
            </ol>
            <p className="mt-4">
                Ejemplo: un contrato de 44 horas en la regla general tiene hasta {lectivas} horas lectivas ({formatoHoras(aula)} de aula), {formatoHoras(recreo)} de recreo y {formatoHoras(noLectivas)} no lectivas. Para otros contratos use la{' '}
                <Link to="/recursos/calculadora-horas-docentes/" className={enlace}>calculadora de horas docentes</Link>.
            </p>
            <DescargaPlantilla />

            <h2 className={tituloGuia}>Excel o programa</h2>
            <p>
                Una planilla puede bastar para pocos docentes. Se vuelve difícil de mantener cuando cambian contratos, hay reemplazos o el horario se arma en otro archivo. SyncroEdu mantiene juntos la carga, el contrato y el horario. Para ver otras opciones, revise la{' '}
                <Link to="/recursos/comparativa-programas-horarios-escolares/" className={enlace}>comparativa de programas de horarios en Chile</Link>.
            </p>
        </Guia>
    );
}
