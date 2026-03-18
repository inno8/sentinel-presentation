<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'
import nurseImage from '../../assets/images/nurse-tablet.png'

const content = ref(null)
const mockup = ref(null)

onMounted(() => {
  gsap.fromTo(content.value, { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out' })
  gsap.fromTo(mockup.value, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', delay: 0.2 })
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
              <strong>Collecte des informations</strong>
              <span>Nom, ID, photo du patient</span>
            </div>
          </div>
          
          <div class="step-item">
            <span class="step-bullet">2</span>
            <div class="step-text">
              <strong>Attribution du bracelet NFC</strong>
              <span>Scan et liaison automatique</span>
            </div>
          </div>
          
          <div class="step-item highlight-item">
            <span class="step-bullet green">⚡</span>
            <div class="step-text">
              <strong>&lt;3 minutes</strong>
              <span>Par patient enregistré</span>
            </div>
          </div>
        </div>
      </div>
      
      <div ref="mockup" class="mockup-content">
        <div class="app-window">
          <div class="window-header">
            <div class="window-dots">
              <span class="dot red"></span>
              <span class="dot yellow"></span>
              <span class="dot green"></span>
            </div>
            <span class="window-title">MedTrack Pro</span>
          </div>
          
          <div class="window-body">
            <img :src="nurseImage" alt="Registration" />
            <div class="form-overlay">
              <div class="form-field">
                <label>Nom complet</label>
                <div class="input-mock">Amara Mensah</div>
              </div>
              <div class="form-field">
                <label>ID National</label>
                <div class="input-mock">TG-2026-****</div>
              </div>
              <div class="scan-button">
                <span>📱</span>
                Scanner bracelet NFC
              </div>
            </div>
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
  grid-template-columns: 1fr 1fr;
  gap: 80px;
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

.mockup-content {
  display: flex;
  justify-content: center;
}

.app-window {
  width: 100%;
  max-width: 480px;
  background: #1E293B;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 40px 80px rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.window-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px;
  background: rgba(0, 0, 0, 0.3);
}

.window-dots {
  display: flex;
  gap: 8px;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.dot.red { background: #EF4444; }
.dot.yellow { background: #F59E0B; }
.dot.green { background: #10B981; }

.window-title {
  font-size: 13px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.6);
}

.window-body {
  position: relative;
}

.window-body img {
  width: 100%;
  display: block;
  opacity: 0.6;
}

.form-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 16px;
  padding: 32px;
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.7) 0%, rgba(15, 23, 42, 0.9) 100%);
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-field label {
  font-size: 12px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.input-mock {
  padding: 14px 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  color: var(--white);
  font-size: 15px;
}

.scan-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 16px;
  background: var(--blue-light);
  border-radius: 12px;
  color: var(--white);
  font-weight: 600;
  margin-top: 16px;
  cursor: pointer;
  transition: background 0.3s ease;
}

.scan-button:hover {
  background: var(--blue);
}

@media (max-width: 1024px) {
  .content-wrapper {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  h2 { font-size: 36px; }
  
  .step-indicator {
    position: relative;
    top: 0;
    left: 0;
    margin-bottom: 20px;
  }
}
</style>
