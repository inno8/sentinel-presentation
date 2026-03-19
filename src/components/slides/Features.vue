<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'

const title = ref(null)
const grid = ref(null)

onMounted(() => {
  gsap.fromTo(title.value, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
  gsap.fromTo(grid.value.children, { opacity: 0, y: 30, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out', delay: 0.2 })
})
</script>

<template>
  <div class="slide features-slide">
    <div ref="title" class="title-section">
      <span class="tag">FONCTIONNALITÉS</span>
      <h2>Conçu pour <span class="highlight">l'Afrique de l'Ouest</span></h2>
    </div>
    
    <div ref="grid" class="features-grid">
      <div class="feature-card">
        <div class="feature-icon">⚡</div>
        <h3>Temps réel</h3>
        <p>Surveillance instantanée de tous les patients et mouvements</p>
      </div>
      
      <div class="feature-card highlighted">
        <div class="feature-icon">🔌</div>
        <h3>Mode hors ligne</h3>
        <p>Fonctionne même pendant les coupures de courant</p>
        <span class="badge">ESSENTIEL</span>
      </div>
      
      <div class="feature-card">
        <div class="feature-icon">🇫🇷</div>
        <h3>100% Français</h3>
        <p>Interface et formation entièrement en français</p>
      </div>
      
      <div class="feature-card">
        <div class="feature-icon">📸</div>
        <h3>Vérification photo</h3>
        <p>Chaque patient a une photo pour confirmation visuelle</p>
      </div>
      
      <div class="feature-card">
        <div class="feature-icon">📝</div>
        <h3>Journal d'audit</h3>
        <p>Chaque action est enregistrée pour traçabilité légale</p>
      </div>
      
      <div class="feature-card">
        <div class="feature-icon">🔔</div>
        <h3>Alertes SMS</h3>
        <p>Notifications instantanées sur mobile en cas d'incident</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.features-slide {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: linear-gradient(180deg, #0F172A 0%, #1E293B 100%);
  padding: 60px;
}

.title-section {
  text-align: center;
  margin-bottom: 60px;
}

.tag {
  display: inline-flex;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  padding: 8px 16px;
  border-radius: 100px;
  background: rgba(59, 130, 246, 0.15);
  color: var(--blue-light);
  border: 1px solid rgba(59, 130, 246, 0.3);
  margin-bottom: 20px;
}

h2 {
  font-size: 52px;
  font-weight: 800;
  color: var(--white);
}

.highlight { color: var(--green); }

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  max-width: 1200px;
  width: 100%;
}

.feature-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  padding: 40px 32px;
  text-align: center;
  transition: all 0.3s ease;
  position: relative;
}

.feature-card:hover {
  transform: translateY(-8px);
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(255, 255, 255, 0.15);
}

.feature-card.highlighted {
  background: rgba(16, 185, 129, 0.08);
  border-color: rgba(16, 185, 129, 0.3);
}

.feature-card.highlighted:hover {
  background: rgba(16, 185, 129, 0.12);
}

.feature-icon {
  font-size: 56px;
  margin-bottom: 20px;
}

.feature-card h3 {
  font-size: 22px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 12px;
}

.feature-card p {
  font-size: 15px;
  color: rgba(255, 255, 255, 0.6);
  line-height: 1.6;
}

.badge {
  position: absolute;
  top: 16px;
  right: 16px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1px;
  padding: 6px 12px;
  background: var(--green);
  color: var(--white);
  border-radius: 100px;
}

@media (max-width: 1024px) {
  .features-grid { grid-template-columns: repeat(2, 1fr); }
  h2 { font-size: 40px; }
}

@media (max-width: 768px) {
  .features-grid { grid-template-columns: 1fr; }
}
</style>

