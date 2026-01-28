import React from 'react';
import { MapPin, Clock, Phone, Navigation } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';

const Location = () => {
    const handleGetDirections = () => {
        window.open('https://www.google.com/maps/search/?api=1&query=2Q7M+QG+Alajuela,+Provincia+de+Alajuela,+Costa+Rica', '_blank');
    };

    const handleCall = () => {
        window.location.href = 'tel:+50621019685';
    };

    return (
        <div className="location-page">
            <section className="location-hero">
                <div className="container">
                    <h1 className="page-title">Ubicación y Horarios</h1>
                    <p className="page-subtitle">
                        Encuéntranos en el corazón de Alajuela
                    </p>
                </div>
            </section>

            <section className="location-content">
                <div className="container">
                    <div className="location-grid">
                        {/* Map Section */}
                        <div className="map-section">
                            <div className="map-container">
                                <iframe
                                    title="Distribuidora La Estrella Location"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.8!2d-84.216!3d10.014!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDAwJzUwLjQiTiA4NMKwMTInNTcuNiJX!5e0!3m2!1sen!2scr!4v1234567890!5m2!1sen!2scr"
                                    width="100%"
                                    height="450"
                                    style={{ border: 0, borderRadius: '12px' }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                ></iframe>
                            </div>
                            <Button
                                size="lg"
                                className="directions-btn"
                                onClick={handleGetDirections}
                            >
                                <Navigation className="btn-icon" />
                                Cómo Llegar
                            </Button>
                        </div>

                        {/* Info Section */}
                        <div className="info-section">
                            <Card className="info-card">
                                <CardContent className="info-content">
                                    <MapPin className="info-icon" />
                                    <h3>Dirección</h3>
                                    <p>
                                        Costado sur, frente a las paradas FECOSA<br />
                                        Provincia de Alajuela<br />
                                        Alajuela, Costa Rica
                                    </p>
                                    <p className="plus-code">Plus Code: 2Q7M+QG Alajuela</p>
                                </CardContent>
                            </Card>

                            <Card className="info-card">
                                <CardContent className="info-content">
                                    <Clock className="info-icon" />
                                    <h3>Horario de Atención</h3>
                                    <div className="hours-list">
                                        <div className="hours-item">
                                            <span>Lunes - Domingo</span>
                                            <span className="hours-time">Abierto</span>
                                        </div>
                                        <div className="hours-item">
                                            <span>Horario de Cierre</span>
                                            <span className="hours-time">7:00 PM</span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="info-card">
                                <CardContent className="info-content">
                                    <Phone className="info-icon" />
                                    <h3>Contacto</h3>
                                    <p className="contact-info">
                                        <strong>Teléfono:</strong><br />
                                        <a href="tel:+50621019685" className="contact-link">
                                            +506 2101 9685
                                        </a>
                                    </p>
                                    <p className="contact-info">
                                        <strong>WhatsApp:</strong><br />
                                        <a href="https://wa.me/50686433666" className="contact-link" target="_blank" rel="noopener noreferrer">
                                            +506 8643 3666
                                        </a>
                                    </p>
                                    <Button
                                        className="call-btn"
                                        onClick={handleCall}
                                    >
                                        <Phone className="btn-icon" />
                                        Llamar Ahora
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    {/* Reference Section */}
                    <div className="reference-section">
                        <h2 className="reference-title">Cómo Encontrarnos</h2>
                        <p className="reference-text">
                            Nos encontramos en una ubicación estratégica en Alajuela, <strong>frente a las paradas de FECOSA</strong>.
                            Es muy fácil llegar en transporte público o vehículo particular.
                        </p>
                        <p className="reference-text">
                            Si tienes dudas sobre cómo llegar, no dudes en llamarnos y con gusto te orientamos.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Location;