import Encabezado from './Encabezado';

const MUESTRAS = [
    { src: '/syncroedu/doc-carga-horaria.webp', alt: 'Carga horaria docente en PDF, con clases asignadas, composición del contrato y firma de la directora', width: 900, height: 1273, titulo: 'Carga horaria docente', texto: 'Una o todas en un solo PDF.' },
    { src: '/syncroedu/doc-horario-curso.webp', alt: 'Horario de 5° básico A en PDF, con docentes y co-docencia PIE', width: 1200, height: 848, titulo: 'Horario de curso', texto: 'Uno o todos en un ZIP.' },
    { src: '/syncroedu/doc-comparativo.webp', alt: 'Comparativo Anual en PDF, con los indicadores de tres años', width: 1200, height: 927, titulo: 'Comparativo Anual', texto: 'En los planes Gestión y Red.' },
];

export default function Documentos() {
    return (
        <section id="documentos" aria-labelledby="documentos-titulo" className="py-12 md:py-16 px-4 sm:px-6 max-w-7xl mx-auto">
            <Encabezado id="documentos-titulo" etiqueta="Documentos" titulo="Listos para entregar, con la identidad de su colegio">
                Logo, color, mensaje de Dirección y firma del director o directora en los PDF que usted elija.
            </Encabezado>
            <div className="grid gap-6 md:grid-cols-3">
                {MUESTRAS.map(({ titulo, texto, ...img }) => (
                    <figure key={titulo} className="rounded-3xl bg-white border border-black/5 shadow-sm overflow-hidden flex flex-col">
                        <div className="h-72 overflow-hidden bg-[#E8E8ED] px-6 pt-6">
                            <img {...img} loading="lazy" decoding="async" className="w-full h-auto shadow-md" />
                        </div>
                        <figcaption className="p-6">
                            <h3 className="font-bold text-lg">{titulo}</h3>
                            <p className="text-sm text-[#515154]">{texto}</p>
                        </figcaption>
                    </figure>
                ))}
            </div>
            <p className="mt-6 text-center text-sm text-[#515154] max-w-3xl mx-auto">
                También informes de asistentes, reemplazos, PIE, rondas y acompañamiento, según el plan. La firma es una imagen puesta en el PDF: no reemplaza a una firma electrónica avanzada.
            </p>
        </section>
    );
}
