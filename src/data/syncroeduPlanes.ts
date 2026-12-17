/** Precios de lista de SyncroEdu por colegio, en UF más IVA al mes. Vigentes desde el 15-12-2026. */
export const VIGENTES_DESDE = '15 de diciembre de 2026';
export const IMPLEMENTACION_UF = 8;
/** El pago anual adelantado equivale a 10 meses por 12 de uso. */
export const MESES_ANUAL = 10;
export const LIMITE_GESTION = 60;

export type PlanPrecio = { nombre: string; para: string; hasta60: number; desde61: number };

export const PLANES: PlanPrecio[] = [
    { nombre: 'Horarios', para: 'Colegio de cualquier tamaño', hasta60: 2, desde61: 2 },
    { nombre: 'Gestión', para: 'Un colegio', hasta60: 3, desde61: 4 },
    { nombre: 'Red', para: 'Sostenedor con 3 o más colegios, por colegio', hasta60: 3.4, desde61: 3.4 },
];

export const uf = (valor: number) => valor.toLocaleString('es-CL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
