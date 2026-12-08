import { canonicalUrl } from '../components/Seo';

/** Autor con nombre: los buscadores leen cada página por separado y no resuelven un @id definido solo en la portada. */
export const ORGANIZACION = {
    '@type': 'Organization',
    '@id': 'https://beacademics.com/#organization',
    name: 'BE Academic',
    url: 'https://beacademics.com/',
};

/** Datos estructurados comunes de las guías de /recursos/: artículo, preguntas frecuentes y ruta. */
export function esquemasGuia(path: string, titulo: string, miga: string, faqs: { q: string; a: string }[]) {
    const url = canonicalUrl(path);
    return [
        {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: titulo,
            inLanguage: 'es-CL',
            mainEntityOfPage: url,
            author: ORGANIZACION,
            publisher: ORGANIZACION,
        },
        {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })),
        },
        {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Inicio', item: canonicalUrl('/') },
                { '@type': 'ListItem', position: 2, name: 'Recursos', item: canonicalUrl('/recursos/') },
                { '@type': 'ListItem', position: 3, name: miga, item: url },
            ],
        },
    ];
}
