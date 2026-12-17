import type { ReactNode } from 'react';
import { StatusBadge } from '../ui/StatusBadge';

/** Encabezado centrado común de las secciones de la landing. */
export default function Encabezado({ etiqueta, titulo, children, id }: { etiqueta: string; titulo: string; children?: ReactNode; id?: string }) {
    return (
        <div className="text-center mb-12">
            <StatusBadge label={etiqueta} variant="success" pulse={false} className="mb-4" />
            <h2 id={id} className="text-3xl md:text-5xl font-bold tracking-tight text-[#1D1D1F] mb-4 font-display">{titulo}</h2>
            {children && <p className="text-base md:text-lg text-[#515154] max-w-3xl mx-auto">{children}</p>}
        </div>
    );
}
