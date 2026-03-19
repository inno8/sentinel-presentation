<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'

const content = ref(null)
const shield = ref(null)

onMounted(() => {
  gsap.fromTo(shield.value, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' })
  gsap.fromTo(content.value, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', delay: 0.3 })
})
</script>

<template>
  <div class="slide security-slide">
    <!-- Background pattern -->
    <div class="bg-pattern"></div>
    
    <div class="content-wrapper">
      <div ref="shield" class="shield-visual">
        <div class="shield-icon">
          🛡️
          <div class="shield-ring"></div>
          <div class="shield-ring delay"></div>
        </div>
      </div>
      
      <div ref="content" class="text-content">
        <span class="tag">SÉCURITÉ & CONFIDENTIALITÉ</span>
        <h2>Vos données <span class="highlight">sont vôtres</span></h2>
        
        <div class="security-features">
          <div class="security-item">
            <div class="item-icon">🔒</div>
            <div class="item-content">
              <strong>Stockage local</strong>
              <span>Données sur votre serveur, jamais dans le cloud</span>
            </div>
          </div>
          
          <div class="security-item">
            <div class="item-icon">🛡️</div>
            <div class="item-content">
              <strong>Cryptage niveau militaire</strong>
              <span>AES-256 pour toutes les données sensibles</span>
            </div>
          </div>
          
          <div class="security-item">
            <div class="item-icon">👥</div>
            <div class="item-content">
              <strong>Contrôle d'accès strict</strong>
              <span>Personnel autorisé uniquement avec authentification</span>
            </div>
          </div>
        </div>
        
        <div class="guarantee-box">
          <span class="guarantee-icon">✓</span>
          <div class="guarantee-text">
            <strong>Notre garantie:</strong>
            <span>Nous n'avons jamais accès à vos données patient</span>
          </div>
        </div>
        
        <!-- Regulatory Compliance -->
        <div class="compliance-section">
          <div class="compliance-header">
            <span class="compliance-icon">⚖️</span>
            <span class="compliance-title">Conformité Réglementaire</span>
          </div>
          <div class="compliance-grid">
            <div class="compliance-item">
              <span class="flag">🇹🇬</span>
              <div class="compliance-info">
                <strong>Loi N° 2019-014</strong>
                <span>Protection des Données Personnelles du Togo</span>
              </div>
            </div>
            <div class="compliance-item">
              <span class="flag">🌍</span>
              <div class="compliance-info">
                <strong>Convention de Malabo</strong>
                <span>Union Africaine - Cybersécurité</span>
              </div>
            </div>
            <div class="compliance-item">
              <span class="flag">🏛️</span>
              <div class="compliance-info">
                <strong>IPDCP</strong>
                <span>Instance de Protection des Données (Togo)</span>
              </div>
            </div>
            <div class="compliance-item">
              <span class="flag">🌐</span>
              <div class="compliance-info">
                <strong>CEDEAO/ECOWAS</strong>
                <span>Acte Additionnel Protection Données</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.security-slide {
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #0F172A 0%, #020617 100%);
  position: relative;
  overflow: hidden;
}

.bg-pattern {
  position: absolute;
  inset: 0;
  background-image: 
    radial-gradient(circle at 20% 80%, rgba(16, 185, 129, 0.1) 0%, transparent 40%),
    radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 40%);
  pointer-events: none;
}

.content-wrapper {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 100px;
  max-width: 1300px;
  width: 90%;
  align-items: center;
}

.shield-visual {
  display: flex;
  justify-content: center;
  align-items: center;
}

.shield-icon {
  font-size: 180px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.shield-ring {
  position: absolute;
  width: 300px;
  height: 300px;
  border: 2px solid rgba(16, 185, 129, 0.3);
  border-radius: 50%;
  animation: pulse-ring 3s ease-out infinite;
}

.shield-ring.delay {
  animation-delay: 1.5s;
}

@keyframes pulse-ring {
  0% { transform: scale(0.8); opacity: 0.8; }
  100% { transform: scale(1.4); opacity: 0; }
}

.text-content {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.tag {
  display: inline-flex;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  padding: 8px 16px;
  border-radius: 100px;
  background: rgba(16, 185, 129, 0.15);
  color: var(--green);
  border: 1px solid rgba(16, 185, 129, 0.3);
  width: fit-content;
}

h2 {
  font-size: 52px;
  font-weight: 800;
  color: var(--white);
  line-height: 1.2;
}

.highlight { color: var(--green); }

.security-features {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.security-item {
  display: flex;
  gap: 20px;
  padding: 24px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  transition: all 0.3s ease;
}

.security-item:hover {
  background: rgba(255, 255, 255, 0.06);
  transform: translateX(8px);
}

.item-icon {
  font-size: 32px;
  flex-shrink: 0;
}

.item-content {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.item-content strong {
  font-size: 18px;
  color: var(--white);
}

.item-content span {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.5);
}

.guarantee-box {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 24px;
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.3);
  border-radius: 16px;
  margin-top: 16px;
}

.guarantee-icon {
  width: 48px;
  height: 48px;
  background: var(--green);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: var(--white);
  flex-shrink: 0;
}

.guarantee-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.guarantee-text strong {
  font-size: 16px;
  color: var(--green);
}

.guarantee-text span {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
}

/* Compliance Section */
.compliance-section {
  margin-top: 24px;
  padding: 20px;
  background: rgba(59, 130, 246, 0.08);
  border: 1px solid rgba(59, 130, 246, 0.2);
  border-radius: 16px;
}

.compliance-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.compliance-icon {
  font-size: 24px;
}

.compliance-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--blue-light);
  letter-spacing: 1px;
  text-transform: uppercase;
}

.compliance-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.compliance-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 10px;
  transition: all 0.3s ease;
}

.compliance-item:hover {
  background: rgba(255, 255, 255, 0.06);
}

.flag {
  font-size: 22px;
}

.compliance-info {
  display: flex;
  flex-direction: column;
}

.compliance-info strong {
  font-size: 12px;
  font-weight: 700;
  color: var(--white);
}

.compliance-info span {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.5);
}

@media (max-width: 1024px) {
  .content-wrapper {
    grid-template-columns: 1fr;
    gap: 60px;
    text-align: center;
  }
  
  .shield-icon { font-size: 120px; }
  h2 { font-size: 40px; }
  
  .security-item { text-align: left; }
  .guarantee-box { text-align: left; }
  .compliance-section { text-align: left; }
  .compliance-grid { grid-template-columns: 1fr; }
}

@media (max-width: 768px) {
  .security-slide {
    padding: 60px 16px 80px;
    min-height: 100vh;
    height: auto;
  }
  
  .content-wrapper {
    grid-template-columns: 1fr;
    gap: 20px;
    width: 100%;
  }
  
  .shield-visual {
    display: none;
  }
  
  .text-content {
    gap: 16px;
  }
  
  .tag {
    font-size: 9px;
    padding: 5px 12px;
  }
  
  h2 {
    font-size: 22px !important;
    line-height: 1.3;
  }
  
  .security-features {
    gap: 10px;
  }
  
  .security-item {
    padding: 14px;
    gap: 12px;
    border-radius: 12px;
  }
  
  .security-item:hover {
    transform: none;
  }
  
  .item-icon {
    font-size: 24px;
  }
  
  .item-content strong {
    font-size: 14px;
  }
  
  .item-content span {
    font-size: 11px;
  }
  
  .guarantee-box {
    padding: 14px;
    gap: 12px;
    border-radius: 12px;
    margin-top: 10px;
  }
  
  .guarantee-icon {
    width: 36px;
    height: 36px;
    font-size: 18px;
  }
  
  .guarantee-text strong {
    font-size: 13px;
  }
  
  .guarantee-text span {
    font-size: 11px;
  }
  
  .compliance-section {
    margin-top: 16px;
    padding: 14px;
    border-radius: 12px;
  }
  
  .compliance-header {
    margin-bottom: 12px;
  }
  
  .compliance-icon {
    font-size: 18px;
  }
  
  .compliance-title {
    font-size: 11px;
  }
  
  .compliance-grid {
    grid-template-columns: 1fr;
    gap: 8px;
  }
  
  .compliance-item {
    padding: 10px;
    gap: 8px;
  }
  
  .flag {
    font-size: 18px;
  }
  
  .compliance-info strong {
    font-size: 11px;
  }
  
  .compliance-info span {
    font-size: 9px;
  }
}
</style>

