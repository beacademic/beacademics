/**
 * Eventos de contacto para Google Tag Manager. No llevan datos personales: solo el nombre del evento y, en el
 * formulario, su identificador. Sin consentimiento GTM no está cargado y no se envía nada.
 */
import { isGtmLoaded } from './consent';

/** Evento que HubSpot dispara en `window` cuando un formulario del editor actual se envía con éxito. */
const HUBSPOT_SUCCESS = 'hs-form-event:on-submission:success';

/** Enlaces de contacto: comienzo del href → nombre del evento. */
const CONTACT_LINKS: ReadonlyArray<readonly [prefix: string, event: string]> = [
    ['https://wa.me/', 'clic_whatsapp'],
    ['tel:', 'clic_telefono'],
    ['mailto:', 'clic_correo'],
];

function push(event: string, params: Record<string, string> = {}): void {
    if (!isGtmLoaded()) return;
    window.dataLayer?.push({ event, ...params });
}

/** Reproducción de un video del sitio. Igual que los contactos, solo se envía con consentimiento. */
export function medirVideo(videoId: string): void {
    push('ver_video', { video_id: videoId });
}

/** Solicitud enviada desde el formulario propio de SyncroEdu: mismo evento que los formularios de HubSpot. */
export function medirSolicitud(formId: string, tipo: string): void {
    push('solicitud_contacto', { form_id: formId, tipo_solicitud: tipo });
}

/** Empieza a escuchar envíos de formulario y clics de contacto. Devuelve cómo dejar de hacerlo. */
export function watchContacts(): () => void {
    const onSubmit = (event: Event) => {
        const detail = (event as CustomEvent<{ formId?: string }>).detail;
        push('solicitud_contacto', { form_id: detail?.formId ?? '' });
    };
    const onClick = (event: MouseEvent) => {
        const href = (event.target as Element | null)?.closest?.('a[href]')?.getAttribute('href');
        if (!href) return;
        const match = CONTACT_LINKS.find(([prefix]) => href.startsWith(prefix));
        if (match) push(match[1]);
    };
    window.addEventListener(HUBSPOT_SUCCESS, onSubmit);
    document.addEventListener('click', onClick, true);
    return () => {
        window.removeEventListener(HUBSPOT_SUCCESS, onSubmit);
        document.removeEventListener('click', onClick, true);
    };
}
