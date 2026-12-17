/**
 * Eventos de contacto para Google Tag Manager. No llevan datos personales: solo el nombre del evento, la sección o el
 * botón de origen y, en el formulario, su identificador. Sin consentimiento GTM no está cargado y no se envía nada.
 */
import { isGtmLoaded } from './consent';
import { botonDeOrigen, seccionDe } from './origen';

/** Evento que HubSpot dispara en `window` cuando un formulario del editor actual se envía con éxito. */
const HUBSPOT_SUCCESS = 'hs-form-event:on-submission:success';

/** Enlaces de contacto: comienzo del href → nombre del evento. */
const CONTACT_LINKS: ReadonlyArray<readonly [prefix: string, event: string]> = [
    ['https://wa.me/', 'clic_whatsapp'],
    ['tel:', 'clic_telefono'],
    ['mailto:', 'clic_correo'],
];

/** Tag Manager recuerda el último valor de cada dato: se vacían todos para que un evento no herede los del anterior. */
const SIN_DATOS = { origen: undefined, tipo_solicitud: undefined, form_id: undefined, video_id: undefined };

function push(event: string, params: Partial<Record<keyof typeof SIN_DATOS, string>> = {}): void {
    if (!isGtmLoaded()) return;
    window.dataLayer?.push({ event, ...SIN_DATOS, ...params });
}

/** Reproducción de un video del sitio. Igual que los contactos, solo se envía con consentimiento. */
export function medirVideo(videoId: string): void {
    push('ver_video', { video_id: videoId });
}

/** Clic en un botón que lleva al formulario de SyncroEdu. */
export function medirFormulario(boton: string): void {
    push('clic_formulario', { origen: boton });
}

/** Solicitud enviada desde el formulario propio de SyncroEdu: mismo evento que los formularios de HubSpot. */
export function medirSolicitud(formId: string, tipo: string): void {
    push('solicitud_contacto', { form_id: formId, tipo_solicitud: tipo, origen: botonDeOrigen() });
}

/** Descarga del resumen para el sostenedor. Va aparte de `solicitud_contacto`: no pide una reunión. */
export function medirDescarga(formId: string): void {
    push('descarga_resumen', { form_id: formId, origen: 'Resumen para el sostenedor' });
}

/** Empieza a escuchar envíos de formulario y clics de contacto. Devuelve cómo dejar de hacerlo. */
export function watchContacts(): () => void {
    const onSubmit = (event: Event) => {
        const detail = (event as CustomEvent<{ formId?: string }>).detail;
        push('solicitud_contacto', { form_id: detail?.formId ?? '' });
    };
    const onClick = (event: MouseEvent) => {
        const enlace = (event.target as Element | null)?.closest?.('a[href]');
        const href = enlace?.getAttribute('href');
        if (!enlace || !href) return;
        const match = CONTACT_LINKS.find(([prefix]) => href.startsWith(prefix));
        if (match) push(match[1], { origen: seccionDe(enlace) });
    };
    window.addEventListener(HUBSPOT_SUCCESS, onSubmit);
    document.addEventListener('click', onClick, true);
    return () => {
        window.removeEventListener(HUBSPOT_SUCCESS, onSubmit);
        document.removeEventListener('click', onClick, true);
    };
}
