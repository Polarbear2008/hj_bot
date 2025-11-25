/**
 * Next.js Home Page
 * Simple landing page for the bot
 */

export default function Home() {
    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            fontFamily: 'system-ui, -apple-system, sans-serif',
            padding: '20px'
        }}>
            <div style={{
                textAlign: 'center',
                maxWidth: '600px',
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: '20px',
                padding: '40px',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
            }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '20px' }}>
                    🤖 HJ Family Agency Bot
                </h1>
                <p style={{ fontSize: '1.2rem', marginBottom: '30px', opacity: 0.9 }}>
                    Your digital agency assistant on Telegram
                </p>
                <div style={{
                    background: 'rgba(255, 255, 255, 0.2)',
                    borderRadius: '10px',
                    padding: '20px',
                    marginBottom: '30px'
                }}>
                    <p style={{ margin: '10px 0' }}>✅ Book Services</p>
                    <p style={{ margin: '10px 0' }}>✅ Contact Support</p>
                    <p style={{ margin: '10px 0' }}>✅ Get Information</p>
                    <p style={{ margin: '10px 0' }}>✅ Admin Dashboard</p>
                </div>
                <a
                    href="https://hj-family.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        display: 'inline-block',
                        background: 'white',
                        color: '#667eea',
                        padding: '15px 40px',
                        borderRadius: '50px',
                        textDecoration: 'none',
                        fontWeight: 'bold',
                        fontSize: '1.1rem',
                        transition: 'transform 0.2s',
                        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
                    }}
                    onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                >
                    Open Bot on Telegram
                </a>
                <p style={{ marginTop: '30px', opacity: 0.7, fontSize: '0.9rem' }}>
                    Webhook endpoint: /api/webhook
                </p>
            </div>
        </div>
    );
}
