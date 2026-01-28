import React from 'react';
import { Award, Users, TrendingUp, Heart } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';

const About = () => {
    return (
        <div className="about-page">
            <section className="about-hero">
                <div className="container">
                    <h1 className="page-title">Sobre Nosotros</h1>
                    <p className="page-subtitle">
                        Tu distribuidora de confianza en Alajuela, Costa Rica
                    </p>
                </div>
            </section>

            <section className="about-content">
                <div className="container">
                    <div className="about-story">
                        <h2 className="content-title">Nuestra Historia</h2>
                        <p className="content-text">
                            <strong>Distribuidora La Estrella</strong> es un negocio familiar establecido en el corazón de Alajuela, Costa Rica.
                            Nos especializamos en la distribución de golosinas, dulces, snacks y productos para fiestas de las mejores marcas del mercado.
                        </p>
                        <p className="content-text">
                            Con años de experiencia sirviendo a nuestra comunidad, nos hemos ganado la confianza de cientos de clientes,
                            desde pequeños negocios hasta familias que buscan los mejores productos para sus celebraciones.
                        </p>
                        <p className="content-text">
                            Nuestra ubicación estratégica frente a las paradas de FECOSA nos permite servir a toda la zona de Alajuela
                            con facilidad y conveniencia. Estamos comprometidos con ofrecer productos de calidad a precios justos.
                        </p>
                    </div>

                    <div className="values-section">
                        <h2 className="content-title">Nuestros Valores</h2>
                        <div className="values-grid">
                            <Card className="value-card">
                                <CardContent className="value-content">
                                    <Award className="value-icon" />
                                    <h3>Calidad</h3>
                                    <p>Trabajamos solo con las mejores marcas y productos frescos</p>
                                </CardContent>
                            </Card>
                            <Card className="value-card">
                                <CardContent className="value-content">
                                    <Heart className="value-icon" />
                                    <h3>Servicio al Cliente</h3>
                                    <p>Tu satisfacción es nuestra prioridad número uno</p>
                                </CardContent>
                            </Card>
                            <Card className="value-card">
                                <CardContent className="value-content">
                                    <Users className="value-icon" />
                                    <h3>Comunidad</h3>
                                    <p>Somos parte de la familia alajuelense</p>
                                </CardContent>
                            </Card>
                            <Card className="value-card">
                                <CardContent className="value-content">
                                    <TrendingUp className="value-icon" />
                                    <h3>Precios Justos</h3>
                                    <p>Ofertas y promociones para todos</p>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    <div className="reputation-section">
                        <h2 className="content-title">Nuestra Reputación</h2>
                        <div className="reputation-stats">
                            <div className="stat-item">
                                <div className="stat-value">4.6 ⭐</div>
                                <div className="stat-label">Calificación en Google</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-value">19+</div>
                                <div className="stat-label">Reseñas Positivas</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-value">100+</div>
                                <div className="stat-label">Productos Disponibles</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;