<script setup>
import { onMounted } from 'vue'
import gsap from 'gsap'

onMounted(() => {
  gsap.fromTo('.title-section',
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
  )
  
  // Central software hub
  gsap.fromTo('.software-hub',
    { opacity: 0, scale: 0.5 },
    { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.7)', delay: 0.3 }
  )
  
  // Modules appear
  gsap.fromTo('.module-card',
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out', delay: 0.6 }
  )
  
  // Hardware items
  gsap.fromTo('.hardware-item',
    { opacity: 0, scale: 0.8 },
    { opacity: 1, scale: 1, duration: 0.4, stagger: 0.08, ease: 'back.out(1.5)', delay: 1 }
  )
  
  // Connection lines
  gsap.fromTo('.data-flow',
    { strokeDashoffset: 1000 },
    { strokeDashoffset: 0, duration: 2, ease: 'power2.out', delay: 1.2 }
  )
})
</script>

<template>
  <div class="slide system-overview-slide">
    <div class="title-section">
      <div class="logo-mark">
        <span class="logo-icon">🛡️</span>
        <span class="logo-text">SENTINEL</span>
      </div>
      <h2>Plateforme de <span class="highlight">Gestion Hospitalière</span></h2>
      <p class="subtitle">Sécurité des patients • Identification • Traçabilité • Contrôle d'accès</p>
    </div>
    
    <div class="system-diagram">
      <!-- SVG Background Connections -->
      <svg class="connections-svg" viewBox="0 0 1100 520">
        <defs>
          <linearGradient id="flow-grad-blue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#3B82F6" stop-opacity="0.8" />
            <stop offset="100%" stop-color="#3B82F6" stop-opacity="0.2" />
          </linearGradient>
          <linearGradient id="flow-grad-green" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#10B981" stop-opacity="0.8" />
            <stop offset="100%" stop-color="#10B981" stop-opacity="0.2" />
          </linearGradient>
          <linearGradient id="flow-grad-pink" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#EC4899" stop-opacity="0.8" />
            <stop offset="100%" stop-color="#EC4899" stop-opacity="0.2" />
          </linearGradient>
          <linearGradient id="flow-grad-orange" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.8" />
            <stop offset="100%" stop-color="#F59E0B" stop-opacity="0.2" />
          </linearGradient>
          
          <filter id="glow-blue">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        
        <!-- Data flow lines from hardware to modules -->
        <!-- Left side hardware to modules -->
        <path class="data-flow" d="M120,100 Q200,100 280,180" stroke="url(#flow-grad-blue)" stroke-width="2" fill="none" stroke-dasharray="6 3" />
        <path class="data-flow" d="M120,200 Q200,200 280,220" stroke="url(#flow-grad-blue)" stroke-width="2" fill="none" stroke-dasharray="6 3" />
        <path class="data-flow" d="M120,300 Q200,300 280,280" stroke="url(#flow-grad-pink)" stroke-width="2" fill="none" stroke-dasharray="6 3" />
        <path class="data-flow" d="M120,400 Q200,400 280,340" stroke="url(#flow-grad-pink)" stroke-width="2" fill="none" stroke-dasharray="6 3" />
        
        <!-- Right side hardware to modules -->
        <path class="data-flow" d="M980,100 Q900,100 820,180" stroke="url(#flow-grad-green)" stroke-width="2" fill="none" stroke-dasharray="6 3" />
        <path class="data-flow" d="M980,200 Q900,200 820,220" stroke="url(#flow-grad-green)" stroke-width="2" fill="none" stroke-dasharray="6 3" />
        <path class="data-flow" d="M980,300 Q900,300 820,280" stroke="url(#flow-grad-orange)" stroke-width="2" fill="none" stroke-dasharray="6 3" />
        <path class="data-flow" d="M980,400 Q900,400 820,340" stroke="url(#flow-grad-orange)" stroke-width="2" fill="none" stroke-dasharray="6 3" />
        
        <!-- Modules to central hub -->
        <path class="data-flow" d="M400,200 Q480,260 550,260" stroke="#3B82F6" stroke-width="3" fill="none" filter="url(#glow-blue)" />
        <path class="data-flow" d="M400,340 Q480,280 550,270" stroke="#EC4899" stroke-width="3" fill="none" filter="url(#glow-blue)" />
        <path class="data-flow" d="M700,200 Q620,260 550,260" stroke="#10B981" stroke-width="3" fill="none" filter="url(#glow-blue)" />
        <path class="data-flow" d="M700,340 Q620,280 550,270" stroke="#F59E0B" stroke-width="3" fill="none" filter="url(#glow-blue)" />
        
        <!-- Animated data packets -->
        <circle r="4" fill="#3B82F6">
          <animateMotion dur="2s" repeatCount="indefinite" path="M120,100 Q200,100 280,180" />
        </circle>
        <circle r="4" fill="#EC4899">
          <animateMotion dur="2.5s" repeatCount="indefinite" path="M120,300 Q200,300 280,280" />
        </circle>
        <circle r="4" fill="#10B981">
          <animateMotion dur="2s" repeatCount="indefinite" path="M980,100 Q900,100 820,180" />
        </circle>
        <circle r="4" fill="#F59E0B">
          <animateMotion dur="2.5s" repeatCount="indefinite" path="M980,300 Q900,300 820,280" />
        </circle>
      </svg>
      
      <!-- Left Hardware Column -->
      <div class="hardware-column left">
        <div class="column-header">ÉQUIPEMENTS</div>
        
        <div class="hardware-item">
          <div class="hw-icon">👆</div>
          <div class="hw-info">
            <span class="hw-name">Scanners Empreintes</span>
            <span class="hw-count">6 unités</span>
          </div>
        </div>
        
        <div class="hardware-item">
          <div class="hw-icon">📱</div>
          <div class="hw-info">
            <span class="hw-name">Lecteurs NFC</span>
            <span class="hw-count">4 unités</span>
          </div>
        </div>
        
        <div class="hardware-item pink">
          <div class="hw-icon">👩</div>
          <div class="hw-info">
            <span class="hw-name">Bracelets Mère</span>
            <span class="hw-count">300 unités</span>
          </div>
        </div>
        
        <div class="hardware-item pink">
          <div class="hw-icon">👶</div>
          <div class="hw-info">
            <span class="hw-name">Bracelets Bébé</span>
            <span class="hw-count">300 unités</span>
          </div>
        </div>
      </div>
      
      <!-- Right Hardware Column -->
      <div class="hardware-column right">
        <div class="column-header">INFRASTRUCTURE</div>
        
        <div class="hardware-item green">
          <div class="hw-icon">🖥️</div>
          <div class="hw-info">
            <span class="hw-name">Serveur Local</span>
            <span class="hw-count">HPE ProLiant</span>
          </div>
        </div>
        
        <div class="hardware-item green">
          <div class="hw-icon">📡</div>
          <div class="hw-info">
            <span class="hw-name">Réseau WiFi</span>
            <span class="hw-count">2 AP UniFi</span>
          </div>
        </div>
        
        <div class="hardware-item orange">
          <div class="hw-icon">🚪</div>
          <div class="hw-info">
            <span class="hw-name">Serrures Électriques</span>
            <span class="hw-count">2 sorties</span>
          </div>
        </div>
        
        <div class="hardware-item orange">
          <div class="hw-icon">🔋</div>
          <div class="hw-info">
            <span class="hw-name">Onduleur UPS</span>
            <span class="hw-count">4h autonomie</span>
          </div>
        </div>
      </div>
      
      <!-- Software Modules - Left -->
      <div class="modules-column left">
        <div class="module-card blue">
          <div class="module-icon">🔐</div>
          <div class="module-content">
            <h4>Identification</h4>
            <ul>
              <li>Empreinte digitale</li>
              <li>Création dossier patient</li>
              <li>Historique visites</li>
            </ul>
          </div>
          <div class="module-status">
            <span class="status-dot blue"></span>
            <span>Module actif</span>
          </div>
        </div>
        
        <div class="module-card pink">
          <div class="module-icon">🔗</div>
          <div class="module-content">
            <h4>Liaison Mère-Bébé</h4>
            <ul>
              <li>Appairage NFC</li>
              <li>Vérification automatique</li>
              <li>Alerte séparation</li>
            </ul>
          </div>
          <div class="module-status">
            <span class="status-dot pink"></span>
            <span>Maternité</span>
          </div>
        </div>
      </div>
      
      <!-- Software Modules - Right -->
      <div class="modules-column right">
        <div class="module-card green">
          <div class="module-icon">📊</div>
          <div class="module-content">
            <h4>Gestion Patients</h4>
            <ul>
              <li>Tableau de bord</li>
              <li>Suivi en temps réel</li>
              <li>Rapports & statistiques</li>
            </ul>
          </div>
          <div class="module-status">
            <span class="status-dot green"></span>
            <span>Administration</span>
          </div>
        </div>
        
        <div class="module-card orange">
          <div class="module-icon">🚨</div>
          <div class="module-content">
            <h4>Contrôle Sorties</h4>
            <ul>
              <li>Verrouillage portes</li>
              <li>Double scan requis</li>
              <li>Alarme intrusion</li>
            </ul>
          </div>
          <div class="module-status">
            <span class="status-dot orange"></span>
            <span>Sécurité</span>
          </div>
        </div>
      </div>
      
      <!-- Central Software Hub -->
      <div class="software-hub">
        <div class="hub-glow"></div>
        <div class="hub-ring ring-outer"></div>
        <div class="hub-ring ring-inner"></div>
        <div class="hub-core">
          <div class="hub-logo">🛡️</div>
          <div class="hub-name">SENTINEL</div>
          <div class="hub-version">v1.0</div>
        </div>
        <div class="hub-stats">
          <div class="stat">
            <span class="stat-value">100%</span>
            <span class="stat-label">Local</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat">
            <span class="stat-value">&lt;3s</span>
            <span class="stat-label">Réponse</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat">
            <span class="stat-value">24/7</span>
            <span class="stat-label">Actif</span>
          </div>
        </div>
      </div>
      
      <!-- Apps at bottom -->
      <div class="apps-row">
        <div class="app-item">
          <div class="app-icon">💻</div>
          <div class="app-name">App Réception</div>
          <div class="app-desc">Enregistrement patients</div>
        </div>
        <div class="app-item">
          <div class="app-icon">📱</div>
          <div class="app-name">App Mobile</div>
          <div class="app-desc">Vérification gardes</div>
        </div>
        <div class="app-item">
          <div class="app-icon">🖥️</div>
          <div class="app-name">Dashboard Admin</div>
          <div class="app-desc">Supervision globale</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.system-overview-slide {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: linear-gradient(180deg, #0F172A 0%, #1E293B 100%);
  padding: 30px 40px;
  position: relative;
  overflow: hidden;
}

/* Background effects */
.system-overview-slide::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: 
    radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.05) 0%, transparent 50%);
  pointer-events: none;
}

.title-section {
  text-align: center;
  margin-bottom: 15px;
  z-index: 10;
}

.logo-mark {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 20px;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(16, 185, 129, 0.2) 100%);
  border: 1px solid rgba(59, 130, 246, 0.3);
  border-radius: 100px;
  margin-bottom: 12px;
}

.logo-icon {
  font-size: 24px;
}

.logo-text {
  font-size: 18px;
  font-weight: 800;
  letter-spacing: 4px;
  background: linear-gradient(135deg, #60A5FA 0%, #34D399 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

h2 {
  font-size: 32px;
  font-weight: 800;
  color: var(--white);
  margin-bottom: 6px;
}

.highlight { 
  color: var(--green);
}

.subtitle {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.5);
  letter-spacing: 1px;
}

/* System Diagram */
.system-diagram {
  position: relative;
  flex: 1;
  width: 100%;
  max-width: 1100px;
}

.connections-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.data-flow {
  stroke-dasharray: 6 3;
  animation: flow-dash 1s linear infinite;
}

@keyframes flow-dash {
  to { stroke-dashoffset: -9; }
}

/* Hardware Columns */
.hardware-column {
  position: absolute;
  top: 50px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 160px;
}

.hardware-column.left { left: 0; }
.hardware-column.right { right: 0; }

.column-header {
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 2px;
  color: rgba(255, 255, 255, 0.4);
  text-align: center;
  margin-bottom: 5px;
}

.hardware-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  background: rgba(59, 130, 246, 0.1);
  border: 1px solid rgba(59, 130, 246, 0.3);
  border-radius: 12px;
  transition: all 0.3s ease;
}

.hardware-item:hover {
  transform: translateX(5px);
  background: rgba(59, 130, 246, 0.15);
}

.hardware-column.right .hardware-item:hover {
  transform: translateX(-5px);
}

.hardware-item.pink {
  background: rgba(236, 72, 153, 0.1);
  border-color: rgba(236, 72, 153, 0.3);
}

.hardware-item.green {
  background: rgba(16, 185, 129, 0.1);
  border-color: rgba(16, 185, 129, 0.3);
}

.hardware-item.orange {
  background: rgba(245, 158, 11, 0.1);
  border-color: rgba(245, 158, 11, 0.3);
}

.hw-icon {
  font-size: 22px;
}

.hw-info {
  display: flex;
  flex-direction: column;
}

.hw-name {
  font-size: 11px;
  font-weight: 600;
  color: var(--white);
}

.hw-count {
  font-size: 9px;
  color: rgba(255, 255, 255, 0.5);
}

/* Module Columns */
.modules-column {
  position: absolute;
  top: 80px;
  display: flex;
  flex-direction: column;
  gap: 15px;
  width: 200px;
}

.modules-column.left { left: 200px; }
.modules-column.right { right: 200px; }

.module-card {
  padding: 14px;
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  transition: all 0.3s ease;
}

.module-card:hover {
  transform: scale(1.02);
  border-color: rgba(255, 255, 255, 0.2);
}

.module-card.blue { border-left: 3px solid #3B82F6; }
.module-card.pink { border-left: 3px solid #EC4899; }
.module-card.green { border-left: 3px solid #10B981; }
.module-card.orange { border-left: 3px solid #F59E0B; }

.module-icon {
  font-size: 24px;
  margin-bottom: 8px;
}

.module-content h4 {
  font-size: 13px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 8px;
}

.module-content ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.module-content li {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.6);
  padding: 2px 0;
  padding-left: 12px;
  position: relative;
}

.module-content li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: rgba(255, 255, 255, 0.3);
}

.module-status {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 10px;
  padding-top: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 9px;
  color: rgba(255, 255, 255, 0.5);
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  animation: pulse-dot 2s ease-in-out infinite;
}

.status-dot.blue { background: #3B82F6; }
.status-dot.pink { background: #EC4899; }
.status-dot.green { background: #10B981; }
.status-dot.orange { background: #F59E0B; }

@keyframes pulse-dot {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(0.8); }
}

/* Central Software Hub */
.software-hub {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 10;
}

.hub-glow {
  position: absolute;
  width: 250px;
  height: 250px;
  background: radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%);
  border-radius: 50%;
  animation: glow-pulse 3s ease-in-out infinite;
}

@keyframes glow-pulse {
  0%, 100% { transform: scale(1); opacity: 0.5; }
  50% { transform: scale(1.1); opacity: 0.8; }
}

.hub-ring {
  position: absolute;
  border-radius: 50%;
  border: 2px solid;
}

.ring-outer {
  width: 180px;
  height: 180px;
  border-color: rgba(59, 130, 246, 0.3);
  animation: rotate-ring 20s linear infinite;
}

.ring-inner {
  width: 140px;
  height: 140px;
  border-color: rgba(16, 185, 129, 0.3);
  border-style: dashed;
  animation: rotate-ring 15s linear infinite reverse;
}

@keyframes rotate-ring {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.hub-core {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 25px;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(16, 185, 129, 0.2) 100%);
  border: 2px solid rgba(59, 130, 246, 0.4);
  border-radius: 50%;
  width: 120px;
  height: 120px;
  justify-content: center;
}

.hub-logo {
  font-size: 36px;
  margin-bottom: 2px;
}

.hub-name {
  font-size: 14px;
  font-weight: 800;
  letter-spacing: 2px;
  background: linear-gradient(135deg, #60A5FA 0%, #34D399 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hub-version {
  font-size: 9px;
  color: rgba(255, 255, 255, 0.4);
}

.hub-stats {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 15px;
  padding: 10px 20px;
  background: rgba(0, 0, 0, 0.4);
  border-radius: 100px;
  backdrop-filter: blur(10px);
}

.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 14px;
  font-weight: 800;
  color: var(--green);
}

.stat-label {
  font-size: 8px;
  color: rgba(255, 255, 255, 0.5);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.stat-divider {
  width: 1px;
  height: 25px;
  background: rgba(255, 255, 255, 0.2);
}

/* Apps Row */
.apps-row {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 30px;
}

.app-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 12px 20px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  transition: all 0.3s ease;
}

.app-item:hover {
  background: rgba(255, 255, 255, 0.06);
  transform: translateY(-3px);
}

.app-icon {
  font-size: 28px;
}

.app-name {
  font-size: 11px;
  font-weight: 700;
  color: var(--white);
}

.app-desc {
  font-size: 9px;
  color: rgba(255, 255, 255, 0.5);
}

/* Responsive */
@media (max-width: 1200px) {
  .system-diagram {
    transform: scale(0.85);
    transform-origin: center top;
  }
}

@media (max-width: 900px) {
  .system-diagram {
    transform: scale(0.7);
  }
  
  h2 { font-size: 26px; }
}

@media (max-width: 768px) {
  .system-overview-slide {
    padding: 60px 16px 80px;
    min-height: 100vh;
    height: auto;
  }
  
  .title-section {
    margin-bottom: 20px;
  }
  
  .logo-mark {
    padding: 6px 12px;
    gap: 6px;
  }
  
  .logo-icon {
    font-size: 18px;
  }
  
  .logo-text {
    font-size: 12px;
    letter-spacing: 2px;
  }
  
  h2 {
    font-size: 20px !important;
    margin-bottom: 4px;
  }
  
  .subtitle {
    font-size: 9px;
    letter-spacing: 0;
  }
  
  /* Hide complex diagram on mobile, show simplified version */
  .system-diagram {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 15px;
  }
  
  .connections-svg {
    display: none;
  }
  
  .hardware-column,
  .modules-column {
    position: relative;
    top: auto;
    left: auto;
    right: auto;
    width: 100%;
  }
  
  .hardware-column {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
  }
  
  .column-header {
    grid-column: 1 / -1;
    font-size: 8px;
    margin-bottom: 0;
  }
  
  .hardware-item {
    padding: 8px 10px;
    border-radius: 10px;
    gap: 8px;
  }
  
  .hw-icon {
    font-size: 18px;
  }
  
  .hw-name {
    font-size: 9px;
  }
  
  .hw-count {
    font-size: 8px;
  }
  
  .modules-column {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }
  
  .module-card {
    padding: 10px;
    border-radius: 12px;
  }
  
  .module-icon {
    font-size: 18px;
    margin-bottom: 4px;
  }
  
  .module-content h4 {
    font-size: 10px;
    margin-bottom: 4px;
  }
  
  .module-content ul {
    display: none;
  }
  
  .module-status {
    margin-top: 6px;
    padding-top: 6px;
    font-size: 8px;
  }
  
  .status-dot {
    width: 5px;
    height: 5px;
  }
  
  .software-hub {
    position: relative;
    top: auto;
    left: auto;
    transform: none;
    margin: 15px auto;
  }
  
  .hub-glow {
    width: 150px;
    height: 150px;
  }
  
  .hub-ring.ring-outer {
    width: 120px;
    height: 120px;
  }
  
  .hub-ring.ring-inner {
    width: 90px;
    height: 90px;
  }
  
  .hub-core {
    width: 80px;
    height: 80px;
    padding: 15px;
  }
  
  .hub-logo {
    font-size: 24px;
  }
  
  .hub-name {
    font-size: 10px;
    letter-spacing: 1px;
  }
  
  .hub-version {
    font-size: 7px;
  }
  
  .hub-stats {
    padding: 8px 14px;
    gap: 8px;
    margin-top: 10px;
  }
  
  .stat-value {
    font-size: 11px;
  }
  
  .stat-label {
    font-size: 6px;
  }
  
  .stat-divider {
    height: 18px;
  }
  
  .apps-row {
    position: relative;
    bottom: auto;
    left: auto;
    transform: none;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    margin-top: 15px;
  }
  
  .app-item {
    padding: 10px 8px;
    border-radius: 10px;
  }
  
  .app-icon {
    font-size: 20px;
  }
  
  .app-name {
    font-size: 8px;
  }
  
  .app-desc {
    display: none;
  }
}
</style>

