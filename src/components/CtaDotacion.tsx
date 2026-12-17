import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck, Check, MessageCircle } from 'lucide-react';
import { PrimaryButton } from './ui/PrimaryButton';
import { BUSINESS_HOURS, whatsappLink } from '../config/contact';
import { anotarBoton, RUTA_FORMULARIO } from '../lib/solicitud';

interface CtaDotacionProps {
    /** Encabezado: parte del problema que la persona acaba de resolver para un solo docente. */
    titulo?: string;
    texto?: string;
    /** Mensaje de WhatsApp prellenado, ligado a la página de origen para saber qué la motivó. */
    mensaje?: string;
    /** Variante compacta para insertar a mitad de página, justo después de un resultado. */
    enLinea?: boolean;
    /** Nombre del botón que ve ventas. Si viene, la acción principal es agendar la demostración en el formulario. */
    origen?: string;
}

const PUNTOS = [
    'Revisa a todos los docentes a la vez, no uno por uno.',
    'Marca quién excede su máximo de horas lectivas antes de que lo note la Superintendencia.',
    'Arma el horario respetando la regla 65/35 y las horas PIE.',
];

const TITULO = 'Ya lo calculó para un docente. ¿Y para los de todo el colegio?';
const TEXTO = 'Hacerlo por docente, con la tabla en una mano y el horario en la otra, es donde se cuelan los errores. SyncroEdu aplica esta misma tabla a toda la dotación.';

/** Cierre comercial común de las páginas de recursos: resuelve la objeción «es mucho trabajo» y baja la fricción con WhatsApp. */
export default function CtaDotacion({ titulo = TITULO, texto = TEXTO, mensaje, enLinea = false, origen }: CtaDotacionProps) {
    const wa = whatsappLink('syncroedu', mensaje ? { message: mensaje } : {});
    const botones = origen ? (
        <div>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <PrimaryButton variant="green" size="lg" to={RUTA_FORMULARIO} onClick={() => anotarBoton(origen)} icon={<CalendarCheck className="w-4 h-4" />}>
                    Agendar una demostración
                </PrimaryButton>
                <PrimaryButton variant="secondary" size="lg" href={wa} target="_blank" rel="noopener noreferrer" icon={<MessageCircle className="w-4 h-4" />}>
                    Escribir por WhatsApp
                </PrimaryButton>
            </div>
            <Link to="/syncroedu/" className={`mt-4 inline-flex min-h-11 items-center gap-1 text-sm font-semibold underline underline-offset-2 ${enLinea ? 'text-[#1F7A38]' : 'text-white'}`}>
                Ver cómo funciona SyncroEdu
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
        </div>
    ) : (
        <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <PrimaryButton variant="green" size="lg" href={wa} target="_blank" rel="noopener noreferrer" icon={<MessageCircle className="w-4 h-4" />}>
                Pedir una demostración por WhatsApp
            </PrimaryButton>
            <PrimaryButton variant={enLinea ? 'outline' : 'secondary'} size="lg" to="/syncroedu/" icon={<ArrowRight className="w-4 h-4" />}>
                Ver cómo funciona SyncroEdu
            </PrimaryButton>
        </div>
    );

    if (enLinea) {
        return (
            <aside className="my-8 rounded-3xl border border-[#1F7A38]/25 bg-[#34C759]/10 p-6 print:hidden">
                <h2 className="text-lg font-bold mb-2 font-display text-[#1D1D1F]">{titulo}</h2>
                <p className="text-sm text-[#515154] mb-4 leading-relaxed">{texto}</p>
                {botones}
                <p className="mt-3 text-xs text-[#515154]">{origen && 'Videollamada de 30 a 45 minutos. '}Atención {BUSINESS_HOURS}.</p>
            </aside>
        );
    }

    return (
        <section className="rounded-3xl bg-[#1C1C1E] text-white p-6 sm:p-10 mb-12 print:hidden">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3 font-display" style={{ textWrap: 'balance' }}>{titulo}</h2>
            <p className="text-[#A1A1A6] max-w-2xl mb-5 leading-relaxed">{texto}</p>
            <ul className="space-y-2 mb-7 max-w-2xl">
                {PUNTOS.map((punto) => (
                    <li key={punto} className="flex items-start gap-3 text-sm text-[#F5F5F7]">
                        <Check className="w-5 h-5 shrink-0 text-[#34C759]" aria-hidden="true" />
                        <span>{punto}</span>
                    </li>
                ))}
            </ul>
            {botones}
            <p className="mt-4 text-xs text-[#A1A1A6]">Le respondemos en horario de atención: {BUSINESS_HOURS}.</p>
        </section>
    );
}
