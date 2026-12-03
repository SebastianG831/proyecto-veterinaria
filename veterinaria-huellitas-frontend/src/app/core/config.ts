/**
 * Dirección del back-end.
 * - En tu PC (localhost) usa el back-end local en el puerto 8085.
 * - En internet (Vercel) usa la dirección pública del back-end publicado.
 *   Después de publicar el back-end, reemplaza la URL de API_PRODUCCION.
 */
const API_LOCAL = 'http://localhost:8085';
const API_PRODUCCION = 'https://REEMPLAZAR-CON-LA-URL-DE-RENDER.onrender.com';

const esLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname);

export const API_BASE_URL = esLocal ? API_LOCAL : API_PRODUCCION;
