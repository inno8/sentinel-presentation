<script setup>
import { onMounted } from 'vue'
import gsap from 'gsap'

onMounted(() => {
  gsap.fromTo('.title-section',
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
  )
  
  gsap.fromTo('.total-card',
    { opacity: 0, scale: 0.9 },
    { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)', delay: 0.3 }
  )
  
  gsap.fromTo('.breakdown-item',
    { opacity: 0, x: -30 },
    { opacity: 1, x: 0, duration: 0.4, stagger: 0.08, ease: 'power3.out', delay: 0.5 }
  )
  
  gsap.fromTo('.annual-note',
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', delay: 1 }
  )
})
</script>

<template>
  <div class="slide budget-slide">
    <div class="title-section">
      <span class="tag">INVESTISSEMENT</span>
      <h2>Coût <span class="highlight">Total</span></h2>
      <p class="subtitle">Grand hôpital (300+ lits, 4 sorties sécurisées)</p>
    </div>
    
    <div class="content-wrapper">
      <!-- Total Price Card -->
      <div class="total-card">
        <div class="total-price">
          <span class="currency">€</span>
          <span class="amount">16,000</span>
        </div>
        <div class="total-label">Installation complète</div>
      </div>
      
      <!-- Main Content Grid: Breakdown + AMC side by side -->
      <div class="main-grid">
        <!-- Cost Breakdown -->
        <div class="breakdown-section">
          <h3>Détail des coûts</h3>
          
          <div class="breakdown-list">
            <div class="column-header">
              <span class="column-icon">🔧</span>
              <span class="column-title">Matériel</span>
              <span class="column-total">€6,825</span>
            </div>
            
            <div class="breakdown-item">
              <span class="item-name">Serveur + Stockage</span>
              <span class="item-price">€1,680</span>
            </div>
            <div class="breakdown-item">
              <span class="item-name">Onduleur (UPS) + Protection</span>
              <span class="item-price">€400</span>
            </div>
            <div class="breakdown-item">
              <span class="item-name">Réseau WiFi + Switch + Router</span>
              <span class="item-price">€425</span>
            </div>
            <div class="breakdown-item">
              <span class="item-name">Scanners empreintes (8x)</span>
              <span class="item-price">€720</span>
            </div>
            <div class="breakdown-item">
              <span class="item-name">Lecteurs NFC (6x)</span>
              <span class="item-price">€250</span>
            </div>
            <div class="breakdown-item">
              <span class="item-name">Bracelets NFC (1000x)</span>
              <span class="item-price">€1,300</span>
            </div>
            <div class="breakdown-item">
              <span class="item-name">Armoire serveur + Backup</span>
              <span class="item-price">€260</span>
            </div>
            <div class="breakdown-item highlight">
              <span class="item-name">🚪 Sécurité Sorties (4 portes)</span>
              <span class="item-price">€1,580</span>
            </div>
            
            <div class="column-header" style="margin-top: 10px;">
              <span class="column-icon">💻</span>
              <span class="column-title">Logiciels & Services</span>
              <span class="column-total">€6,600</span>
            </div>
            
            <div class="breakdown-item">
              <span class="item-name">Licence Sentinel (perpétuelle)</span>
              <span class="item-price">€4,000</span>
            </div>
            <div class="breakdown-item">
              <span class="item-name">Installation & Configuration</span>
              <span class="item-price">€1,200</span>
            </div>
            <div class="breakdown-item">
              <span class="item-name">Formation personnel (3 jours)</span>
              <span class="item-price">€800</span>
            </div>
            <div class="breakdown-item">
              <span class="item-name">Support 1ère année inclus</span>
              <span class="item-price">€600</span>
            </div>
            
            <div class="column-header subtotal" style="margin-top: 10px;">
              <span class="column-icon">📦</span>
              <span class="column-title">Contingence (~20%)</span>
              <span class="column-total">€2,575</span>
            </div>
          </div>
        </div>
        
        <!-- Annual Maintenance Contract -->
        <div class="annual-section">
          <div class="annual-header">
            <span class="annual-icon">📅</span>
            <span class="annual-title">Maintenance Annuelle (AMC)</span>
            <span class="annual-badge">OBLIGATOIRE</span>
          </div>
          
          <div class="annual-list">
            <div class="annual-item">
              <span class="item-icon">🛠️</span>
              <div class="item-details">
                <span class="item-label">Support Technique</span>
                <span class="item-desc">Assistance à distance, dépannage</span>
              </div>
              <span class="item-cost">€300</span>
            </div>
            
            <div class="annual-item">
              <span class="item-icon">🔄</span>
              <div class="item-details">
                <span class="item-label">Mises à jour Logiciel</span>
                <span class="item-desc">Nouvelles fonctionnalités, sécurité</span>
              </div>
              <span class="item-cost">€400</span>
            </div>
            
            <div class="annual-item">
              <span class="item-icon">📿</span>
              <div class="item-details">
                <span class="item-label">Renouvellement Bracelets</span>
                <span class="item-desc">500 bracelets/an (remplacement)</span>
              </div>
              <span class="item-cost">€650</span>
            </div>
            
            <div class="annual-item bonus">
              <span class="item-icon">🎁</span>
              <div class="item-details">
                <span class="item-label">Réinstallation Gratuite</span>
                <span class="item-desc">Si matériel remplacé (hors garantie)</span>
              </div>
              <span class="item-cost included">Inclus</span>
            </div>
          </div>
          
          <div class="annual-total-box">
            <span class="total-note">💡 1ère année incluse</span>
            <div class="total-price">
              <span class="total-label">Total/an:</span>
              <span class="total-amount">€1,350</span>
            </div>
          </div>
          
          <div class="warranty-note">
            <strong>Garantie matériel:</strong> 2 ans constructeur<br>
            <strong>Après garantie:</strong> Remplacement à charge hôpital, réinstallation gratuite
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
  padding: 35px 60px;
  position: relative;
  overflow: hidden;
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
  margin-bottom: 10px;
}

h2 {
  font-size: 36px;
  font-weight: 800;
  color: var(--white);
  margin-bottom: 6px;
}

.highlight { color: var(--green); }

.subtitle {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.5);
}

.content-wrapper {
  width: 100%;
  max-width: 1000px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  z-index: 1;
}

/* Total Card */
.total-card {
  text-align: center;
  padding: 25px 40px;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(59, 130, 246, 0.1) 100%);
  border: 2px solid rgba(16, 185, 129, 0.4);
  border-radius: 24px;
}

.total-price {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 8px;
}

.currency {
  font-size: 36px;
  font-weight: 700;
  color: var(--green);
}

.amount {
  font-size: 72px;
  font-weight: 900;
  color: var(--white);
}

.total-label {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.6);
  margin-top: 5px;
}

/* Breakdown Section */
/* Main Grid - Breakdown + AMC side by side */
.main-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 20px;
}

.breakdown-section {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 16px;
}

.breakdown-section h3 {
  font-size: 12px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
  letter-spacing: 2px;
  margin-bottom: 12px;
  text-align: center;
}

.breakdown-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.column-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  background: rgba(59, 130, 246, 0.1);
  border-radius: 8px;
  margin-bottom: 4px;
}

.column-header.subtotal {
  background: rgba(245, 158, 11, 0.1);
}

.column-icon {
  font-size: 14px;
}

.column-title {
  flex: 1;
  font-size: 11px;
  font-weight: 700;
  color: var(--white);
}

.column-total {
  font-size: 12px;
  font-weight: 800;
  color: var(--blue-light);
}

.column-header.subtotal .column-total {
  color: #F59E0B;
}

.breakdown-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 5px 10px;
  border-radius: 6px;
  transition: all 0.2s ease;
}

.breakdown-item:hover {
  background: rgba(255, 255, 255, 0.03);
}

.breakdown-item.highlight {
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.2);
}

.item-name {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.7);
}

.item-price {
  font-size: 10px;
  font-weight: 700;
  color: var(--white);
}

/* Annual Maintenance Contract Section */
.annual-section {
  background: rgba(59, 130, 246, 0.08);
  border: 1px solid rgba(59, 130, 246, 0.25);
  border-radius: 16px;
  padding: 16px;
  display: flex;
  flex-direction: column;
}

.annual-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.annual-icon {
  font-size: 18px;
}

.annual-title {
  font-size: 12px;
  font-weight: 700;
  color: var(--white);
  flex: 1;
}

.annual-badge {
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 1px;
  padding: 3px 8px;
  background: rgba(59, 130, 246, 0.3);
  color: var(--blue-light);
  border-radius: 100px;
}

.annual-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.annual-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 10px;
  transition: all 0.2s ease;
}

.annual-item:hover {
  background: rgba(255, 255, 255, 0.06);
}

.annual-item.bonus {
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.2);
}

.annual-item .item-icon {
  font-size: 20px;
}

.annual-item .item-details {
  display: flex;
  flex-direction: column;
  gap: 1px;
  flex: 1;
}

.annual-item .item-label {
  font-size: 11px;
  font-weight: 700;
  color: var(--white);
}

.annual-item .item-desc {
  font-size: 9px;
  color: rgba(255, 255, 255, 0.5);
}

.annual-item .item-cost {
  font-size: 14px;
  font-weight: 800;
  color: var(--blue-light);
}

.annual-item .item-cost.included {
  color: var(--green);
  font-size: 11px;
}

.annual-total-box {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  margin-top: 10px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 10px;
}

.annual-total-box .total-note {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.5);
}

.annual-total-box .total-price {
  display: flex;
  align-items: center;
  gap: 8px;
}

.annual-total-box .total-label {
  font-size: 11px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.7);
}

.annual-total-box .total-amount {
  font-size: 22px;
  font-weight: 800;
  color: var(--blue-light);
}

.warranty-note {
  margin-top: 10px;
  padding: 10px;
  background: rgba(255, 255, 255, 0.02);
  border-radius: 8px;
  font-size: 9px;
  color: rgba(255, 255, 255, 0.5);
  line-height: 1.5;
}

.warranty-note strong {
  color: rgba(255, 255, 255, 0.7);
}

/* Responsive */
@media (max-width: 1024px) {
  .main-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  
  .amount {
    font-size: 56px;
  }
}

@media (max-width: 768px) {
  .budget-slide {
    padding: 60px 16px 80px;
    min-height: 100vh;
    height: auto;
  }
  
  .title-section {
    margin-bottom: 12px;
  }
  
  h2 {
    font-size: 22px !important;
  }
  
  .subtitle {
    font-size: 11px;
  }
  
  .total-card {
    padding: 16px;
    border-radius: 16px;
  }
  
  .total-price {
    gap: 4px;
  }
  
  .amount {
    font-size: 48px;
  }
  
  .currency {
    font-size: 28px;
  }
  
  .total-label {
    font-size: 12px;
    margin-top: 4px;
  }
  
  .main-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  
  .breakdown-section,
  .annual-section {
    padding: 12px;
    border-radius: 12px;
  }
  
  .breakdown-section h3 {
    font-size: 10px;
    margin-bottom: 10px;
  }
  
  .breakdown-list {
    gap: 4px;
  }
  
  .column-header {
    padding: 6px 8px;
    gap: 6px;
    border-radius: 6px;
  }
  
  .column-icon {
    font-size: 12px;
  }
  
  .column-title {
    font-size: 9px;
  }
  
  .column-total {
    font-size: 10px;
  }
  
  .breakdown-item {
    padding: 4px 8px;
  }
  
  .item-name {
    font-size: 9px;
  }
  
  .item-price {
    font-size: 9px;
  }
  
  .annual-header {
    margin-bottom: 10px;
  }
  
  .annual-icon {
    font-size: 16px;
  }
  
  .annual-title {
    font-size: 11px;
  }
  
  .annual-badge {
    font-size: 7px;
    padding: 2px 6px;
  }
  
  .annual-list {
    gap: 8px;
  }
  
  .annual-item {
    padding: 10px;
    gap: 10px;
    border-radius: 8px;
  }
  
  .annual-item .item-icon {
    font-size: 18px;
  }
  
  .annual-item .item-label {
    font-size: 10px;
  }
  
  .annual-item .item-desc {
    font-size: 8px;
  }
  
  .annual-item .item-cost {
    font-size: 13px;
  }
  
  .annual-item .item-cost.included {
    font-size: 10px;
  }
  
  .annual-total-box {
    padding: 10px;
    flex-direction: row;
    justify-content: space-between;
    border-radius: 8px;
    margin-top: 8px;
  }
  
  .annual-total-box .total-note {
    font-size: 9px;
  }
  
  .annual-total-box .total-label {
    font-size: 10px;
  }
  
  .annual-total-box .total-amount {
    font-size: 18px;
  }
  
  .warranty-note {
    font-size: 8px;
    padding: 8px;
    margin-top: 8px;
    border-radius: 6px;
  }
}
</style>
