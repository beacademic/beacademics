import { useEffect, useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator, CheckCircle2, AlertTriangle, Info, Link2, Printer } from 'lucide-react';
import Seo, { canonicalUrl } from '../components/Seo';
import { PrimaryButton } from '../components/ui/PrimaryButton';
import { StatusBadge } from '../components/ui/StatusBadge';
import RecursoLayout from '../components/RecursoLayout';
import DescargaPlantilla from '../components/DescargaPlantilla';
import CtaDotacion from '../components/CtaDotacion';
import TablaJornada from '../components/TablaJornada';
import { formatoHoras } from '../lib/horas';
import { TABLA_GENERAL, TABLA_PRIORITARIOS, type FilaJornada } from '../data/jornadaDocente';

const PATH = '/recursos/calculadora-horas-docentes/';
const pageUrl = canonicalUrl(PATH);

type Regla = 'general' | 'prioritarios';

const REGLAS: Record<Regla, { tabla: Readonly<Record<number, FilaJornada>>; etiqueta: string; detalle: string }> = {
    general: {
        tabla: TABLA_GENERAL,
        etiqueta: 'Regla general (65/35)',
        detalle: 'Arts. 69 y 80 del Estatuto Docente. Aplica a la mayoría de los docentes de establecimientos con financiamiento del Estado.',
    },
    prioritarios: {
        tabla: TABLA_PRIORITARIOS,
        etiqueta: '1° a 4° básico con 80 % o más de alumnos prioritarios (60/40)',
        detalle: 'Art. cuarto transitorio de la Ley 20.903. Solo para docentes de primer ciclo básico en esos establecimientos.',
    },
};

type Establecimiento = 'municipal' | 'subvencionado' | 'delegada' | 'pagado';

const ESTABLECIMIENTOS: Record<Establecimiento, { etiqueta: string; norma: string }> = {
    municipal: { etiqueta: 'Municipal o Servicio Local (SLEP)', norma: 'Rige el artículo 69 del Estatuto Docente.' },
    subvencionado: { etiqueta: 'Particular subvencionado', norma: 'Rige el artículo 80 del Estatuto Docente.' },
    delegada: { etiqueta: 'Administración delegada (DL 3.166)', norma: 'Su relación laboral es de derecho privado, con las normas del Título IV del Estatuto Docente, que incluye el artículo 80.' },
    pagado: { etiqueta: 'Particular pagado', norma: 'El artículo 80 no se aplica a los colegios particulares pagados.' },
};

const faqs = [
    {
        q: '¿Cuántas horas lectivas tiene un contrato de 44 horas?',
        a: 'Desde el año escolar 2019, un contrato de 44 horas cronológicas semanales tiene como máximo 38 horas lectivas de 45 minutos, es decir, 28 horas y 30 minutos de docencia de aula. El resto se distribuye en 3 horas de recreo y 12 horas y 30 minutos de horas no lectivas.',
    },
    {
        q: '¿Cuántos minutos dura una hora pedagógica?',
        a: 'Una hora pedagógica (hora de clase) dura 45 minutos, según el artículo 6° letra a) del Estatuto Docente. Para pasar de horas pedagógicas a cronológicas se multiplica por 45 y se divide por 60: por ejemplo, 38 horas pedagógicas equivalen a 28 horas y 30 minutos.',
    },
    {
        q: '¿El recreo cuenta como hora lectiva o no lectiva?',
        a: 'Ninguna de las dos. El límite de docencia de aula se fija "excluidos los recreos" (descanso docente), por eso la tabla oficial muestra el recreo en una columna aparte.',
    },
    {
        q: '¿Qué es la proporción 65/35?',
        a: 'Es la distribución de la jornada docente que rige desde el año escolar 2019 por la Ley 20.903: la docencia de aula se limita a aproximadamente el 65 % de las horas cronológicas de contrato, y el tiempo restante se destina a actividades curriculares no lectivas y recreos.',
    },
    {
        q: '¿Qué cambia en establecimientos con 80 % o más de alumnos prioritarios?',
        a: 'Para los docentes de 1° a 4° básico de esos establecimientos, la docencia de aula baja a cerca del 60 % del contrato: en 44 horas, como máximo 35 horas lectivas (26 horas y 15 minutos de aula). La Superintendencia de Educación puede eximir por razones fundadas, por ejemplo en escuelas uni, bi o tridocentes.',
    },
    {
        q: '¿En qué se deben usar las horas no lectivas?',
        a: 'Al menos el 50 % de las horas no lectivas se destina a preparar clases y evaluar aprendizajes, además de otras actividades profesionales relevantes que determine el director, previa consulta al Consejo de Profesores. El director no puede encargar responsabilidades distintas de esas que ocupen, en total, más de la mitad de las horas no lectivas (artículos 69 y 80 del Estatuto Docente).',
    },
    {
        q: '¿La regla 65/35 se aplica en colegios particulares pagados?',
        a: 'No. El artículo 80 del Estatuto Docente dispone que sus normas no se aplican a los contratos entre docentes y establecimientos particulares pagados.',
    },
    {
        q: '¿Qué pasa con un docente con 30 o más años de servicio?',
        a: 'En el sector municipal, el artículo 69 del Estatuto Docente permite que la docencia de aula efectiva se reduzca, a petición del interesado, a un máximo de hasta 24 horas, a partir del año escolar siguiente o del mismo año si no se produce menoscabo a la atención docente.',
    },
    {
        q: '¿Cómo se cuentan las 3 horas PIE del Decreto 170?',
        a: 'Para el profesor de educación regular, las 3 horas cronológicas de planificación, evaluación y seguimiento del PIE se imputan dentro de su docencia de aula (horas lectivas), según el dictamen N° 17.810 de 2016 de la Contraloría. Para el educador diferencial o profesional PIE, el trabajo colaborativo se realiza en sus horas no lectivas, que deben asignarse en bloques suficientes.',
    },
    {
        q: '¿Sirve para educación parvularia o educación especial?',
        a: 'No directamente. En educación parvularia las horas lectivas son de 60 minutos, por lo que se usa el valor de docencia de aula en horas cronológicas. En educación especial con horas de 30 o 40 minutos, el número de clases debe ajustarse a esa duración manteniendo el máximo de aula que fija la ley.',
    },
];

const [lectivas30, aula30, recreo30, noLectivas30] = TABLA_GENERAL[30];

const schemaApp = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Calculadora de horas lectivas y no lectivas docentes',
    url: pageUrl,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web',
    inLanguage: 'es-CL',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'CLP' },
    description:
        'Calcula las horas lectivas, la docencia de aula, el recreo y las horas no lectivas de un docente según sus horas de contrato, con las tablas oficiales del Mineduc (Ley 20.903, proporción 65/35).',
    publisher: { '@id': 'https://beacademics.com/#organization' },
};

const schemaFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
};

const schemaBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: canonicalUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Recursos', item: canonicalUrl('/recursos/') },
        { '@type': 'ListItem', position: 3, name: 'Calculadora de horas docentes', item: pageUrl },
    ],
};

function Dato({ etiqueta, valor, nota }: { etiqueta: string; valor: string; nota?: string }) {
    return (
        <div className="rounded-2xl bg-[#F5F5F7] p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#515154]">{etiqueta}</p>
            <p className="mt-1 text-2xl font-bold text-[#1D1D1F] tabular-nums">{valor}</p>
            {nota && <p className="mt-1 text-xs text-[#515154]">{nota}</p>}
        </div>
    );
}

export default function CalculadoraHorasDocentes() {
    const ids = useId();
    const [contratoTexto, setContratoTexto] = useState('44');
    const [regla, setRegla] = useState<Regla>('general');
    const [asignadasTexto, setAsignadasTexto] = useState('');
    const [pedagogicasTexto, setPedagogicasTexto] = useState('38');
    const [establecimiento, setEstablecimiento] = useState<Establecimiento>('subvencionado');
    const [protegidasTexto, setProtegidasTexto] = useState('');
    const [antiguedad, setAntiguedad] = useState(false);
    const [copiado, setCopiado] = useState(false);

    // Enlaces compartidos (?contrato=30&regla=…): se leen después de hidratar para no alterar el HTML prerenderizado.
    useEffect(() => {
        const q = new URLSearchParams(window.location.search);
        const contrato = q.get('contrato');
        if (contrato) setContratoTexto(contrato);
        if (q.get('regla') === 'prioritarios') setRegla('prioritarios');
        const tipo = q.get('tipo');
        if (tipo && Object.hasOwn(ESTABLECIMIENTOS, tipo)) setEstablecimiento(tipo as Establecimiento);
        const lectivas = q.get('lectivas');
        if (lectivas) setAsignadasTexto(lectivas);
        const protegidas = q.get('protegidas');
        if (protegidas) setProtegidasTexto(protegidas);
    }, []);

    const contratoNum = Number(contratoTexto);
    const contratoValido = Number.isInteger(contratoNum) && contratoNum >= 1 && contratoNum <= 44;
    const fila = contratoValido ? REGLAS[regla].tabla[contratoNum] : undefined;

    const asignadas = asignadasTexto.trim() === '' ? null : Number(asignadasTexto);
    const asignadasValida = asignadas !== null && Number.isFinite(asignadas) && asignadas >= 0;

    const aplica = establecimiento !== 'pagado';
    const protegidas = Number(protegidasTexto.replace(',', '.'));
    const protegidasValida = protegidasTexto.trim() !== '' && Number.isFinite(protegidas) && protegidas >= 0;
    const minimoProtegido = fila ? Math.ceil(fila[3] / 2) : 0;

    const copiarEnlace = async () => {
        const q = new URLSearchParams({ contrato: contratoTexto, regla, tipo: establecimiento });
        if (asignadasTexto.trim()) q.set('lectivas', asignadasTexto.trim());
        if (protegidasTexto.trim()) q.set('protegidas', protegidasTexto.trim());
        try {
            await navigator.clipboard.writeText(`${pageUrl}?${q}`);
            setCopiado(true);
            window.setTimeout(() => setCopiado(false), 2500);
        } catch {
            window.prompt('Copie este enlace:', `${pageUrl}?${q}`);
        }
    };

    const pedagogicas = Number(pedagogicasTexto.replace(',', '.'));
    const pedagogicasValida = pedagogicasTexto.trim() !== '' && Number.isFinite(pedagogicas) && pedagogicas >= 0;

    const inputClasses =
        'w-full min-h-12 rounded-xl border border-black/10 bg-white px-4 text-base text-[#1D1D1F] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#007AFF]';

    return (
        <RecursoLayout
            miga="Calculadora de horas docentes"
            origenDemo="Calculadora: menú"
            seo={
                <Seo path={PATH}>
                    <script type="application/ld+json">{JSON.stringify(schemaApp)}</script>
                    <script type="application/ld+json">{JSON.stringify(schemaFaq)}</script>
                    <script type="application/ld+json">{JSON.stringify(schemaBreadcrumb)}</script>
                </Seo>
            }
        >
                <StatusBadge label="RECURSO GRATUITO · NORMATIVA DOCENTE" variant="primary" pulse={false} className="mb-5" />
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] mb-5 font-display" style={{ textWrap: 'balance' }}>
                    Calculadora de horas docentes: lectivas y no lectivas
                </h1>
                <p className="text-lg text-[#515154] max-w-3xl leading-relaxed mb-10">
                    Revise la carga horaria docente: ingrese las horas de contrato y obtenga el máximo de horas lectivas, la docencia de aula, el recreo y las horas no lectivas que corresponden según la proporción 65/35 de la Ley 20.903. Los valores salen de las tablas oficiales del Mineduc.
                </p>
                <p className="-mt-6 mb-6 text-sm font-semibold text-[#1F7A38]">
                    Resultado al instante · Datos oficiales del Mineduc · Gratis y sin registro
                </p>
                <p className="-mt-6 mb-10 flex flex-wrap gap-x-6 gap-y-2">
                    <Link to="/recursos/tabla-horas-lectivas-no-lectivas/" className="inline-flex items-center gap-1 font-semibold text-[#0066CC] underline underline-offset-2">
                        Ver la tabla 65/35 de horas lectivas y no lectivas
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <Link to="/recursos/conversor-horas-pedagogicas-cronologicas/" className="inline-flex items-center gap-1 font-semibold text-[#0066CC] underline underline-offset-2">
                        Convertir horas pedagógicas a cronológicas
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                </p>

                {/* Calculadora */}
                <section aria-labelledby={`${ids}-calc`} className="rounded-3xl bg-white border border-black/5 shadow-sm p-5 sm:p-8 mb-12">
                    <h2 id={`${ids}-calc`} className="flex items-center gap-2 text-xl font-bold mb-6 font-display">
                        <Calculator className="w-5 h-5 text-[#007AFF]" aria-hidden="true" />
                        Calcular la jornada de un docente
                    </h2>

                    <div className="mb-6">
                        <label htmlFor={`${ids}-tipo`} className="block text-sm font-semibold mb-2">Tipo de establecimiento</label>
                        <select
                            id={`${ids}-tipo`}
                            value={establecimiento}
                            onChange={(e) => setEstablecimiento(e.target.value as Establecimiento)}
                            aria-describedby={`${ids}-tipo-ayuda`}
                            className={inputClasses}
                        >
                            {(Object.keys(ESTABLECIMIENTOS) as Establecimiento[]).map((clave) => (
                                <option key={clave} value={clave}>{ESTABLECIMIENTOS[clave].etiqueta}</option>
                            ))}
                        </select>
                        <p id={`${ids}-tipo-ayuda`} className="mt-2 text-xs text-[#515154]">{ESTABLECIMIENTOS[establecimiento].norma}</p>
                        {establecimiento === 'municipal' && (
                            <label className="mt-3 flex items-start gap-3 text-sm cursor-pointer">
                                <input type="checkbox" checked={antiguedad} onChange={(e) => setAntiguedad(e.target.checked)} className="mt-1 h-4 w-4 accent-[#007AFF]" />
                                <span>Docente con 30 o más años de servicio</span>
                            </label>
                        )}
                    </div>

                    <div className="grid gap-6 md:grid-cols-3 mb-8">
                        <div>
                            <label htmlFor={`${ids}-contrato`} className="block text-sm font-semibold mb-2">
                                Horas cronológicas semanales de contrato
                            </label>
                            <input
                                id={`${ids}-contrato`}
                                type="number"
                                inputMode="numeric"
                                min={1}
                                max={44}
                                step={1}
                                value={contratoTexto}
                                onChange={(e) => setContratoTexto(e.target.value)}
                                aria-describedby={`${ids}-contrato-ayuda`}
                                aria-invalid={!contratoValido}
                                className={inputClasses}
                            />
                            <p id={`${ids}-contrato-ayuda`} className={`mt-2 text-xs ${contratoValido ? 'text-[#515154]' : 'text-[#C9302C] font-semibold'}`}>
                                {contratoValido ? 'Número entero entre 1 y 44 (máximo legal por sostenedor).' : 'Ingrese un número entero entre 1 y 44.'}
                            </p>
                        </div>

                        <div>
                            <label htmlFor={`${ids}-asignadas`} className="block text-sm font-semibold mb-2">
                                Horas lectivas asignadas hoy <span className="font-normal text-[#515154]">(opcional, de 45 min)</span>
                            </label>
                            <input
                                id={`${ids}-asignadas`}
                                type="number"
                                inputMode="numeric"
                                min={0}
                                step={1}
                                placeholder="Ej.: 40"
                                value={asignadasTexto}
                                onChange={(e) => setAsignadasTexto(e.target.value)}
                                className={inputClasses}
                            />
                            <p className="mt-2 text-xs text-[#515154]">Para revisar si la carga actual supera el máximo.</p>
                        </div>

                        <div>
                            <label htmlFor={`${ids}-protegidas`} className="block text-sm font-semibold mb-2">
                                Horas no lectivas reservadas <span className="font-normal text-[#515154]">(opcional, de 60 min)</span>
                            </label>
                            <input
                                id={`${ids}-protegidas`}
                                type="text"
                                inputMode="decimal"
                                placeholder="Ej.: 6,5"
                                value={protegidasTexto}
                                onChange={(e) => setProtegidasTexto(e.target.value)}
                                className={inputClasses}
                            />
                            <p className="mt-2 text-xs text-[#515154]">Para preparar clases, evaluar y otras actividades que fije el director.</p>
                        </div>
                    </div>

                    <fieldset className="mb-8">
                        <legend className="text-sm font-semibold mb-3">Tipo de docente</legend>
                        <div className="grid gap-3 md:grid-cols-2">
                            {(Object.keys(REGLAS) as Regla[]).map((clave) => (
                                <label
                                    key={clave}
                                    className={`flex gap-3 rounded-2xl border p-4 cursor-pointer transition-colors ${regla === clave ? 'border-[#007AFF] bg-[#007AFF]/5' : 'border-black/10 hover:bg-black/[0.02]'}`}
                                >
                                    <input
                                        type="radio"
                                        name={`${ids}-regla`}
                                        value={clave}
                                        checked={regla === clave}
                                        onChange={() => setRegla(clave)}
                                        className="mt-1 h-4 w-4 accent-[#007AFF]"
                                    />
                                    <span>
                                        <span className="block text-sm font-semibold">{REGLAS[clave].etiqueta}</span>
                                        <span className="block text-xs text-[#515154] mt-1">{REGLAS[clave].detalle}</span>
                                    </span>
                                </label>
                            ))}
                        </div>
                    </fieldset>

                    <div aria-live="polite">
                        {!aplica ? (
                            <p className="flex items-start gap-2 rounded-2xl bg-[#FF9500]/10 p-4 text-sm text-[#1D1D1F]">
                                <Info className="w-5 h-5 shrink-0" aria-hidden="true" />
                                <span>
                                    <strong>La proporción 65/35 no se aplica a los colegios particulares pagados.</strong>{' '}
                                    La jornada se rige por el contrato y el Código del Trabajo (artículos 78 y 80 del Estatuto Docente).
                                </span>
                            </p>
                        ) : fila ? (
                            <>
                                <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
                                    <Dato etiqueta="Horas lectivas máx." valor={String(fila[0])} nota="horas de 45 minutos" />
                                    <Dato
                                        etiqueta="Docencia de aula"
                                        valor={formatoHoras(fila[1])}
                                        nota={`${((fila[1] / (contratoNum * 60)) * 100).toLocaleString('es-CL', { maximumFractionDigits: 1 })} % del contrato`}
                                    />
                                    <Dato etiqueta="Recreo" valor={formatoHoras(fila[2])} nota="no es lectivo ni no lectivo" />
                                    <Dato
                                        etiqueta="Horas no lectivas"
                                        valor={formatoHoras(fila[3])}
                                        nota={`mín. ${formatoHoras(minimoProtegido)} para preparación, evaluación y otras que fije el director`}
                                    />
                                </div>

                                {establecimiento === 'municipal' && antiguedad && (
                                    <p className="mt-5 flex items-start gap-2 rounded-2xl bg-[#007AFF]/10 p-4 text-sm text-[#1D1D1F]">
                                        <Info className="w-5 h-5 shrink-0" aria-hidden="true" />
                                        <span>Con 30 o más años de servicio puede pedir que su docencia de aula efectiva se reduzca a un máximo de hasta 24 horas (artículo 69). La tabla de arriba no incluye esa reducción.</span>
                                    </p>
                                )}

                                {protegidasValida && (
                                    protegidas * 60 >= minimoProtegido ? (
                                        <p className="mt-5 flex items-start gap-2 rounded-2xl bg-[#34C759]/10 p-4 text-sm text-[#1F7A38]">
                                            <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                                            <span><strong>Cumple el mínimo reservado.</strong> Se requieren al menos {formatoHoras(minimoProtegido)}.</span>
                                        </p>
                                    ) : (
                                        <p className="mt-5 flex items-start gap-2 rounded-2xl bg-[#FF3B30]/10 p-4 text-sm text-[#A1271F]">
                                            <AlertTriangle className="w-5 h-5 shrink-0" aria-hidden="true" />
                                            <span><strong>Faltan {formatoHoras(minimoProtegido - protegidas * 60)} reservadas.</strong> El mínimo es {formatoHoras(minimoProtegido)}.</span>
                                        </p>
                                    )
                                )}

                                {asignadasValida && asignadas !== null && (
                                    asignadas > fila[0] ? (
                                        <p className="mt-5 flex items-start gap-2 rounded-2xl bg-[#FF3B30]/10 p-4 text-sm text-[#A1271F]">
                                            <AlertTriangle className="w-5 h-5 shrink-0" aria-hidden="true" />
                                            <span>
                                                <strong>Excede el máximo en {asignadas - fila[0]} {asignadas - fila[0] === 1 ? 'hora lectiva' : 'horas lectivas'}.</strong>{' '}
                                                Con {contratoNum} horas de contrato el tope es {fila[0]} horas de 45 minutos.
                                            </span>
                                        </p>
                                    ) : (
                                        <p className="mt-5 flex items-start gap-2 rounded-2xl bg-[#34C759]/10 p-4 text-sm text-[#1F7A38]">
                                            <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                                            <span>
                                                <strong>Dentro del máximo.</strong>{' '}
                                                {asignadas === fila[0]
                                                    ? 'La carga asignada coincide con el tope.'
                                                    : `Quedan ${fila[0] - asignadas} ${fila[0] - asignadas === 1 ? 'hora lectiva' : 'horas lectivas'} de margen.`}
                                            </span>
                                        </p>
                                    )
                                )}

                                <div className="mt-5 flex flex-wrap gap-3 print:hidden">
                                    <PrimaryButton variant="secondary" size="sm" onClick={copiarEnlace} icon={<Link2 className="w-4 h-4" />}>
                                        {copiado ? 'Enlace copiado' : 'Copiar enlace del cálculo'}
                                    </PrimaryButton>
                                    <PrimaryButton variant="secondary" size="sm" onClick={() => window.print()} icon={<Printer className="w-4 h-4" />}>
                                        Imprimir
                                    </PrimaryButton>
                                </div>
                            </>
                        ) : (
                            <p className="rounded-2xl bg-[#F5F5F7] p-4 text-sm text-[#515154]">Ingrese las horas de contrato para ver el resultado.</p>
                        )}
                    </div>
                </section>

            <CtaDotacion
                enLinea
                origen="Calculadora: bajo el resultado"
                titulo="¿Tiene que revisar a más de un docente?"
                texto="Con 30 docentes son 30 búsquedas en la tabla y 30 comparaciones con el horario. SyncroEdu lo hace de una vez y marca a quien excede su máximo."
                mensaje="Hola, usé la calculadora de horas docentes y necesito revisar a todos los docentes de mi colegio"
            />

                {/* Respuesta corta para quien busca el método (y para los buscadores que la citan) */}
                <section className="max-w-3xl mb-10 text-[#515154] leading-relaxed">
                    <h2 className="text-2xl font-bold mb-3 font-display text-[#1D1D1F]">Cómo calcular las horas lectivas de un docente</h2>
                    <p>
                        Busque las horas de contrato en la tabla oficial del Mineduc; no multiplique por 0,65 y 0,35. La tabla redondea a clases de 45 minutos y separa el recreo, que no es lectivo ni no lectivo. Ejemplo: un contrato de 30 horas tiene como máximo {lectivas30} horas lectivas ({formatoHoras(aula30)} de aula), {formatoHoras(recreo30)} de recreo y {formatoHoras(noLectivas30)} no lectivas. Multiplicar por 0,35 daría 10 h 30 min no lectivas, porque suma el recreo.
                    </p>
                </section>

            <DescargaPlantilla />

                {/* Conversor */}
                <section aria-labelledby={`${ids}-conv`} className="rounded-3xl bg-white border border-black/5 shadow-sm p-5 sm:p-8 mb-12">
                    <h2 id={`${ids}-conv`} className="text-xl font-bold mb-2 font-display">Conversor de horas pedagógicas a cronológicas</h2>
                    <p className="text-sm text-[#515154] mb-5">
                        Una hora pedagógica dura 45 minutos; una hora cronológica, 60. Para convertir en ambos sentidos y ver equivalencias, use el{' '}
                        <Link to="/recursos/conversor-horas-pedagogicas-cronologicas/" className="underline hover:text-[#1D1D1F]">conversor de horas pedagógicas a cronológicas</Link>.
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2 items-end">
                        <div>
                            <label htmlFor={`${ids}-pedagogicas`} className="block text-sm font-semibold mb-2">Horas pedagógicas</label>
                            <input
                                id={`${ids}-pedagogicas`}
                                type="text"
                                inputMode="decimal"
                                value={pedagogicasTexto}
                                onChange={(e) => setPedagogicasTexto(e.target.value)}
                                className={inputClasses}
                            />
                        </div>
                        <p className="rounded-2xl bg-[#F5F5F7] p-4 text-sm" aria-live="polite">
                            {pedagogicasValida ? (
                                <>
                                    <span className="text-[#515154]">Equivalen a </span>
                                    <strong className="text-lg tabular-nums">{formatoHoras(pedagogicas * 45)}</strong>
                                    <span className="text-[#515154]"> cronológicas</span>
                                </>
                            ) : (
                                <span className="text-[#515154]">Ingrese un número (puede usar decimales).</span>
                            )}
                        </p>
                    </div>
                </section>

                {/* Explicación */}
                <section className="mb-12 max-w-3xl">
                    <h2 className="text-2xl font-bold mb-4 font-display">Cómo se calcula la jornada docente</h2>
                    <div className="space-y-4 text-[#515154] leading-relaxed">
                        <p>
                            La jornada de un docente se fija en horas cronológicas (de 60 minutos) y no puede superar las 44 horas semanales con un mismo sostenedor. Dentro de ese contrato se distinguen tres tiempos: la <strong className="text-[#1D1D1F]">docencia de aula</strong> (las clases), el <strong className="text-[#1D1D1F]">recreo</strong> y las <strong className="text-[#1D1D1F]">actividades curriculares no lectivas</strong>.
                        </p>
                        <p>
                            Desde el año escolar 2019, para un contrato de 44 horas la docencia de aula no puede exceder de 28 horas y 30 minutos, excluidos los recreos: son 38 clases de 45 minutos. Para contratos menores, el máximo se calcula en la misma proporción, y la tabla oficial redondea el resultado a clases completas. Por eso la calculadora no aplica un 65 % exacto, sino los valores de la tabla.
                        </p>
                        <p>
                            En los establecimientos con 80 % o más de alumnos prioritarios, los docentes de 1° a 4° básico tienen un tope menor: 26 horas y 15 minutos de aula en un contrato de 44 horas. Al menos la mitad de las horas no lectivas se destina a preparar clases, evaluar y otras actividades relevantes que determine el director, previa consulta al Consejo de Profesores.
                        </p>
                    </div>
                </section>

                {/* Tablas completas */}
                <section className="mb-12">
                    <h2 className="text-2xl font-bold mb-2 font-display">Tabla de horas lectivas y no lectivas (65/35)</h2>
                    <p className="text-sm text-[#515154] mb-5 max-w-3xl">
                        Distribución oficial para contratos de 1 a 44 horas, vigente desde el año escolar 2019 (arts. 69 y 80 del DFL N° 1 de 1996).{' '}
                        <Link to="/recursos/tabla-horas-lectivas-no-lectivas/" className="underline hover:text-[#1D1D1F]">Ver la tabla 65/35 y la tabla 60/40 en su propia página</Link>.
                    </p>
                    <TablaJornada tabla={TABLA_GENERAL} caption="Distribución de la jornada docente, regla general 65/35" />

                    <details className="mt-6 rounded-2xl border border-black/5 bg-white p-5">
                        <summary className="cursor-pointer font-semibold">
                            Tabla para 1° a 4° básico en establecimientos con 80 % o más de alumnos prioritarios
                        </summary>
                        <p className="text-sm text-[#515154] my-4">Art. cuarto transitorio de la Ley 20.903.</p>
                        <TablaJornada tabla={TABLA_PRIORITARIOS} caption="Distribución de la jornada docente, establecimientos con 80 % o más de alumnos prioritarios" />
                    </details>
                </section>

                {/* FAQ */}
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

                <CtaDotacion origen="Calculadora: cierre" mensaje="Hola, usé la calculadora de horas docentes y quiero ver cómo SyncroEdu revisa a todos los docentes de mi colegio" />
        </RecursoLayout>
    );
}
