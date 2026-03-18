<script setup>
import { onMounted } from 'vue'
import gsap from 'gsap'

onMounted(() => {
  // Title animation
  gsap.fromTo('.title-section', 
    { opacity: 0, y: 30 }, 
    { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
  )
  
  // Nodes appear sequentially following the flow
  gsap.fromTo('.flow-node',
    { opacity: 0, scale: 0.5 },
    { opacity: 1, scale: 1, duration: 0.4, stagger: 0.15, ease: 'back.out(1.7)', delay: 0.3 }
  )
  
  // Phase labels
  gsap.fromTo('.phase-label',
    { opacity: 0, y: -20 },
    { opacity: 1, y: 0, duration: 0.4, stagger: 0.2, ease: 'power3.out', delay: 0.5 }
  )
})
</script>

<template>
  <div class="slide complete-flow-slide">
    <div class="title-section">
      <span class="tag">FLUX COMPLET</span>
      <h2>De l'entrée à <span class="highlight">la sortie</span></h2>
    </div>
    
    <div class="flow-diagram">
      <!-- SVG Connections -->
      <svg class="connections-svg" viewBox="0 0 1200 500">
        <defs>
          <linearGradient id="grad-entry" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#8B5CF6" />
            <stop offset="100%" stop-color="#3B82F6" />
          </linearGradient>
          <linearGradient id="grad-stay" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#3B82F6" />
            <stop offset="100%" stop-color="#EC4899" />
          </linearGradient>
          <linearGradient id="grad-link" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#EC4899" />
            <stop offset="100%" stop-color="#10B981" />
          </linearGradient>
          <linearGradient id="grad-exit" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#10B981" />
            <stop offset="100%" stop-color="#10B981" />
          </linearGradient>
        </defs>
        
        <!-- Phase 1: Entry flow -->
        <path class="connection-line" d="M120,250 L200,250" stroke="url(#grad-entry)" />
        <path class="connection-line" d="M280,250 L360,250" stroke="url(#grad-entry)" />
        
        <!-- Phase 2: Database connection -->
        <path class="connection-line" d="M440,250 L500,250" stroke="url(#grad-stay)" />
        <path class="connection-line vertical" d="M540,200 L540,150" stroke="#3B82F6" />
        
        <!-- Phase 3: Linking -->
        <path class="connection-line" d="M580,250 L650,250" stroke="url(#grad-link)" />
        <path class="connection-line" d="M730,220 L730,180" stroke="#EC4899" />
        <path class="connection-line" d="M730,280 L730,320" stroke="#EC4899" />
        <path class="connection-line" d="M770,150 C820,150 820,350 770,350" stroke="#10B981" stroke-dasharray="4 4" />
        
        <!-- Phase 4: Exit -->
        <path class="connection-line" d="M810,250 L880,250" stroke="url(#grad-exit)" />
        <path class="connection-line" d="M960,250 L1040,250" stroke="url(#grad-exit)" />
        
        <!-- Animated packets - Full journey -->
        <circle class="data-packet journey" r="8" fill="#8B5CF6">
          <animate attributeName="fill" values="#8B5CF6;#3B82F6;#EC4899;#10B981;#10B981" dur="6s" repeatCount="indefinite" />
          <animateMotion dur="6s" repeatCount="indefinite" path="M120,250 L200,250 L280,250 L360,250 L440,250 L500,250 L540,250 L580,250 L650,250 L730,250 L810,250 L880,250 L960,250 L1040,250" />
        </circle>
        
        <!-- Secondary packets -->
        <circle class="data-packet" r="5" fill="#EC4899">
          <animateMotion dur="2s" repeatCount="indefinite" path="M730,220 L730,180" begin="2s" />
        </circle>
        <circle class="data-packet" r="5" fill="#EC4899">
          <animateMotion dur="2s" repeatCount="indefinite" path="M730,280 L730,320" begin="2.5s" />
        </circle>
      </svg>
      
      <!-- Phase Labels -->
      <div class="phase-labels">
        <div class="phase-label phase-entry">
          <span class="phase-num">1</span>
          <span class="phase-text">ENTRÉE</span>
        </div>
        <div class="phase-label phase-register">
          <span class="phase-num">2</span>
          <span class="phase-text">ENREGISTREMENT</span>
        </div>
        <div class="phase-label phase-link">
          <span class="phase-num">3</span>
          <span class="phase-text">LIAISON</span>
        </div>
        <div class="phase-label phase-exit">
          <span class="phase-num">4</span>
          <span class="phase-text">SORTIE</span>
        </div>
      </div>
      
      <!-- Flow Nodes -->
      <div class="nodes-container">
        
        <!-- PHASE 1: ENTRY -->
        <div class="flow-node patient-node">
          <div class="node-icon">👤</div>
          <div class="node-label">Patient</div>
          <div class="node-time">Arrivée</div>
        </div>
        
        <div class="flow-node fingerprint-node">
          <div class="node-icon">👆</div>
          <div class="node-label">Empreinte</div>
          <div class="node-time">&lt;1 sec</div>
          <div class="scan-effect"></div>
        </div>
        
        <!-- PHASE 2: REGISTRATION -->
        <div class="flow-node data-node">
          <div class="node-icon">📋</div>
          <div class="node-label">Données</div>
          <div class="node-time">Photo, ID</div>
        </div>
        
        <div class="flow-node database-node">
          <div class="node-icon">🗄️</div>
          <div class="node-label">Serveur</div>
          <div class="node-time">HMS Local</div>
          <div class="db-lights">
            <span class="light"></span>
            <span class="light"></span>
            <span class="light"></span>
          </div>
        </div>
        
        <!-- PHASE 3: LINKING -->
        <div class="flow-node nfc-node">
          <div class="node-icon">📱</div>
          <div class="node-label">NFC</div>
          <div class="node-time">Bracelet</div>
          <div class="pulse-ring blue"></div>
        </div>
        
        <div class="flow-node mother-node">
          <div class="node-icon">👩</div>
          <div class="node-label">Mère</div>
          <div class="node-id">#MOM</div>
          <div class="pulse-ring pink"></div>
        </div>
        
        <div class="flow-node baby-node">
          <div class="node-icon">👶</div>
          <div class="node-label">Bébé</div>
          <div class="node-id">#BABY</div>
          <div class="pulse-ring pink"></div>
        </div>
        
        <div class="flow-node link-node">
          <div class="node-icon">🔗</div>
          <div class="node-label">Liaison</div>
          <div class="node-time">Instantané</div>
          <div class="link-animation">
            <span class="link-dot"></span>
            <span class="link-dot"></span>
            <span class="link-dot"></span>
          </div>
        </div>
        
        <!-- PHASE 4: EXIT -->
        <div class="flow-node checkpoint-node">
          <div class="node-icon">🚪</div>
          <div class="node-label">Contrôle</div>
          <div class="node-time">Sortie</div>
        </div>
        
        <div class="flow-node verify-node">
          <div class="node-icon">📱</div>
          <div class="node-label">Scan</div>
          <div class="node-time">&lt;10 sec</div>
        </div>
        
        <div class="flow-node result-node success">
          <div class="node-icon">✅</div>
          <div class="node-label">Autorisé</div>
          <div class="node-time">Sortie OK</div>
          <div class="success-glow"></div>
        </div>
        
      </div>
      
      <!-- Journey indicator -->
      <div class="journey-bar">
        <div class="journey-progress"></div>
        <div class="journey-markers">
          <span class="marker">Entrée</span>
          <span class="marker">Enregistrement</span>
          <span class="marker">Liaison</span>
          <span class="marker">Sortie</span>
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

/* Background grid */
.complete-flow-slide::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(rgba(16, 185, 129, 0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(16, 185, 129, 0.02) 1px, transparent 1px);
  background-size: 60px 60px;
  pointer-events: none;
}

.title-section {
  text-align: center;
  margin-bottom: 30px;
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
  background: rgba(16, 185, 129, 0.15);
  color: var(--green);
  border: 1px solid rgba(16, 185, 129, 0.3);
  margin-bottom: 16px;
}

h2 {
  font-size: 42px;
  font-weight: 800;
  color: var(--white);
}

.highlight { color: var(--green); }

/* Flow Diagram */
.flow-diagram {
  position: relative;
  width: 100%;
  max-width: 1200px;
  height: 420px;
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
  opacity: 0.6;
  animation: dash-flow 1s linear infinite;
}

@keyframes dash-flow {
  to { stroke-dashoffset: -12; }
}

.data-packet {
  filter: drop-shadow(0 0 10px currentColor);
}

.data-packet.journey {
  filter: drop-shadow(0 0 15px currentColor);
}

/* Phase Labels */
.phase-labels {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-around;
  padding: 0 60px;
  z-index: 5;
}

.phase-label {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  background: rgba(0, 0, 0, 0.4);
  border-radius: 100px;
  backdrop-filter: blur(10px);
}

.phase-num {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 800;
}

.phase-entry .phase-num { background: #8B5CF6; color: white; }
.phase-register .phase-num { background: #3B82F6; color: white; }
.phase-link .phase-num { background: #EC4899; color: white; }
.phase-exit .phase-num { background: #10B981; color: white; }

.phase-text {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
  color: rgba(255, 255, 255, 0.8);
}

/* Nodes Container */
.nodes-container {
  position: absolute;
  inset: 0;
  z-index: 1;
}

/* Flow Nodes */
.flow-node {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  transition: all 0.3s ease;
  z-index: 1;
}

.flow-node:hover {
  transform: scale(1.1);
  background: rgba(255, 255, 255, 0.1);
}

.node-icon {
  font-size: 28px;
  margin-bottom: 4px;
}

.node-label {
  font-size: 11px;
  font-weight: 700;
  color: var(--white);
}

.node-time {
  font-size: 9px;
  color: rgba(255, 255, 255, 0.5);
}

.node-id {
  font-size: 8px;
  font-family: monospace;
  color: rgba(255, 255, 255, 0.4);
}

/* Node Positions */
.patient-node { top: 200px; left: 60px; }
.fingerprint-node { 
  top: 200px; 
  left: 160px; 
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(139, 92, 246, 0.1) 100%);
  border-color: rgba(139, 92, 246, 0.3);
}
.data-node { top: 200px; left: 280px; }
.database-node { 
  top: 200px; 
  left: 400px;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(59, 130, 246, 0.1) 100%);
  border-color: rgba(59, 130, 246, 0.3);
}
.nfc-node { top: 200px; left: 520px; }
.mother-node { top: 100px; left: 620px; }
.baby-node { top: 300px; left: 620px; }
.link-node { 
  top: 200px; 
  left: 720px;
  background: linear-gradient(135deg, rgba(236, 72, 153, 0.2) 0%, rgba(236, 72, 153, 0.1) 100%);
  border-color: rgba(236, 72, 153, 0.3);
}
.checkpoint-node { top: 200px; left: 840px; }
.verify-node { top: 200px; left: 940px; }
.result-node { 
  top: 200px; 
  left: 1060px;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.3) 0%, rgba(16, 185, 129, 0.15) 100%);
  border-color: rgba(16, 185, 129, 0.5);
}

/* Scan Effect */
.scan-effect {
  position: absolute;
  inset: -4px;
  border-radius: 20px;
  border: 2px solid #8B5CF6;
  opacity: 0;
  animation: scan-pulse 2s ease-out infinite;
}

@keyframes scan-pulse {
  0% { opacity: 0.8; transform: scale(1); }
  100% { opacity: 0; transform: scale(1.3); }
}

/* Database Lights */
.db-lights {
  display: flex;
  gap: 4px;
  margin-top: 4px;
}

.db-lights .light {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--green);
  animation: blink 1s ease-in-out infinite;
}

.db-lights .light:nth-child(2) { animation-delay: 0.2s; }
.db-lights .light:nth-child(3) { animation-delay: 0.4s; background: var(--blue-light); }

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

/* Pulse Rings */
.pulse-ring {
  position: absolute;
  inset: -8px;
  border-radius: 20px;
  border: 2px solid;
  opacity: 0;
  animation: pulse-out 2s ease-out infinite;
}

.pulse-ring.blue { border-color: var(--blue-light); }
.pulse-ring.pink { border-color: #EC4899; }

@keyframes pulse-out {
  0% { opacity: 0.6; transform: scale(1); }
  100% { opacity: 0; transform: scale(1.4); }
}

/* Link Animation */
.link-animation {
  display: flex;
  gap: 4px;
  margin-top: 4px;
}

.link-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #EC4899;
  animation: link-pulse 1s ease-in-out infinite;
}

.link-dot:nth-child(2) { animation-delay: 0.2s; }
.link-dot:nth-child(3) { animation-delay: 0.4s; }

@keyframes link-pulse {
  0%, 100% { transform: scale(1); opacity: 0.5; }
  50% { transform: scale(1.5); opacity: 1; }
}

/* Success Glow */
.success-glow {
  position: absolute;
  inset: -15px;
  border-radius: 24px;
  background: radial-gradient(circle, rgba(16, 185, 129, 0.3) 0%, transparent 70%);
  animation: success-pulse 2s ease-in-out infinite;
}

@keyframes success-pulse {
  0%, 100% { opacity: 0.5; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.1); }
}

/* Journey Bar */
.journey-bar {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  width: 80%;
  max-width: 800px;
}

.journey-progress {
  height: 4px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
  overflow: hidden;
  position: relative;
}

.journey-progress::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  background: linear-gradient(90deg, #8B5CF6 0%, #3B82F6 33%, #EC4899 66%, #10B981 100%);
  animation: journey-flow 6s linear infinite;
}

@keyframes journey-flow {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

.journey-markers {
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
}

.marker {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.5);
  font-weight: 600;
}

@media (max-width: 1200px) {
  .flow-diagram {
    transform: scale(0.8);
    transform-origin: center;
  }
  
  h2 { font-size: 32px; }
}
</style>
