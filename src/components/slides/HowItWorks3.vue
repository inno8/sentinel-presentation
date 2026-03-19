<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'
import securityImage from '../../assets/images/security-scan.png'

const content = ref(null)
const phone = ref(null)

onMounted(() => {
  gsap.fromTo(content.value, { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out' })
  gsap.fromTo(phone.value, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.3 })
})
</script>

<template>
  <div class="slide how-slide">
    <div class="step-indicator">
      <span class="step-number">03</span>
      <span class="step-divider">/</span>
      <span class="step-total">03</span>
    </div>
    
    <!-- Background image -->
    <div class="bg-image">
      <img :src="securityImage" alt="Security scan" />
      <div class="bg-overlay"></div>
    </div>
    
    <div class="content-wrapper">
      <div ref="content" class="text-content">
        <span class="tag step">ÉTAPE 3</span>
        <h2>Vérification <span class="highlight">à la sortie</span></h2>
        
        <div class="steps-list">
          <div class="step-item">
            <span class="step-bullet">📱</span>
            <div class="step-text">
              <strong>La sécurité scanne le bracelet</strong>
              <span>Avec un simple smartphone</span>
            </div>
          </div>
          
          <div class="step-item">
            <span class="step-bullet">✓</span>
            <div class="step-text">
              <strong>Le système répond OUI ou NON</strong>
              <span>Décision instantanée et claire</span>
            </div>
          </div>
          
          <div class="step-item highlight-item">
            <span class="step-bullet time">⚡</span>
            <div class="step-text">
              <strong>&lt;10 secondes</strong>
              <span>Par vérification complète</span>
            </div>
          </div>
        </div>
      </div>
      
      <div ref="phone" class="phone-mockup">
        <div class="phone-frame">
          <div class="phone-notch"></div>
          <div class="phone-screen success">
            <div class="screen-icon">✓</div>
            <h3>AUTORISÉ</h3>
            <div class="patient-info">
              <div class="info-row">
                <span class="label">Mère:</span>
                <span class="value">Amara Mensah</span>
              </div>
              <div class="info-row">
                <span class="label">Bébé:</span>
                <span class="value">Bébé Mensah</span>
              </div>
              <div class="info-row">
                <span class="label">Liaison:</span>
                <span class="value status">✓ Confirmée</span>
              </div>
            </div>
            <div class="scan-next">
              <span>📱</span>
              Scanner suivant
            </div>
          </div>
        </div>
        
        <!-- Glow effect -->
        <div class="phone-glow"></div>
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
  overflow: hidden;
}

.bg-image {
  position: absolute;
  inset: 0;
}

.bg-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.4;
}

.bg-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.7) 100%);
}

.step-indicator {
  position: absolute;
  top: 60px;
  left: 60px;
  display: flex;
  align-items: baseline;
  gap: 4px;
  z-index: 2;
}

.step-number {
  font-size: 48px;
  font-weight: 900;
  color: var(--orange);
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
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  max-width: 1400px;
  width: 90%;
  margin: 0 auto;
  align-items: center;
  position: relative;
  z-index: 1;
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
  background: rgba(249, 115, 22, 0.15);
  color: var(--orange);
  border: 1px solid rgba(249, 115, 22, 0.3);
}

h2 {
  font-size: 48px;
  font-weight: 800;
  color: var(--white);
  line-height: 1.2;
}

.highlight { color: var(--orange); }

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
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
}

.step-item.highlight-item {
  background: rgba(16, 185, 129, 0.1);
  border-color: rgba(16, 185, 129, 0.3);
}

.step-bullet {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(249, 115, 22, 0.2);
  color: var(--orange);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  flex-shrink: 0;
}

.step-bullet.time {
  background: rgba(16, 185, 129, 0.2);
  color: var(--green);
}

.step-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.step-text strong {
  font-size: 17px;
  color: var(--white);
}

.step-text span {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.5);
}

.phone-mockup {
  display: flex;
  justify-content: center;
  position: relative;
}

.phone-frame {
  width: 320px;
  background: #0F0F0F;
  border-radius: 48px;
  padding: 12px;
  position: relative;
  box-shadow: 0 40px 80px rgba(0, 0, 0, 0.5);
}

.phone-notch {
  width: 120px;
  height: 32px;
  background: #0F0F0F;
  border-radius: 20px;
  position: absolute;
  top: 12px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
}

.phone-screen {
  background: linear-gradient(180deg, #059669 0%, #047857 100%);
  border-radius: 40px;
  padding: 80px 24px 40px;
  text-align: center;
  min-height: 580px;
}

.phone-screen.success {
  background: linear-gradient(180deg, #059669 0%, #047857 100%);
}

.screen-icon {
  width: 100px;
  height: 100px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 56px;
  margin: 0 auto 24px;
  color: var(--white);
  animation: pulse-success 2s ease-in-out infinite;
}

@keyframes pulse-success {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.phone-screen h3 {
  font-size: 36px;
  font-weight: 900;
  color: var(--white);
  margin-bottom: 32px;
  letter-spacing: 4px;
}

.patient-info {
  background: rgba(255, 255, 255, 0.15);
  border-radius: 20px;
  padding: 24px;
  margin-bottom: 32px;
}

.info-row {
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.info-row:last-child {
  border-bottom: none;
}

.info-row .label {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
}

.info-row .value {
  font-size: 14px;
  font-weight: 600;
  color: var(--white);
}

.info-row .value.status {
  color: #86EFAC;
}

.scan-next {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 18px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  font-weight: 600;
  color: var(--white);
}

.phone-glow {
  position: absolute;
  inset: -40px;
  background: radial-gradient(ellipse, rgba(16, 185, 129, 0.3) 0%, transparent 70%);
  filter: blur(40px);
  z-index: -1;
}

@media (max-width: 1024px) {
  .content-wrapper {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  h2 { font-size: 36px; }
  
  .phone-frame { width: 280px; }
  .phone-screen { min-height: 480px; padding: 60px 20px 32px; }
}
</style>

