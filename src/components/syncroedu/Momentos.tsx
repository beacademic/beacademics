import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { MOMENTOS, type Momento } from '../../data/syncroeduMomentos';
import { MODULOS } from '../../data/syncroeduModulos';
import { whatsappLink } from '../../config/contact';
import { scrollToId } from '../../lib/scroll';
import Encabezado from './Encabezado';

const pildora = 'inline-flex items-center min-h-11 px-4 rounded-full bg-white border border-black/5 text-sm font-semibold text-[#1D1D1F] hover:border-[#34C759]/40 transition-colors cursor-pointer';

function Bloque({ momento, numero }: { momento: Momento; numero: number }) {
    return (
        <article id={momento.id} aria-labelledby={`${momento.id}-titulo`} className="scroll-mt-24 rounded-3xl bg-white border border-black/5 p-6 md:p-10 shadow-sm">
            <div className="grid gap-8 lg:gap-12 lg:grid-cols-2 items-start">
                <div>
                    <p className="text-sm font-bold text-[#1F7A38] mb-2">{numero}. {momento.nombre}</p>
                    <h3 id={`${momento.id}-titulo`} className="text-2xl md:text-3xl font-bold text-[#1D1D1F] mb-3 font-display">{momento.titulo}</h3>
                    <p className="text-[#515154] leading-relaxed mb-6">{momento.texto}</p>
                    <ul className="space-y-5">
                        {momento.funciones.map((f) => (
                            <li key={f.titulo} className="flex gap-3">
                                <CheckCircle2 className="w-5 h-5 text-[#34C759] shrink-0 mt-0.5" aria-hidden="true" />
                                <div>
                                    <h4 className="font-bold text-[#1D1D1F]">
                                        {f.titulo}
                                        {f.nuevo && <span className="ml-2 inline-block align-middle rounded-full bg-[#34C759]/15 px-2 py-0.5 text-xs font-bold text-[#1F7A38]">Nuevo</span>}
                                    </h4>
                                    <p className="text-sm text-[#515154] leading-relaxed">{f.texto}</p>
                                    <p className="mt-1 text-xs font-semibold text-[#1F7A38]">{f.plan}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <a
                        href={whatsappLink('syncroedu', { message: momento.mensaje })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="touch-target mt-6 inline-block text-sm font-semibold text-[#0066CC] hover:underline underline-offset-2"
                    >
                        Pedir una demostración de «{momento.nombre}» por WhatsApp
                    </a>
                </div>
                <div className={`space-y-4 ${numero % 2 === 0 ? 'lg:order-first' : ''}`}>
                    {momento.imagenes.map((img, i) => (
                        <div key={img.src} className={`rounded-2xl overflow-hidden border border-black/5 bg-[#F5F5F7] p-2 ${i > 0 ? 'hidden md:block' : ''}`}>
                            <img {...img} loading="lazy" decoding="async" className="w-full h-auto rounded-xl" />
                        </div>
                    ))}
                </div>
            </div>
        </article>
    );
}

/** Funciones de SyncroEdu ordenadas según el año del colegio. Conserva el id «pilares», enlazado desde otras páginas. */
export default function Momentos() {
    return (
        <section id="pilares" aria-labelledby="pilares-titulo" className="scroll-mt-16 py-12 md:py-16 px-4 sm:px-6 max-w-7xl mx-auto">
            <Encabezado id="pilares-titulo" etiqueta="Funcionalidades" titulo="Del horario a la decisión, en una sola plataforma">
                SyncroEdu acompaña al equipo directivo durante todo el año escolar, no solo cuando se arma el horario.
            </Encabezado>
            <div className="flex flex-wrap justify-center gap-2 mb-10">
                {MOMENTOS.map((m) => (
                    <button key={m.id} type="button" onClick={() => scrollToId(m.id)} className={pildora}>{m.nombre}</button>
                ))}
            </div>
            <div className="space-y-8">
                {MOMENTOS.map((m, i) => <div key={m.id}><Bloque momento={m} numero={i + 1} /></div>)}
            </div>
            <p className="mt-4 text-center text-xs text-[#515154]">Imágenes de un colegio de demostración: las personas, montos y resultados son ficticios.</p>

            <nav aria-label="Módulos de SyncroEdu" className="mt-10 text-center">
                <p className="text-sm text-[#515154] mb-3">Conozca cada módulo en detalle</p>
                <div className="flex flex-wrap justify-center gap-2">
                    {MODULOS.map((m) => (
                        <Link key={m.slug} to={`/syncroedu/${m.slug}/`} className={pildora}>{m.nombre}</Link>
                    ))}
                </div>
            </nav>
        </section>
    );
}
