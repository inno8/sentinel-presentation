<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'
import corridorImage from '../../assets/images/hospital-corridor.png'

const content = ref(null)
const stats = ref(null)

onMounted(() => {
  gsap.fromTo(content.value,
    { opacity: 0, x: -40 },
    { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' }
  )
  gsap.fromTo(stats.value.children,
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: 'power3.out', delay: 0.3 }
  )
})
</script>

<template>
  <div class="slide problem-slide">
    <!-- Background image -->
    <div class="bg-image">
      <img :src="corridorImage" alt="Hospital corridor" />
      <div class="bg-overlay"></div>
    </div>
    
    <!-- Content -->
    <div class="content-wrapper">
      <div ref="content" class="text-content">
        <span class="tag danger">LE PROBLÈME</span>
        <h2>
          Une crise<br>
          <span class="highlight">silencieuse</span>
        </h2>
        <p class="description">
          Chaque année, les hôpitaux d'Afrique de l'Ouest font face 
          au risque de vol de bébé. Sans système de vérification, 
          n'importe qui peut sortir avec un enfant.
        </p>
      </div>
      
      <div ref="stats" class="stats-grid">
        <div class="stat-card danger-card">
          <div class="stat-icon">💰</div>
          <div class="stat-value">$20,000–50,000</div>
          <div class="stat-label">Coût par incident</div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon">⚠️</div>
          <div class="stat-value">0%</div>
          <div class="stat-label">Vérification à la sortie</div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon">🏥</div>
          <div class="stat-value">0</div>
          <div class="stat-label">Système de tracking</div>
        </div>
      </div>
    </div>
    
    <!-- Warning banner -->
    <div class="warning-banner">
      <span class="warning-icon">🚨</span>
      <span>Zone à risque: Maternité sans contrôle</span>
    </div>
  </div>
</template>

<style scoped>
.problem-slide {
  width: 100%;
  height: 100vh;
  position: relative;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.bg-image {
  position: absolute;
  inset: 0;
  z-index: 0;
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
    90deg, 
    rgba(15, 23, 42, 0.95) 0%, 
    rgba(15, 23, 42, 0.7) 50%,
    rgba(15, 23, 42, 0.4) 100%
  );
}

.content-wrapper {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  max-width: 1400px;
  width: 90%;
  margin: 0 auto;
  align-items: center;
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

.tag.danger {
  background: rgba(239, 68, 68, 0.2);
  color: #F87171;
  border: 1px solid rgba(239, 68, 68, 0.3);
}

h2 {
  font-size: 64px;
  font-weight: 800;
  line-height: 1.1;
  color: var(--white);
}

.highlight {
  color: var(--orange);
}

.description {
  font-size: 18px;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.7);
  max-width: 480px;
}

.stats-grid {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.stat-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 28px 32px;
  display: flex;
  align-items: center;
  gap: 20px;
  transition: transform 0.3s ease, background 0.3s ease;
}

.stat-card:hover {
  transform: translateX(10px);
  background: rgba(255, 255, 255, 0.08);
}

.stat-card.danger-card {
  border-color: rgba(239, 68, 68, 0.3);
  background: rgba(239, 68, 68, 0.1);
}

.stat-icon {
  font-size: 36px;
  flex-shrink: 0;
}

.stat-value {
  font-size: 32px;
  font-weight: 800;
  color: var(--white);
}

.stat-label {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
  margin-top: 4px;
}

.warning-banner {
  position: absolute;
  bottom: 80px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 32px;
  background: rgba(239, 68, 68, 0.15);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 100px;
  backdrop-filter: blur(20px);
  font-size: 14px;
  font-weight: 600;
  color: #F87171;
  animation: pulse-danger 2s ease-in-out infinite;
}

@keyframes pulse-danger {
  0%, 100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.3); }
  50% { box-shadow: 0 0 0 15px rgba(239, 68, 68, 0); }
}

.warning-icon {
  font-size: 20px;
}

@media (max-width: 1024px) {
  .content-wrapper {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  h2 {
    font-size: 42px;
  }
  
  .stats-grid {
    flex-direction: row;
    flex-wrap: wrap;
  }
  
  .stat-card {
    flex: 1;
    min-width: 200px;
  }
}
</style>

