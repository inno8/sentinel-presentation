<script setup>
import { onMounted } from 'vue'
import gsap from 'gsap'

onMounted(() => {
  gsap.fromTo('.title-section',
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
  )
  
  gsap.fromTo('.budget-card',
    { opacity: 0, y: 40, scale: 0.9 },
    { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.15, ease: 'back.out(1.7)', delay: 0.3 }
  )
  
  gsap.fromTo('.includes-item',
    { opacity: 0, x: -20 },
    { opacity: 1, x: 0, duration: 0.3, stagger: 0.08, ease: 'power3.out', delay: 0.6 }
  )
  
  gsap.fromTo('.roi-section',
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', delay: 1 }
  )
})
</script>

<template>
  <div class="slide budget-slide">
    <div class="title-section">
      <span class="tag">INVESTISSEMENT</span>
      <h2>Solution <span class="highlight">complète</span></h2>
      <p class="subtitle">Tout inclus, pas de frais cachés</p>
    </div>
    
    <div class="content-wrapper">
      <!-- Main Price Card -->
      <div class="price-section">
        <div class="budget-card main-card">
          <div class="card-header">
            <span class="card-badge">HÔPITAL MOYEN</span>
            <span class="card-spec">100-300 lits • ~2000 naissances/an</span>
          </div>
          
          <div class="price-display">
            <span class="currency">€</span>
            <span class="amount">11,000</span>
            <span class="period">installation complète</span>
          </div>
          
          <div class="includes-list">
            <div class="includes-section">
              <h4>🖥️ Infrastructure</h4>
              <div class="includes-item">
                <span class="check">✓</span>
                <span>Serveur sécurisé (4h autonomie)</span>
              </div>
              <div class="includes-item">
                <span class="check">✓</span>
                <span>Réseau WiFi dédié</span>
              </div>
              <div class="includes-item">
                <span class="check">✓</span>
                <span>Onduleur (UPS)</span>
              </div>
            </div>
            
            <div class="includes-section">
              <h4>📱 Équipements</h4>
              <div class="includes-item">
                <span class="check">✓</span>
                <span>6 scanners d'empreintes</span>
              </div>
              <div class="includes-item">
                <span class="check">✓</span>
                <span>4 lecteurs NFC</span>
              </div>
              <div class="includes-item">
                <span class="check">✓</span>
                <span>700 bracelets (mère + bébé)</span>
              </div>
            </div>
            
            <div class="includes-section">
              <h4>💻 Logiciels & Services</h4>
              <div class="includes-item">
                <span class="check">✓</span>
                <span>Applications bureau + mobile</span>
              </div>
              <div class="includes-item">
                <span class="check">✓</span>
                <span>Installation sur site</span>
              </div>
              <div class="includes-item">
                <span class="check">✓</span>
                <span>Formation du personnel (3 jours)</span>
              </div>
              <div class="includes-item">
                <span class="check">✓</span>
                <span>Support 1 an inclus</span>
              </div>
            </div>
          </div>
          
          <div class="hospital-provides">
            <span class="provides-label">L'hôpital fournit:</span>
            <span class="provides-items">Ordinateurs (4x) • Téléphones NFC (7x)</span>
          </div>
        </div>
        
        <!-- Side Cards -->
        <div class="side-cards">
          <div class="budget-card small-card">
            <div class="card-badge small">PETIT HÔPITAL</div>
            <div class="small-price">
              <span class="currency">€</span>
              <span class="amount">8,000</span>
            </div>
            <span class="card-spec">&lt;100 lits</span>
          </div>
          
          <div class="budget-card small-card">
            <div class="card-badge small">GRAND HÔPITAL</div>
            <div class="small-price">
              <span class="currency">€</span>
              <span class="amount">15,000</span>
            </div>
            <span class="card-spec">300+ lits</span>
          </div>
          
          <div class="budget-card small-card annual">
            <div class="card-badge small">ANNUEL</div>
            <div class="small-price">
              <span class="currency">€</span>
              <span class="amount">1,000</span>
              <span class="per-year">/an</span>
            </div>
            <span class="card-spec">Après année 1</span>
          </div>
        </div>
      </div>
      
      <!-- ROI Section -->
      <div class="roi-section">
        <div class="roi-card">
          <div class="roi-icon">💰</div>
          <div class="roi-content">
            <span class="roi-title">Retour sur investissement</span>
            <span class="roi-text">Coût d'UN incident de vol: <strong>€20,000 - €90,000</strong></span>
            <span class="roi-highlight">HMS se rentabilise avec 1 incident évité</span>
          </div>
        </div>
        
        <div class="roi-card">
          <div class="roi-icon">📊</div>
          <div class="roi-content">
            <span class="roi-title">Zéro frais cloud</span>
            <span class="roi-text">Systèmes cloud: <strong>€50-200/mois</strong> = €600-2400/an</span>
            <span class="roi-highlight">HMS local: €0/mois de frais internet</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.budget-slide {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: linear-gradient(180deg, #0F172A 0%, #1E293B 100%);
  padding: 40px 60px;
  position: relative;
  overflow: hidden;
}

.title-section {
  text-align: center;
  margin-bottom: 25px;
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
  color: rgba(255, 255, 255, 0.6);
}

.content-wrapper {
  width: 100%;
  max-width: 1100px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  z-index: 1;
}

/* Price Section */
.price-section {
  display: grid;
  grid-template-columns: 1.5fr 0.5fr;
  gap: 20px;
}

/* Budget Cards */
.budget-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 24px;
  transition: all 0.3s ease;
}

.budget-card:hover {
  border-color: rgba(16, 185, 129, 0.3);
}

.main-card {
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(59, 130, 246, 0.05) 100%);
  border-color: rgba(16, 185, 129, 0.3);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.card-badge {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
  padding: 6px 12px;
  background: rgba(16, 185, 129, 0.2);
  color: var(--green);
  border-radius: 100px;
}

.card-badge.small {
  font-size: 9px;
  padding: 4px 8px;
}

.card-spec {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
}

/* Price Display */
.price-display {
  display: flex;
  align-items: baseline;
  gap: 5px;
  margin-bottom: 20px;
}

.currency {
  font-size: 24px;
  font-weight: 700;
  color: var(--green);
}

.amount {
  font-size: 48px;
  font-weight: 800;
  color: var(--white);
}

.period {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.5);
  margin-left: 10px;
}

/* Includes List */
.includes-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 20px;
}

.includes-section h4 {
  font-size: 12px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 10px;
}

.includes-item {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.check {
  color: var(--green);
  font-weight: 700;
}

.includes-item span:last-child {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.7);
}

/* Hospital Provides */
.hospital-provides {
  padding-top: 15px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  gap: 10px;
}

.provides-label {
  font-size: 11px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.5);
}

.provides-items {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.7);
}

/* Side Cards */
.side-cards {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.small-card {
  text-align: center;
  padding: 15px;
}

.small-price {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 3px;
  margin: 8px 0;
}

.small-price .currency {
  font-size: 16px;
}

.small-price .amount {
  font-size: 28px;
}

.small-price .per-year {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
}

.small-card.annual {
  background: rgba(59, 130, 246, 0.1);
  border-color: rgba(59, 130, 246, 0.3);
}

.small-card.annual .card-badge {
  background: rgba(59, 130, 246, 0.2);
  color: var(--blue-light);
}

/* ROI Section */
.roi-section {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.roi-card {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 16px;
}

.roi-icon {
  font-size: 32px;
}

.roi-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.roi-title {
  font-size: 13px;
  font-weight: 700;
  color: var(--white);
}

.roi-text {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.6);
}

.roi-text strong {
  color: #F87171;
}

.roi-highlight {
  font-size: 12px;
  font-weight: 700;
  color: var(--green);
}

/* Responsive */
@media (max-width: 1024px) {
  .price-section {
    grid-template-columns: 1fr;
  }
  
  .side-cards {
    flex-direction: row;
  }
  
  .includes-list {
    grid-template-columns: 1fr;
  }
  
  .roi-section {
    grid-template-columns: 1fr;
  }
}
</style>
