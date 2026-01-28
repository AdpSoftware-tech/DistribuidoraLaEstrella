import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Avatar, AvatarFallback } from '../components/ui/avatar';

const Reviews = () => {
    const reviews = [
        {
            id: 1,
            name: 'María Gómez',
            initials: 'MG',
            rating: 5,
            date: 'Hace 2 meses',
            text: 'Excelente servicio y gran variedad de productos. Siempre encuentro lo que necesito para mi negocio. Los precios son muy buenos y la atención es de primera.'
        },
        {
            id: 2,
            name: 'Carlos Ramírez',
            initials: 'CR',
            rating: 5,
            date: 'Hace 1 mes',
            text: 'Muy buena distribuidora, tienen de todo y a buen precio. La ubicación es conveniente y el horario me permite pasar después del trabajo.'
        },
        {
            id: 3,
            name: 'Ana Martínez',
            initials: 'AM',
            rating: 5,
            date: 'Hace 3 semanas',
            text: 'Las mejores bolsitas para fiestas infantiles. Mis hijos quedaron encantados y los precios son increíbles. Definitivamente volveré.'
        },
        {
            id: 4,
            name: 'Roberto Sánchez',
            initials: 'RS',
            rating: 4,
            date: 'Hace 1 semana',
            text: 'Buen surtido de productos. Lo recomiendo para compras al por mayor. El personal es amable y siempre dispuesto a ayudar.'
        },
        {
            id: 5,
            name: 'Laura Fernández',
            initials: 'LF',
            rating: 5,
            date: 'Hace 2 semanas',
            text: 'Me encanta esta distribuidora! Tienen productos que no encuentro en otros lugares. Perfecta para surtir mi pulpería.'
        },
        {
            id: 6,
            name: 'José Luis Vargas',
            initials: 'JV',
            rating: 5,
            date: 'Hace 1 mes',
            text: 'Muy recomendado. Precios justos, buena calidad y excelente ubicación. Siempre tienen promociones interesantes.'
        }
    ];

    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, index) => (
            <Star
                key={index}
                className={index < rating ? 'star-filled' : 'star-empty'}
                fill={index < rating ? 'currentColor' : 'none'}
            />
        ));
    };

    return (
        <div className="reviews-page">
            <section className="reviews-hero">
                <div className="container">
                    <h1 className="page-title">Reseñas de Clientes</h1>
                    <p className="page-subtitle">
                        Lo que dicen nuestros clientes sobre nosotros
                    </p>
                    <div className="rating-summary">
                        <div className="rating-score">
                            <span className="score-number">4.6</span>
                            <div className="score-stars">
                                {renderStars(5)}
                            </div>
                            <span className="score-text">Basado en 19 reseñas de Google</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="reviews-content">
                <div className="container">
                    <div className="reviews-grid">
                        {reviews.map(review => (
                            <Card key={review.id} className="review-card">
                                <CardContent className="review-content">
                                    <Quote className="quote-icon" />
                                    <div className="review-header">
                                        <Avatar className="review-avatar">
                                            <AvatarFallback>{review.initials}</AvatarFallback>
                                        </Avatar>
                                        <div className="review-meta">
                                            <h3 className="reviewer-name">{review.name}</h3>
                                            <span className="review-date">{review.date}</span>
                                        </div>
                                    </div>
                                    <div className="review-rating">
                                        {renderStars(review.rating)}
                                    </div>
                                    <p className="review-text">{review.text}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    <div className="review-cta">
                        <h2 className="cta-title">¿Ya nos visitaste?</h2>
                        <p className="cta-text">
                            Nos encantaría conocer tu opinión. Déjanos una reseña en Google.
                        </p>
                        <a
                            href="https://g.page/r/YOUR_GOOGLE_PLACE_ID/review"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="google-review-link"
                        >
                            Dejar Reseña en Google
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Reviews;