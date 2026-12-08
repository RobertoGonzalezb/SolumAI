import { CAL_URL } from '../../config'

/**
 * iframe directo en vez del widget JS de @calcom/embed-react. Ese widget se
 * comunica con el iframe vía postMessage para redimensionarse -- justo el
 * tipo de cosa que Safari bloquea con más facilidad bajo su protección de
 * rastreo entre sitios (ITP). Un iframe simple no depende de esa
 * comunicación: carga la página de reserva tal cual, funciona igual en
 * cualquier navegador.
 *
 * El tema oscuro real viene del ajuste de cuenta en Cal.com (Settings → My
 * Account → Appearance → Theme del booking page = Dark). theme=dark en la
 * URL queda solo como respaldo. Si el iframe no carga, ContactSection
 * muestra un link directo a la misma agenda.
 */
export default function CalEmbed({ title }: { title: string }) {
  return (
    <iframe
      src={`${CAL_URL}?theme=dark`}
      title={title}
      style={{ width: '100%', height: '100%', border: 0 }}
      loading="lazy"
    />
  )
}
