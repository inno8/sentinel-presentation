<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'
import familyImage from '../../assets/images/happy-family.png'

const content = ref(null)
const buttons = ref(null)

onMounted(() => {
  gsap.fromTo(content.value, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
  gsap.fromTo(buttons.value.children, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.15, ease: 'power3.out', delay: 0.4 })
})
</script>

<template>
  <div class="slide cta-slide">
    <!-- Background image -->
    <div class="bg-image">
      <img :src="familyImage" alt="Happy family" />
      <div class="bg-overlay"></div>
    </div>
    
    <div class="content-wrapper">
      <div ref="content" class="cta-content">
        <span class="tag">PASSEZ À L'ACTION</span>
        <h2>
          Soyez le <span class="highlight">premier</span><br>
          hôpital au Togo
        </h2>
        <p class="subtitle">
          Garantissez zéro vol de bébé.<br>
          Les hôpitaux se modernisent (2026-2030). Soyez le leader.
        </p>
      </div>
      
      <div ref="buttons" class="cta-buttons">
        <button class="btn btn-primary">
          <span class="btn-icon">🚀</span>
          Démarrer le pilote
        </button>
        <button class="btn btn-secondary">
          <span class="btn-icon">📅</span>
          Programmer une démo
        </button>
      </div>
      
      <div class="guarantee">
        <span class="guarantee-icon">✓</span>
        <span>Pilote: 1 mois • Maternité uniquement • Zéro risque</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cta-slide {
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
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
}

.bg-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(16, 185, 129, 0.9) 0%,
    rgba(5, 150, 105, 0.95) 100%
  );
}

.content-wrapper {
  position: relative;
  z-index: 1;
  text-align: center;
  max-width: 800px;
  padding: 0 40px;
}

.cta-content {
  margin-bottom: 48px;
}

.tag {
  display: inline-flex;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  padding: 8px 20px;
  border-radius: 100px;
  background: rgba(255, 255, 255, 0.2);
  color: var(--white);
  margin-bottom: 24px;
}

h2 {
  font-size: 64px;
  font-weight: 900;
  color: var(--white);
  line-height: 1.1;
  margin-bottom: 24px;
}

.highlight {
  color: #FDE68A;
}

.subtitle {
  font-size: 22px;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.6;
}

.cta-buttons {
  display: flex;
  gap: 20px;
  justify-content: center;
  margin-bottom: 40px;
}

.btn {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px 36px;
  border-radius: 16px;
  font-size: 18px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
}

.btn-icon {
  font-size: 22px;
}

.btn-primary {
  background: var(--white);
  color: #059669;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

.btn-primary:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.2);
  color: var(--white);
  border: 2px solid rgba(255, 255, 255, 0.4);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-4px);
}

.guarantee {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 16px 28px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 100px;
  font-size: 15px;
  color: rgba(255, 255, 255, 0.9);
}

.guarantee-icon {
  width: 24px;
  height: 24px;
  background: var(--white);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #059669;
  font-size: 14px;
  font-weight: 700;
}

@media (max-width: 768px) {
  h2 { font-size: 40px; }
  .subtitle { font-size: 18px; }
  
  .cta-buttons {
    flex-direction: column;
  }
  
  .btn { justify-content: center; }
}
</style>

