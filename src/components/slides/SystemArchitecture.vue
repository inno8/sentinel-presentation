<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'

const title = ref(null)
const diagram = ref(null)
const nodes = ref(null)

onMounted(() => {
  // Title animation
  gsap.fromTo(title.value, 
    { opacity: 0, y: 30 }, 
    { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
  )
  
  // Nodes appear one by one
  gsap.fromTo('.node',
    { opacity: 0, scale: 0.5 },
    { opacity: 1, scale: 1, duration: 0.5, stagger: 0.15, ease: 'back.out(1.7)', delay: 0.3 }
  )
  
  // Connection lines animate
  gsap.fromTo('.connection-line',
    { strokeDashoffset: 200 },
    { strokeDashoffset: 0, duration: 1.5, stagger: 0.2, ease: 'power2.out', delay: 0.8 }
  )
  
  // Data packets start flowing
  setTimeout(() => {
    gsap.to('.data-packet', {
      motionPath: {
        path: '.flow-path',
        align: '.flow-path',
        autoRotate: true,
      },
      duration: 3,
      repeat: -1,
      ease: 'none',
      stagger: 0.5
    })
  }, 2000)
})
</script>

<template>
  <div class="slide architecture-slide">
    <div ref="title" class="title-section">
      <span class="tag">ARCHITECTURE</span>
      <h2>Comment tout est <span class="highlight">connecté</span></h2>
    </div>
    
    <div ref="diagram" class="architecture-diagram">
      <!-- SVG for connections -->
      <svg class="connections-svg" viewBox="0 0 1200 600">
        <defs>
          <linearGradient id="gradient-blue-green" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#3B82F6" />
            <stop offset="100%" stop-color="#10B981" />
          </linearGradient>
          <linearGradient id="gradient-pink" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#EC4899" />
            <stop offset="100%" stop-color="#10B981" />
          </linearGradient>
          <linearGradient id="gradient-green-blue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#10B981" />
            <stop offset="100%" stop-color="#3B82F6" />
          </linearGradient>
          <linearGradient id="gradient-green-orange" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#10B981" />
            <stop offset="100%" stop-color="#F59E0B" />
          </linearGradient>
        </defs>
        
        <!-- Connection lines with animation -->
        <!-- Mother to Server -->
        <path class="connection-line" d="M280,200 C400,180 480,240 550,290" stroke="url(#gradient-blue-green)" />
        <!-- Baby to Server -->
        <path class="connection-line" d="M280,480 C400,500 480,380 550,320" stroke="url(#gradient-pink)" />
        <!-- Server to Guard Phone -->
        <path class="connection-line" d="M680,270 C780,250 850,200 920,180" stroke="url(#gradient-green-blue)" />
        <!-- Server to Admin Desktop -->
        <path class="connection-line" d="M680,340 C780,360 850,400 920,430" stroke="url(#gradient-green-orange)" />
        
        <!-- Animated data packets -->
        <circle class="data-packet" r="8" fill="#3B82F6">
          <animateMotion dur="2.5s" repeatCount="indefinite" path="M280,200 C400,180 480,240 550,290" />
        </circle>
        <circle class="data-packet" r="8" fill="#EC4899">
          <animateMotion dur="2.5s" repeatCount="indefinite" path="M280,480 C400,500 480,380 550,320" begin="0.8s" />
        </circle>
        <circle class="data-packet" r="8" fill="#10B981">
          <animateMotion dur="2s" repeatCount="indefinite" path="M680,270 C780,250 850,200 920,180" begin="1.2s" />
        </circle>
        <circle class="data-packet" r="8" fill="#F59E0B">
          <animateMotion dur="2s" repeatCount="indefinite" path="M680,340 C780,360 850,400 920,430" begin="1.8s" />
        </circle>
      </svg>
      
      <!-- Nodes -->
      <div ref="nodes" class="nodes-container">
        <!-- Mother Node -->
        <div class="node mother-node">
          <div class="node-icon">👩</div>
          <div class="node-badge nfc">NFC</div>
          <div class="node-label">Mère</div>
          <div class="node-detail">Bracelet #MOM-001</div>
          <div class="pulse-ring"></div>
        </div>
        
        <!-- Baby Node -->
        <div class="node baby-node">
          <div class="node-icon">👶</div>
          <div class="node-badge nfc pink">NFC</div>
          <div class="node-label">Bébé</div>
          <div class="node-detail">Bracelet #BABY-001</div>
          <div class="pulse-ring pink"></div>
        </div>
        
        <!-- Central Server Node -->
        <div class="node server-node">
          <div class="node-icon">🖥️</div>
          <div class="node-badge server">LOCAL</div>
          <div class="node-label">Serveur Sentinel</div>
          <div class="node-detail">Base de données sécurisée</div>
          <div class="server-lights">
            <span class="light green"></span>
            <span class="light green"></span>
            <span class="light yellow"></span>
          </div>
          <div class="pulse-ring blue"></div>
        </div>
        
        <!-- Guard Phone Node -->
        <div class="node phone-node">
          <div class="node-icon">📱</div>
          <div class="node-badge app">APP</div>
          <div class="node-label">Sécurité</div>
          <div class="node-detail">Vérification sortie</div>
          <div class="status-indicator green">
            <span class="status-dot"></span>
            <span>En ligne</span>
          </div>
        </div>
        
        <!-- Admin Desktop Node -->
        <div class="node desktop-node">
          <div class="node-icon">💻</div>
          <div class="node-badge app">APP</div>
          <div class="node-label">Réception</div>
          <div class="node-detail">Enregistrement patients</div>
          <div class="status-indicator green">
            <span class="status-dot"></span>
            <span>Connecté</span>
          </div>
        </div>
      </div>
      
      <!-- Flow Labels -->
      <div class="flow-labels">
        <div class="flow-label label-1">
          <span class="flow-icon">📡</span>
          <span>Scan NFC</span>
        </div>
        <div class="flow-label label-2">
          <span class="flow-icon">🔗</span>
          <span>Liaison</span>
        </div>
        <div class="flow-label label-3">
          <span class="flow-icon">✅</span>
          <span>Vérification</span>
        </div>
        <div class="flow-label label-4">
          <span class="flow-icon">📝</span>
          <span>Enregistrement</span>
        </div>
      </div>
    </div>
    
    <!-- Legend -->
    <div class="legend">
      <div class="legend-item">
        <span class="legend-dot blue"></span>
        <span>Données patient</span>
      </div>
      <div class="legend-item">
        <span class="legend-dot green"></span>
        <span>Vérification</span>
      </div>
      <div class="legend-item">
        <span class="legend-dot pink"></span>
        <span>Liaison mère-bébé</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.architecture-slide {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(180deg, #0F172A 0%, #1E293B 100%);
  padding: 40px 60px;
  position: relative;
  overflow: hidden;
}

/* Background grid pattern */
.architecture-slide::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(rgba(59, 130, 246, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(59, 130, 246, 0.03) 1px, transparent 1px);
  background-size: 50px 50px;
  pointer-events: none;
}

.title-section {
  text-align: center;
  margin-bottom: 40px;
  z-index: 10;
}

.tag {
  display: inline-flex;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  padding: 8px 16px;
  border-radius: 100px;
  background: rgba(59, 130, 246, 0.15);
  color: var(--blue-light);
  border: 1px solid rgba(59, 130, 246, 0.3);
  margin-bottom: 16px;
}

h2 {
  font-size: 48px;
  font-weight: 800;
  color: var(--white);
}

.highlight { color: var(--green); }

.architecture-diagram {
  position: relative;
  width: 100%;
  max-width: 1200px;
  height: 500px;
  z-index: 1;
}

/* SVG Connections */
.connections-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.connection-line {
  fill: none;
  stroke-width: 3;
  stroke-dasharray: 8 4;
  opacity: 0.7;
  animation: dash-flow 1s linear infinite;
}

@keyframes dash-flow {
  to {
    stroke-dashoffset: -12;
  }
}

/* Data packets */
.data-packet {
  filter: drop-shadow(0 0 8px currentColor);
}

/* Nodes Container */
.nodes-container {
  position: absolute;
  inset: 0;
  z-index: 1;
}

/* Individual Nodes */
.node {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  transition: all 0.3s ease;
}

.node:hover {
  transform: scale(1.05);
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.2);
}

.node-icon {
  font-size: 48px;
  margin-bottom: 8px;
}

.node-badge {
  position: absolute;
  top: -10px;
  right: -10px;
  padding: 4px 10px;
  border-radius: 100px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1px;
}

.node-badge.nfc {
  background: var(--blue-light);
  color: white;
}

.node-badge.nfc.pink {
  background: #EC4899;
}

.node-badge.server {
  background: var(--green);
  color: white;
}

.node-badge.app {
  background: var(--orange);
  color: white;
}

.node-label {
  font-size: 16px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 4px;
}

.node-detail {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.5);
  text-align: center;
}

/* Pulse rings */
.pulse-ring {
  position: absolute;
  inset: -15px;
  border-radius: 32px;
  border: 2px solid var(--blue-light);
  opacity: 0;
  animation: pulse-out 2s ease-out infinite;
}

.pulse-ring.pink {
  border-color: #EC4899;
  animation-delay: 0.5s;
}

.pulse-ring.blue {
  border-color: var(--blue-light);
  animation-delay: 0.3s;
}

@keyframes pulse-out {
  0% { opacity: 0.6; transform: scale(1); }
  100% { opacity: 0; transform: scale(1.4); }
}

/* Server lights */
.server-lights {
  display: flex;
  gap: 6px;
  margin-top: 8px;
}

.light {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.light.green {
  background: var(--green);
  box-shadow: 0 0 10px var(--green);
  animation: blink 1.5s ease-in-out infinite;
}

.light.yellow {
  background: #F59E0B;
  box-shadow: 0 0 10px #F59E0B;
  animation: blink 2s ease-in-out infinite 0.5s;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

/* Status indicators */
.status-indicator {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
  font-size: 11px;
  color: var(--green);
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--green);
  animation: blink 1.5s ease-in-out infinite;
}

/* Node positions */
.mother-node {
  top: 50px;
  left: 80px;
}

.baby-node {
  bottom: 50px;
  left: 80px;
}

.server-node {
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 32px 40px;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.15) 0%, rgba(16, 185, 129, 0.1) 100%);
  border-color: rgba(59, 130, 246, 0.3);
}

.server-node .node-icon {
  font-size: 56px;
}

.phone-node {
  top: 80px;
  right: 80px;
}

.desktop-node {
  bottom: 80px;
  right: 80px;
}

/* Flow Labels */
.flow-labels {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 5;
}

.flow-label {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: rgba(15, 23, 42, 0.9);
  border-radius: 100px;
  font-size: 12px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.8);
  animation: float 3s ease-in-out infinite;
}

.flow-icon {
  font-size: 14px;
}

.label-1 {
  top: 100px;
  left: 300px;
  animation-delay: 0s;
}

.label-2 {
  bottom: 120px;
  left: 320px;
  animation-delay: 0.5s;
}

.label-3 {
  top: 140px;
  right: 280px;
  animation-delay: 1s;
}

.label-4 {
  bottom: 140px;
  right: 260px;
  animation-delay: 1.5s;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

/* Legend */
.legend {
  display: flex;
  gap: 32px;
  margin-top: 32px;
  z-index: 10;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
}

.legend-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.legend-dot.blue { background: var(--blue-light); }
.legend-dot.green { background: var(--green); }
.legend-dot.pink { background: #EC4899; }

@media (max-width: 1024px) {
  h2 { font-size: 36px; }
  
  .architecture-diagram {
    transform: scale(0.7);
  }
}
</style>

