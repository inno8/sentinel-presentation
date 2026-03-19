<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'
import heroImage from '../../assets/images/hero-mother-baby.png'

const headline = ref(null)
const subheadline = ref(null)
const cta = ref(null)
const image = ref(null)

onMounted(() => {
  const tl = gsap.timeline()
  
  tl.fromTo(headline.value, 
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
  )
  .fromTo(subheadline.value,
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
    '-=0.4'
  )
  .fromTo(cta.value,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' },
    '-=0.3'
  )
  .fromTo(image.value,
    { opacity: 0, scale: 1.1 },
    { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' },
    '-=0.8'
  )
})
</script>

<template>
  <div class="slide hero-slide">
    <!-- Background gradient -->
    <div class="bg-gradient"></div>
    
    <!-- Content -->
    <div class="hero-content">
      <div class="hero-text">
        <span class="tag">SYSTÈME Sentinel</span>
        <h1 ref="headline">
          Protégez chaque<br>
          <span class="gradient-text">famille</span>
        </h1>
        <p ref="subheadline" class="subtitle">
          Zéro vol de bébé. Vérification instantanée.<br>
          Sécurité totale pour vos maternités.
        </p>
        <div ref="cta" class="cta-row">
          <span class="cta-hint">
            <span class="arrow">→</span>
            Appuyez pour découvrir
          </span>
        </div>
      </div>
      
      <div ref="image" class="hero-image">
        <img :src="heroImage" alt="Mère et bébé protégés" />
        <div class="image-overlay"></div>
      </div>
    </div>
    
    <!-- Floating badge -->
    <div class="floating-badge">
      <span class="badge-icon">🛡️</span>
      <span class="badge-text">Technologie NFC</span>
    </div>
  </div>
</template>

<style scoped>
.hero-slide {
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #0F172A 0%, #1E293B 100%);
}

.bg-gradient {
  position: absolute;
  top: -50%;
  right: -30%;
  width: 80%;
  height: 150%;
  background: radial-gradient(ellipse, rgba(30, 64, 175, 0.3) 0%, transparent 60%);
  pointer-events: none;
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  max-width: 1400px;
  width: 90%;
  margin: 0 auto;
  align-items: center;
  z-index: 1;
}

.hero-text {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.tag {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2px;
  color: var(--blue-light);
  text-transform: uppercase;
}

h1 {
  font-size: 72px;
  font-weight: 800;
  line-height: 1.1;
  color: var(--white);
}

.gradient-text {
  background: linear-gradient(135deg, var(--blue-light) 0%, var(--green) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.subtitle {
  font-size: 20px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.7);
  max-width: 480px;
}

.cta-row {
  margin-top: 16px;
}

.cta-hint {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 16px;
  color: rgba(255, 255, 255, 0.5);
}

.arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 0.5; }
  50% { transform: scale(1.1); opacity: 1; }
}

.hero-image {
  position: relative;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 40px 80px rgba(0, 0, 0, 0.4);
}

.hero-image img {
  width: 100%;
  height: auto;
  display: block;
}

.image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 60%, rgba(15, 23, 42, 0.8) 100%);
  pointer-events: none;
}

.floating-badge {
  position: absolute;
  bottom: 100px;
  right: 100px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 24px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border-radius: 100px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.badge-icon {
  font-size: 24px;
}

.badge-text {
  font-size: 14px;
  font-weight: 600;
  color: var(--white);
}

@media (max-width: 1024px) {
  .hero-content {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  h1 {
    font-size: 48px;
  }
  
  .subtitle {
    margin: 0 auto;
  }
  
  .hero-image {
    max-width: 500px;
    margin: 0 auto;
  }
  
  .floating-badge {
    bottom: 120px;
    right: 50%;
    transform: translateX(50%);
  }
}

@media (max-width: 768px) {
  .hero-slide {
    padding: 60px 20px 80px;
    min-height: 100vh;
    height: auto;
  }
  
  .hero-content {
    grid-template-columns: 1fr;
    gap: 30px;
    text-align: center;
  }
  
  .hero-text {
    gap: 16px;
  }
  
  .tag {
    font-size: 10px;
    letter-spacing: 1px;
  }
  
  h1 {
    font-size: 32px !important;
    line-height: 1.2;
  }
  
  .subtitle {
    font-size: 14px;
    line-height: 1.5;
    margin: 0 auto;
  }
  
  .cta-row {
    margin-top: 10px;
  }
  
  .cta-hint {
    font-size: 13px;
  }
  
  .arrow {
    width: 32px;
    height: 32px;
  }
  
  .hero-image {
    max-width: 100%;
    border-radius: 16px;
  }
  
  .floating-badge {
    position: relative;
    bottom: auto;
    right: auto;
    transform: none;
    margin: 20px auto 0;
    padding: 12px 20px;
  }
  
  .badge-icon {
    font-size: 20px;
  }
  
  .badge-text {
    font-size: 12px;
  }
}
</style>

