import { Check } from 'lucide-react';
import { IMPLEMENTACION_UF, LIMITE_GESTION, MESES_ANUAL, PLANES, uf } from '../../data/syncroeduPlanes';
import { whatsappLink } from '../../config/contact';
import { scrollToId } from '../../lib/scroll';
import { PrimaryButton } from '../ui/PrimaryButton';
import Encabezado from './Encabezado';

const INCLUYE: Record<string, string[]> = {
    Horarios: ['Generador, cargas horarias y alerta 65/35', 'Documentos en masa con firma del director/a', 'Jornada y turnos de asistentes', 'Reemplazos y PIE como adicionales: 1\u00a0UF al mes cada uno'],
    Gestión: ['Todo lo del plan Horarios', 'Reemplazos, PIE y auditoría 65/35', 'Acompañamiento Docente, Ronda de Aula y Radar de Patios', 'Analítica, Comparativo Anual y Dotación Comparada'],
    Red: ['Todo lo del plan Gestión en cada colegio', 'Precio único, sin tramos por funcionarios', 'Una sola factura', 'Soporte con prioridad'],
};

export default function PlanesResumen() {
    return (
        <section id="planes" aria-labelledby="planes-titulo" className="scroll-mt-16 py-12 md:py-16 px-4 sm:px-6 max-w-7xl mx-auto">
            <Encabezado id="planes-titulo" etiqueta="Planes" titulo="Un precio por colegio, con usuarios web sin límite">
                No se cobra por usuario ni por matrícula.
            </Encabezado>
            <div className="grid gap-6 md:grid-cols-3">
                {PLANES.map((plan) => (
                    <div key={plan.nombre} className={`rounded-3xl bg-white p-6 md:p-8 flex flex-col border ${plan.nombre === 'Gestión' ? 'border-[#1F7A38] shadow-lg' : 'border-black/5 shadow-sm'}`}>
                        <h3 className="text-xl font-bold">{plan.nombre}</h3>
                        <p className="text-sm text-[#515154] mb-4">{plan.para}</p>
                        <p><span className="text-4xl font-bold font-display">{uf(plan.hasta60)} UF</span> <span className="inline-block text-sm text-[#515154]">+ IVA al mes</span></p>
                        <p className="text-sm text-[#515154] mb-5 md:min-h-12">
                            {plan.hasta60 === plan.desde61 ? 'Por colegio.' : `Hasta ${LIMITE_GESTION} funcionarios. Desde ${LIMITE_GESTION + 1}, ${uf(plan.desde61)} UF.`}
                        </p>
                        <ul className="space-y-3 text-sm text-[#515154]">
                            {INCLUYE[plan.nombre].map((item) => (
                                <li key={item} className="flex gap-2">
                                    <Check className="w-4 h-4 text-[#1F7A38] shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            <p className="mt-6 text-center text-sm text-[#515154]">
                Más {IMPLEMENTACION_UF} UF + IVA de implementación, pago único. Con el año adelantado paga {MESES_ANUAL} meses por 12 de uso.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
                <PrimaryButton variant="green" onClick={() => scrollToId('formulario')}>Pedir una propuesta</PrimaryButton>
                <PrimaryButton variant="secondary" to="/syncroedu/planes/">Ver detalle y calcular el precio</PrimaryButton>
                <PrimaryButton variant="secondary" href={whatsappLink('syncroedu', { message: 'Hola, quiero solicitar un acceso de prueba de SyncroEdu para mi colegio' })} target="_blank" rel="noopener noreferrer">
                    Solicitar acceso de prueba
                </PrimaryButton>
            </div>
        </section>
    );
}
