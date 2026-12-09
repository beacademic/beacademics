import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Minus } from 'lucide-react';
import Seo from '../components/Seo';
import SocialLinks from '../components/SocialLinks';
import CtaDotacion from '../components/CtaDotacion';
import { openCookiePreferences } from '../lib/consent';

/** Precios de lista de SyncroEdu, en UF y sin IVA. */
const VIGENTES_DESDE = '8 de diciembre de 2026';

const TRAMOS = [
    ['1 a 30', '3,00', '4,00'],
    ['31 a 60', '3,90', '5,20'],
    ['61 a 100', '5,07', '6,76'],
    ['101 a 150', '6,59', '8,79'],
    ['151 o más (sin límite)', '8,57', '11,43'],
];

/** [función, incluida en Basic, incluida en Premium] */
const FUNCIONES: [string, boolean | string, boolean | string][] = [
    ['Panel con alerta de riesgo 65/35', true, true],
    ['Cargas horarias de docentes y jornada de asistentes', true, true],
    ['Horarios de cursos y análisis de horarios', true, true],
    ['Registro de cambios y respaldos', true, true],
    ['Generador automático de horarios', false, true],
    ['Reemplazos de docentes y ausencias de asistentes', false, true],
    ['Auditoría 65/35 y auditoría PIE (Decreto 170) con simulador', false, true],
    ['Analítica de personas', false, true],
    ['Ronda de Aula y Radar de Patios', false, true],
    ['App móvil para directivos (aún no está en App Store ni Google Play)', false, 'Cuando se publique'],
    ['Usuarios de acceso web', '3', 'Sin límite'],
    ['Soporte', 'Correo, respuesta en 48 horas hábiles', 'WhatsApp, con prioridad'],
];

function Celda({ valor }: { valor: boolean | string }) {
    if (typeof valor === 'string') return <>{valor}</>;
    return valor ? (
        <>
            <Check className="w-5 h-5 mx-auto text-[#1F7A38]" aria-hidden="true" />
            <span className="sr-only">Incluido</span>
        </>
    ) : (
        <>
            <Minus className="w-5 h-5 mx-auto text-[#86868B]" aria-hidden="true" />
            <span className="sr-only">No incluido</span>
        </>
    );
}

/** Tope de funcionarios de cada fila de TRAMOS. */
const TOPES = [30, 60, 100, 150, Infinity];
const IMPLEMENTACION = [8.5, 9.5];

const uf = (valor: number) => valor.toLocaleString('es-CL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function Calculador() {
    const [texto, setTexto] = useState('45');
    const funcionarios = Math.floor(Number(texto));
    const valido = funcionarios >= 1;
    const tramo = TRAMOS[TOPES.findIndex((tope) => funcionarios <= tope)];

    return (
        <section aria-labelledby="calculador" className="mt-10 rounded-3xl border border-black/5 bg-white p-5 sm:p-8">
            <h2 id="calculador" className="text-2xl font-bold mb-4 font-display">Calcule el precio de su colegio</h2>
            <label htmlFor="funcionarios" className="block text-sm font-semibold mb-2">Número de funcionarios (docentes y asistentes)</label>
            <div className="flex items-center gap-4">
                <input
                    type="range" min={1} max={200} value={valido ? Math.min(funcionarios, 200) : 1}
                    onChange={(e) => setTexto(e.target.value)}
                    aria-label="Mover para elegir el número de funcionarios"
                    className="flex-1 min-w-0 h-11 accent-[#1F7A38] cursor-pointer"
                />
                <input
                    id="funcionarios" type="number" inputMode="numeric" min={1} value={texto}
                    onChange={(e) => setTexto(e.target.value)}
                    className="w-24 h-11 rounded-xl border border-black/15 px-3 text-base text-center"
                />
            </div>

            <div aria-live="polite" className="mt-5">
                {valido ? (
                    <>
                        <p className="text-sm text-[#515154] mb-3">Tramo: {tramo[0].replace(' (sin límite)', '')} funcionarios</p>
                        <div className="grid sm:grid-cols-2 gap-4">
                            {['Basic', 'Premium'].map((plan, i) => {
                                const mensual = Number(tramo[i + 1].replace(',', '.'));
                                return (
                                    <div key={plan} className="rounded-2xl bg-[#F5F5F7] p-5">
                                        <h3 className="font-semibold">Plan {plan}</h3>
                                        <p className="mt-1"><span className="text-3xl font-bold font-display">{tramo[i + 1]} UF</span> + IVA al mes</p>
                                        <p className="mt-3 text-sm text-[#515154]">Implementación única: {uf(IMPLEMENTACION[i])} UF + IVA</p>
                                        <p className="text-sm text-[#515154]">Primer año (12 meses e implementación): {uf(mensual * 12 + IMPLEMENTACION[i])} UF + IVA</p>
                                    </div>
                                );
                            })}
                        </div>
                    </>
                ) : (
                    <p className="text-sm text-[#515154]">Escriba cuántos funcionarios tiene el colegio.</p>
                )}
            </div>
        </section>
    );
}

const titulo = 'text-2xl font-bold mt-12 mb-4 font-display';
const caja = 'overflow-x-auto rounded-2xl border border-black/5 bg-white';
const celda = 'px-3 sm:px-4 py-3 border-t border-black/5';

export default function SyncroEduPlanes() {
    return (
        <div className="bg-[#F5F5F7] min-h-screen text-[#1D1D1F] font-sans flex flex-col">
            <Seo path="/syncroedu/planes/" />

            <header className="sticky top-0 z-50 bg-[#F5F5F7]/80 backdrop-blur-[20px] border-b border-black/5">
                <nav className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between text-sm font-medium">
                    <Link to="/" aria-label="BE Academic, ir al inicio">
                        <img src="/Logo-BE-Academic.png" width={400} height={344} alt="" className="h-8 w-auto" />
                    </Link>
                    <Link to="/syncroedu/" className="text-[#0066CC] hover:underline">Volver a SyncroEdu</Link>
                </nav>
            </header>

            <main id="contenido" tabIndex={-1} className="outline-none flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-12">
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-5 font-display">Planes y precios de SyncroEdu</h1>
                <p className="text-lg text-[#515154] leading-relaxed">
                    Dos planes para colegios en Chile. El valor depende de la dotación total (docentes y asistentes de la educación) y no hay un número máximo de funcionarios.
                </p>

                <Calculador />

                <h2 className={titulo}>Suscripción mensual</h2>
                <div className={caja}>
                    <table className="w-full text-sm text-left">
                        <caption className="sr-only">Precio mensual en UF, más IVA, según dotación</caption>
                        <thead>
                            <tr>
                                <th scope="col" className="px-3 sm:px-4 py-3">Funcionarios</th>
                                <th scope="col" className="px-3 sm:px-4 py-3">Plan Basic</th>
                                <th scope="col" className="px-3 sm:px-4 py-3">Plan Premium</th>
                            </tr>
                        </thead>
                        <tbody>
                            {TRAMOS.map(([tramo, basic, premium]) => (
                                <tr key={tramo}>
                                    <th scope="row" className={`${celda} font-medium`}>{tramo}</th>
                                    <td className={celda}>{basic} UF + IVA</td>
                                    <td className={celda}>{premium} UF + IVA</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="text-sm text-[#515154] mt-3">Precios de lista vigentes desde el {VIGENTES_DESDE}.</p>

                <h2 className={titulo}>Implementación (pago único)</h2>
                <ul className="list-disc pl-6 space-y-2 text-[#515154] leading-relaxed">
                    <li><strong>Basic: 8,5 UF + IVA. Premium: 9,5 UF + IVA.</strong></li>
                    <li>Incluye la carga inicial de docentes, asistentes y asignaturas, la configuración de la jornada, 3 capacitaciones y 2 meses de acompañamiento.</li>
                    <li>Se paga en dos cuotas: 50 % al iniciar la capacitación y 50 % al terminarla.</li>
                    <li>El traslado y viático de las sesiones presenciales se cotizan aparte.</li>
                </ul>

                <h2 className={titulo}>Qué incluye cada plan</h2>
                <div className={caja}>
                    <table className="w-full text-sm text-left">
                        <caption className="sr-only">Funciones, usuarios y soporte de los planes Basic y Premium</caption>
                        <thead>
                            <tr>
                                <th scope="col" className="px-3 sm:px-4 py-3">Función</th>
                                <th scope="col" className="px-3 sm:px-4 py-3 text-center">Basic</th>
                                <th scope="col" className="px-3 sm:px-4 py-3 text-center">Premium</th>
                            </tr>
                        </thead>
                        <tbody>
                            {FUNCIONES.map(([nombre, basic, premium]) => (
                                <tr key={nombre}>
                                    <th scope="row" className={`${celda} font-medium`}>{nombre}</th>
                                    <td className={`${celda} text-center`}><Celda valor={basic} /></td>
                                    <td className={`${celda} text-center`}><Celda valor={premium} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <h2 className={titulo}>Condiciones</h2>
                <ul className="list-disc pl-6 space-y-2 mb-12 text-[#515154] leading-relaxed">
                    <li>Los precios se expresan en UF y no incluyen IVA. Se factura en pesos chilenos al valor de la UF del día de emisión de la factura.</li>
                    <li>El pago puede ser mensual, semestral o anual, según la propuesta que firme el colegio.</li>
                    <li>Cada tramo admite un 10 % de holgura y el cambio de tramo se aplica solo en la renovación anual.</li>
                    <li>El soporte se atiende de lunes a viernes hábiles, de 9:00 a 18:00.</li>
                    <li>
                        Rigen las <Link to="/condiciones-syncroedu/" className="underline">Condiciones de Servicio</Link> y la propuesta comercial firmada.
                    </li>
                </ul>

                <CtaDotacion
                    titulo="¿Qué tramo le corresponde a su colegio?"
                    texto="Cuéntenos cuántos docentes y asistentes tiene y le enviamos la propuesta formal."
                    mensaje="Hola, vi los planes de SyncroEdu y quiero una propuesta para mi colegio"
                />
            </main>

            <footer className="bg-[#1C1C1E] text-[#A1A1A6] py-10 text-xs">
                <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row justify-between gap-4">
                    <div>
                        <p>&copy; {new Date().getFullYear()} Sociedad de Formación BE Academic Limitada.</p>
                        <SocialLinks variante="dark" className="mt-3" />
                    </div>
                    <div className="flex flex-wrap gap-x-6 gap-y-2">
                        <Link to="/privacidad/" className="hover:text-white">Política de privacidad</Link>
                        <Link to="/cookies/" className="hover:text-white">Política de cookies</Link>
                        <button type="button" onClick={openCookiePreferences} className="hover:text-white">Preferencias de cookies</button>
                        <Link to="/contacto/" className="hover:text-white">Contacto</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
