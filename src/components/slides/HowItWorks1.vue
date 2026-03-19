<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'

const content = ref(null)
const diagram = ref(null)

onMounted(() => {
  gsap.fromTo(content.value, { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out' })
  
  // Animate nodes appearing
  gsap.fromTo('.reg-node',
    { opacity: 0, scale: 0.5 },
    { opacity: 1, scale: 1, duration: 0.5, stagger: 0.2, ease: 'back.out(1.7)', delay: 0.3 }
  )
})
</script>

<template>
  <div class="slide how-slide">
    <div class="step-indicator">
      <span class="step-number">01</span>
      <span class="step-divider">/</span>
      <span class="step-total">03</span>
    </div>
    
    <div class="content-wrapper">
      <div ref="content" class="text-content">
        <span class="tag step">ÉTAPE 1</span>
        <h2>Enregistrement <span class="highlight">patient</span></h2>
        
        <div class="steps-list">
          <div class="step-item">
            <span class="step-bullet">1</span>
            <div class="step-text">
              <strong>Scan empreinte digitale</strong>
              <span>Identification unique et sécurisée</span>
            </div>
          </div>
          
          <div class="step-item">
            <span class="step-bullet">2</span>
            <div class="step-text">
              <strong>Liaison automatique aux données</strong>
              <span>Nom, photo, historique médical</span>
            </div>
          </div>
          
          <div class="step-item highlight-item">
            <span class="step-bullet green">⚡</span>
            <div class="step-text">
              <strong>Retour = instantané</strong>
              <span>Patient reconnu en 1 seconde</span>
            </div>
          </div>
        </div>
      </div>
      
      <div ref="diagram" class="registration-diagram">
        <!-- SVG Connections -->
        <svg class="connections-svg" viewBox="0 0 500 400">
          <defs>
            <linearGradient id="grad-finger-db" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#8B5CF6" />
              <stop offset="100%" stop-color="#3B82F6" />
            </linearGradient>
            <linearGradient id="grad-db-info" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#3B82F6" />
              <stop offset="100%" stop-color="#10B981" />
            </linearGradient>
          </defs>
          
          <!-- Fingerprint to Database -->
          <path class="connection-line" d="M130,200 C200,200 220,120 280,120" stroke="url(#grad-finger-db)" />
          <!-- Database to Patient Info -->
          <path class="connection-line" d="M320,120 C380,120 400,200 400,260" stroke="url(#grad-db-info)" />
          <!-- Database to NFC -->
          <path class="connection-line" d="M300,150 C300,200 250,280 200,320" stroke="#10B981" />
          
          <!-- Animated data packets -->
          <circle class="data-packet" r="6" fill="#8B5CF6">
            <animateMotion dur="2s" repeatCount="indefinite" path="M130,200 C200,200 220,120 280,120" />
          </circle>
          <circle class="data-packet" r="6" fill="#3B82F6">
            <animateMotion dur="2s" repeatCount="indefinite" path="M320,120 C380,120 400,200 400,260" begin="0.5s" />
          </circle>
          <circle class="data-packet" r="6" fill="#10B981">
            <animateMotion dur="2s" repeatCount="indefinite" path="M300,150 C300,200 250,280 200,320" begin="1s" />
          </circle>
        </svg>
        
        <!-- Fingerprint Scanner Node -->
        <div class="reg-node fingerprint-node">
          <div class="fingerprint-visual">
            <div class="fingerprint-icon">👆</div>
            <div class="scan-line"></div>
          </div>
          <div class="node-label">Empreinte</div>
          <div class="node-detail">Scan biométrique</div>
          <div class="pulse-ring purple"></div>
        </div>
        
        <!-- Database Node -->
        <div class="reg-node database-node">
          <div class="db-visual">
            <div class="db-icon">🗄️</div>
            <div class="db-lights">
              <span class="light"></span>
              <span class="light"></span>
              <span class="light"></span>
            </div>
          </div>
          <div class="node-label">Base de données</div>
          <div class="node-detail">Sentinel Serveur local</div>
        </div>
        
        <!-- Patient Info Node -->
        <div class="reg-node info-node">
          <div class="info-card">
            <div class="info-avatar">👩</div>
            <div class="info-details">
              <span class="info-name">Amara M.</span>
              <span class="info-id">#PAT-2026-001</span>
            </div>
          </div>
          <div class="node-label">Données patient</div>
          <div class="node-detail">Nom, photo, historique</div>
        </div>
        
        <!-- NFC Wristband Node -->
        <div class="reg-node nfc-node">
          <div class="nfc-visual">
            <div class="nfc-icon">📱</div>
            <div class="nfc-signal">
              <span class="signal-wave"></span>
              <span class="signal-wave delay1"></span>
              <span class="signal-wave delay2"></span>
            </div>
          </div>
          <div class="node-label">Bracelet NFC</div>
          <div class="node-detail">Lié automatiquement</div>
          <div class="pulse-ring green"></div>
        </div>
        
        <!-- Flow Labels -->
        <div class="flow-label label-1">
          <span>🔍 Identification</span>
        </div>
        <div class="flow-label label-2">
          <span>📋 Récupération</span>
        </div>
        <div class="flow-label label-3">
          <span>🔗 Liaison NFC</span>
        </div>
        
        <!-- Returning Patient Badge -->
        <div class="returning-badge">
          <span class="badge-icon">🔄</span>
          <div class="badge-text">
            <strong>Patient déjà enregistré?</strong>
            <span>Scan empreinte → Données instantanées</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.how-slide {
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  background: linear-gradient(135deg, #0F172A 0%, #1E293B 100%);
  padding: 60px;
}

/* Background grid */
.how-slide::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(rgba(139, 92, 246, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(139, 92, 246, 0.03) 1px, transparent 1px);
  background-size: 40px 40px;
  pointer-events: none;
}

.step-indicator {
  position: absolute;
  top: 60px;
  left: 60px;
  display: flex;
  align-items: baseline;
  gap: 4px;
  font-family: 'Inter', monospace;
}

.step-number {
  font-size: 48px;
  font-weight: 900;
  color: var(--blue-light);
}

.step-divider {
  font-size: 24px;
  color: rgba(255, 255, 255, 0.3);
}

.step-total {
  font-size: 24px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.3);
}

.content-wrapper {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 60px;
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
  align-items: center;
}

.text-content {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.tag {
  display: inline-flex;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  padding: 8px 16px;
  border-radius: 100px;
  width: fit-content;
  background: rgba(59, 130, 246, 0.15);
  color: var(--blue-light);
  border: 1px solid rgba(59, 130, 246, 0.3);
}

h2 {
  font-size: 48px;
  font-weight: 800;
  color: var(--white);
  line-height: 1.2;
}

.highlight {
  color: var(--blue-light);
}

.steps-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.step-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 24px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  transition: all 0.3s ease;
}

.step-item:hover {
  background: rgba(255, 255, 255, 0.06);
}

.step-item.highlight-item {
  background: rgba(16, 185, 129, 0.1);
  border-color: rgba(16, 185, 129, 0.3);
}

.step-bullet {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(59, 130, 246, 0.2);
  color: var(--blue-light);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 16px;
  flex-shrink: 0;
}

.step-bullet.green {
  background: rgba(16, 185, 129, 0.2);
  color: var(--green);
}

.step-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.step-text strong {
  font-size: 16px;
  color: var(--white);
}

.step-text span {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.5);
}

/* Registration Diagram */
.registration-diagram {
  position: relative;
  width: 100%;
  height: 450px;
}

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

.data-packet {
  filter: drop-shadow(0 0 8px currentColor);
}

/* Nodes */
.reg-node {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 24px;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  transition: all 0.3s ease;
  z-index: 1;
}

.reg-node:hover {
  transform: scale(1.05);
  background: rgba(255, 255, 255, 0.08);
}

.node-label {
  font-size: 14px;
  font-weight: 700;
  color: var(--white);
  margin-top: 12px;
}

.node-detail {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.5);
  text-align: center;
}

/* Fingerprint Node */
.fingerprint-node {
  top: 140px;
  left: 20px;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.15) 0%, rgba(139, 92, 246, 0.05) 100%);
  border-color: rgba(139, 92, 246, 0.3);
}

.fingerprint-visual {
  position: relative;
  width: 70px;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.fingerprint-icon {
  font-size: 48px;
  z-index: 1;
}

.scan-line {
  position: absolute;
  width: 100%;
  height: 3px;
  background: linear-gradient(90deg, transparent, #8B5CF6, transparent);
  animation: scan 2s ease-in-out infinite;
}

@keyframes scan {
  0%, 100% { top: 10%; opacity: 0; }
  50% { top: 90%; opacity: 1; }
}

.pulse-ring {
  position: absolute;
  inset: -12px;
  border-radius: 28px;
  border: 2px solid;
  opacity: 0;
  animation: pulse-out 2s ease-out infinite;
}

.pulse-ring.purple {
  border-color: #8B5CF6;
}

.pulse-ring.green {
  border-color: #10B981;
  animation-delay: 0.5s;
}

@keyframes pulse-out {
  0% { opacity: 0.6; transform: scale(1); }
  100% { opacity: 0; transform: scale(1.4); }
}

/* Database Node */
.database-node {
  top: 40px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.15) 0%, rgba(59, 130, 246, 0.05) 100%);
  border-color: rgba(59, 130, 246, 0.3);
}

.db-visual {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.db-icon {
  font-size: 40px;
}

.db-lights {
  display: flex;
  gap: 6px;
}

.db-lights .light {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--green);
  box-shadow: 0 0 10px var(--green);
  animation: blink 1.5s ease-in-out infinite;
}

.db-lights .light:nth-child(2) {
  animation-delay: 0.3s;
}

.db-lights .light:nth-child(3) {
  animation-delay: 0.6s;
  background: var(--blue-light);
  box-shadow: 0 0 10px var(--blue-light);
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

/* Patient Info Node */
.info-node {
  top: 180px;
  right: 20px;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(16, 185, 129, 0.05) 100%);
  border-color: rgba(16, 185, 129, 0.3);
}

.info-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 12px;
}

.info-avatar {
  font-size: 32px;
}

.info-details {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.info-name {
  font-size: 14px;
  font-weight: 700;
  color: var(--white);
}

.info-id {
  font-size: 11px;
  font-family: monospace;
  color: rgba(255, 255, 255, 0.5);
}

/* NFC Node */
.nfc-node {
  bottom: 40px;
  left: 30%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(16, 185, 129, 0.05) 100%);
  border-color: rgba(16, 185, 129, 0.3);
}

.nfc-visual {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.nfc-icon {
  font-size: 36px;
  z-index: 1;
}

.nfc-signal {
  position: absolute;
  right: -30px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.signal-wave {
  width: 20px;
  height: 3px;
  background: var(--green);
  border-radius: 2px;
  opacity: 0;
  animation: wave 1.5s ease-out infinite;
}

.signal-wave.delay1 { animation-delay: 0.2s; }
.signal-wave.delay2 { animation-delay: 0.4s; }

@keyframes wave {
  0% { opacity: 0; transform: translateX(0); }
  50% { opacity: 1; }
  100% { opacity: 0; transform: translateX(15px); }
}

/* Flow Labels */
.flow-label {
  position: absolute;
  padding: 6px 14px;
  background: rgba(15, 23, 42, 0.9);
  border-radius: 100px;
  font-size: 11px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.8);
  z-index: 2;
  animation: float 3s ease-in-out infinite;
}

.label-1 {
  top: 100px;
  left: 140px;
}

.label-2 {
  top: 80px;
  right: 100px;
  animation-delay: 0.5s;
}

.label-3 {
  bottom: 130px;
  left: 180px;
  animation-delay: 1s;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

/* Returning Patient Badge */
.returning-badge {
  position: absolute;
  bottom: 20px;
  right: 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(59, 130, 246, 0.15) 100%);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 16px;
  z-index: 2;
}

.badge-icon {
  font-size: 28px;
}

.badge-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.badge-text strong {
  font-size: 13px;
  color: var(--white);
}

.badge-text span {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.6);
}

@media (max-width: 1024px) {
  .content-wrapper {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  h2 { font-size: 36px; }
  
  .registration-diagram {
    transform: scale(0.8);
    transform-origin: center;
  }
  
  .step-indicator {
    position: relative;
    top: 0;
    left: 0;
    margin-bottom: 20px;
  }
}
</style>

