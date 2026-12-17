import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { TABLA_GENERAL, TABLA_PRIORITARIOS } from '../../data/jornadaDocente';
import { whatsappLink } from '../../config/contact';
import { formatoHoras } from '../../lib/horas';
import { irAlFormulario } from '../../lib/solicitud';
import { PrimaryButton } from '../ui/PrimaryButton';
import Encabezado from './Encabezado';

const campo = 'w-full min-h-12 rounded-xl border border-black/20 bg-white px-4 text-base text-[#1D1D1F] tabular-nums';
const etiqueta = 'block text-sm font-semibold mb-2';

/** Revisión rápida de un docente con las tablas oficiales. No pide ni envía datos: el cálculo queda en el navegador. */
export default function Revision6535() {
    const [contratoTexto, setContratoTexto] = useState('44');
    const [lectivasTexto, setLectivasTexto] = useState('');
    const [prioritarios, setPrioritarios] = useState(false);

    const fila = (prioritarios ? TABLA_PRIORITARIOS : TABLA_GENERAL)[Number(contratoTexto)];
    const lectivas = Number(lectivasTexto);
    const conLectivas = lectivasTexto.trim() !== '' && Number.isFinite(lectivas) && lectivas >= 0;
    const exceso = fila && conLectivas ? lectivas - fila[0] : 0;

    return (
        <section id="revision-65-35" aria-labelledby="revision-titulo" className="scroll-mt-16 py-12 md:py-16 px-4 sm:px-6 max-w-5xl mx-auto">
            <Encabezado id="revision-titulo" etiqueta="Pruébelo ahora" titulo="Revise la proporción 65/35 de un docente">
                Gratis y sin registro. Usa la tabla oficial del Mineduc.
            </Encabezado>
            <div className="grid md:grid-cols-2 rounded-3xl bg-white border border-black/5 shadow-sm overflow-hidden">
                <div className="p-6 md:p-10 space-y-5">
                    <div>
                        <label htmlFor="rev-contrato" className={etiqueta}>Horas de contrato a la semana</label>
                        <input id="rev-contrato" type="number" inputMode="numeric" min={1} max={44} value={contratoTexto} onChange={(e) => setContratoTexto(e.target.value)} className={campo} />
                    </div>
                    <div>
                        <label htmlFor="rev-lectivas" className={etiqueta}>Horas de clase asignadas, de 45 minutos</label>
                        <input id="rev-lectivas" type="number" inputMode="numeric" min={0} placeholder="Por ejemplo, 40" value={lectivasTexto} onChange={(e) => setLectivasTexto(e.target.value)} className={campo} />
                    </div>
                    <label className="flex items-start gap-3 text-sm text-[#515154] cursor-pointer">
                        <input type="checkbox" checked={prioritarios} onChange={(e) => setPrioritarios(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[#1F7A38]" />
                        <span>Hace clases en 1° a 4° básico, en un colegio con 80 % o más de alumnos prioritarios (60/40)</span>
                    </label>
                </div>

                <div className="p-6 md:p-10 bg-[#34C759]/10 flex flex-col justify-center">
                    <div aria-live="polite">
                        {!fila ? (
                            <p className="font-semibold">Escriba un contrato de 1 a 44 horas, sin decimales.</p>
                        ) : (
                            <>
                                {conLectivas && (
                                    <p className={`mb-4 flex items-start gap-2 font-bold ${exceso > 0 ? 'text-[#C20013]' : 'text-[#1F7A38]'}`}>
                                        {exceso > 0 ? <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" /> : <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />}
                                        {exceso > 0
                                            ? `Excede el máximo en ${exceso.toLocaleString('es-CL')} ${exceso === 1 ? 'hora' : 'horas'} de clase.`
                                            : 'Está dentro del máximo de horas de clase.'}
                                    </p>
                                )}
                                <p className="text-sm text-[#515154]">Máximo para este contrato</p>
                                <p className="text-3xl sm:text-4xl leading-tight font-bold font-display">{fila[0]} {fila[0] === 1 ? 'hora' : 'horas'} de clase</p>
                                <p className="mt-2 text-sm text-[#515154]">
                                    {formatoHoras(fila[1])} de aula, {formatoHoras(fila[2])} de recreo y {formatoHoras(fila[3])} no lectivas.
                                </p>
                            </>
                        )}
                    </div>
                    <p className="mt-6 mb-3 font-semibold">¿Y los demás docentes de su colegio?</p>
                    <div className="flex flex-col items-stretch sm:items-start gap-3">
                        <PrimaryButton variant="green" onClick={() => irAlFormulario('demo', 'Revisión 65/35')}>Revisar toda mi dotación</PrimaryButton>
                        <a
                            href={whatsappLink('syncroedu', { message: 'Hola, usé la revisión 65/35 de su web y quiero revisar a todos los docentes de mi colegio' })}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="touch-target text-sm font-semibold text-[#1F7A38] hover:underline underline-offset-2"
                        >
                            Prefiero escribir por WhatsApp
                        </a>
                    </div>
                </div>
            </div>
            <p className="mt-4 text-center text-xs text-[#515154]">
                Cálculo referencial. No se aplica a colegios particulares pagados.{' '}
                <Link to="/recursos/calculadora-horas-docentes/" className="touch-target font-semibold text-[#0066CC] hover:underline underline-offset-2">Abrir la calculadora completa</Link>
            </p>
        </section>
    );
}
