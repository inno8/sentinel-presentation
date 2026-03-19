<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'
import wristbandImage from '../../assets/images/nfc-wristband.png'

const content = ref(null)
const image = ref(null)
const features = ref(null)

onMounted(() => {
  const tl = gsap.timeline()
  
  tl.fromTo(content.value,
    { opacity: 0, x: -40 },
    { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out' }
  )
  .fromTo(image.value,
    { opacity: 0, scale: 0.9 },
    { opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' },
    '-=0.4'
  )
  .fromTo(features.value.children,
    { opacity: 0, x: -20 },
    { opacity: 1, x: 0, duration: 0.4, stagger: 0.1, ease: 'power3.out' },
    '-=0.4'
  )
})
</script>

<template>
  <div class="slide solution-slide">
    <!-- Gradient background -->
    <div class="bg-gradient"></div>
    <div class="bg-gradient-2"></div>
    
    <!-- Content -->
    <div class="content-wrapper">
      <div ref="content" class="text-content">
        <span class="tag success">LA SOLUTION</span>
        <h2>
          Sentinel: Vérification<br>
          <span class="gradient-text">à 100%</span>
        </h2>
        <p class="description">
          Un système de suivi patient par bracelets NFC qui garantit 
          que chaque mère et bébé restent connectés du premier jour 
          jusqu'à la sortie sécurisée.
        </p>
        
        <div ref="features" class="features-list">
          <div class="feature-item">
            <span class="feature-icon">📱</span>
            <div class="feature-text">
              <strong>Bracelets NFC intelligents</strong>
              <span>Pour mère et bébé</span>
            </div>
          </div>
          
          <div class="feature-item">
            <span class="feature-icon">🔗</span>
            <div class="feature-text">
              <strong>Liaison numérique</strong>
              <span>Connexion instantanée et sécurisée</span>
            </div>
          </div>
          
          <div class="feature-item">
            <span class="feature-icon">⚡</span>
            <div class="feature-text">
              <strong>Vérification 10 secondes</strong>
              <span>Contrôle rapide à chaque sortie</span>
            </div>
          </div>
        </div>
      </div>
      
      <div ref="image" class="visual-content">
        <div class="wristband-showcase">
          <img :src="wristbandImage" alt="Bracelet NFC" />
          
          <!-- Floating indicators -->
          <div class="indicator indicator-1">
            <span class="indicator-dot"></span>
            <span class="indicator-label">NFC Chip</span>
          </div>
          
          <div class="indicator indicator-2">
            <span class="indicator-dot green"></span>
            <span class="indicator-label">LED Status</span>
          </div>
        </div>
        
        <!-- Glow effect -->
        <div class="glow-effect"></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.solution-slide {
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
  background: #0F172A;
}

.bg-gradient {
  position: absolute;
  top: -30%;
  left: -20%;
  width: 60%;
  height: 120%;
  background: radial-gradient(ellipse, rgba(16, 185, 129, 0.15) 0%, transparent 60%);
  pointer-events: none;
}

.bg-gradient-2 {
  position: absolute;
  bottom: -30%;
  right: -10%;
  width: 50%;
  height: 100%;
  background: radial-gradient(ellipse, rgba(59, 130, 246, 0.1) 0%, transparent 60%);
  pointer-events: none;
}

.content-wrapper {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 100px;
  max-width: 1400px;
  width: 90%;
  margin: 0 auto;
  align-items: center;
  z-index: 1;
}

.text-content {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  padding: 8px 16px;
  border-radius: 100px;
  width: fit-content;
}

.tag.success {
  background: rgba(16, 185, 129, 0.15);
  color: var(--green);
  border: 1px solid rgba(16, 185, 129, 0.3);
}

h2 {
  font-size: 56px;
  font-weight: 800;
  line-height: 1.1;
  color: var(--white);
}

.gradient-text {
  background: linear-gradient(135deg, var(--green) 0%, var(--blue-light) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.description {
  font-size: 18px;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.7);
  max-width: 500px;
}

.features-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 24px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 24px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  transition: all 0.3s ease;
}

.feature-item:hover {
  background: rgba(255, 255, 255, 0.06);
  transform: translateX(8px);
}

.feature-icon {
  font-size: 28px;
  flex-shrink: 0;
}

.feature-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.feature-text strong {
  font-size: 16px;
  font-weight: 700;
  color: var(--white);
}

.feature-text span {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.5);
}

.visual-content {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.wristband-showcase {
  position: relative;
  z-index: 1;
}

.wristband-showcase img {
  width: 100%;
  max-width: 500px;
  border-radius: 24px;
  box-shadow: 0 40px 80px rgba(0, 0, 0, 0.4);
}

.glow-effect {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(16, 185, 129, 0.3) 0%, transparent 70%);
  filter: blur(60px);
  animation: pulse-glow 3s ease-in-out infinite;
}

@keyframes pulse-glow {
  0%, 100% { opacity: 0.5; transform: translate(-50%, -50%) scale(1); }
  50% { opacity: 0.8; transform: translate(-50%, -50%) scale(1.1); }
}

.indicator {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(10px);
  border-radius: 100px;
  font-size: 12px;
  font-weight: 600;
  color: var(--white);
  white-space: nowrap;
}

.indicator-1 {
  top: 20%;
  right: -20px;
}

.indicator-2 {
  bottom: 30%;
  left: -30px;
}

.indicator-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--blue-light);
  animation: blink 1.5s ease-in-out infinite;
}

.indicator-dot.green {
  background: var(--green);
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

@media (max-width: 1024px) {
  .content-wrapper {
    grid-template-columns: 1fr;
    gap: 60px;
    text-align: center;
  }
  
  h2 {
    font-size: 42px;
  }
  
  .description {
    margin: 0 auto;
  }
  
  .wristband-showcase img {
    max-width: 350px;
  }
}
</style>

