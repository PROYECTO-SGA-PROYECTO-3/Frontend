import { api, extraerMensajeErrorDescarga, extraerNombreArchivoDescarga } from '@/shared/lib'

// El PDF lo arma Chromium en el servicio de documentos y puede tardar mucho más que
// una consulta normal; el timeout global de 15 s cortaba la descarga.
const TIMEOUT_BOLETIN_MS = 90_000

export interface DescargaBoletin {
  archivo: Blob
  nombreArchivo: string
}

/**
 * Autoservicio: descarga oficial del boletín del periodo actual para el estudiante autenticado.
 */
export async function descargarMiBoletin(): Promise<DescargaBoletin> {
  const respuesta = await api.getBlob('/boletines/mio', { timeout: TIMEOUT_BOLETIN_MS })
  return {
    archivo: respuesta.data,
    nombreArchivo: extraerNombreArchivoDescarga(respuesta.headers['content-disposition']) ?? 'boletin.pdf',
  }
}

export async function extraerMensajeErrorDescargaBoletin(error: unknown): Promise<string> {
  return extraerMensajeErrorDescarga(error, 'No se pudo generar el boletín.')
}
