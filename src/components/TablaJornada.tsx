import type { FilaJornada } from '../data/jornadaDocente';
import { formatoHoras } from '../lib/horas';

export default function TablaJornada({ tabla, caption }: { tabla: Readonly<Record<number, FilaJornada>>; caption: string }) {
    const filas = Object.entries(tabla)
        .map(([contrato, fila]) => [Number(contrato), fila] as const)
        .sort((a, b) => b[0] - a[0]);
    return (
        <div className="overflow-x-auto rounded-2xl border border-black/5 bg-white">
            <table className="w-full text-sm text-left tabular-nums">
                <caption className="sr-only">{caption}</caption>
                <thead className="bg-[#F5F5F7] text-[#1D1D1F]">
                    <tr>
                        <th scope="col" className="px-4 py-3 font-semibold">Horas de contrato</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Horas lectivas (Pedagógicas)</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Docencia de aula (Cronológica)</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Recreo</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Horas no lectivas</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-black/5 text-[#515154]">
                    {filas.map(([contrato, [lectivas, aula, recreo, noLectivas]]) => (
                        <tr key={contrato}>
                            <th scope="row" className="px-4 py-2 font-semibold text-[#1D1D1F]">{contrato} h</th>
                            <td className="px-4 py-2">{lectivas}</td>
                            <td className="px-4 py-2">{formatoHoras(aula)}</td>
                            <td className="px-4 py-2">{formatoHoras(recreo)}</td>
                            <td className="px-4 py-2">{formatoHoras(noLectivas)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
