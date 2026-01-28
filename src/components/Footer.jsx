import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Phone, MapPin, Clock, Facebook, Instagram, Mail } from 'lucide-react';

const TikTokIcon = () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
);

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="site-footer">
            <div className="footer-main">
                <div className="container">
                    <div className="footer-grid">
                        {/* Company Info */}
                        <div className="footer-section">
                            <div className="footer-logo">
                                <Star className="footer-logo-icon" fill="currentColor" />
                                <div className="footer-logo-text">
                                    <span className="footer-logo-name">Distribuidora</span>
                                    <span className="footer-logo-subtitle">La Estrella</span>
                                </div>
                            </div>
                            <p className="footer-description">
                                Tu distribuidora de confianza en Alajuela. Golosinas, dulces y snacks de calidad para tu negocio y celebraciones.
                            </p>
                            <div className="footer-rating">
                                <Star className="rating-star" fill="currentColor" />
                                <span>4.6 en Google (19 reseñas)</span>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="footer-section">
                            <h3 className="footer-title">Enlaces Rápidos</h3>
                            <ul className="footer-links">
                                <li><Link to="/">Inicio</Link></li>
                                <li><Link to="/sobre-nosotros">Sobre Nosotros</Link></li>
                                <li><Link to="/productos">Productos</Link></li>
                                <li><Link to="/ubicacion">Ubicación</Link></li>
                                <li><Link to="/resenas">Reseñas</Link></li>
                                <li><Link to="/contacto">Contacto</Link></li>
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div className="footer-section">
                            <h3 className="footer-title">Contacto</h3>
                            <ul className="footer-contact">
                                <li>
                                    <Phone className="contact-icon" />
                                    <a href="tel:+50621019685">+506 2101 9685</a>
                                </li>
                                <li>
                                    <Phone className="contact-icon" />
                                    <a href="https://wa.me/50686433666" target="_blank" rel="noopener noreferrer">
                                        WhatsApp: +506 8643 3666
                                    </a>
                                </li>
                                <li>
                                    <MapPin className="contact-icon" />
                                    <span>Alajuela, Costa Rica</span>
                                </li>
                                <li>
                                    <Clock className="contact-icon" />
                                    <span>Lun - Dom: Hasta 7:00 PM</span>
                                </li>
                            </ul>
                        </div>

                        {/* Social & Newsletter */}
                        <div className="footer-section">
                            <h3 className="footer-title">Síguenos</h3>
                            <div className="footer-social">
                                <a href="https://www.facebook.com/p/Distribuidora-La-Estrella-100046537493865/?locale=es_LA" target="_blank" rel="noopener noreferrer" className="social-link">
                                    <Facebook className="social-icon" />
                                </a>
                                <a href="https://www.instagram.com/distribuidora_laestrella/reels/" target="_blank" rel="noopener noreferrer" className="social-link">
                                    <Instagram className="social-icon" />
                                </a>
                                <a href="https://www.tiktok.com/@distrilaestrella" target="_blank" rel="noopener noreferrer" className="social-link">
                                    <TikTokIcon />
                                </a>
                            </div>
                            <div className="footer-website">
                                <Mail className="website-icon" />
                                <a href="https://negocio.site" target="_blank" rel="noopener noreferrer">
                                    negocio.site
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container">
                    <div className="footer-bottom-content">
                        <p>&copy; {currentYear} Distribuidora La Estrella. Todos los derechos reservados.</p>
                        <p>Hecho con ♥️ en Costa Rica</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;