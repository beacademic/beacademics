import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo, { canonicalUrl } from '../components/Seo';
import RecursoLayout from '../components/RecursoLayout';
import { StatusBadge } from '../components/ui/StatusBadge';
import CtaDotacion from '../components/CtaDotacion';
import { formatoHoras } from '../lib/horas';

const PATH = '/recursos/conversor-horas-pedagogicas-cronologicas/';
const pageUrl = canonicalUrl(PATH);

/** Duración en minutos de cada tipo de hora. */
const MINUTOS = { pedagogicas: 45, cronologicas: 60 } as const;
type Tipo = keyof typeof MINUTOS;

const EQUIVALENCIAS = [1, 2, 4, 6, 8, 10, 12, 16, 20, 24, 30, 36, 38, 40, 44];

/** Cantidades que la gente busca con más frecuencia; se escriben como frases porque así se consultan. */
const CONSULTADAS = [16, 20, 30, 38, 44];

const numero = (n: number) => n.toLocaleString('es-CL', { maximumFractionDigits: 2 });

const faqs = [
    {
        q: '¿Cuánto dura una hora pedagógica y una hora cronológica?',
        a: 'En Chile la hora pedagógica (hora de clase) dura 45 minutos, según el artículo 6° letra a) del Estatuto Docente. La hora cronológica dura 60 minutos.',
    },
    {
        q: '¿Cómo pasar de horas pedagógicas a cronológicas?',
        a: 'Multiplique las horas pedagógicas por 45 y divida por 60. Por ejemplo, 20 horas pedagógicas son 900 minutos, es decir, 15 horas cronológicas.',
    },
    {
        q: '¿Cómo pasar de horas cronológicas a pedagógicas?',
        a: 'Multiplique las horas cronológicas por 60 y divida por 45. Por ejemplo, 15 horas cronológicas equivalen a 20 horas pedagógicas.',
    },
    {
        q: '¿La conversión me dice cuántas horas lectivas puede tener un docente?',
        a: 'No. Convertir solo cambia la unidad de tiempo. El máximo de horas lectivas de un contrato se obtiene de la tabla 65/35, que además considera recreos y horas no lectivas.',
    },
    {
        q: '¿En qué unidad se expresan las horas no lectivas?',
        a: 'La tabla oficial las expresa en tiempo cronológico (horas y minutos), no en horas de 45 minutos.',
    },
];

const schemaFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })),
};

const schemaBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: canonicalUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Recursos', item: canonicalUrl('/recursos/') },
        { '@type': 'ListItem', position: 3, name: 'Conversor de horas pedagógicas y cronológicas', item: pageUrl },
    ],
};

export default function ConversorHoras() {
    const ids = useId();
    const [origen, setOrigen] = useState<Tipo>('pedagogicas');
    const [texto, setTexto] = useState('20');

    const valor = Number(texto.replace(',', '.'));
    const valido = texto.trim() !== '' && Number.isFinite(valor) && valor >= 0;
    const destino: Tipo = origen === 'pedagogicas' ? 'cronologicas' : 'pedagogicas';
    const minutos = valor * MINUTOS[origen];

    return (
        <RecursoLayout
            miga="Conversor de horas pedagógicas y cronológicas"
            origenDemo="Conversor: menú"
            seo={
                <Seo path={PATH}>
                    <script type="application/ld+json">{JSON.stringify(schemaFaq)}</script>
                    <script type="application/ld+json">{JSON.stringify(schemaBreadcrumb)}</script>
                </Seo>
            }
        >
            <StatusBadge label="RECURSO GRATUITO · NORMATIVA DOCENTE" variant="primary" pulse={false} className="mb-5" />
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] mb-5 font-display" style={{ textWrap: 'balance' }}>
                Conversor de horas pedagógicas a cronológicas (y al revés)
            </h1>
            <p className="text-lg text-[#515154] max-w-3xl leading-relaxed mb-10">
                Una hora pedagógica dura 45 minutos y una hora cronológica, 60. Ingrese una cantidad y elija en qué sentido convertirla.
            </p>
            <p className="-mt-6 mb-10 text-sm font-semibold text-[#1F7A38]">Resultado al instante · Con decimales · Gratis y sin registro</p>

            <section aria-label="Conversor" className="rounded-3xl bg-white border border-black/5 shadow-sm p-5 sm:p-8 mb-12">
                <fieldset className="mb-6">
                    <legend className="text-sm font-semibold mb-3">Sentido de la conversión</legend>
                    <div className="grid gap-3 sm:grid-cols-2">
                        {(['pedagogicas', 'cronologicas'] as const).map((tipo) => (
                            <label
                                key={tipo}
                                className={`flex items-center gap-3 rounded-2xl border p-4 cursor-pointer text-sm font-semibold ${origen === tipo ? 'border-[#007AFF] bg-[#007AFF]/5' : 'border-black/10 hover:bg-black/[0.02]'}`}
                            >
                                <input type="radio" name={`${ids}-sentido`} checked={origen === tipo} onChange={() => setOrigen(tipo)} className="h-4 w-4 accent-[#007AFF]" />
                                {tipo === 'pedagogicas' ? 'De pedagógicas a cronológicas' : 'De cronológicas a pedagógicas'}
                            </label>
                        ))}
                    </div>
                </fieldset>
                <div className="grid gap-4 sm:grid-cols-2 items-end">
                    <div>
                        <label htmlFor={`${ids}-horas`} className="block text-sm font-semibold mb-2">
                            Horas {origen === 'pedagogicas' ? 'pedagógicas' : 'cronológicas'}
                        </label>
                        <input
                            id={`${ids}-horas`}
                            type="text"
                            inputMode="decimal"
                            value={texto}
                            onChange={(e) => setTexto(e.target.value)}
                            className="w-full min-h-12 rounded-xl border border-black/10 bg-white px-4 text-base text-[#1D1D1F] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#007AFF]"
                        />
                    </div>
                    <p className="rounded-2xl bg-[#F5F5F7] p-4 text-sm" aria-live="polite">
                        {valido ? (
                            <>
                                <span className="text-[#515154]">Equivalen a </span>
                                <strong className="text-lg tabular-nums">{numero(minutos / MINUTOS[destino])} horas {destino === 'pedagogicas' ? 'pedagógicas' : 'cronológicas'}</strong>
                                <span className="block text-[#515154]">{formatoHoras(minutos)} de reloj</span>
                            </>
                        ) : (
                            <span className="text-[#515154]">Ingrese un número (puede usar decimales).</span>
                        )}
                    </p>
                </div>
            </section>

            <CtaDotacion
                enLinea
                origen="Conversor: bajo el resultado"
                titulo="¿Está convirtiendo horas para armar la carga de sus docentes?"
                texto="SyncroEdu revisa a todos los docentes de su colegio y marca a quien excede su máximo de horas lectivas."
                mensaje="Hola, usé el conversor de horas y quiero ver cómo SyncroEdu valida las horas de todos los docentes de mi colegio"
            />

            <section className="mb-12">
                <h2 className="text-2xl font-bold mb-5 font-display">Tabla de equivalencias</h2>
                <div className="overflow-x-auto rounded-2xl border border-black/5 bg-white">
                    <table className="w-full text-sm text-left tabular-nums">
                        <caption className="sr-only">Equivalencias entre horas pedagógicas de 45 minutos y horas cronológicas</caption>
                        <thead className="bg-[#F5F5F7]">
                            <tr>
                                <th scope="col" className="px-4 py-3 font-semibold">Cantidad</th>
                                <th scope="col" className="px-4 py-3 font-semibold">Si son pedagógicas, en tiempo cronológico</th>
                                <th scope="col" className="px-4 py-3 font-semibold">Si son cronológicas, en horas pedagógicas</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-black/5 text-[#515154]">
                            {EQUIVALENCIAS.map((n) => (
                                <tr key={n}>
                                    <th scope="row" className="px-4 py-2 font-semibold text-[#1D1D1F]">{n}</th>
                                    <td className="px-4 py-2">{formatoHoras(n * MINUTOS.pedagogicas)}</td>
                                    <td className="px-4 py-2">{numero((n * MINUTOS.cronologicas) / MINUTOS.pedagogicas)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="mb-12 max-w-3xl">
                <h2 className="text-2xl font-bold mb-4 font-display">Conversiones más consultadas</h2>
                <ul className="space-y-2 text-[#515154] leading-relaxed">
                    {CONSULTADAS.map((n) => (
                        <li key={n}>
                            <strong className="text-[#1D1D1F]">{n} horas cronológicas</strong> son {numero((n * MINUTOS.cronologicas) / MINUTOS.pedagogicas)} horas pedagógicas; <strong className="text-[#1D1D1F]">{n} horas pedagógicas</strong> son {formatoHoras(n * MINUTOS.pedagogicas)} de reloj.
                        </li>
                    ))}
                </ul>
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

            <p className="mb-12 text-[#515154] leading-relaxed">
                ¿Busca el máximo de horas lectivas? Consulte la <Link to="/recursos/tabla-horas-lectivas-no-lectivas/" className="underline text-[#1D1D1F] font-semibold">tabla 65/35 de horas lectivas y no lectivas</Link> o use la <Link to="/recursos/calculadora-horas-docentes/" className="underline text-[#1D1D1F] font-semibold">calculadora de horas docentes</Link>.
            </p>
            <CtaDotacion
                origen="Conversor: cierre"
                titulo="Convertir es el primer paso. Revisar toda la dotación es el segundo."
                texto="SyncroEdu pasa las horas de cada docente a la unidad correcta y valida que ninguno exceda su máximo de horas lectivas."
                mensaje="Hola, usé el conversor de horas y quiero ver cómo SyncroEdu valida las horas de todos los docentes de mi colegio"
            />
        </RecursoLayout>
    );
}
