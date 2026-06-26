import React from 'react';

export default function PublicFooter() {
  return (
    <footer className="lp-footer">
      <div className="lp-footer-inner">
        <div className="lp-footer-col">
          <h4>Nosotros</h4>
          <ul>
            <li><a href="#">Buen Gobierno Corporativo</a></li>
            <li><a href="#">Información Financiera</a></li>
            <li><a href="#">Bancom</a></li>
            <li><a href="#">Trabaja en Bancom</a></li>
          </ul>
        </div>
        <div className="lp-footer-col">
          <h4>Ayuda</h4>
          <ul>
            <li><a href="#">Buzón de Prácticas Cuestionables</a></li>
            <li><a href="#">Seguros</a></li>
            <li><a href="#">Canales de atención</a></li>
            <li><a href="#">Reclamos</a></li>
            <li><a href="#">Código de Ética para Proveedores</a></li>
            <li><a href="#">Novedades</a></li>
            <li><a href="#">Servicios</a></li>
            <li><a href="#">Información y otros</a></li>
            <li><a href="#">Venta de bienes inmuebles</a></li>
            <li><a href="#">Tasas y Tarifas</a></li>
            <li><a href="#">Transparencia y Seguridad</a></li>
          </ul>
        </div>
        <div className="lp-footer-col">
          <h4>Canales Digitales</h4>
          <ul>
            <li><a href="#">Cuenta Digital</a></li>
            <li><a href="#">Préstamo Digital</a></li>
            <li><a href="#">App Bancom</a></li>
            <li><a href="#">Banca Virtual</a></li>
          </ul>
          <h4 style={{ marginTop: '30px' }}>Respaldado por Bancom</h4>
          <ul>
            <li><a href="#">Cambix</a></li>
            <li><a href="#">Luqea</a></li>
          </ul>
        </div>
        <div className="lp-footer-col">
          <h4>Redes sociales</h4>
          <div className="lp-social">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="YouTube">▶</a>
            <a href="#" aria-label="X">X</a>
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="TikTok">TikTok</a>
          </div>
        </div>
      </div>

      <div className="lp-footer-bottom">
        <div className="lp-footer-brand">
          <img src="/logo-bancom-blanco.png" alt="Bancom Logo" />
        </div>
        <div className="lp-footer-legal-text">
          <p>Bancom 2026 - Todos los derechos reservados</p>
          <p>Oficina Principal: Av. Canaval y Moreyra 452-454, San Isidro, Lima 15036, Perú. RUC: 20509507199 - Banco de Comercio S.A.</p>
        </div>
        <div className="lp-footer-seals">
          <img src="/sello-defensoria.png" alt="Defensoría del Cliente Financiero" />
          <img src="/libro-reclamaciones.png" alt="Libro de Reclamaciones" />
        </div>
      </div>
    </footer>
  );
}