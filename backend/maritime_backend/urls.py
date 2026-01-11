from django.contrib import admin
from django.urls import path, include
from django.http import HttpResponse

def home_view(request):
    html = """
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Maritime Analytics Platform | Vessel Tracking & Port Analytics</title>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }

            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background: linear-gradient(135deg, #0a4d68 0%, #088395 50%, #05bfdb 100%);
                min-height: 100vh;
                overflow-x: hidden;
                position: relative;
            }

            /* Animated waves */
            .waves {
                position: absolute;
                bottom: 0;
                left: 0;
                width: 100%;
                height: 200px;
                background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 320'%3E%3Cpath fill='%23ffffff' fill-opacity='0.2' d='M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z'%3E%3C/path%3E%3C/svg%3E") no-repeat bottom;
                background-size: cover;
                animation: wave 15s linear infinite;
            }

            @keyframes wave {
                0% { background-position-x: 0; }
                100% { background-position-x: 1440px; }
            }

            .container {
                max-width: 1200px;
                margin: 0 auto;
                padding: 40px 20px;
                position: relative;
                z-index: 1;
            }

            .header {
                text-align: center;
                color: white;
                margin-bottom: 60px;
                animation: fadeInDown 1s ease-out;
            }

            @keyframes fadeInDown {
                from {
                    opacity: 0;
                    transform: translateY(-30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }

            .logo {
                font-size: 4rem;
                margin-bottom: 20px;
                animation: float 3s ease-in-out infinite;
            }

            @keyframes float {
                0%, 100% { transform: translateY(0px); }
                50% { transform: translateY(-15px); }
            }

            .header h1 {
                font-size: 3rem;
                font-weight: 700;
                margin-bottom: 15px;
                text-shadow: 2px 2px 10px rgba(0,0,0,0.3);
            }

            .header p {
                font-size: 1.3rem;
                opacity: 0.95;
                margin-bottom: 10px;
            }

            .tagline {
                font-size: 1.1rem;
                opacity: 0.85;
                font-style: italic;
            }

            .features {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 30px;
                margin-bottom: 50px;
            }

            .feature-card {
                background: rgba(255, 255, 255, 0.95);
                border-radius: 15px;
                padding: 30px;
                text-align: center;
                box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                transition: all 0.3s ease;
                animation: fadeInUp 0.8s ease-out;
                animation-fill-mode: both;
            }

            .feature-card:nth-child(1) { animation-delay: 0.1s; }
            .feature-card:nth-child(2) { animation-delay: 0.2s; }
            .feature-card:nth-child(3) { animation-delay: 0.3s; }
            .feature-card:nth-child(4) { animation-delay: 0.4s; }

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

            .feature-card:hover {
                transform: translateY(-10px);
                box-shadow: 0 15px 40px rgba(0,0,0,0.3);
            }

            .feature-icon {
                font-size: 3rem;
                margin-bottom: 20px;
                color: #0a4d68;
            }

            .feature-card h3 {
                color: #0a4d68;
                font-size: 1.4rem;
                margin-bottom: 10px;
                font-weight: 600;
            }

            .feature-card p {
                color: #666;
                font-size: 0.95rem;
                line-height: 1.6;
            }

            .action-buttons {
                display: flex;
                justify-content: center;
                gap: 20px;
                flex-wrap: wrap;
                margin-top: 50px;
            }

            .btn {
                padding: 16px 35px;
                font-size: 1.1rem;
                font-weight: 600;
                border: none;
                border-radius: 12px;
                cursor: pointer;
                text-decoration: none;
                display: inline-flex;
                align-items: center;
                gap: 10px;
                transition: all 0.3s ease;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            }

            .btn-primary {
                background: white;
                color: #0a4d68;
            }

            .btn-primary:hover {
                background: #f0f0f0;
                transform: translateY(-3px);
                box-shadow: 0 8px 20px rgba(0,0,0,0.3);
            }

            .btn-secondary {
                background: rgba(255,255,255,0.2);
                color: white;
                border: 2px solid white;
            }

            .btn-secondary:hover {
                background: rgba(255,255,255,0.3);
                transform: translateY(-3px);
            }

            .btn-admin {
                background: rgba(255,255,255,0.15);
                color: white;
                border: 2px solid rgba(255,255,255,0.5);
            }

            .btn-admin:hover {
                background: rgba(255,255,255,0.25);
                transform: translateY(-3px);
            }

            .stats {
                background: rgba(255,255,255,0.1);
                backdrop-filter: blur(10px);
                border-radius: 20px;
                padding: 40px;
                margin-top: 60px;
                text-align: center;
                color: white;
            }

            .stats h2 {
                font-size: 2rem;
                margin-bottom: 30px;
            }

            .stats-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 30px;
            }

            .stat-item {
                padding: 20px;
            }

            .stat-number {
                font-size: 2.5rem;
                font-weight: 700;
                margin-bottom: 10px;
            }

            .stat-label {
                font-size: 1rem;
                opacity: 0.9;
            }

            @media (max-width: 768px) {
                .header h1 {
                    font-size: 2rem;
                }
                .logo {
                    font-size: 3rem;
                }
                .features {
                    grid-template-columns: 1fr;
                }
            }
        </style>
    </head>
    <body>
        <div class="waves"></div>
        <div class="container">
            <div class="header">
                <div class="logo">🚢</div>
                <h1>Maritime Analytics Platform</h1>
                <p>Vessel Tracking, Port Analytics & Safety Visualization</p>
                <p class="tagline">Real-time insights for shipping companies, port authorities, and maritime insurers</p>
            </div>

            <div class="features">
                <div class="feature-card">
                    <div class="feature-icon">📍</div>
                    <h3>Live Vessel Tracking</h3>
                    <p>Track vessels in real-time with interactive maps and detailed metadata</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">⚓</div>
                    <h3>Port Analytics</h3>
                    <p>Monitor port congestion, analyze traffic patterns and optimize operations</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">🛡️</div>
                    <h3>Safety Overlays</h3>
                    <p>Visualize piracy zones, accidents, storms and ocean weather conditions</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">📊</div>
                    <h3>Historical Replay</h3>
                    <p>Review past voyages, compliance tracking and audit trails</p>
                </div>
            </div>

            <div class="action-buttons">
                <a href="/accounts/login/" class="btn btn-primary">
                    <i class="fas fa-sign-in-alt"></i> Login / Register
                </a>
                <a href="/admin/" class="btn btn-admin">
                    <i class="fas fa-cog"></i> Admin Panel
                </a>
                <a href="/api/accounts/test/" class="btn btn-secondary">
                    <i class="fas fa-code"></i> API Test
                </a>
            </div>

            <div class="stats">
                <h2>Platform Capabilities</h2>
                <div class="stats-grid">
                    <div class="stat-item">
                        <div class="stat-number">24/7</div>
                        <div class="stat-label">Real-time Tracking</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">Global</div>
                        <div class="stat-label">Port Coverage</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">Multi-Role</div>
                        <div class="stat-label">Access Control</div>
                    </div>
                </div>
            </div>
        </div>
    </body>
    </html>
    """
    return HttpResponse(html)

urlpatterns = [
    path("", home_view, name="home"),
    path("admin/", admin.site.urls),
    path("accounts/", include("accounts.urls")),
    path("api/accounts/", include("accounts.api_urls")),
]
