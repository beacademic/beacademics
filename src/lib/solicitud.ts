import { HUBSPOT_FORMS, HUBSPOT_PORTAL_ID } from '../components/HubSpotForm';
import { medirFormulario } from './medicionContacto';
import { lineasDeOrigen, registrarBoton } from './origen';
import { scrollToId } from './scroll';

/** Lo que pide el colegio. El valor es el texto que lee ventas en HubSpot. */
export const NECESIDADES = {
    demo: { titulo: 'Una demostración', detalle: 'Videollamada de 30 a 45 minutos', ventas: 'Demostración' },
    prueba: { titulo: 'Acceso de prueba', detalle: 'Lo habilitamos con usted', ventas: 'Acceso de prueba' },
    cotizacion: { titulo: 'Una cotización', detalle: 'Propuesta formal para su colegio', ventas: 'Cotización' },
} as const;
export type Necesidad = keyof typeof NECESIDADES;

export const DOTACIONES = ['Hasta 60 funcionarios', '61 funcionarios o más', 'Sostenedor con 3 o más colegios'] as const;

/** `hubspot` es el valor interno de la lista en HubSpot; los cargos que esa lista no tiene viajan solo en el mensaje. */
export const CARGOS: readonly { nombre: string; hubspot?: string }[] = [
    { nombre: 'Dirección o sostenedor', hubspot: 'R4olBWzifK4EU9cD9e_d9' },
    { nombre: 'UTP', hubspot: 'XwqfMnQxRVWEDkNlZpla1' },
    { nombre: 'Administración, finanzas o remuneraciones', hubspot: 'R4olBWzifK4EU9cD9e_d9' },
    { nombre: 'Inspectoría General' },
    { nombre: 'Otro' },
];

const EVENTO_NECESIDAD = 'be:solicitud-necesidad';

/** Enlace al formulario desde otra página. El formulario abre con la demostración elegida. */
export const RUTA_FORMULARIO = '/syncroedu/#solicitud';

/** Recuerda qué botón llevó al formulario y lo mide. */
export function anotarBoton(boton: string): void {
    registrarBoton(boton);
    medirFormulario(boton);
}

/** Lleva al formulario con la opción ya elegida y recuerda qué botón se usó. */
export function irAlFormulario(necesidad: Necesidad, boton: string): void {
    anotarBoton(boton);
    window.dispatchEvent(new CustomEvent<Necesidad>(EVENTO_NECESIDAD, { detail: necesidad }));
    scrollToId('solicitud');
}

export function alElegirNecesidad(accion: (necesidad: Necesidad) => void): () => void {
    const oir = (e: Event) => accion((e as CustomEvent<Necesidad>).detail);
    window.addEventListener(EVENTO_NECESIDAD, oir);
    return () => window.removeEventListener(EVENTO_NECESIDAD, oir);
}

/** Teléfono en formato internacional, o null si no es válido. Sin código de país se asume Chile (9 dígitos). */
export function normalizarTelefono(texto: string): string | null {
    const digitos = texto.replace(/\D/g, '');
    if (texto.trim().startsWith('+')) return digitos.length >= 8 && digitos.length <= 15 ? `+${digitos}` : null;
    if (digitos.length === 9) return `+56${digitos}`;
    return digitos.length === 11 && digitos.startsWith('56') ? `+${digitos}` : null;
}

export interface Solicitud {
    necesidad: Necesidad;
    nombre: string;
    correo: string;
    telefono: string;
    cargo: string;
    colegio: string;
    dotacion: string;
}

/** Envía campos a un formulario de HubSpot. Falla si HubSpot no los acepta o no responde en 15 segundos. */
async function enviarAHubSpot(formId: string, campos: Record<string, string | undefined>): Promise<void> {
    if (!formId) throw new Error('Falta el id del formulario de HubSpot');
    const control = new AbortController();
    const limite = window.setTimeout(() => control.abort(), 15000);
    try {
        const r = await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${formId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                fields: Object.entries(campos).filter(([, value]) => value).map(([name, value]) => ({ objectTypeId: '0-1', name, value })),
                context: { pageUri: window.location.origin + window.location.pathname, pageName: document.title },
            }),
            signal: control.signal,
        });
        if (!r.ok) throw new Error(`HubSpot respondió ${r.status}`);
    } finally {
        window.clearTimeout(limite);
    }
}

export const esCorreo = (texto: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(texto.trim());

/** Envía la solicitud al formulario de demo de HubSpot. */
export function enviarSolicitud(s: Solicitud): Promise<void> {
    const cargo = CARGOS.find((c) => c.nombre === s.cargo);
    return enviarAHubSpot(HUBSPOT_FORMS.syncroeduDemo, {
        firstname: s.nombre,
        email: s.correo,
        phone: s.telefono,
        cargo_en_la_institucion: cargo?.hubspot,
        nombre_de_la_institucion: s.colegio,
        message: [`Solicita: ${NECESIDADES[s.necesidad].ventas}`, `Dotación: ${s.dotacion}`, s.cargo && `Cargo: ${s.cargo}`, ...lineasDeOrigen()].filter(Boolean).join('\n'),
    });
}

/** Registra a quien descarga el resumen para el sostenedor. */
export function enviarDescarga(d: { nombre: string; correo: string; colegio: string }): Promise<void> {
    return enviarAHubSpot(HUBSPOT_FORMS.resumenSostenedor, {
        firstname: d.nombre,
        email: d.correo,
        nombre_de_la_institucion: d.colegio,
        message: ['Solicita: Resumen para el sostenedor (PDF)', ...lineasDeOrigen('Resumen para el sostenedor')].join('\n'),
    });
}
