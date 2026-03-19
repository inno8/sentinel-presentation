<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'

const content = ref(null)
const visual = ref(null)

onMounted(() => {
  gsap.fromTo(content.value, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out' })
  gsap.fromTo(visual.value, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out', delay: 0.2 })
})
</script>

<template>
  <div class="slide how-slide">
    <div class="step-indicator">
      <span class="step-number">02</span>
      <span class="step-divider">/</span>
      <span class="step-total">03</span>
    </div>
    
    <div class="content-wrapper">
      <div ref="visual" class="visual-content">
        <div class="connection-visual">
          <!-- Mother wristband -->
          <div class="wristband mother">
            <span class="wristband-icon">👩</span>
            <span class="wristband-label">MÈRE</span>
            <div class="wristband-id">#MOM-2026-001</div>
            <div class="pulse-ring"></div>
          </div>
          
          <!-- Connection line -->
          <div class="connection-line">
            <div class="line-segment"></div>
            <div class="connection-icon">🔗</div>
            <div class="line-segment"></div>
          </div>
          
          <!-- Baby wristband -->
          <div class="wristband baby">
            <span class="wristband-icon">👶</span>
            <span class="wristband-label">BÉBÉ</span>
            <div class="wristband-id">#BABY-2026-001</div>
            <div class="pulse-ring"></div>
          </div>
          
          <!-- Status badge -->
          <div class="status-badge">
            <span class="status-dot"></span>
            <span>Liaison active</span>
          </div>
        </div>
      </div>
      
      <div ref="content" class="text-content">
        <span class="tag step">ÉTAPE 2</span>
        <h2>Liaison <span class="highlight">mère-bébé</span></h2>
        
        <div class="steps-list">
          <div class="step-item">
            <span class="step-bullet">1</span>
            <div class="step-text">
              <strong>Personnel médical lie les deux bracelets</strong>
              <span>Scan simultané des deux NFC</span>
            </div>
          </div>
          
          <div class="step-item">
            <span class="step-bullet">2</span>
            <div class="step-text">
              <strong>Les deux doivent sortir ensemble</strong>
              <span>Vérification obligatoire à chaque sortie</span>
            </div>
          </div>
          
          <div class="step-item highlight-item">
            <span class="step-bullet green">✓</span>
            <div class="step-text">
              <strong>Instantané dans le système</strong>
              <span>Liaison confirmée en temps réel</span>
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
}

.step-number {
  font-size: 48px;
  font-weight: 900;
  color: var(--green);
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

.visual-content {
  display: flex;
  justify-content: center;
  align-items: center;
}

.connection-visual {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  position: relative;
}

.wristband {
  width: 200px;
  padding: 32px;
  border-radius: 24px;
  text-align: center;
  position: relative;
  transition: transform 0.3s ease;
}

.wristband:hover {
  transform: scale(1.05);
}

.wristband.mother {
  background: linear-gradient(135deg, #3B82F6 0%, #1E40AF 100%);
  box-shadow: 0 20px 60px rgba(59, 130, 246, 0.4);
}

.wristband.baby {
  background: linear-gradient(135deg, #EC4899 0%, #BE185D 100%);
  box-shadow: 0 20px 60px rgba(236, 72, 153, 0.4);
}

.wristband-icon {
  font-size: 48px;
  display: block;
  margin-bottom: 12px;
}

.wristband-label {
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 2px;
  color: rgba(255, 255, 255, 0.9);
}

.wristband-id {
  font-size: 11px;
  font-family: monospace;
  color: rgba(255, 255, 255, 0.6);
  margin-top: 8px;
}

.pulse-ring {
  position: absolute;
  inset: -10px;
  border-radius: 32px;
  border: 2px solid currentColor;
  opacity: 0;
  animation: pulse-out 2s ease-out infinite;
}

.mother .pulse-ring { border-color: #3B82F6; }
.baby .pulse-ring { border-color: #EC4899; animation-delay: 1s; }

@keyframes pulse-out {
  0% { opacity: 0.6; transform: scale(1); }
  100% { opacity: 0; transform: scale(1.3); }
}

.connection-line {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
}

.line-segment {
  width: 4px;
  height: 30px;
  background: linear-gradient(180deg, #3B82F6 0%, #EC4899 100%);
  border-radius: 2px;
}

.connection-icon {
  font-size: 32px;
  background: rgba(16, 185, 129, 0.2);
  border-radius: 50%;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--green);
  animation: glow-pulse 2s ease-in-out infinite;
}

@keyframes glow-pulse {
  0%, 100% { box-shadow: 0 0 20px rgba(16, 185, 129, 0.3); }
  50% { box-shadow: 0 0 40px rgba(16, 185, 129, 0.6); }
}

.status-badge {
  position: absolute;
  bottom: -60px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  background: rgba(16, 185, 129, 0.15);
  border: 1px solid rgba(16, 185, 129, 0.3);
  border-radius: 100px;
  color: var(--green);
  font-size: 14px;
  font-weight: 600;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--green);
  animation: blink 1.5s ease-in-out infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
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
  background: rgba(16, 185, 129, 0.15);
  color: var(--green);
  border: 1px solid rgba(16, 185, 129, 0.3);
}

h2 {
  font-size: 48px;
  font-weight: 800;
  color: var(--white);
  line-height: 1.2;
}

.highlight { color: var(--green); }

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
}

.step-item.highlight-item {
  background: rgba(16, 185, 129, 0.1);
  border-color: rgba(16, 185, 129, 0.3);
}

.step-bullet {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(16, 185, 129, 0.2);
  color: var(--green);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  flex-shrink: 0;
}

.step-bullet.green { background: rgba(16, 185, 129, 0.3); }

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

@media (max-width: 1024px) {
  .content-wrapper {
    grid-template-columns: 1fr;
    gap: 60px;
  }
  
  .visual-content { order: 2; }
  .text-content { order: 1; }
  
  h2 { font-size: 36px; }
}
</style>

