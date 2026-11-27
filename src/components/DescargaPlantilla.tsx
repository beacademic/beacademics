import { Download } from 'lucide-react';

/** Plantilla Excel de dotación 65/35 (public/descargas/). Si cambian las tablas oficiales, hay que regenerarla. */
export default function DescargaPlantilla() {
    return (
        <aside className="my-8 rounded-3xl border border-black/5 bg-white p-6">
            <h2 className="text-lg font-bold mb-2 font-display text-[#1D1D1F]">Plantilla Excel de dotación 65/35</h2>
            <p className="text-sm text-[#515154] mb-4 leading-relaxed">
                Ingrese las horas de contrato y las asignadas de hasta 200 docentes y vea quién excede el máximo. Gratis y sin registro; los datos quedan en su equipo.
            </p>
            <a
                href="/descargas/plantilla-dotacion-65-35.xlsx"
                download
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1D1D1F] px-5 text-sm font-semibold text-white hover:bg-[#3A3A3C]"
            >
                <Download className="w-4 h-4" aria-hidden="true" />
                Descargar plantilla (.xlsx)
            </a>
        </aside>
    );
}
