<script setup>
import { onMounted } from 'vue'
import gsap from 'gsap'

onMounted(() => {
  // Title animation
  gsap.fromTo('.title-section', 
    { opacity: 0, y: 30 }, 
    { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
  )
  
  // Nodes appear sequentially
  gsap.fromTo('.flow-node',
    { opacity: 0, scale: 0.5 },
    { opacity: 1, scale: 1, duration: 0.4, stagger: 0.1, ease: 'back.out(1.7)', delay: 0.3 }
  )
  
  // Connections fade in
  gsap.fromTo('.connection-path',
    { strokeDashoffset: 1000 },
    { strokeDashoffset: 0, duration: 2, stagger: 0.2, ease: 'power2.out', delay: 0.5 }
  )
})
</script>

<template>
  <div class="slide complete-flow-slide">
    <div class="title-section">
      <span class="tag">FLUX COMPLET</span>
      <h2>De l'entrée à <span class="highlight">la sortie</span></h2>
      <p class="subtitle">Le parcours patient en 4 étapes</p>
    </div>
    
    <div class="flow-container">
      <!-- Main Flow SVG -->
      <svg class="flow-svg" viewBox="0 0 1100 380">
        <defs>
          <!-- Gradients -->
          <linearGradient id="grad-purple" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#8B5CF6" />
            <stop offset="100%" stop-color="#A78BFA" />
          </linearGradient>
          <linearGradient id="grad-blue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#3B82F6" />
            <stop offset="100%" stop-color="#60A5FA" />
          </linearGradient>
          <linearGradient id="grad-pink" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#EC4899" />
            <stop offset="100%" stop-color="#F472B6" />
          </linearGradient>
          <linearGradient id="grad-green" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#10B981" />
            <stop offset="100%" stop-color="#34D399" />
          </linearGradient>
          
          <!-- Arrow marker -->
          <marker id="arrow-purple" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <path d="M0,0 L0,6 L9,3 z" fill="#A78BFA" />
          </marker>
          <marker id="arrow-blue" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <path d="M0,0 L0,6 L9,3 z" fill="#60A5FA" />
          </marker>
          <marker id="arrow-pink" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <path d="M0,0 L0,6 L9,3 z" fill="#F472B6" />
          </marker>
          <marker id="arrow-green" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <path d="M0,0 L0,6 L9,3 z" fill="#34D399" />
          </marker>
          
          <!-- Glow filter -->
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        <!-- PHASE 1: ENTRÉE (Purple) -->
        <g class="phase-group">
          <!-- Patient to Fingerprint -->
          <path class="connection-path" 
                d="M95,190 L155,190" 
                stroke="url(#grad-purple)" 
                stroke-width="4"
                fill="none"
                marker-end="url(#arrow-purple)"
                filter="url(#glow)" />
          
          <!-- Animated packet -->
          <circle class="packet" r="6" fill="#8B5CF6">
            <animateMotion dur="1.5s" repeatCount="indefinite" path="M95,190 L155,190" />
          </circle>
        </g>
        
        <!-- Fingerprint to Database -->
        <g class="phase-group">
          <path class="connection-path" 
                d="M215,190 L275,190" 
                stroke="url(#grad-purple)" 
                stroke-width="4"
                fill="none"
                marker-end="url(#arrow-purple)"
                filter="url(#glow)" />
          <circle class="packet" r="6" fill="#8B5CF6">
            <animateMotion dur="1.5s" repeatCount="indefinite" path="M215,190 L275,190" begin="0.3s" />
          </circle>
        </g>
        
        <!-- PHASE 2: ENREGISTREMENT (Blue) -->
        <g class="phase-group">
          <!-- Database to NFC -->
          <path class="connection-path" 
                d="M335,190 L395,190" 
                stroke="url(#grad-blue)" 
                stroke-width="4"
                fill="none"
                marker-end="url(#arrow-blue)"
                filter="url(#glow)" />
          <circle class="packet" r="6" fill="#3B82F6">
            <animateMotion dur="1.5s" repeatCount="indefinite" path="M335,190 L395,190" begin="0.6s" />
          </circle>
        </g>
        
        <!-- PHASE 3: LIAISON (Pink) -->
        <g class="phase-group">
          <!-- NFC to Mother -->
          <path class="connection-path curved" 
                d="M455,170 Q480,100 530,100" 
                stroke="url(#grad-pink)" 
                stroke-width="4"
                fill="none"
                marker-end="url(#arrow-pink)"
                filter="url(#glow)" />
          <circle class="packet" r="6" fill="#EC4899">
            <animateMotion dur="2s" repeatCount="indefinite" path="M455,170 Q480,100 530,100" begin="0.9s" />
          </circle>
          
          <!-- NFC to Baby -->
          <path class="connection-path curved" 
                d="M455,210 Q480,280 530,280" 
                stroke="url(#grad-pink)" 
                stroke-width="4"
                fill="none"
                marker-end="url(#arrow-pink)"
                filter="url(#glow)" />
          <circle class="packet" r="6" fill="#EC4899">
            <animateMotion dur="2s" repeatCount="indefinite" path="M455,210 Q480,280 530,280" begin="1.2s" />
          </circle>
          
          <!-- Mother-Baby Link (bidirectional) -->
          <path class="connection-path link-line" 
                d="M570,130 L570,250" 
                stroke="#EC4899" 
                stroke-width="3"
                stroke-dasharray="8 4"
                fill="none"
                filter="url(#glow)" />
          <circle class="packet link-packet" r="5" fill="#EC4899">
            <animateMotion dur="1s" repeatCount="indefinite" path="M570,130 L570,250" />
          </circle>
          <circle class="packet link-packet" r="5" fill="#EC4899">
            <animateMotion dur="1s" repeatCount="indefinite" path="M570,250 L570,130" begin="0.5s" />
          </circle>
          
          <!-- Mother to Checkpoint -->
          <path class="connection-path curved" 
                d="M610,100 Q680,100 720,150" 
                stroke="url(#grad-green)" 
                stroke-width="4"
                fill="none"
                marker-end="url(#arrow-green)"
                filter="url(#glow)" />
          
          <!-- Baby to Checkpoint -->
          <path class="connection-path curved" 
                d="M610,280 Q680,280 720,230" 
                stroke="url(#grad-green)" 
                stroke-width="4"
                fill="none"
                marker-end="url(#arrow-green)"
                filter="url(#glow)" />
        </g>
        
        <!-- PHASE 4: SORTIE (Green) -->
        <g class="phase-group">
          <!-- Checkpoint to Scan -->
          <path class="connection-path" 
                d="M780,190 L840,190" 
                stroke="url(#grad-green)" 
                stroke-width="4"
                fill="none"
                marker-end="url(#arrow-green)"
                filter="url(#glow)" />
          <circle class="packet" r="6" fill="#10B981">
            <animateMotion dur="1.5s" repeatCount="indefinite" path="M780,190 L840,190" begin="1.8s" />
          </circle>
          
          <!-- Scan to Result (Success) -->
          <path class="connection-path" 
                d="M900,180 L960,140" 
                stroke="url(#grad-green)" 
                stroke-width="4"
                fill="none"
                marker-end="url(#arrow-green)"
                filter="url(#glow)" />
          <circle class="packet" r="6" fill="#10B981">
            <animateMotion dur="1.5s" repeatCount="indefinite" path="M900,180 L960,140" begin="2.1s" />
          </circle>
          
          <!-- Bypass/No Scan to Alarm (Red path) -->
          <path class="connection-path alarm-path" 
                d="M780,210 Q870,280 960,240" 
                stroke="#EF4444" 
                stroke-width="4"
                stroke-dasharray="12 6"
                fill="none"
                filter="url(#glow)" />
          <circle class="packet alarm-packet" r="6" fill="#EF4444">
            <animateMotion dur="2s" repeatCount="indefinite" path="M780,210 Q870,280 960,240" begin="3s" />
          </circle>
          
          <!-- Bypass warning label -->
          <text x="850" y="285" fill="#EF4444" font-size="10" font-weight="700" text-anchor="middle">SANS SCAN</text>
        </g>
      </svg>
      
      <!-- Nodes overlay -->
      <div class="nodes-layer">
        <!-- PHASE 1 -->
        <div class="flow-node patient" style="left: 40px; top: 150px;">
          <div class="node-icon">👤</div>
          <div class="node-label">Patient</div>
        </div>
        
        <div class="flow-node fingerprint" style="left: 155px; top: 150px;">
          <div class="node-icon">👆</div>
          <div class="node-label">Empreinte</div>
          <div class="node-time">&lt;1 sec</div>
          <div class="scan-line"></div>
        </div>
        
        <!-- PHASE 2 -->
        <div class="flow-node database" style="left: 275px; top: 150px;">
          <div class="node-icon">🗄️</div>
          <div class="node-label">Serveur</div>
          <div class="node-time">Sentinel</div>
          <div class="db-lights">
            <span></span><span></span><span></span>
          </div>
        </div>
        
        <div class="flow-node nfc" style="left: 395px; top: 150px;">
          <div class="node-icon">📱</div>
          <div class="node-label">NFC</div>
          <div class="node-time">Bracelet</div>
        </div>
        
        <!-- PHASE 3 -->
        <div class="flow-node mother" style="left: 530px; top: 60px;">
          <div class="node-icon">👩</div>
          <div class="node-label">Mère</div>
          <div class="node-id">#MOM</div>
        </div>
        
        <div class="flow-node baby" style="left: 530px; top: 240px;">
          <div class="node-icon">👶</div>
          <div class="node-label">Bébé</div>
          <div class="node-id">#BABY</div>
        </div>
        
        <div class="link-badge" style="left: 590px; top: 165px;">
          <span>🔗</span>
          <span>Liés</span>
        </div>
        
        <!-- PHASE 4 -->
        <div class="flow-node checkpoint" style="left: 720px; top: 150px;">
          <div class="node-icon">🚪</div>
          <div class="node-label">Sortie</div>
          <div class="node-time">Contrôle</div>
        </div>
        
        <div class="flow-node scan" style="left: 840px; top: 150px;">
          <div class="node-icon">📲</div>
          <div class="node-label">Scan</div>
          <div class="node-time">&lt;10 sec</div>
        </div>
        
        <div class="flow-node result success" style="left: 960px; top: 110px;">
          <div class="node-icon">✅</div>
          <div class="node-label">Autorisé</div>
          <div class="node-time">Sortie OK</div>
        </div>
        
        <!-- Alarm State - Exit without scan -->
        <div class="flow-node result alarm" style="left: 960px; top: 210px;">
          <div class="node-icon">🚨</div>
          <div class="node-label">ALARME</div>
          <div class="node-time">Sortie non-autorisée</div>
          <div class="alarm-pulse"></div>
        </div>
      </div>
      
      <!-- Phase indicators -->
      <div class="phase-indicators">
        <div class="phase purple">
          <span class="num">1</span>
          <span class="text">ENTRÉE</span>
        </div>
        <div class="phase blue">
          <span class="num">2</span>
          <span class="text">ENREGISTREMENT</span>
        </div>
        <div class="phase pink">
          <span class="num">3</span>
          <span class="text">LIAISON</span>
        </div>
        <div class="phase green">
          <span class="num">4</span>
          <span class="text">SORTIE</span>
        </div>
      </div>
      
      <!-- Legend -->
      <div class="legend">
        <div class="legend-item">
          <span class="dot purple"></span>
          <span>Identification</span>
        </div>
        <div class="legend-item">
          <span class="dot blue"></span>
          <span>Enregistrement</span>
        </div>
        <div class="legend-item">
          <span class="dot pink"></span>
          <span>Liaison mère-bébé</span>
        </div>
        <div class="legend-item">
          <span class="dot green"></span>
          <span>Sortie autorisée</span>
        </div>
        <div class="legend-item">
          <span class="dot red"></span>
          <span>Alarme (sans scan)</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.complete-flow-slide {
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

/* Subtle grid */
.complete-flow-slide::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: 
    radial-gradient(circle at 1px 1px, rgba(255,255,255,0.03) 1px, transparent 0);
  background-size: 40px 40px;
  pointer-events: none;
}

.title-section {
  text-align: center;
  margin-bottom: 20px;
  z-index: 10;
}

.tag {
  display: inline-flex;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  padding: 6px 14px;
  border-radius: 100px;
  background: rgba(16, 185, 129, 0.15);
  color: var(--green);
  border: 1px solid rgba(16, 185, 129, 0.3);
  margin-bottom: 12px;
}

h2 {
  font-size: 36px;
  font-weight: 800;
  color: var(--white);
  margin-bottom: 8px;
}

.highlight { color: var(--green); }

.subtitle {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.5);
}

/* Flow Container */
.flow-container {
  position: relative;
  width: 100%;
  max-width: 1100px;
  height: 380px;
}

/* SVG */
.flow-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}

.connection-path {
  stroke-linecap: round;
  stroke-linejoin: round;
}

.packet {
  filter: drop-shadow(0 0 8px currentColor);
}

.link-packet {
  opacity: 0.8;
}

.alarm-path {
  animation: alarm-dash 0.5s linear infinite;
}

@keyframes alarm-dash {
  to {
    stroke-dashoffset: -18;
  }
}

.alarm-packet {
  filter: drop-shadow(0 0 12px #EF4444);
}

/* Nodes Layer */
.nodes-layer {
  position: absolute;
  inset: 0;
  z-index: 2;
}

.flow-node {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px 14px;
  background: rgba(15, 23, 42, 0.9);
  backdrop-filter: blur(10px);
  border: 2px solid rgba(255, 255, 255, 0.15);
  border-radius: 14px;
  transition: all 0.3s ease;
  min-width: 70px;
}

.flow-node:hover {
  transform: translateY(-4px);
  border-color: rgba(255, 255, 255, 0.3);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.node-icon {
  font-size: 26px;
  margin-bottom: 4px;
}

.node-label {
  font-size: 11px;
  font-weight: 700;
  color: var(--white);
}

.node-time, .node-id {
  font-size: 9px;
  color: rgba(255, 255, 255, 0.5);
}

/* Specific node styles */
.flow-node.fingerprint {
  border-color: rgba(139, 92, 246, 0.5);
  box-shadow: 0 0 20px rgba(139, 92, 246, 0.2);
}

.flow-node.database {
  border-color: rgba(59, 130, 246, 0.5);
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.2);
}

.flow-node.mother, .flow-node.baby {
  border-color: rgba(236, 72, 153, 0.5);
  box-shadow: 0 0 20px rgba(236, 72, 153, 0.2);
}

.flow-node.result.success {
  border-color: rgba(16, 185, 129, 0.6);
  box-shadow: 0 0 30px rgba(16, 185, 129, 0.3);
  background: rgba(16, 185, 129, 0.15);
}

.flow-node.result.alarm {
  border-color: rgba(239, 68, 68, 0.8);
  box-shadow: 0 0 40px rgba(239, 68, 68, 0.5);
  background: rgba(239, 68, 68, 0.2);
  animation: alarm-flash 1s ease-in-out infinite;
}

@keyframes alarm-flash {
  0%, 100% { 
    box-shadow: 0 0 40px rgba(239, 68, 68, 0.5);
    border-color: rgba(239, 68, 68, 0.8);
  }
  50% { 
    box-shadow: 0 0 60px rgba(239, 68, 68, 0.8);
    border-color: rgba(239, 68, 68, 1);
  }
}

.alarm-pulse {
  position: absolute;
  inset: -20px;
  border-radius: 24px;
  border: 3px solid #EF4444;
  animation: alarm-pulse-ring 1.5s ease-out infinite;
}

@keyframes alarm-pulse-ring {
  0% { opacity: 0.8; transform: scale(1); }
  100% { opacity: 0; transform: scale(1.5); }
}

/* Scan line animation on fingerprint */
.scan-line {
  position: absolute;
  width: 80%;
  height: 2px;
  background: linear-gradient(90deg, transparent, #8B5CF6, transparent);
  animation: scan 1.5s ease-in-out infinite;
}

@keyframes scan {
  0%, 100% { top: 20%; opacity: 0; }
  50% { top: 70%; opacity: 1; }
}

/* Database lights */
.db-lights {
  display: flex;
  gap: 3px;
  margin-top: 4px;
}

.db-lights span {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--green);
  animation: blink 1s ease-in-out infinite;
}

.db-lights span:nth-child(2) { animation-delay: 0.2s; }
.db-lights span:nth-child(3) { animation-delay: 0.4s; background: var(--blue-light); }

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

/* Link badge */
.link-badge {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 8px 12px;
  background: rgba(236, 72, 153, 0.2);
  border: 1px solid rgba(236, 72, 153, 0.4);
  border-radius: 10px;
  font-size: 10px;
  font-weight: 700;
  color: #F472B6;
  animation: pulse-badge 2s ease-in-out infinite;
}

.link-badge span:first-child {
  font-size: 16px;
}

@keyframes pulse-badge {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

/* Phase indicators */
.phase-indicators {
  position: absolute;
  top: -10px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-around;
  z-index: 3;
  padding: 0 40px;
}

.phase {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 100px;
  backdrop-filter: blur(10px);
}

.phase .num {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 800;
  color: white;
}

.phase.purple .num { background: #8B5CF6; }
.phase.blue .num { background: #3B82F6; }
.phase.pink .num { background: #EC4899; }
.phase.green .num { background: #10B981; }

.phase .text {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1px;
  color: rgba(255, 255, 255, 0.7);
}

/* Legend */
.legend {
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 24px;
  padding: 10px 20px;
  background: rgba(0, 0, 0, 0.4);
  border-radius: 100px;
  backdrop-filter: blur(10px);
  z-index: 3;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 10px;
  color: rgba(255, 255, 255, 0.7);
}

.legend-item .dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.dot.purple { background: #8B5CF6; box-shadow: 0 0 8px #8B5CF6; }
.dot.blue { background: #3B82F6; box-shadow: 0 0 8px #3B82F6; }
.dot.pink { background: #EC4899; box-shadow: 0 0 8px #EC4899; }
.dot.green { background: #10B981; box-shadow: 0 0 8px #10B981; }
.dot.red { background: #EF4444; box-shadow: 0 0 8px #EF4444; animation: dot-flash 1s ease-in-out infinite; }

@keyframes dot-flash {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

/* Responsive */
@media (max-width: 1200px) {
  .flow-container {
    transform: scale(0.85);
    transform-origin: center;
  }
  
  h2 { font-size: 28px; }
}

@media (max-width: 900px) {
  .flow-container {
    transform: scale(0.7);
  }
  
  .phase-indicators, .legend {
    transform: scale(0.9);
  }
}
</style>

