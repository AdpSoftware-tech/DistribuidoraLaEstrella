import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => {
    const handleWhatsAppClick = () => {
        window.open('https://wa.me/50686433666?text=Hola, me gustaría obtener más información', '_blank');
    };

    return (
        <button
            className="whatsapp-float-btn"
            onClick={handleWhatsAppClick}
            aria-label="Contactar por WhatsApp"
        >
            <MessageCircle className="whatsapp-icon" />
        </button>
    );
};

export default WhatsAppButton;