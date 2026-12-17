import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Download } from 'lucide-react';
import { HUBSPOT_FORMS } from '../HubSpotForm';
import { whatsappLink } from '../../config/contact';
import { medirDescarga } from '../../lib/medicionContacto';
import { enviarDescarga, esCorreo } from '../../lib/solicitud';

/** El PDF incluye los precios de lista: si cambian, hay que regenerarlo y subir `v`, porque Cloudflare lo guarda en caché. */
const PDF = '/descargas/syncroedu-resumen-sostenedor.pdf?v=2026-12-16';
const VACIO = { nombre: '', colegio: '', correo: '' };
type Campo = keyof typeof VACIO;
const CAMPOS: { id: Campo; rotulo: string; error: string; tipo?: string; autoComplete: string }[] = [
    { id: 'nombre', rotulo: 'Nombre', error: 'Escriba su nombre.', autoComplete: 'name' },
    { id: 'colegio', rotulo: 'Colegio', error: 'Escriba el nombre del colegio.', autoComplete: 'organization' },
    { id: 'correo', rotulo: 'Correo', error: 'Escriba un correo válido, como nombre@colegio.cl.', tipo: 'email', autoComplete: 'email' },
];

/** PDF de dos páginas para que el equipo directivo lo reenvíe a su sostenedor, a cambio de nombre, colegio y correo. */
export default function ResumenSostenedor() {
    const [datos, setDatos] = useState(VACIO);
    const [errores, setErrores] = useState<Partial<Record<Campo, string>>>({});
    const [estado, setEstado] = useState<'editando' | 'enviando' | 'listo' | 'fallo'>('editando');
    const trampa = useRef<HTMLInputElement>(null);
    const listo = useRef<HTMLDivElement>(null);

    useEffect(() => { if (estado === 'listo') listo.current?.focus(); }, [estado]);

    const enviar = async (evento: FormEvent) => {
        evento.preventDefault();
        if (estado === 'enviando') return;
        const malos = CAMPOS.filter(({ id }) => (id === 'correo' ? !esCorreo(datos.correo) : !datos[id].trim()));
        setErrores(Object.fromEntries(malos.map(({ id, error }) => [id, error])));
        if (malos.length) {
            document.getElementById(`res-${malos[0].id}`)?.focus();
            return;
        }
        setEstado('enviando');
        try {
            // Campo oculto que una persona no ve: si viene escrito, es un robot y no se envía.
            if (!trampa.current?.value) {
                await enviarDescarga({ nombre: datos.nombre.trim(), colegio: datos.colegio.trim(), correo: datos.correo.trim() });
                medirDescarga(HUBSPOT_FORMS.resumenSostenedor);
            }
            setEstado('listo');
        } catch {
            setEstado('fallo');
        }
    };

    return (
        <section id="resumen-sostenedor" aria-labelledby="resumen-titulo" className="scroll-mt-16 py-12 md:py-16 px-4 sm:px-6 max-w-5xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl bg-white border border-black/5 shadow-sm grid md:grid-cols-[2fr_3fr]">
                <div className="hidden md:block bg-[#34C759]/10 px-8 pt-8 overflow-hidden">
                    <img src="/syncroedu/resumen-sostenedor.webp" alt="Primera página del resumen para el sostenedor" width={680} height={880} loading="lazy" decoding="async" className="w-full h-auto rounded-t-lg shadow-lg" />
                </div>
                <div className="p-6 md:p-10">
                    <p className="text-sm font-semibold text-[#1F7A38] mb-2">PDF de 2 páginas</p>
                    <h2 id="resumen-titulo" className="text-2xl md:text-3xl font-bold tracking-tight font-display mb-3" style={{ textWrap: 'balance' }}>¿La decisión pasa por su sostenedor?</h2>
                    <p className="text-[#515154] mb-6">Descargue un resumen para reenviarle: qué puede revisar, cuánto cuesta y cómo se pone en marcha.</p>

                    {estado === 'listo' ? (
                        <div ref={listo} tabIndex={-1} role="status" className="outline-none">
                            <p className="flex items-center gap-2 font-bold mb-4"><CheckCircle2 className="w-5 h-5 shrink-0 text-[#1F7A38]" aria-hidden="true" />Su resumen está listo</p>
                            <a href={PDF} download className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#1F7A38] to-[#186230] px-8 font-semibold text-white hover:opacity-95">
                                <Download className="w-4 h-4" aria-hidden="true" />Descargar PDF
                            </a>
                        </div>
                    ) : (
                        <form onSubmit={enviar} noValidate className="space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                {CAMPOS.map(({ id, rotulo, tipo = 'text', autoComplete }) => (
                                    <div key={id} className={id === 'correo' ? 'sm:col-span-2' : ''}>
                                        <label htmlFor={`res-${id}`} className="block text-sm font-semibold mb-2">{rotulo}</label>
                                        <input
                                            id={`res-${id}`} name={id} type={tipo} autoComplete={autoComplete} maxLength={150} value={datos[id]}
                                            onChange={(e) => { setDatos((d) => ({ ...d, [id]: e.target.value })); setErrores((x) => ({ ...x, [id]: undefined })); }}
                                            aria-required="true" aria-invalid={!!errores[id]} aria-describedby={errores[id] ? `res-${id}-error` : undefined}
                                            className={`w-full min-h-12 rounded-xl border bg-white px-4 text-base text-[#1D1D1F] ${errores[id] ? 'border-[#C20013]' : 'border-black/20'}`}
                                        />
                                        {errores[id] && <p id={`res-${id}-error`} className="mt-1 text-sm text-[#C20013]">{errores[id]}</p>}
                                    </div>
                                ))}
                            </div>
                            <div aria-hidden="true" className="absolute -left-[9999px]">
                                <label>No escriba aquí <input ref={trampa} name="sitio_web" tabIndex={-1} autoComplete="off" /></label>
                            </div>
                            {estado === 'fallo' && (
                                <p role="alert" className="rounded-2xl bg-[#C20013]/5 border border-[#C20013]/20 p-4 text-sm">
                                    No pudimos registrar sus datos. Intente otra vez o{' '}
                                    <a href={whatsappLink('syncroedu', { message: 'Hola, quiero el resumen de SyncroEdu para mi sostenedor' })} target="_blank" rel="noopener noreferrer" className="font-semibold underline">pídalo por WhatsApp</a>.
                                </p>
                            )}
                            <button type="submit" disabled={estado === 'enviando'} className="w-full sm:w-auto min-h-12 rounded-full bg-gradient-to-r from-[#1F7A38] to-[#186230] px-8 font-semibold text-white hover:opacity-95 disabled:opacity-60 cursor-pointer disabled:cursor-wait">
                                {estado === 'enviando' ? 'Enviando…' : 'Obtener el resumen'}
                            </button>
                            <p className="text-xs leading-relaxed text-[#515154]">
                                BE Academic tratará sus datos para entregarle el resumen y contactarlo por ese motivo, junto con la página y la campaña por las que llegó. Se guardan en HubSpot (Estados Unidos).{' '}
                                <Link to="/privacidad/" className="underline hover:text-[#1D1D1F]">Política de privacidad</Link>.
                            </p>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
}
