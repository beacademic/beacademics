import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Minus } from 'lucide-react';
import Seo from '../components/Seo';
import SocialLinks from '../components/SocialLinks';
import CtaDotacion from '../components/CtaDotacion';
import { openCookiePreferences } from '../lib/consent';

/** Precios de lista de SyncroEdu por colegio, en UF más IVA al mes. Vigentes desde el 15-12-2026. */
const VIGENTES_DESDE = '15 de diciembre de 2026';
const IMPLEMENTACION_UF = 8;
/** El pago anual adelantado equivale a 10 meses por 12 de uso. */
const MESES_ANUAL = 10;
const LIMITE_GESTION = 60;

type Plan = { nombre: string; para: string; hasta60: number; desde61: number };

const PLANES: Plan[] = [
    { nombre: 'Horarios', para: 'Colegio de cualquier tamaño', hasta60: 2, desde61: 2 },
    { nombre: 'Gestión', para: 'Un colegio', hasta60: 3, desde61: 4 },
    { nombre: 'Red', para: 'Sostenedor con 3 o más colegios, por colegio', hasta60: 3.4, desde61: 3.4 },
];

const uf = (valor: number) => valor.toLocaleString('es-CL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const precio = (plan: Plan, funcionarios: number) => (funcionarios <= LIMITE_GESTION ? plan.hasta60 : plan.desde61);

/** [función, Horarios, Gestión, Red] */
const FUNCIONES: [string, boolean | string, boolean | string, boolean | string][] = [
    ['Cargas horarias, jornada de asistentes, horarios de cursos y su análisis', true, true, true],
    ['Generador automático de horarios', true, true, true],
    ['Alerta 65/35, registro de cambios y respaldos', true, true, true],
    ['Reemplazos y ausencias', 'Módulo opcional: 1 UF al mes', true, true],
    ['PIE (Decreto 170)', 'Módulo opcional con auditoría: 1 UF al mes', 'Con simulador', 'Con simulador'],
    ['Auditoría 65/35 y analítica de personas', false, true, true],
    ['Ronda de Aula y Radar de Patios', false, true, true],
    ['App móvil para directivos (aún no está en App Store ni Google Play)', false, 'Cuando se publique', 'Cuando se publique'],
    ['Usuarios web', '3', 'Sin límite', 'Sin límite'],
    ['Soporte', 'Correo, respuesta en 48 horas hábiles', 'Correo y WhatsApp', 'Correo y WhatsApp con prioridad'],
    ['Puesta en marcha', 'Carga inicial y capacitación', 'Carga de datos, 3 capacitaciones y 2 meses de acompañamiento', 'Como Gestión, más una capacitación extra al año'],
    ['Facturación', 'Por colegio', 'Por colegio', 'Una sola factura'],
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

function Calculador() {
    const [texto, setTexto] = useState('45');
    const funcionarios = Math.floor(Number(texto));
    const valido = funcionarios >= 1;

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
                    <div className="grid sm:grid-cols-3 gap-4">
                        {PLANES.map((plan) => {
                            const mensual = precio(plan, funcionarios);
                            return (
                                <div key={plan.nombre} className="rounded-2xl bg-[#F5F5F7] p-5">
                                    <h3 className="font-semibold">Plan {plan.nombre}</h3>
                                    <p className="text-xs text-[#515154]">{plan.para}</p>
                                    <p className="mt-2"><span className="text-3xl font-bold font-display">{uf(mensual)} UF</span></p>
                                    <p className="text-sm text-[#515154]">+ IVA al mes</p>
                                    <p className="mt-3 text-sm text-[#515154]">Pagando el año adelantado: {uf(mensual * MESES_ANUAL)} UF + IVA</p>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <p className="text-sm text-[#515154]">Escriba cuántos funcionarios tiene el colegio.</p>
                )}
                {valido && <p className="mt-3 text-sm text-[#515154]">Más la implementación: {IMPLEMENTACION_UF} UF + IVA, pago único.</p>}
            </div>
        </section>
    );
}

const titulo = 'text-2xl font-bold mt-12 mb-4 font-display';
const caja = 'overflow-x-auto rounded-2xl border border-black/5 bg-white';
const celda = 'px-3 sm:px-4 py-3 border-t border-black/5 align-top';

const FILAS_PRECIO: [string, number][] = [
    ['Horarios (cualquier tamaño)', 2],
    ['Gestión, hasta 60 funcionarios', 3],
    ['Gestión, desde 61 funcionarios', 4],
    ['Red (3 o más colegios, por colegio, sin tramos)', 3.4],
];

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
                    Tres planes para colegios en Chile. Se cobra por colegio, en UF más IVA al mes, y no hay cobro por usuario. El contrato es por año escolar y, si paga el año adelantado, paga 10 meses por 12 de uso.
                </p>

                <Calculador />

                <h2 className={titulo}>Suscripción por colegio</h2>
                <div className={caja}>
                    <table className="w-full text-sm text-left">
                        <caption className="sr-only">Precio por colegio en UF, más IVA, al mes y pagando el año adelantado</caption>
                        <thead>
                            <tr>
                                <th scope="col" className="px-3 sm:px-4 py-3">Plan</th>
                                <th scope="col" className="px-3 sm:px-4 py-3">UF + IVA al mes</th>
                                <th scope="col" className="px-3 sm:px-4 py-3">Año adelantado (10 meses)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {FILAS_PRECIO.map(([nombre, mensual]) => (
                                <tr key={nombre}>
                                    <th scope="row" className={`${celda} font-medium`}>{nombre}</th>
                                    <td className={celda}>{uf(mensual)} UF</td>
                                    <td className={celda}>{uf(mensual * MESES_ANUAL)} UF</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="text-sm text-[#515154] mt-3">Precios de lista vigentes desde el {VIGENTES_DESDE}. El plan Red es para sostenedores con 3 o más colegios: 3,4 UF por colegio, 15 % menos que Gestión de 4 UF, sin tramos por número de funcionarios.</p>

                <h2 className={titulo}>Qué incluye cada plan</h2>
                <div className={caja}>
                    <table className="w-full text-sm text-left">
                        <caption className="sr-only">Funciones, soporte y puesta en marcha de los planes Horarios, Gestión y Red</caption>
                        <thead>
                            <tr>
                                <th scope="col" className="px-3 sm:px-4 py-3">Función</th>
                                <th scope="col" className="px-3 sm:px-4 py-3 text-center">Horarios</th>
                                <th scope="col" className="px-3 sm:px-4 py-3 text-center">Gestión</th>
                                <th scope="col" className="px-3 sm:px-4 py-3 text-center">Red</th>
                            </tr>
                        </thead>
                        <tbody>
                            {FUNCIONES.map(([nombre, horarios, gestion, red]) => (
                                <tr key={nombre}>
                                    <th scope="row" className={`${celda} font-medium`}>{nombre}</th>
                                    <td className={`${celda} text-center`}><Celda valor={horarios} /></td>
                                    <td className={`${celda} text-center`}><Celda valor={gestion} /></td>
                                    <td className={`${celda} text-center`}><Celda valor={red} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="text-sm text-[#515154] mt-3">Los módulos opcionales del plan Horarios se activan en la plataforma y tienen 30 días de prueba.</p>

                <h2 className={titulo}>Implementación (pago único)</h2>
                <ul className="list-disc pl-6 space-y-2 text-[#515154] leading-relaxed">
                    <li><strong>{IMPLEMENTACION_UF} UF + IVA</strong>, en todos los planes.</li>
                    <li>Se cobra también con contrato anual, salvo que el colegio traiga a otro cliente que firme (programa de referidos).</li>
                    <li>Se paga en dos partes: 50 % al iniciar la capacitación y 50 % al terminarla.</li>
                </ul>

                <h2 className={titulo}>Condiciones</h2>
                <ul className="list-disc pl-6 space-y-2 mb-12 text-[#515154] leading-relaxed">
                    <li>Los precios se expresan en UF y no incluyen IVA. Se factura en pesos chilenos al valor de la UF del día de emisión de la factura.</li>
                    <li>El plan Gestión hasta 60 funcionarios admite un exceso de hasta 10 % (66 funcionarios) sin cambio de precio. Sobre ese margen no se pueden agregar funcionarios hasta la renovación, y el cambio de tramo se aplica en la renovación anual.</li>
                    <li>El plan Red se contrata solo como Gestión para 3 o más colegios; no aplica sobre el plan Horarios.</li>
                    <li>El soporte se atiende de lunes a viernes hábiles, de 9:00 a 18:00.</li>
                    <li>
                        Rigen las <Link to="/condiciones-syncroedu/" className="underline">Condiciones de Servicio</Link> y la propuesta comercial firmada.
                    </li>
                </ul>

                <CtaDotacion
                    titulo="¿Qué plan le corresponde a su colegio?"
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
