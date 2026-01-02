'use client'

export default function Home() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      gap: '2rem',
      padding: '1rem',
      backgroundColor: '#FAF8F5'
    }}>
      <div style={{
        position: 'relative',
        width: '6rem',
        height: '6rem'
      }}>
        <img
          src="/logo.svg"
          alt="Z.ai Logo"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain'
          }}
        />
      </div>
      <div style={{
        textAlign: 'center',
        maxWidth: '600px'
      }}>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '2rem',
          color: '#1A1A1A',
          marginBottom: '1rem'
        }}>
          Bienvenue sur YUANUAME
        </h1>
        <p style={{
          color: '#5A5A5A',
          lineHeight: 1.6,
          marginBottom: '1.5rem'
        }}>
          L'application principale est maintenant disponible via le fichier <code style={{ background: '#E8E8E8', padding: '2px 6px', borderRadius: '4px' }}>index.html</code>.
        </p>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          alignItems: 'center'
        }}>
          <a
            href="/index.html"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '16px 40px',
              backgroundColor: '#8C7355',
              color: '#FFFFFF',
              textDecoration: 'none',
              borderRadius: '2px',
              fontWeight: '500',
              letterSpacing: '1px',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}
            >
            <i className="fas fa-shopping-bag" style={{ marginRight: '8px' }}></i>
            Accéder au site principal
          </a>
        </div>
      </div>
    </div>
  )
}
