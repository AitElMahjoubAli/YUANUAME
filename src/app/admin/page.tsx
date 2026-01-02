export default function AdminPage() {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#FAF8F5',
      fontFamily: 'sans-serif',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '40px'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '50px',
        borderRadius: '12px',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
        maxWidth: '500px',
        width: '100%',
        textAlign: 'center'
      }}>
        <h1 style={{
          fontSize: '2rem',
          color: '#1A1A1A',
          marginBottom: '20px'
        }}>
          Administration
        </h1>
        <p style={{ color: '#5A5A5A', marginBottom: '30px' }}>
          Interface de gestion complète
        </p>

        <div style={{
          display: 'grid',
          gap: '15px',
          marginBottom: '30px'
        }}>
          <div style={{
            padding: '20px',
            backgroundColor: '#FAFAFA',
            borderRadius: '8px',
            border: '1px solid #8C7355'
          }}>
            <h3 style={{
              fontSize: '1.1rem',
              color: '#1A1A1A',
              marginBottom: '10px'
            }}>
              Dashboard
            </h3>
            <p style={{ color: '#5A5A5A', fontSize: '0.9rem' }}>
              Statistiques et KPIs
            </p>
            <code style={{
              display: 'block',
              backgroundColor: '#F0F8F0',
              padding: '8px',
              borderRadius: '4px',
              fontSize: '0.8rem',
              marginTop: '10px',
              color: '#C62828'
            }}>
              GET /api/admin/stats
            </code>
          </div>

          <div style={{
            padding: '20px',
            backgroundColor: '#D4EDDA',
            borderRadius: '8px',
            border: '1px solid #2E7D32'
          }}>
            <h3 style={{
              fontSize: '1.1rem',
              color: '#1A1A1A',
              marginBottom: '10px'
            }}>
              Commandes
            </h3>
            <p style={{ color: '#155724', fontSize: '0.9rem' }}>
              Gestion complète
            </p>
            <code style={{
              display: 'block',
              backgroundColor: '#F0F8F0',
              padding: '8px',
              borderRadius: '4px',
              fontSize: '0.8rem',
              marginTop: '10px',
              color: '#C62828'
            }}>
              GET /api/admin/orders
            </code>
          </div>

          <div style={{
            padding: '20px',
            backgroundColor: '#CCE5FF',
            borderRadius: '8px',
            border: '1px solid #004085'
          }}>
            <h3 style={{
              fontSize: '1.1rem',
              color: '#1A1A1A',
              marginBottom: '10px'
            }}>
              Produits
            </h3>
            <p style={{ color: '#004085', fontSize: '0.9rem' }}>
              CRUD complet
            </p>
            <code style={{
              display: 'block',
              backgroundColor: '#F0F8F0',
              padding: '8px',
              borderRadius: '4px',
              fontSize: '0.8rem',
              marginTop: '10px',
              color: '#C62828'
            }}>
              GET /api/admin/products
            </code>
          </div>
        </div>

        <div style={{
          backgroundColor: '#FFF3CD',
          padding: '20px',
          borderRadius: '8px',
          marginBottom: '20px'
        }}>
          <p style={{ fontSize: '0.9rem', fontWeight: '500' }}>
            <strong>Email admin:</strong> admin@yuanuame.ma
          </p>
          <p style={{ fontSize: '0.9rem', fontWeight: '500' }}>
            <strong>Mot de passe:</strong> admin123
          </p>
        </div>

        <a href="/index.html" style={{
          display: 'block',
          color: '#8C7355',
          textDecoration: 'none',
          fontSize: '1rem',
          fontWeight: '500',
          paddingTop: '20px',
          borderTop: '1px solid #E0E0E0'
        }}>
          ← Retour au site principal
        </a>
      </div>
    </div>
  );
}
