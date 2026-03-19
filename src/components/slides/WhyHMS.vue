<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'

const title = ref(null)
const reasons = ref(null)

onMounted(() => {
  gsap.fromTo(title.value, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
  gsap.fromTo(reasons.value.children, { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out', delay: 0.2 })
})
</script>

<template>
  <div class="slide why-slide">
    <div ref="title" class="title-section">
      <h2>Pourquoi choisir <span class="highlight">Sentinel</span></h2>
    </div>
    
    <div ref="reasons" class="reasons-list">
      <div class="reason-item">
        <div class="reason-number">01</div>
        <div class="reason-icon">🇹🇬</div>
        <div class="reason-content">
          <h3>Expertise locale</h3>
          <p>Conçu spécifiquement pour les hôpitaux d'Afrique de l'Ouest</p>
        </div>
      </div>
      
      <div class="reason-item">
        <div class="reason-number">02</div>
        <div class="reason-icon">✅</div>
        <div class="reason-content">
          <h3>Technologie éprouvée</h3>
          <p>NFC utilisé dans plus de 500 hôpitaux dans le monde</p>
        </div>
      </div>
      
      <div class="reason-item">
        <div class="reason-number">03</div>
        <div class="reason-icon">💰</div>
        <div class="reason-content">
          <h3>Abordable</h3>
          <p>5 à 10 fois moins cher que les systèmes d'entreprise</p>
        </div>
      </div>
      
      <div class="reason-item">
        <div class="reason-number">04</div>
        <div class="reason-icon">⚡</div>
        <div class="reason-content">
          <h3>Mise en œuvre rapide</h3>
          <p>Opérationnel en seulement 6 semaines</p>
        </div>
      </div>
      
      <div class="reason-item">
        <div class="reason-number">05</div>
        <div class="reason-icon">🛠️</div>
        <div class="reason-content">
          <h3>Support continu</h3>
          <p>Équipe francophone disponible 24/7</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.why-slide {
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

h2 {
  font-size: 52px;
  font-weight: 800;
  color: var(--white);
}

.highlight { color: var(--blue-light); }

.reasons-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 900px;
  width: 100%;
}

.reason-item {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 28px 32px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  transition: all 0.3s ease;
}

.reason-item:hover {
  background: rgba(255, 255, 255, 0.06);
  transform: translateX(12px);
  border-color: rgba(59, 130, 246, 0.3);
}

.reason-number {
  font-size: 14px;
  font-weight: 800;
  color: rgba(255, 255, 255, 0.2);
  min-width: 30px;
}

.reason-icon {
  font-size: 40px;
  flex-shrink: 0;
}

.reason-content {
  flex: 1;
}

.reason-content h3 {
  font-size: 20px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 6px;
}

.reason-content p {
  font-size: 15px;
  color: rgba(255, 255, 255, 0.6);
}

@media (max-width: 768px) {
  h2 { font-size: 36px; }
  
  .reason-item {
    flex-wrap: wrap;
    gap: 16px;
  }
  
  .reason-number { display: none; }
}
</style>

