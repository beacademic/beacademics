import { CheckCircle2 } from 'lucide-react';

const PUNTOS = [
    { titulo: 'Apartado por apartado', texto: 'El administrador del colegio marca qué ve cada cuenta, dentro de lo que incluye su plan. Lo que no marca desaparece del menú.' },
    { titulo: 'Motivos de ausencia reservados', texto: 'Se muestran u ocultan por separado para docentes y asistentes. Quien no tiene permiso ve «Motivo reservado».' },
    { titulo: 'Datos masivos, solo con acceso completo', texto: 'Una cuenta limitada no descarga ni restaura respaldos, no exporta datos personales ni cierra o borra años escolares.' },
];

export default function Permisos() {
    return (
        <article id="permisos" aria-labelledby="permisos-titulo" className="scroll-mt-24 mb-6 rounded-3xl bg-white border border-black/5 p-6 md:p-10 shadow-sm">
            <div className="grid gap-8 lg:gap-12 lg:grid-cols-2 items-center">
                <div>
                    <p className="text-sm font-bold text-[#1F7A38] mb-2">Usuarios y permisos</p>
                    <h3 id="permisos-titulo" className="text-2xl md:text-3xl font-bold text-[#1D1D1F] mb-3 font-display">Cada persona ve solo lo que necesita</h3>
                    <p className="text-[#515154] leading-relaxed mb-6">Inspectoría, UTP y Dirección no necesitan ver lo mismo. Usted decide cuenta por cuenta, y cada cambio de permisos queda registrado.</p>
                    <ul className="space-y-5">
                        {PUNTOS.map((p) => (
                            <li key={p.titulo} className="flex gap-3">
                                <CheckCircle2 className="w-5 h-5 text-[#34C759] shrink-0 mt-0.5" aria-hidden="true" />
                                <div>
                                    <h4 className="font-bold text-[#1D1D1F]">{p.titulo}</h4>
                                    <p className="text-sm text-[#515154] leading-relaxed">{p.texto}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-5 text-xs font-semibold text-[#1F7A38]">En todos los planes, con usuarios web sin límite</p>
                </div>
                <figure>
                    <div className="rounded-2xl overflow-hidden border border-black/5 bg-[#F5F5F7] p-2">
                        <img src="/syncroedu/usuarios-permisos.webp" alt="Permisos de la cuenta de una inspectora general: ve Reemplazos, pero no los motivos de ausencia de docentes" width={900} height={878} loading="lazy" decoding="async" className="w-full h-auto rounded-xl" />
                    </div>
                    <figcaption className="mt-2 text-center text-xs text-[#515154]">Colegio de demostración, con personas ficticias.</figcaption>
                </figure>
            </div>
        </article>
    );
}
