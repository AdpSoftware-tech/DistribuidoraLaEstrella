import React from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

const Products = () => {
    const productImages = [
        {
            id: 1,
            name: 'Bolsitas Premium',
            description: 'Incluye: Palitos de queso, Pops, Marshmallows, Botonetas, Nucita, Gomitas, Bombones y más',
            price: '₡1000',
            category: 'Bolsitas',
            image: 'https://images.unsplash.com/photo-1514517521153-1be72277b32f?w=400&h=400&fit=crop'
        },
        {
            id: 2,
            name: 'Bolsitas Especiales',
            description: 'Incluye: Palitos de queso, Palomitas, Botonetas, Nucita, Gomitas, Barrilito, Chocolate',
            price: '₡750',
            category: 'Bolsitas',
            image: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=400&h=400&fit=crop'
        },
        {
            id: 3,
            name: 'Bolsitas Infantiles',
            description: 'Incluye: Palomitas, Botonetas, Gelatina, Botonetas, Nucita, Paleta',
            price: '₡500',
            category: 'Bolsitas',
            image: 'https://images.unsplash.com/photo-1563910444561-7117f9d47c97?w=400&h=400&fit=crop'
        },
        {
            id: 4,
            name: 'Bolsitas para Fiestas',
            description: 'Las mejores bolsitas para tus fiestas. Variedad de productos a excelentes precios',
            price: 'Desde ₡500',
            category: 'Bolsitas',
            image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&h=400&fit=crop'
        },
        {
            id: 5,
            name: 'Promoción Bolitas de Queso',
            description: 'Llévate 39 paquetes de bolitas de queso o quesitos pop',
            price: '₡3,000',
            category: 'Promociones',
            image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&h=400&fit=crop'
        },
        {
            id: 6,
            name: 'Mentas Chao',
            description: '¡Descubrí la variedad de sabores y probálos todos!',
            price: 'Consultar',
            category: 'Dulces',
            image: 'https://images.unsplash.com/photo-1582058091505-dad2ebd01aab?w=400&h=400&fit=crop'
        },
        {
            id: 7,
            name: 'Platanitos',
            description: '¡Atrévete a probar todos sus sabores! 10 Pequeños o 10 Grandes',
            price: '₡2,000 - ₡5,000',
            category: 'Snacks',
            image: 'https://images.unsplash.com/photo-1600952841320-db92ec4047ca?w=400&h=400&fit=crop'
        },
        {
            id: 8,
            name: 'Promoción Onion Rings',
            description: 'Llévate 12 paquetes de Anillos de Cebolla',
            price: '₡1,000',
            category: 'Promociones',
            image: 'https://images.unsplash.com/photo-1621939511555-38641d6e4d5e?w=400&h=400&fit=crop'
        },
        {
            id: 9,
            name: 'Variedad de Snacks',
            description: 'Gran variedad de snacks y golosinas para toda la familia',
            price: 'Ofertas Especiales',
            category: 'Promociones',
            image: 'https://images.unsplash.com/photo-1514517521153-1be72277b32f?w=400&h=400&fit=crop'
        }
    ];

    const categories = ['Todos', 'Bolsitas', 'Dulces', 'Snacks', 'Promociones'];
    const [selectedCategory, setSelectedCategory] = React.useState('Todos');

    const filteredProducts = selectedCategory === 'Todos'
        ? productImages
        : productImages.filter(p => p.category === selectedCategory);

    return (
        <div className="products-page">
            <section className="products-hero">
                <div className="container">
                    <h1 className="page-title">Nuestros Productos</h1>
                    <p className="page-subtitle">
                        Descubre nuestra amplia variedad de golosinas, dulces y snacks
                    </p>
                </div>
            </section>

            <section className="products-content">
                <div className="container">
                    {/* Category Filter */}
                    <div className="category-filter">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                                onClick={() => setSelectedCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Products Grid */}
                    <div className="products-grid-main">
                        {filteredProducts.map(product => (
                            <Card key={product.id} className="product-card">
                                <div className="product-image-wrapper">
                                    <img src={product.image} alt={product.name} className="product-image" />
                                    <Badge className="product-badge">{product.category}</Badge>
                                </div>
                                <CardContent className="product-info">
                                    <h3 className="product-name">{product.name}</h3>
                                    <p className="product-description">{product.description}</p>
                                    <div className="product-footer">
                                        <span className="product-price">{product.price}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    <div className="products-cta">
                        <p className="cta-text">
                            ¿No encuentras lo que buscas? <strong>¡Visítanos en nuestra tienda!</strong>
                        </p>
                        <p className="cta-subtext">
                            Tenemos muchos más productos disponibles en nuestro local
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Products;