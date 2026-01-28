import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Star, Menu, X, Phone, Facebook, Instagram } from 'lucide-react';
import { Button } from './ui/button';

const TikTokIcon = () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
);

const Header = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    const navLinks = [
        { path: '/', label: 'Inicio' },
        { path: '/sobre-nosotros', label: 'Sobre Nosotros' },
        { path: '/productos', label: 'Productos' },
        { path: '/ubicacion', label: 'Ubicación' },
        { path: '/resenas', label: 'Reseñas' },
        { path: '/contacto', label: 'Contacto' },
    ];

    return (
        <header className="site-header">
            <div className="header-top">
                <div className="container">
                    <div className="header-top-content">
                        <div className="header-contact">
                            <Phone className="contact-icon" />
                            <a href="tel:+50621019685">+506 2101 9685</a>
                        </div>
                        <div className="header-social">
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
                    </div>
                </div>
            </div>

            <div className="header-main">
                <div className="container">
                    <div className="header-content">
                        <Link to="/" className="logo-link">
                            <div className="logo">
                                <Star className="logo-icon" fill="currentColor" />
                                <div className="logo-text">
                                    <span className="logo-name">Distribuidora</span>
                                    <span className="logo-subtitle">La Estrella</span>
                                </div>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="desktop-nav">
                            {navLinks.map(link => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>

                        <div className=".nav-whatsapp-btn">
                            <Button className="header-cta" asChild>
                                <a href="https://wa.me/50686433666" target="_blank" rel="noopener noreferrer">
                                    WhatsApp
                                </a>
                            </Button>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="mobile-menu-btn"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="mobile-menu">
                    <nav className="mobile-nav">
                        {navLinks.map(link => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`mobile-nav-link ${isActive(link.path) ? 'active' : ''}`}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;