import type { ReactNode } from 'react';
import Seo from './Seo';
import RecursoLayout from './RecursoLayout';
import CtaDotacion from './CtaDotacion';
import { StatusBadge } from './ui/StatusBadge';
import { esquemasGuia } from '../lib/esquemasGuia';

export const tituloGuia = 'text-2xl font-bold mt-10 mb-4 font-display text-[#1D1D1F]';

interface GuiaProps {
    path: string;
    titulo: string;
    miga: string;
    etiqueta: string;
    intro: string;
    faqs: { q: string; a: string }[];
    fuentes: { url: string; texto: string }[];
    cierre: { titulo: string; texto: string };
    children: ReactNode;
}

/** Armazón común de las guías: encabezado, contenido, preguntas frecuentes, datos estructurados y cierre. */
export default function Guia({ path, titulo, miga, etiqueta, intro, faqs, fuentes, cierre, children }: GuiaProps) {
    return (
        <RecursoLayout
            miga={miga}
            fuentes={fuentes}
            seo={
                <Seo path={path}>
                    {esquemasGuia(path, titulo, miga, faqs).map((esquema) => (
                        <script key={esquema['@type']} type="application/ld+json">{JSON.stringify(esquema)}</script>
                    ))}
                </Seo>
            }
        >
            <article className="max-w-3xl mb-12 text-[#515154] leading-relaxed">
                <StatusBadge label={etiqueta} variant="primary" pulse={false} className="mb-5" />
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] mb-5 font-display text-[#1D1D1F]" style={{ textWrap: 'balance' }}>
                    {titulo}
                </h1>
                <p className="text-lg">{intro}</p>
                {children}
                <h2 className={tituloGuia}>Preguntas frecuentes</h2>
                <div className="space-y-3">
                    {faqs.map((faq) => (
                        <details key={faq.q} className="rounded-2xl border border-black/5 bg-white p-5">
                            <summary className="cursor-pointer font-semibold text-[#1D1D1F]">{faq.q}</summary>
                            <p className="mt-3">{faq.a}</p>
                        </details>
                    ))}
                </div>
            </article>

            <CtaDotacion titulo={cierre.titulo} texto={cierre.texto} mensaje={`Hola, leí la guía «${titulo}» y quiero conocer SyncroEdu`} />
        </RecursoLayout>
    );
}
