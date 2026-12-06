import { Link } from 'react-router-dom';
import { openCookiePreferences } from '../lib/consent';
import { motion } from 'motion/react';
import Seo from '../components/Seo';
import SocialLinks from '../components/SocialLinks';

export default function Portal() {
    return (
        <div className="bg-apple-light min-h-screen flex flex-col font-sans selection:bg-corp-dark selection:text-white">
            <Seo path="/acceso/" />
            {/* Minimal Header */}
            <header className="absolute top-0 left-0 w-full p-6 flex justify-center z-10">
                <Link to="/" className="hover:opacity-70 transition-opacity">
                    <img src="/Logo-BE-Academic.png" width={400} height={344} alt="BE Academic" className="h-10 w-auto" />
                </Link>
            </header>

            {/* Main Content */}
            <main id="contenido" tabIndex={-1} className="outline-none flex-1 flex flex-col items-center justify-center px-6 py-24">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="max-w-5xl w-full"
                >
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4">Portal de Clientes</h1>
                        <p className="text-xl text-gray-600 font-medium">Seleccione la plataforma a la que desea ingresar.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <a 
                            href="https://syncroedu.com" 
                            className="group flex flex-col items-center justify-center h-full bg-white rounded-3xl p-10 border border-gray-100 hover:shadow-2xl hover:border-corp-green/30 transition-all duration-300 text-center"
                        >
                            <img src="/Logo-SyncroEdu.png" width={254} height={289} alt="Logo SyncroEdu" className="h-12 w-auto mb-4 object-contain group-hover:scale-105 transition-transform" />
                            <h2 className="text-3xl font-bold text-[#1F7A38] tracking-tight mb-8 group-hover:scale-105 transition-transform">SyncroEdu</h2>
                            <span className="inline-flex items-center gap-2 text-corp-dark font-semibold group-hover:text-corp-green transition-colors mt-auto">
                                Ingresar <span className="text-lg leading-none transform group-hover:translate-x-1 transition-transform">&rsaquo;</span>
                            </span>
                        </a>

                        <a 
                            href="https://app.syncrotime.com/es/login" 
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex flex-col items-center justify-center h-full bg-white rounded-3xl p-10 border border-gray-100 hover:shadow-2xl hover:border-corp-cyan/30 transition-all duration-300 text-center"
                        >
                            <img src="/Logo-SyncroTime.png" width={200} height={198} alt="Logo SyncroTime" className="h-12 w-auto mb-4 object-contain group-hover:scale-105 transition-transform" />
                            <h2 className="text-3xl font-bold text-corp-cyan tracking-tight mb-8 group-hover:scale-105 transition-transform">SyncroTime</h2>
                            <span className="inline-flex items-center gap-2 text-corp-dark font-semibold group-hover:text-corp-cyan transition-colors mt-auto">
                                Ingresar <span className="text-lg leading-none transform group-hover:translate-x-1 transition-transform">&rsaquo;</span>
                            </span>
                        </a>

                        <Link 
                            to="/skolvik/" 
                            className="group flex flex-col items-center justify-center h-full bg-white rounded-3xl p-10 border border-gray-100 hover:shadow-2xl hover:border-corp-blue/30 transition-all duration-300 text-center"
                        >
                            <img src="/Logo-Skolvik.png" width={368} height={369} alt="Logo Skolvik" className="h-12 w-auto mb-4 object-contain group-hover:scale-105 transition-transform" />
                            <h2 className="text-3xl font-bold text-corp-blue tracking-tight mb-8 group-hover:scale-105 transition-transform">Skolvik</h2>
                            <span className="inline-flex items-center gap-2 text-corp-dark font-semibold group-hover:text-corp-blue transition-colors mt-auto">
                                Próximamente <span className="text-lg leading-none transform group-hover:translate-x-1 transition-transform">&rsaquo;</span>
                            </span>
                        </Link>
                    </div>

                    <div className="mt-16 text-center">
                        <Link to="/" className="text-gray-600 font-medium hover:text-corp-dark inline-flex items-center gap-2 transition-colors">
                            <span className="text-lg leading-none">&lsaquo;</span> Volver al sitio principal
                        </Link>
                    </div>
                </motion.div>
            </main>
            {/* Footer */}
            <footer className="bg-gray-900 text-gray-400 py-10 text-center text-sm border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div>
                        <p className="mb-2">BE Academic. Ecosistema Tecnológico para la Educación en Chile.</p>
                        <p>&copy; {new Date().getFullYear()} Sociedad de Formación BE Academic Limitada. Todos los derechos reservados.</p>
                        <SocialLinks variante="dark" className="mt-3 justify-center md:justify-start" />
                    </div>
                    <div className="flex gap-4">
                        <Link to="/privacidad/" className="hover:text-white transition-colors">Política de privacidad</Link>
                        <Link to="/cookies/" className="hover:text-white transition-colors">Política de cookies</Link>
                        <button type="button" onClick={openCookiePreferences} className="hover:text-white transition-colors">Preferencias de cookies</button>
                        <Link to="/legal/" className="hover:text-white transition-colors">Información Legal</Link>
                        <Link to="/contacto/" className="hover:text-white transition-colors">Contacto</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
