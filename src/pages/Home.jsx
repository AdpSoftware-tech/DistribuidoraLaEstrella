import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Phone, MapPin, Clock, Award } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const Home = () => {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <div className="hero-badge">
                        <Star className="star-icon" fill="currentColor" />
                        <span>4.6 ⭐ • 19 reseñas en Google</span>
                    </div>
                    <h1 className="hero-title">
                        Distribuidora La Estrella
                    </h1>
                    <p className="hero-subtitle">
                        Las mejores golosinas, dulces y snacks para tus fiestas y negocio en Alajuela, Costa Rica
                    </p>
                    <div className="hero-buttons">
                        <Button size="lg" className="cta-primary">
                            <Phone className="btn-icon" />
                            Llamar Ahora
                        </Button>
                        <Button size="lg" variant="outline" className="cta-secondary">
                            <MapPin className="btn-icon" />
                            Cómo Llegar
                        </Button>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <h2 className="section-title">¿Por Qué Elegirnos?</h2>
                    <div className="features-grid">
                        <Card className="feature-card">
                            <CardContent className="feature-content">
                                <Award className="feature-icon" />
                                <h3>Calidad Garantizada</h3>
                                <p>Productos frescos y de las mejores marcas del mercado</p>
                            </CardContent>
                        </Card>
                        <Card className="feature-card">
                            <CardContent className="feature-content">
                                <Star className="feature-icon" fill="currentColor" />
                                <h3>Excelente Reputación</h3>
                                <p>4.6 estrellas en Google con clientes satisfechos</p>
                            </CardContent>
                        </Card>
                        <Card className="feature-card">
                            <CardContent className="feature-content">
                                <Clock className="feature-icon" />
                                <h3>Horario Conveniente</h3>
                                <p>Abierto todos los días hasta las 7:00 PM</p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Quick Products Preview */}
            <section className="products-preview">
                <div className="container">
                    <h2 className="section-title">Nuestros Productos Destacados</h2>
                    <p className="section-subtitle">Bolsitas, dulces, chocolates y mucho más</p>
                    <div className="products-grid">
                        {/* Product previews will show images */}
                        <div className="product-preview-card">
                            <div className="product-image-placeholder">
                                <span>Bolsitas para Fiestas</span>
                            </div>
                        </div>
                        <div className="product-preview-card">
                            <div className="product-image-placeholder">
                                <span>Mentas & Chicles</span>
                            </div>
                        </div>
                        <div className="product-preview-card">
                            <div className="product-image-placeholder">
                                <span>Snacks & Platanitos</span>
                            </div>
                        </div>
                    </div>
                    <div className="text-center">
                        <Link to="/productos">
                            <Button size="lg" className="view-all-btn">
                                Ver Todos los Productos
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>¿Listo para Surtir tu Tienda o Fiesta?</h2>
                        <p>Visítanos o contáctanos para conocer nuestras promociones especiales</p>
                        <div className="cta-buttons">
                            <Link to="/contacto">
                                <Button size="lg" className="cta-contact">
                                    Contáctanos
                                </Button>
                            </Link>
                            <Link to="/ubicacion">
                                <Button size="lg" variant="outline" className="cta-location">
                                    <MapPin className="btn-icon" />
                                    Ver Ubicación
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;