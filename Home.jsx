import React, { useEffect } from "react";
import { Link } from "react-router-dom";

function Home() {
  useEffect(() => {
    // Animation au chargement
    const elements = document.querySelectorAll('.fade-in');
    elements.forEach((el, index) => {
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, index * 200);
    });
  }, []);

  const heroStyle = {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    minHeight: '500px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
    padding: '60px 20px',
  };

  const floatingStyle = {
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: 0,
    left: 0,
    overflow: 'hidden',
    zIndex: 0,
  };

  const circleStyle = {
    position: 'absolute',
    borderRadius: '50%',
    background: 'rgba(255, 255, 255, 0.1)',
    animation: 'float 6s ease-in-out infinite',
  };

  return (
    <div style={{ width: '100%' }}>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .fade-in {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s ease-out;
        }
        .feature-card {
          transition: all 0.3s ease;
        }
        .feature-card:hover {
          transform: translateY(-10px);
          boxShadow: '0 10px 25px rgba(0,0,0,0.15)';
        }
      `}</style>

      {/* Hero Section */}
      <section style={heroStyle}>
        <div style={floatingStyle}>
          <div style={{...circleStyle, width: '200px', height: '200px', top: '10%', left: '10%', animationDelay: '0s'}}></div>
          <div style={{...circleStyle, width: '150px', height: '150px', top: '60%', right: '15%', animationDelay: '2s'}}></div>
          <div style={{...circleStyle, width: '100px', height: '100px', bottom: '20%', left: '20%', animationDelay: '4s'}}></div>
        </div>
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px' }}>
          <h1 
            className="fade-in"
            style={{
              fontSize: 'clamp(32px, 5vw, 56px)',
              fontWeight: 'bold',
              marginBottom: '20px',
              textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
            }}
          >
            🛒 Bienvenue sur notre E-commerce
          </h1>
          <p 
            className="fade-in"
            style={{
              fontSize: 'clamp(18px, 2.5vw, 24px)',
              marginBottom: '30px',
              opacity: 0.95,
            }}
          >
            Découvrez une collection exceptionnelle de produits de qualité
          </p>
          <Link
            to="/produits"
            className="fade-in"
            style={{
              display: 'inline-block',
              backgroundColor: '#fff',
              color: '#667eea',
              padding: '18px 40px',
              borderRadius: '50px',
              textDecoration: 'none',
              fontSize: '20px',
              fontWeight: 'bold',
              boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
              transition: 'all 0.3s ease',
              animation: 'pulse 2s ease-in-out infinite',
            }}
            onMouseOver={(e) => {
              e.target.style.transform = 'scale(1.1)';
              e.target.style.boxShadow = '0 12px 30px rgba(0,0,0,0.3)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'scale(1)';
              e.target.style.boxShadow = '0 8px 20px rgba(0,0,0,0.2)';
            }}
          >
            Découvrir nos produits →
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '80px 20px', backgroundColor: '#f8f9fa' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 
            style={{
              textAlign: 'center',
              fontSize: 'clamp(28px, 4vw, 40px)',
              color: '#2c3e50',
              marginBottom: '60px',
              fontWeight: 'bold',
            }}
          >
            Pourquoi nous choisir ?
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '30px',
            }}
          >
            {[
              {
                icon: '🚚',
                title: 'Livraison Rapide',
                description: 'Livraison gratuite en 24-48h partout en France',
              },
              {
                icon: '💳',
                title: 'Paiement Sécurisé',
                description: 'Transactions 100% sécurisées et protégées',
              },
              {
                icon: '✅',
                title: 'Garantie Qualité',
                description: 'Tous nos produits sont garantis et testés',
              },
              {
                icon: '🎁',
                title: 'Offres Spéciales',
                description: 'Promotions exclusives et réductions régulières',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="feature-card fade-in"
                style={{
                  backgroundColor: 'white',
                  padding: '40px 30px',
                  borderRadius: '15px',
                  textAlign: 'center',
                  boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
                  border: '1px solid #e0e0e0',
                }}
              >
                <div
                  style={{
                    fontSize: '60px',
                    marginBottom: '20px',
                    animation: 'pulse 2s ease-in-out infinite',
                    animationDelay: `${index * 0.2}s`,
                  }}
                >
                  {feature.icon}
                </div>
                <h3
                  style={{
                    fontSize: '24px',
                    color: '#2c3e50',
                    marginBottom: '15px',
                    fontWeight: 'bold',
                  }}
                >
                  {feature.title}
                </h3>
                <p
                  style={{
                    color: '#7f8c8d',
                    fontSize: '16px',
                    lineHeight: '1.6',
                  }}
                >
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Preview Section */}
      <section style={{ padding: '80px 20px', backgroundColor: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2
            style={{
              textAlign: 'center',
              fontSize: 'clamp(28px, 4vw, 40px)',
              color: '#2c3e50',
              marginBottom: '20px',
              fontWeight: 'bold',
            }}
          >
            Nos Produits Populaires
          </h2>
          <p
            style={{
              textAlign: 'center',
              color: '#7f8c8d',
              fontSize: '18px',
              marginBottom: '50px',
            }}
          >
            Découvrez notre sélection de produits les plus appréciés
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '30px',
              marginBottom: '40px',
            }}
          >
            {[
              { icon: '💻', name: 'Ordinateurs', price: 'À partir de 599€' },
              { icon: '📱', name: 'Smartphones', price: 'À partir de 299€' },
              { icon: '🎧', name: 'Audio', price: 'À partir de 49€' },
              { icon: '⌚', name: 'Montres', price: 'À partir de 99€' },
            ].map((product, index) => (
              <div
                key={index}
                className="fade-in feature-card"
                style={{
                  backgroundColor: '#f8f9fa',
                  padding: '30px',
                  borderRadius: '15px',
                  textAlign: 'center',
                  border: '2px solid transparent',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = '#667eea';
                  e.currentTarget.style.transform = 'translateY(-5px)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = 'transparent';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ fontSize: '80px', marginBottom: '20px' }}>
                  {product.icon}
                </div>
                <h3
                  style={{
                    fontSize: '22px',
                    color: '#2c3e50',
                    marginBottom: '10px',
                    fontWeight: 'bold',
                  }}
                >
                  {product.name}
                </h3>
                <p
                  style={{
                    color: '#667eea',
                    fontSize: '18px',
                    fontWeight: 'bold',
                  }}
                >
                  {product.price}
                </p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center' }}>
            <Link
              to="/produits"
              style={{
                display: 'inline-block',
                backgroundColor: '#667eea',
                color: 'white',
                padding: '15px 35px',
                borderRadius: '50px',
                textDecoration: 'none',
                fontSize: '18px',
                fontWeight: 'bold',
                boxShadow: '0 5px 15px rgba(102, 126, 234, 0.4)',
                transition: 'all 0.3s ease',
              }}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = '#5568d3';
                e.target.style.transform = 'scale(1.05)';
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = '#667eea';
                e.target.style.transform = 'scale(1)';
              }}
            >
              Voir tous les produits →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        style={{
          background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          padding: '60px 20px',
          textAlign: 'center',
          color: 'white',
        }}
      >
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2
            className="fade-in"
            style={{
              fontSize: 'clamp(28px, 4vw, 36px)',
              marginBottom: '20px',
              fontWeight: 'bold',
            }}
          >
            Prêt à commencer vos achats ?
          </h2>
          <p
            className="fade-in"
            style={{
              fontSize: '18px',
              marginBottom: '30px',
              opacity: 0.95,
            }}
          >
            Rejoignez des milliers de clients satisfaits
          </p>
          <Link
            to="/produits"
            className="fade-in"
            style={{
              display: 'inline-block',
              backgroundColor: 'white',
              color: '#f5576c',
              padding: '15px 35px',
              borderRadius: '50px',
              textDecoration: 'none',
              fontSize: '18px',
              fontWeight: 'bold',
              boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
              transition: 'all 0.3s ease',
            }}
            onMouseOver={(e) => {
              e.target.style.transform = 'scale(1.1)';
              e.target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.3)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'scale(1)';
              e.target.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
            }}
          >
            Commencer maintenant →
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
