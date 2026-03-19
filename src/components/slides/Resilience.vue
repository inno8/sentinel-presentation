<script setup>
import { onMounted } from 'vue'
import gsap from 'gsap'

onMounted(() => {
  gsap.fromTo('.title-section',
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
  )
  
  gsap.fromTo('.pillar-card',
    { opacity: 0, y: 40, scale: 0.9 },
    { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.15, ease: 'back.out(1.7)', delay: 0.3 }
  )
  
  gsap.fromTo('.comparison-row',
    { opacity: 0, x: -30 },
    { opacity: 1, x: 0, duration: 0.4, stagger: 0.1, ease: 'power3.out', delay: 0.8 }
  )
  
  gsap.fromTo('.badge-africa',
    { opacity: 0, scale: 0.5 },
    { opacity: 1, scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.5)', delay: 1.2 }
  )
})
</script>

<template>
  <div class="slide resilience-slide">
    <div class="title-section">
      <span class="tag">RÉSILIENCE</span>
      <h2>Conçu pour <span class="highlight">l'Afrique</span></h2>
      <p class="subtitle">Fonctionne quand les autres échouent</p>
    </div>
    
    <div class="content-wrapper">
      <!-- 4 Pillars -->
      <div class="pillars-grid">
        <div class="pillar-card">
          <div class="pillar-icon">
            <span class="icon">🔋</span>
            <div class="icon-pulse"></div>
          </div>
          <h3>4h Autonomie</h3>
          <p>Batterie de secours intégrée. Coupure de courant? Le système continue.</p>
          <div class="pillar-stat">
            <span class="stat-value">0</span>
            <span class="stat-label">interruption</span>
          </div>
        </div>
        
        <div class="pillar-card">
          <div class="pillar-icon">
            <span class="icon">📡</span>
            <div class="icon-pulse"></div>
          </div>
          <h3>Réseau Local</h3>
          <p>Serveur sur place. Pas besoin d'internet pour fonctionner.</p>
          <div class="pillar-stat">
            <span class="stat-value">0%</span>
            <span class="stat-label">dépendance internet</span>
          </div>
        </div>
        
        <div class="pillar-card">
          <div class="pillar-icon">
            <span class="icon">⚡</span>
            <div class="icon-pulse"></div>
          </div>
          <h3>Ultra-Rapide</h3>
          <p>Vérification instantanée. Pas d'attente, pas de chargement.</p>
          <div class="pillar-stat">
            <span class="stat-value">&lt;1s</span>
            <span class="stat-label">temps de réponse</span>
          </div>
        </div>
        
        <div class="pillar-card">
          <div class="pillar-icon">
            <span class="icon">📱</span>
            <div class="icon-pulse"></div>
          </div>
          <h3>Mode Hors-Ligne</h3>
          <p>Données en cache sur chaque appareil. WiFi coupé? Ça marche encore.</p>
          <div class="pillar-stat">
            <span class="stat-value">100%</span>
            <span class="stat-label">disponibilité</span>
          </div>
        </div>
      </div>
      
      <!-- Comparison -->
      <div class="comparison-section">
        <div class="comparison-header">
          <span></span>
          <span class="col-header bad">Systèmes Cloud</span>
          <span class="col-header good">Sentinel Local</span>
        </div>
        
        <div class="comparison-row">
          <span class="row-label">Coupure électrique</span>
          <span class="cell bad">❌ Arrêt total</span>
          <span class="cell good">✅ Continue 4h+</span>
        </div>
        
        <div class="comparison-row">
          <span class="row-label">Internet instable</span>
          <span class="cell bad">❌ Lenteur, erreurs</span>
          <span class="cell good">✅ Pas d'impact</span>
        </div>
        
        <div class="comparison-row">
          <span class="row-label">Panne internet</span>
          <span class="cell bad">❌ Système bloqué</span>
          <span class="cell good">✅ 100% fonctionnel</span>
        </div>
        
        <div class="comparison-row">
          <span class="row-label">Temps de réponse</span>
          <span class="cell bad">⏳ 2-5 secondes</span>
          <span class="cell good">⚡ Instantané</span>
        </div>
        
        <div class="comparison-row">
          <span class="row-label">Coûts mensuels</span>
          <span class="cell bad">💸 €50-200/mois</span>
          <span class="cell good">✅ €0</span>
        </div>
      </div>
      
      <!-- Africa Badge -->
      <div class="badge-africa">
        <div class="badge-icon">🌍</div>
        <div class="badge-text">
          <span class="badge-title">Architecture Africaine</span>
          <span class="badge-subtitle">Conçue pour les réalités du terrain</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.resilience-slide {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: linear-gradient(135deg, #0F172A 0%, #1E3A5F 100%);
  padding: 40px 60px;
  position: relative;
  overflow: hidden;
}

/* Background pattern */
.resilience-slide::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: 
    radial-gradient(circle at 20% 80%, rgba(16, 185, 129, 0.1) 0%, transparent 40%),
    radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 40%);
  pointer-events: none;
}

.title-section {
  text-align: center;
  margin-bottom: 30px;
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
  font-size: 40px;
  font-weight: 800;
  color: var(--white);
  margin-bottom: 8px;
}

.highlight { color: var(--green); }

.subtitle {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.6);
}

.content-wrapper {
  width: 100%;
  max-width: 1100px;
  display: flex;
  flex-direction: column;
  gap: 25px;
  z-index: 1;
}

/* Pillars Grid */
.pillars-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.pillar-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 24px 20px;
  text-align: center;
  transition: all 0.3s ease;
}

.pillar-card:hover {
  transform: translateY(-5px);
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(16, 185, 129, 0.3);
}

.pillar-icon {
  position: relative;
  display: inline-flex;
  margin-bottom: 12px;
}

.pillar-icon .icon {
  font-size: 36px;
  z-index: 1;
  position: relative;
}

.icon-pulse {
  position: absolute;
  inset: -10px;
  border-radius: 50%;
  background: rgba(16, 185, 129, 0.2);
  animation: pulse 2s ease-out infinite;
}

@keyframes pulse {
  0% { transform: scale(0.8); opacity: 1; }
  100% { transform: scale(1.5); opacity: 0; }
}

.pillar-card h3 {
  font-size: 16px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 8px;
}

.pillar-card p {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  line-height: 1.5;
  margin-bottom: 12px;
}

.pillar-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px;
  background: rgba(16, 185, 129, 0.1);
  border-radius: 10px;
}

.stat-value {
  font-size: 24px;
  font-weight: 800;
  color: var(--green);
}

.stat-label {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.5);
  text-transform: uppercase;
  letter-spacing: 1px;
}

/* Comparison Section */
.comparison-section {
  background: rgba(0, 0, 0, 0.3);
  border-radius: 16px;
  padding: 20px;
  overflow: hidden;
}

.comparison-header {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr;
  gap: 10px;
  margin-bottom: 10px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.col-header {
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  text-align: center;
  padding: 8px;
  border-radius: 8px;
}

.col-header.bad {
  background: rgba(239, 68, 68, 0.15);
  color: #F87171;
}

.col-header.good {
  background: rgba(16, 185, 129, 0.15);
  color: var(--green);
}

.comparison-row {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr;
  gap: 10px;
  padding: 8px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.comparison-row:last-child {
  border-bottom: none;
}

.row-label {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.8);
  display: flex;
  align-items: center;
}

.cell {
  font-size: 12px;
  text-align: center;
  padding: 6px 10px;
  border-radius: 6px;
}

.cell.bad {
  background: rgba(239, 68, 68, 0.1);
  color: #FCA5A5;
}

.cell.good {
  background: rgba(16, 185, 129, 0.1);
  color: var(--green);
}

/* Africa Badge */
.badge-africa {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  padding: 16px 30px;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(59, 130, 246, 0.15) 100%);
  border: 1px solid rgba(16, 185, 129, 0.3);
  border-radius: 100px;
  margin: 0 auto;
}

.badge-icon {
  font-size: 32px;
}

.badge-text {
  display: flex;
  flex-direction: column;
}

.badge-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--white);
}

.badge-subtitle {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
}

/* Responsive */
@media (max-width: 1024px) {
  .pillars-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  h2 { font-size: 32px; }
}

@media (max-width: 768px) {
  .pillars-grid {
    grid-template-columns: 1fr;
  }
  
  .comparison-section {
    font-size: 11px;
  }
}
</style>

