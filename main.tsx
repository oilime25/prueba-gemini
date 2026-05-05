@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --color-cyan-400: #22d3ee;
}

:root {
  --bg-color: #0f172a;
}

body {
  background-color: var(--bg-color);
  color: #ffffff;
  overflow-x: hidden;
  font-family: var(--font-sans);
}

.mesh-bg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  background: 
    radial-gradient(circle at 20% 30%, #1e1b4b 0%, transparent 50%),
    radial-gradient(circle at 80% 70%, #312e81 0%, transparent 50%),
    radial-gradient(circle at 50% 50%, #0f172a 0%, transparent 100%);
}

.glass-panel {
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
}

.active-glass {
  border: 2px solid #22d3ee;
  box-shadow: 0 0 15px rgba(34, 211, 238, 0.4);
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.2);
}
