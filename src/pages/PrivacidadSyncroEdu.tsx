import { motion } from 'motion/react';
import { openCookiePreferences } from '../lib/consent';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import SocialLinks from '../components/SocialLinks';

/** Canal de privacidad de la plataforma (distinto del correo institucional). Debe coincidir con syncroedu.web.app/privacidad.html. */
const CORREO_PRIVACIDAD = 'privacidad@syncroedu.com';

export default function PrivacidadSyncroEdu() {
    return (
        <div className="bg-apple-light min-h-screen text-apple-gray font-sans selection:bg-corp-dark selection:text-white flex flex-col">
            <Seo path="/privacidad-syncroedu/" />
            
            {/* Header / Navigation */}
            <header className="fixed top-0 left-0 right-0 z-50 bg-apple-light/80 backdrop-blur-md border-b border-gray-200">
                <nav className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between text-sm font-medium">
                    <div className="flex items-center gap-8">
                        <Link to="/" className="flex items-center">
                            <img src="/Logo-BE-Academic.png" width={400} height={344} alt="BE Academic" className="h-8 w-auto" />
                        </Link>
                        <div className="hidden md:flex gap-6">
                            <Link to="/syncroedu/" className="text-gray-600 hover:text-corp-dark transition-colors">Volver a SyncroEdu</Link>
                        </div>
                    </div>
                </nav>
            </header>

            {/* Content Section */}
            <main id="contenido" tabIndex={-1} className="outline-none pt-32 pb-24 px-6 max-w-4xl mx-auto flex-grow w-full">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-6">
                        Política de Privacidad de SyncroEdu
                    </h1>
                    <p className="text-gray-600 mb-10">Última actualización: 16 de diciembre de 2026</p>
                    
                    <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100 prose prose-lg max-w-none text-gray-600">
                        <p className="mb-6 rounded-2xl bg-gray-50 p-4 text-base text-gray-700">
                            Esta política se aplica a los datos que se tratan <strong>dentro de la plataforma SyncroEdu</strong>. Los datos de quienes visitan
                            el sitio web beacademics.com, usan el formulario de contacto o aceptan cookies se explican en la{' '}
                            <Link to="/privacidad/" className="underline">Política de privacidad del sitio web</Link> y en la{' '}
                            <Link to="/cookies/" className="underline">Política de cookies</Link>.
                        </p>
                        <p className="text-xl leading-relaxed text-gray-800 mb-8">
                            En SyncroEdu nos comprometemos a proteger la privacidad de toda nuestra comunidad escolar. Esta política explica, en un lenguaje claro, qué datos trata la plataforma, para qué, dónde y cómo puede ejercer sus derechos. Se rige por la Ley N° 19.628 y, desde su entrada en vigencia, por las modificaciones de la Ley N° 21.719.
                        </p>
                        
                        <p className="mb-4"><strong>Quién decide sobre los datos.</strong> Sociedad de Formación BE Academic Limitada (RUT 77.650.439-4) presta el servicio SyncroEdu y actúa en dos calidades:</p>
                        <ul className="list-disc pl-6 mb-8 space-y-2">
                            <li><strong>Encargada del tratamiento</strong> de los datos del personal que registra cada colegio. El responsable es el colegio: decide para qué se usan, y nosotros los tratamos según sus instrucciones y el contrato.</li>
                            <li><strong>Responsable</strong> de los datos de las cuentas de usuario y de los avisos del servicio.</li>
                        </ul>

                        <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-6">1. ¿Qué datos recopilamos y para qué los necesitamos?</h2>
                        <p className="mb-6">Para que SyncroEdu funcione correctamente y le ayude a optimizar los tiempos de su establecimiento, tratamos tres categorías de datos:</p>

                        <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">A. Datos de Administradores y Usuarios de la Plataforma</h3>
                        <p className="mb-4">Son los datos de las personas encargadas de gestionar la plataforma en el colegio.</p>
                        <ul className="list-disc pl-6 mb-6 space-y-2">
                            <li><strong>Qué datos solicitamos:</strong> Su nombre completo, correo electrónico, RUT (opcional), rol asignado (ej. Administrador, Coordinador Académico, Superadministrador) y una contraseña (la guardamos cifrada de forma irreversible, por lo que no podemos leerla).</li>
                            <li><strong>Para qué los usamos:</strong> Para validar su identidad al iniciar sesión, asegurar que acceda solo a las funciones permitidas, brindarle soporte técnico y enviarle alertas o avisos importantes sobre el servicio.</li>
                        </ul>

                        <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">B. Datos de Docentes y Asistentes de la Educación</h3>
                        <p className="mb-4">Es la información que el establecimiento ingresa para poder planificar la jornada escolar.</p>
                        <ul className="list-disc pl-6 mb-6 space-y-2">
                            <li><strong>Qué datos procesamos:</strong> RUT, nombre completo, género (opcional), total de horas de contrato, tipo de jornada (ej. 65/35), cargo (ej. Inspector, Auxiliar, Psicopedagogo), pertenencia a programas de integración (como el PIE), disponibilidad de horario, restricciones pedagógicas (bloques máximos de clases), y fecha y motivo de egreso.</li>
                            <li><strong>Ausencias y supervisión:</strong> fecha, horas y motivo de las ausencias, permisos especiales, reemplazos y compensaciones; rondas de aula y patio; y visitas de acompañamiento docente (lo observado, los compromisos, los niveles y la nota interna), si el colegio usa esas funciones.</li>
                            <li><strong>Datos sensibles:</strong> algunos registros pueden revelar información de salud (el hecho de una licencia médica), afiliación sindical (un permiso sindical) o identidad de género. La plataforma está pensada para registrar solo el hecho y sus fechas, <strong>nunca diagnósticos</strong>, y no está destinada a guardar datos de estudiantes.</li>
                            <li><strong>Para qué los usamos:</strong> Esta información permite que nuestro motor de diseño calcule horarios de clase óptimos, asigne reemplazos en tiempo real cuando un docente se ausenta, planifique las horas de los profesionales PIE, entregue al equipo directivo estadísticas de dotación y ausentismo, incluidos indicadores por persona, y facilite la exportación o impresión de los calendarios del colegio.</li>
                        </ul>

                        <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">C. Información Técnica y de Seguridad</h3>
                        <p className="mb-4">Datos que se registran de forma automática al navegar en la plataforma.</p>
                        <ul className="list-disc pl-6 mb-6 space-y-2">
                            <li><strong>Qué datos registramos:</strong> Su dirección IP, tipo de navegador, fecha y hora de ingreso, y un historial detallado de los cambios realizados dentro del sistema (bitácora o Audit Logs).</li>
                            <li><strong>Para qué los usamos:</strong> Para proteger el sistema contra accesos indebidos o ciberataques, corregir errores de programación y permitir que el colegio audite internamente quién realizó cada cambio en la planificación de los horarios.</li>
                        </ul>

                        <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-6">2. ¿Durante cuánto tiempo conservamos esta información?</h2>
                        <p className="mb-4">La seguridad de sus datos también implica no guardarlos más tiempo del necesario:</p>
                        <ul className="list-disc pl-6 mb-8 space-y-2">
                            <li><strong>Mientras dure el contrato:</strong> Toda la información se mantiene disponible mientras el establecimiento educacional tenga una cuenta activa en SyncroEdu.</li>
                            <li><strong>Al finalizar el servicio:</strong> El establecimiento puede descargar sus datos durante 30 días corridos desde el término del contrato. Vencido ese plazo, o antes si lo pide por escrito, eliminaremos sus datos de nuestros servidores de producción dentro de 10 días hábiles y le entregaremos un acta de eliminación.</li>
                            <li><strong>Obligaciones legales:</strong> Solo conservaremos información bloqueada posterior a este plazo si la ley chilena (como normativas de la Superintendencia de Educación o de carácter tributario) nos obliga a mantener registros históricos de los horarios y reemplazos.</li>
                            <li><strong>Copias de seguridad:</strong> Las copias en los respaldos automáticos de nuestros servidores se eliminan al cumplirse su ciclo de retención, que no excede de 15 días corridos desde la eliminación.</li>
                        </ul>

                        <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-6">3. ¿Compartimos los datos con terceras personas o empresas?</h2>
                        <p className="mb-4">En SyncroEdu tenemos una política muy estricta: <strong>NO vendemos, arrendamos ni comerciamos con sus datos bajo ninguna circunstancia.</strong></p>
                        <p className="mb-4">Solo compartimos información de forma confidencial con proveedores tecnológicos indispensables para que la plataforma funcione:</p>
                        <ul className="list-disc pl-6 mb-8 space-y-2">
                            <li><strong>Hospedaje de datos:</strong> Google Cloud y Firebase (Google LLC), que alojan la aplicación y almacenan la información ingresada.</li>
                            <li><strong>Servicio de correos automatizados:</strong> Resend (Plus Five Five, Inc.), que envía los mensajes de activación de cuenta, recuperación de contraseña y avisos del servicio.</li>
                        </ul>

                        <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-6">4. ¿Dónde se almacenan y procesan los datos?</h2>
                        <ul className="list-disc pl-6 mb-6 space-y-2">
                            <li><strong>En Chile:</strong> la base de datos, sus respaldos automáticos y el servidor de la aplicación están en Google Cloud, región Santiago.</li>
                            <li><strong>En Estados Unidos, el generador de horarios:</strong> cuando el colegio genera un horario, el motor de cálculo funciona en servidores de Google Cloud en ese país. Recibe un código en lugar del nombre de cada docente, junto con cursos, asignaturas, salas y disponibilidad horaria. No recibe nombres ni RUT de los docentes.</li>
                            <li><strong>En Estados Unidos, los correos del servicio:</strong> Resend recibe el nombre y el correo de los usuarios de la plataforma para enviarles los mensajes. No recibe los datos del personal que no tiene cuenta.</li>
                            <li><strong>Red global de Firebase Hosting:</strong> entrega los archivos de la aplicación web. No almacena los datos que ingresa el colegio.</li>
                        </ul>
                        <p className="mb-8">Los datos se cifran en tránsito y en reposo. Si cambiamos un proveedor o el lugar donde se tratan los datos, avisaremos a los colegios según el contrato.</p>

                        <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-6">5. Sus Derechos sobre sus datos (Derechos ARCOP)</h2>
                        <p className="mb-4">La ley chilena le reconoce los siguientes derechos sobre sus datos personales, que puede ejercer en forma gratuita:</p>
                        <ul className="list-disc pl-6 mb-6 space-y-2">
                            <li><strong>Acceso:</strong> Tiene derecho a saber si estamos usando sus datos y a solicitar una copia de ellos.</li>
                            <li><strong>Rectificación:</strong> Puede pedirnos que corrijamos o actualicemos su información si es inexacta, incompleta o está desactualizada.</li>
                            <li><strong>Cancelación o Supresión:</strong> Puede solicitar que eliminemos sus datos si ya no hay una razón legal o contractual para conservarlos.</li>
                            <li><strong>Oposición:</strong> Tiene derecho a pedirnos que no utilicemos sus datos para un fin o proceso específico.</li>
                            <li><strong>Portabilidad:</strong> Puede solicitar una copia de sus datos en un formato digital ordenado para que pueda transferirlos a otra plataforma o sistema.</li>
                            <li><strong>Bloqueo:</strong> Puede pedirnos que suspendamos temporalmente el uso de sus datos mientras se aclara si son correctos o si su uso es legal.</li>
                        </ul>
                        
                        <p className="font-bold mb-2">¿Cómo puede ejercer estos derechos?</p>
                        <ul className="list-disc pl-6 mb-8 space-y-2">
                            <li><strong>Si usted es docente o asistente de la educación,</strong> diríjase a su colegio, que es el responsable de los datos que registró sobre usted. Si nos escribe a nosotros, enviaremos su solicitud al colegio dentro de 3 días hábiles.</li>
                            <li><strong>Si su solicitud es sobre su cuenta de usuario,</strong> escriba a <a href={`mailto:${CORREO_PRIVACIDAD}`} className="underline">{CORREO_PRIVACIDAD}</a> con su nombre, un medio para responderle y el derecho que ejerce. Responderemos dentro de 30 días corridos, prorrogables una vez por otros 30 días.</li>
                        </ul>

                        <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-6">6. Datos de Terceros (Responsabilidad del Establecimiento)</h2>
                        <p className="mb-8">SyncroEdu es un software diseñado para uso institucional. Cuando un administrador del colegio registra datos de sus docentes o asistentes de la educación en la plataforma, el establecimiento debe contar con una base legal para tratar esa información e informar a su personal. SyncroEdu la trata solo por encargo del colegio y según sus instrucciones.</p>

                        <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-6">7. Actualizaciones de esta política</h2>
                        <p className="mb-8">Es posible que actualicemos esta política de privacidad para adaptarla a futuras actualizaciones del software, dictámenes de la Agencia de Protección de Datos Personales de Chile o modificaciones legales. Si realizamos un cambio importante, se lo notificaremos con un aviso destacado en la pantalla de inicio de la plataforma antes de que entre en vigor.</p>
                        <p className="mb-8">La plataforma también publica su <a href="https://syncroedu.web.app/privacidad.html" target="_blank" rel="noopener noreferrer" className="underline">política de privacidad</a> y sus <a href="https://syncroedu.web.app/terminos.html" target="_blank" rel="noopener noreferrer" className="underline">términos de servicio</a>, con el anexo de tratamiento de datos para los colegios.</p>
                    </div>
                </motion.div>
            </main>

            {/* Footer */}
            <footer className="bg-gray-900 text-gray-400 py-10 text-center text-sm border-t border-gray-800 mt-auto">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div>
                        <p className="mb-2">BE Academic. Ecosistema Tecnológico para la Educación en Chile.</p>
                        <p>&copy; {new Date().getFullYear()} Sociedad de Formación BE Academic Limitada · RUT 77.650.439-4. Todos los derechos reservados.</p>
                        <SocialLinks variante="dark" className="mt-3 justify-center md:justify-start" />
                    </div>
                    <div className="flex gap-4">
                        <Link to="/privacidad/" className="hover:text-white transition-colors">Política de privacidad</Link>
                        <Link to="/cookies/" className="hover:text-white transition-colors">Política de cookies</Link>
                        <button type="button" onClick={openCookiePreferences} className="hover:text-white transition-colors">Preferencias de cookies</button>
                        <Link to="/legal/" className="hover:text-white transition-colors">Información Legal</Link>
                        <Link to="/privacidad-syncroedu/" className="hover:text-white transition-colors">Política de Privacidad (SyncroEdu)</Link>
                        <Link to="/contacto/" className="hover:text-white transition-colors">Contacto</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
