/**
 * De dónde viene una solicitud: página de entrada, campaña (utm_*), sitio anterior y botón. Vive solo en la memoria de
 * la página (sin cookies ni almacenamiento) y sale del navegador únicamente si la persona envía el formulario.
 */
const limpiar = (texto: string) => texto.replace(/[^\p{L}\p{N} ._/-]/gu, '').slice(0, 60);

/** Se lee una vez, al cargar: al navegar dentro del sitio la dirección pierde los parámetros. */
function leerEntrada(): string[] {
    if (typeof window === 'undefined') return [];
    const utm = new URLSearchParams(window.location.search);
    const campana = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].map((k) => limpiar(utm.get(k) ?? '')).filter(Boolean).join(' / ');
    let sitio = '';
    try {
        sitio = new URL(document.referrer).hostname;
    } catch {
        // Sin sitio anterior: entró directo o el navegador no lo informa.
    }
    if (sitio === window.location.hostname) sitio = '';
    return [
        campana && `Campaña: ${campana}`,
        sitio && `Sitio anterior: ${limpiar(sitio)}`,
        `Página de entrada: ${limpiar(window.location.pathname)}`,
    ].filter(Boolean) as string[];
}

const entrada = leerEntrada();
export const SIN_BOTON = 'Sin botón';
let boton = SIN_BOTON;

export function registrarBoton(nombre: string): void {
    boton = nombre;
}

export const botonDeOrigen = (): string => boton;

/** Líneas que se agregan al mensaje que lee ventas. */
export const lineasDeOrigen = (origen: string = boton): string[] => [`Botón: ${origen}`, ...entrada];

/** Sección de la página donde está un enlace: el bloque con id más cercano, o la parte fija en que se encuentra. */
export function seccionDe(elemento: Element): string {
    const bloque = elemento.closest('section[id], article[id]');
    if (bloque) return bloque.id;
    if (elemento.closest('header')) return 'menu';
    if (elemento.closest('footer')) return 'pie';
    return elemento.closest('main') ? 'contenido' : 'boton_flotante';
}
