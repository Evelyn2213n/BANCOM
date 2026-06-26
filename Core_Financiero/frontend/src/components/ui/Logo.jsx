/**
 * Logo de marca de Bancom.
 * Reemplaza el antiguo isotipo de Banco Andino.
 *
 * @param {Object} props
 * @param {number} [props.size=44] Tamaño del logo (altura) en px.
 */

export default function Logo({ size = 44 }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center' }}>
      <img 
        src="/bancom.png" 
        alt="Bancom Core Financiero" 
        style={{ 
          height: `${size}px`, 
          width: 'auto', 
          objectFit: 'contain',
          display: 'block'
        }} 
      />
    </span>
  )
}
