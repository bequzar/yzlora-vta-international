<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>BEQUZAR Cosmic Portal</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      font-family: Arial, sans-serif;
    }

    body {
      background: black;
      color: white;
      overflow-x: hidden;
      min-height: 100vh;
      background-size: cover;
      background-position: center;
    }

    .stars {
      position: fixed;
      inset: 0;
      overflow: hidden;
      z-index: -1;
    }

    .star {
      position: absolute;
      width: 2px;
      height: 2px;
      background: white;
      border-radius: 50%;
      animation: pulse 4s infinite;
    }

    @keyframes pulse {
      0% { opacity: 0.2; }
      50% { opacity: 1; }
      100% { opacity: 0.2; }
    }

    nav {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 40px;
      backdrop-filter: blur(12px);
      background: rgba(255,255,255,0.05);
      border-bottom: 1px solid rgba(255,255,255,0.1);
    }

    .logo h1 {
      font-size: 32px;
      letter-spacing: 6px;
    }

    .logo p {
      color: rgba(255,255,255,0.5);
      font-size: 12px;
      letter-spacing: 3px;
    }

    .nav-buttons button {
      margin-left: 10px;
      padding: 12px 20px;
      border-radius: 16px;
      border: 1px solid rgba(255,255,255,0.1);
      background: rgba(255,255,255,0.08);
      color: white;
      cursor: pointer;
      transition: 0.3s;
    }

    .nav-buttons button:hover {
      background: rgba(255,255,255,0.18);
    }

    .hero {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      min-height: 80vh;
      padding: 20px;
    }

    .cube {
      width: 220px;
      height: 220px;
      position: relative;
      margin-bottom: 50px;
      animation: spin 16s linear infinite;
    }

    .cube div {
      position: absolute;
      inset: 0;
      border: 1px solid rgba(255,255,255,0.5);
    }

    .cube .inner1 {
      inset: 20px;
      transform: rotate(15deg);
      border-color: rgba(0,150,255,0.7);
    }

    .cube .inner2 {
      inset: 40px;
      transform: rotate(45deg);
      border-color: rgba(255,255,255,0.4);
    }

    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    .hero h2 {
      font-size: 72px;
      letter-spacing: 10px;
      margin-bottom: 20px;
    }

    .hero span {
      display: block;
      background: linear-gradient(to right, white, #4da6ff);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .hero p {
      max-width: 700px;
      color: rgba(255,255,255,0.65);
      margin-bottom: 30px;
      line-height: 1.7;
    }

    .hero-buttons button {
      padding: 16px 30px;
      margin: 10px;
      border-radius: 20px;
      border: none;
      cursor: pointer;
      font-weight: bold;
      transition: 0.3s;
    }

    .primary {
      background: white;
      color: black;
    }

    .secondary {
      background: rgba(255,255,255,0.08);
      border: 1px solid rgba(255,255,255,0.1);
      color: white;
    }

    .hero-buttons button:hover {
      transform: scale(1.05);
    }

    .planets {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 30px;
      padding: 40px;
    }

    .planet-card {
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 30px;
      padding: 30px;
      backdrop-filter: blur(10px);
      transition: 0.3s;
    }

    .planet-card:hover {
      transform: scale(1.05);
    }

    .planet {
      width: 90px;
      height: 90px;
      border-radius: 50%;
      background: radial-gradient(circle at top left, #4da6ff, #111);
      margin-bottom: 20px;
      position: relative;
    }

    .planet::before {
      content: "";
      position: absolute;
      width: 120px;
      height: 30px;
      border: 3px solid rgba(255,255,255,0.4);
      border-radius: 50%;
      top: 28px;
      left: -15px;
      transform: rotate(-15deg);
    }

    .planet-card h3 {
      margin-bottom: 12px;
      font-size: 28px;
    }

    .planet-card p {
      color: rgba(255,255,255,0.6);
      line-height: 1.6;
    }

    .planet-card button {
      margin-top: 20px;
      padding: 12px 18px;
      border-radius: 14px;
      background: rgba(255,255,255,0.1);
      color: white;
      border: 1px solid rgba(255,255,255,0.1);
      cursor: pointer;
    }

    footer {
      text-align: center;
      padding: 30px;
      border-top: 1px solid rgba(255,255,255,0.1);
      color: rgba(255,255,255,0.4);
      background: rgba(255,255,255,0.05);
    }
  </style>
</head>
<body>
  <div class="stars" id="stars"></div>

  <nav>
    <div class="logo">
      <h1>BEQUZAR</h1>
      <p>COSMIC GAMING PORTAL</p>
    </div>

    <div class="nav-buttons">
      <button onclick="window.location.href='https://youtube.com'">YouTube</button>
      <button onclick="window.location.href='https://google.com'">Google</button>
      <button onclick="window.location.href='https://duckduckgo.com'">DuckDuckGo</button>
    </div>
  </nav>

  <section class="hero">
    <div class="cube">
      <div></div>
      <div class="inner1"></div>
      <div class="inner2"></div>
    </div>

    <h2>
      ENTER THE
      <span>COSMOS</span>
    </h2>

    <p>
      Futuristic cosmic gaming portal with animated stars, planets,
      constellation vibes, and immersive sci-fi visuals.
    </p>

    <div class="hero-buttons">
      <button class="primary">Launch Portal</button>
      <button class="secondary">Explore</button>
    </div>
  </section>

  <section class="planets">
    <div class="planet-card">
      <div class="planet"></div>
      <h3>Nebula Arena</h3>
      <p>Explore futuristic galaxy systems and cosmic game hubs.</p>
      <button>Open Hub</button>
    </div>

    <div class="planet-card">
      <div class="planet"></div>
      <h3>Void Nexus</h3>
      <p>Advanced constellation visuals and immersive space effects.</p>
      <button>Open Hub</button>
    </div>

    <div class="planet-card">
      <div class="planet"></div>
      <h3>Orbit Station</h3>
      <p>Interactive cosmic dashboard with glowing sci-fi aesthetics.</p>
      <button>Open Hub</button>
    </div>
  </section>

  <footer>
    BEQUZAR • COSMIC GAMING NETWORK • 2026
  </footer>

  <script>
    const starsContainer = document.getElementById('stars');

    for (let i = 0; i < 120; i++) {
      const star = document.createElement('div');
      star.classList.add('star');

      star.style.top = Math.random() * 100 + '%';
      star.style.left = Math.random() * 100 + '%';
      star.style.width = Math.random() * 3 + 1 + 'px';
      star.style.height = star.style.width;
      star.style.animationDuration = Math.random() * 5 + 2 + 's';

      starsContainer.appendChild(star);
    }
  </script>
</body>
</html>
