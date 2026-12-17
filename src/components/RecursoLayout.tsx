import { Fragment, type ReactNode } from 'react';
import SocialLinks from './SocialLinks';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { PrimaryButton } from './ui/PrimaryButton';
import { LogoContainer } from './ui/LogoContainer';
import { openCookiePreferences } from '../lib/consent';
import { FUENTE_TABLAS_URL } from '../data/jornadaDocente';
import { SYNCROTIME_URL } from '../config/contact';
import { anotarBoton, RUTA_FORMULARIO } from '../lib/solicitud';

/** Armazón de las páginas de /recursos/: cabecera, ruta de navegación, fuente oficial y pie. */
interface RecursoLayoutProps {
    miga: string;
    seo: ReactNode;
    /** La propia página /recursos/ no se enlaza a sí misma en la ruta de navegación. */
    esIndice?: boolean;
    /** Fuentes propias de la página; por defecto, las tablas oficiales del Mineduc. */
    fuentes?: { url: string; texto: string }[];
    /** Nombre del botón que ve ventas. Si viene, la cabecera ofrece agendar la demostración. */
    origenDemo?: string;
    children: ReactNode;
}

const FUENTE_TABLAS = [{ url: FUENTE_TABLAS_URL, texto: 'Mineduc, Orientaciones sobre el incremento de horas no lectivas (Ley 20.903)' }];

export default function RecursoLayout({ miga, seo, esIndice = false, fuentes = FUENTE_TABLAS, origenDemo, children }: RecursoLayoutProps) {
    return (
        <div className="bg-[#F5F5F7] min-h-screen text-[#1D1D1F] font-sans selection:bg-[#007AFF] selection:text-white flex flex-col">
            {seo}

            <header className="sticky top-0 left-0 right-0 z-50 bg-[#F5F5F7]/80 backdrop-blur-[20px] border-b border-black/5">
                <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between text-sm font-medium">
                    <Link to="/" className="flex items-center gap-2 group transition-opacity hover:opacity-80" aria-label="BE Academic, ir al inicio">
                        <LogoContainer className="w-9 h-9">
                            <img src="/Logo-BE-Academic.png" width={400} height={344} alt="" className="h-4 w-auto object-contain" />
                        </LogoContainer>
                        <span className="text-xs font-semibold text-[#515154] group-hover:text-[#1D1D1F] transition-colors">BE Academic</span>
                    </Link>
                    {origenDemo ? (
                        <PrimaryButton variant="green" size="sm" to={RUTA_FORMULARIO} onClick={() => anotarBoton(origenDemo)}>
                            <span className="sm:hidden">Agendar demo</span>
                            <span className="hidden sm:inline">Agendar demo de SyncroEdu</span>
                        </PrimaryButton>
                    ) : (
                        <PrimaryButton variant="green" size="sm" to="/syncroedu/">
                            <span className="sm:hidden">SyncroEdu</span>
                            <span className="hidden sm:inline">Validar toda la dotación</span>
                        </PrimaryButton>
                    )}
                </nav>
            </header>

            <main id="contenido" tabIndex={-1} className="outline-none flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16">
                <nav aria-label="Ruta de navegación" className="text-xs text-[#515154] mb-6">
                    <Link to="/" className="hover:text-[#1D1D1F]">Inicio</Link>
                    <span aria-hidden="true"> / </span>
                    {!esIndice && (
                        <>
                            <Link to="/recursos/" className="hover:text-[#1D1D1F]">Recursos</Link>
                            <span aria-hidden="true"> / </span>
                        </>
                    )}
                    <span>{miga}</span>
                </nav>

                {children}

                <p className="text-xs text-[#515154] max-w-3xl leading-relaxed">
                    Material de referencia; no reemplaza la asesoría legal. {fuentes.length > 1 ? 'Fuentes' : 'Fuente'}:{' '}
                    {fuentes.map((fuente, i) => (
                        <Fragment key={fuente.url}>
                            {i > 0 && '; '}
                            <a href={fuente.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#1D1D1F] inline-flex items-center gap-1">
                                {fuente.texto}
                                <ExternalLink className="w-3 h-3" aria-hidden="true" />
                            </a>
                        </Fragment>
                    ))}
                    . Revise si hay cambios normativos posteriores antes de tomar decisiones de contratación.
                </p>
            </main>

            <footer className="bg-[#1C1C1E] text-[#A1A1A6] py-12 text-sm border-t border-white/10 mt-auto">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
                    <div>
                        <p className="text-white font-semibold mb-1">BE Academic. Ecosistema Tecnológico para la Educación en Chile.</p>
                        <p>&copy; {new Date().getFullYear()} Sociedad de Formación BE Academic Limitada. Todos los derechos reservados.</p>
                        <SocialLinks variante="dark" className="mt-3" />
                    </div>
                    <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                        <Link to="/syncroedu/" className="hover:text-white transition-colors">SyncroEdu</Link>
                        <a href={SYNCROTIME_URL} className="hover:text-white transition-colors">SyncroTime</a>
                        <Link to="/privacidad/" className="hover:text-white transition-colors">Política de privacidad</Link>
                        <Link to="/cookies/" className="hover:text-white transition-colors">Política de cookies</Link>
                        <button type="button" onClick={openCookiePreferences} className="hover:text-white transition-colors">Preferencias de cookies</button>
                        <Link to="/legal/" className="hover:text-white transition-colors">Información Legal</Link>
                        <Link to="/contacto/" className="hover:text-white transition-colors">Contacto</Link>
                        <Link to="/" className="hover:text-white transition-colors">Inicio</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
