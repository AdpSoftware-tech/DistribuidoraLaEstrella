import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { useToast } from '../hooks/use-toast';

const Contact = () => {
    const { toast } = useToast();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Create WhatsApp message with form data
        const whatsappMessage = `Hola! Mi nombre es ${formData.name}.%0A%0A${formData.message}%0A%0ACorreo: ${formData.email}${formData.phone ? `%0ATeléfono: ${formData.phone}` : ''}`;
        const whatsappUrl = `https://wa.me/50686433666?text=${whatsappMessage}`;

        // Open WhatsApp with pre-filled message
        window.open(whatsappUrl, '_blank');

        toast({
            title: '¡Redirigiendo a WhatsApp!',
            description: 'Se abrirá WhatsApp con tu mensaje prellenado.',
        });
    };

    const handleWhatsApp = () => {
        window.open('https://wa.me/50686433666?text=Hola, me gustaría obtener más información', '_blank');
    };

    return (
        <div className="contact-page">
            <section className="contact-hero">
                <div className="container">
                    <h1 className="page-title">Contáctanos</h1>
                    <p className="page-subtitle">
                        Estamos aquí para ayudarte. Escríbenos o llámanos
                    </p>
                </div>
            </section>

            <section className="contact-content">
                <div className="container">
                    <div className="contact-grid">
                        {/* Contact Info */}
                        <div className="contact-info-section">
                            <h2 className="section-heading">Información de Contacto</h2>
                            <p className="section-text">
                                ¿Tienes alguna pregunta? No dudes en contactarnos por cualquiera de estos medios.
                            </p>

                            <div className="contact-cards">
                                <Card className="contact-info-card">
                                    <CardContent className="contact-card-content">
                                        <Phone className="contact-card-icon" />
                                        <div>
                                            <h3>Teléfono</h3>
                                            <a href="tel:+50621019685" className="contact-link">
                                                +506 2101 9685
                                            </a>
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card className="contact-info-card">
                                    <CardContent className="contact-card-content">
                                        <MessageCircle className="contact-card-icon" />
                                        <div>
                                            <h3>WhatsApp</h3>
                                            <a href="https://wa.me/50686433666" className="contact-link" target="_blank" rel="noopener noreferrer">
                                                +506 8643 3666
                                            </a>
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card className="contact-info-card">
                                    <CardContent className="contact-card-content">
                                        <MapPin className="contact-card-icon" />
                                        <div>
                                            <h3>Dirección</h3>
                                            <p>Costado sur, frente a las paradas FECOSA, Alajuela</p>
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card className="contact-info-card">
                                    <CardContent className="contact-card-content">
                                        <Mail className="contact-card-icon" />
                                        <div>
                                            <h3>Sitio Web</h3>
                                            <a href="https://negocio.site" className="contact-link" target="_blank" rel="noopener noreferrer">
                                                negocio.site
                                            </a>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>

                            <Button
                                size="lg"
                                className="whatsapp-cta"
                                onClick={handleWhatsApp}
                            >
                                <MessageCircle className="btn-icon" />
                                Chatea por WhatsApp
                            </Button>
                        </div>

                        {/* Contact Form */}
                        <div className="contact-form-section">
                            <Card className="contact-form-card">
                                <CardContent className="form-card-content">
                                    <h2 className="form-title">Envíanos un Mensaje</h2>
                                    <form onSubmit={handleSubmit} className="contact-form">
                                        <div className="form-group">
                                            <label htmlFor="name" className="form-label">Nombre Completo</label>
                                            <Input
                                                id="name"
                                                name="name"
                                                type="text"
                                                placeholder="Tu nombre"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                className="form-input"
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="email" className="form-label">Correo Electrónico</label>
                                            <Input
                                                id="email"
                                                name="email"
                                                type="email"
                                                placeholder="tu@correo.com"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className="form-input"
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="phone" className="form-label">Teléfono (Opcional)</label>
                                            <Input
                                                id="phone"
                                                name="phone"
                                                type="tel"
                                                placeholder="+506 1234 5678"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className="form-input"
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="message" className="form-label">Mensaje</label>
                                            <Textarea
                                                id="message"
                                                name="message"
                                                placeholder="¿En qué podemos ayudarte?"
                                                value={formData.message}
                                                onChange={handleChange}
                                                required
                                                rows={5}
                                                className="form-textarea"
                                            />
                                        </div>

                                        <Button type="submit" size="lg" className="submit-btn">
                                            <Send className="btn-icon" />
                                            Enviar Mensaje
                                        </Button>
                                    </form>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;