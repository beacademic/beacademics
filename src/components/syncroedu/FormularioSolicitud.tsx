import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { HUBSPOT_FORMS } from '../HubSpotForm';
import { SALES_EMAIL, whatsappLink } from '../../config/contact';
import { medirSolicitud } from '../../lib/medicionContacto';
import { alElegirNecesidad, CARGOS, DOTACIONES, enviarSolicitud, NECESIDADES, normalizarTelefono, type Necesidad } from '../../lib/solicitud';

type Campo = 'nombre' | 'correo' | 'telefono' | 'colegio' | 'dotacion';
type Estado = 'editando' | 'enviando' | 'enviado' | 'fallo';

const VACIO = { nombre: '', correo: '', telefono: '', colegio: '', dotacion: '', cargo: '' };
const ORDEN: Campo[] = ['nombre', 'correo', 'telefono', 'colegio', 'dotacion'];
const control = 'w-full min-h-12 rounded-xl border bg-white px-4 text-base text-[#1D1D1F]';
/** Flecha propia: la del navegador queda pegada al borde. */
const lista = `${control} appearance-none pr-10 bg-no-repeat bg-[position:right_1rem_center] bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='12'%20height='8'%20fill='none'%20stroke='%23515154'%20stroke-width='2'%3E%3Cpath%20d='M1%201l5%205%205-5'/%3E%3C/svg%3E")]`;
const borde = (error?: string) => (error ? 'border-[#C20013]' : 'border-black/20');

function revisar(d: typeof VACIO): Partial<Record<Campo, string>> {
    const e: Partial<Record<Campo, string>> = {};
    if (!d.nombre.trim()) e.nombre = 'Escriba su nombre.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.correo.trim())) e.correo = 'Escriba un correo válido, como nombre@colegio.cl.';
    if (!normalizarTelefono(d.telefono)) e.telefono = 'Escriba los 9 dígitos, como 9 1234 5678.';
    if (!d.colegio.trim()) e.colegio = 'Escriba el nombre del colegio.';
    if (!d.dotacion) e.dotacion = 'Elija una opción.';
    return e;
}

/** Formulario propio de SyncroEdu. Los datos llegan al mismo formulario de HubSpot que se usaba antes. */
export default function FormularioSolicitud() {
    const [necesidad, setNecesidad] = useState<Necesidad>('demo');
    const [datos, setDatos] = useState(VACIO);
    const [errores, setErrores] = useState<Partial<Record<Campo, string>>>({});
    const [estado, setEstado] = useState<Estado>('editando');
    const trampa = useRef<HTMLInputElement>(null);
    const gracias = useRef<HTMLDivElement>(null);

    useEffect(() => alElegirNecesidad((n) => { setNecesidad(n); setEstado((e) => (e === 'enviado' ? 'editando' : e)); }), []);
    useEffect(() => { if (estado === 'enviado') gracias.current?.focus(); }, [estado]);

    const cambiar = (campo: keyof typeof VACIO, valor: string) => {
        setDatos((d) => ({ ...d, [campo]: valor }));
        setErrores((e) => ({ ...e, [campo]: undefined }));
    };

    const enviar = async (evento: FormEvent) => {
        evento.preventDefault();
        if (estado === 'enviando') return;
        const e = revisar(datos);
        setErrores(e);
        const primero = ORDEN.find((c) => e[c]);
        if (primero) {
            document.getElementById(`sol-${primero}`)?.focus();
            return;
        }
        setEstado('enviando');
        try {
            // Campo oculto que una persona no ve: si viene escrito, es un robot y no se envía.
            if (!trampa.current?.value) {
                await enviarSolicitud({
                    necesidad,
                    nombre: datos.nombre.trim(),
                    correo: datos.correo.trim(),
                    telefono: normalizarTelefono(datos.telefono) as string,
                    cargo: datos.cargo,
                    colegio: datos.colegio.trim(),
                    dotacion: datos.dotacion,
                });
                medirSolicitud(HUBSPOT_FORMS.syncroeduDemo, necesidad);
            }
            setDatos(VACIO);
            setEstado('enviado');
        } catch {
            setEstado('fallo');
        }
    };

    const whatsapp = whatsappLink('syncroedu', { message: `Hola, quiero solicitar ${NECESIDADES[necesidad].titulo.toLowerCase()} de SyncroEdu para mi colegio` });

    if (estado === 'enviado') {
        return (
            <div ref={gracias} tabIndex={-1} role="status" className="outline-none py-10 text-center">
                <CheckCircle2 className="w-12 h-12 mx-auto mb-4 text-[#34C759]" aria-hidden="true" />
                <h3 className="text-2xl font-bold font-display mb-2">Recibimos su solicitud</h3>
                <p className="text-[#515154] mb-6">Le escribiremos a su correo o WhatsApp para coordinar, en horario hábil.</p>
                <button type="button" onClick={() => setEstado('editando')} className="touch-target text-sm font-semibold text-[#0066CC] hover:underline cursor-pointer">Enviar otra solicitud</button>
            </div>
        );
    }

    const texto = (campo: 'nombre' | 'correo' | 'telefono' | 'colegio', rotulo: string, extra: { type?: string; inputMode?: 'email' | 'tel'; autoComplete: string; placeholder?: string }) => (
        <div>
            <label htmlFor={`sol-${campo}`} className="block text-sm font-semibold mb-2">{rotulo}</label>
            <input
                id={`sol-${campo}`} name={campo} value={datos[campo]} onChange={(e) => cambiar(campo, e.target.value)} maxLength={150}
                aria-required="true" aria-invalid={!!errores[campo]} aria-describedby={errores[campo] ? `sol-${campo}-error` : undefined}
                className={`${control} ${borde(errores[campo])}`} {...extra}
            />
            {errores[campo] && <p id={`sol-${campo}-error`} className="mt-1 text-sm text-[#C20013]">{errores[campo]}</p>}
        </div>
    );

    return (
        <form onSubmit={enviar} noValidate aria-labelledby="solicitud-titulo" className="space-y-5">
            <div>
                <h3 id="solicitud-titulo" className="text-xl font-bold font-display">Cuéntenos qué necesita</h3>
                <p className="text-sm text-[#515154]">Solo el cargo es opcional.</p>
            </div>

            <fieldset>
                <legend className="sr-only">Qué necesita</legend>
                <div className="grid gap-3 sm:grid-cols-3">
                    {(Object.keys(NECESIDADES) as Necesidad[]).map((n) => (
                        <label key={n} className={`rounded-2xl border p-4 cursor-pointer transition-colors focus-within:ring-2 focus-within:ring-[#1F7A38] ${necesidad === n ? 'border-[#1F7A38] bg-[#34C759]/10' : 'border-black/15 hover:border-[#1F7A38]/50'}`}>
                            <span className="flex items-center gap-2 text-sm font-bold">
                                <input type="radio" name="necesidad" value={n} checked={necesidad === n} onChange={() => setNecesidad(n)} className="h-4 w-4 shrink-0 accent-[#1F7A38]" />
                                {NECESIDADES[n].titulo}
                            </span>
                            <span className="mt-1 block text-xs text-[#515154]">{NECESIDADES[n].detalle}</span>
                        </label>
                    ))}
                </div>
            </fieldset>

            <div className="grid gap-5 sm:grid-cols-2">
                {texto('nombre', 'Nombre y apellido', { autoComplete: 'name' })}
                {texto('colegio', 'Colegio', { autoComplete: 'organization' })}
                {texto('correo', 'Correo', { type: 'email', inputMode: 'email', autoComplete: 'email' })}
                {texto('telefono', 'WhatsApp o teléfono', { type: 'tel', inputMode: 'tel', autoComplete: 'tel', placeholder: '9 1234 5678' })}
                <div>
                    <label htmlFor="sol-dotacion" className="block text-sm font-semibold mb-2">Docentes y asistentes</label>
                    <select
                        id="sol-dotacion" name="dotacion" value={datos.dotacion} onChange={(e) => cambiar('dotacion', e.target.value)}
                        aria-required="true" aria-invalid={!!errores.dotacion} aria-describedby={errores.dotacion ? 'sol-dotacion-error' : undefined}
                        className={`${lista} ${borde(errores.dotacion)}`}
                    >
                        <option value="">Elija una opción</option>
                        {DOTACIONES.map((d) => <option key={d}>{d}</option>)}
                    </select>
                    {errores.dotacion && <p id="sol-dotacion-error" className="mt-1 text-sm text-[#C20013]">{errores.dotacion}</p>}
                </div>
                <div>
                    <label htmlFor="sol-cargo" className="block text-sm font-semibold mb-2">Su cargo <span className="font-normal text-[#515154]">(opcional)</span></label>
                    <select id="sol-cargo" name="cargo" value={datos.cargo} onChange={(e) => cambiar('cargo', e.target.value)} className={`${lista} ${borde()}`}>
                        <option value="">Elija una opción</option>
                        {CARGOS.map((c) => <option key={c.nombre}>{c.nombre}</option>)}
                    </select>
                </div>
            </div>

            <div aria-hidden="true" className="absolute -left-[9999px]">
                <label>No escriba aquí <input ref={trampa} name="sitio_web" tabIndex={-1} autoComplete="off" /></label>
            </div>

            {estado === 'fallo' && (
                <p role="alert" className="rounded-2xl bg-[#C20013]/5 border border-[#C20013]/20 p-4 text-sm">
                    No pudimos enviar su solicitud. Sus datos siguen aquí: intente otra vez o escríbanos por{' '}
                    <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold underline">WhatsApp</a> o a{' '}
                    <a href={`mailto:${SALES_EMAIL}`} className="font-semibold underline">{SALES_EMAIL}</a>.
                </p>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <button type="submit" disabled={estado === 'enviando'} className="min-h-12 rounded-full bg-gradient-to-r from-[#1F7A38] to-[#186230] px-8 font-semibold text-white shadow-[0_4px_14px_rgba(31,122,56,0.3)] hover:opacity-95 disabled:opacity-60 cursor-pointer disabled:cursor-wait">
                    {estado === 'enviando' ? 'Enviando…' : 'Enviar solicitud'}
                </button>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="touch-target text-center text-sm font-semibold text-[#1F7A38] hover:underline underline-offset-2">
                    Prefiero escribir por WhatsApp
                </a>
            </div>

            <p className="text-xs leading-relaxed text-[#515154]">
                Al enviar, BE Academic tratará sus datos para responder su solicitud y contactarlo por ese motivo, junto con el botón, la página y la campaña por los que llegó. Se guardan en HubSpot (Estados Unidos). Conozca sus derechos en nuestra{' '}
                <Link to="/privacidad/" className="underline hover:text-[#1D1D1F]">Política de privacidad</Link>.
            </p>
        </form>
    );
}
