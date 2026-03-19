<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'

const quote = ref(null)
const stats = ref(null)

onMounted(() => {
  gsap.fromTo(quote.value, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
  gsap.fromTo(stats.value.children, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.15, ease: 'power3.out', delay: 0.4 })
})
</script>

<template>
  <div class="slide proof-slide">
    <!-- Background gradient -->
    <div class="bg-gradient"></div>
    
    <div class="content-wrapper">
      <div ref="quote" class="quote-section">
        <div class="quote-mark">"</div>
        <blockquote>
          Les systèmes de suivi NFC sont utilisés dans plus de 
          <span class="highlight">500 hôpitaux</span> aux États-Unis 
          pour protéger les nouveau-nés.
        </blockquote>
        <cite>— Stanley Healthcare, Leader mondial en sécurité hospitalière</cite>
      </div>
      
      <div ref="stats" class="proof-stats">
        <div class="stat-card">
          <div class="stat-value">500+</div>
          <div class="stat-label">Hôpitaux équipés</div>
        </div>
        
        <div class="stat-card">
          <div class="stat-value">0</div>
          <div class="stat-label">Incident depuis adoption</div>
        </div>
        
        <div class="stat-card">
          <div class="stat-value">99.9%</div>
          <div class="stat-label">Taux de fiabilité</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.proof-slide {
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(180deg, #0F172A 0%, #1E293B 100%);
  position: relative;
  overflow: hidden;
}

.bg-gradient {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100%;
  height: 100%;
  background: radial-gradient(ellipse at center, rgba(59, 130, 246, 0.1) 0%, transparent 60%);
  pointer-events: none;
}

.content-wrapper {
  max-width: 1000px;
  width: 90%;
  text-align: center;
}

.quote-section {
  margin-bottom: 80px;
}

.quote-mark {
  font-size: 160px;
  font-weight: 900;
  color: rgba(59, 130, 246, 0.2);
  line-height: 0.5;
  margin-bottom: 20px;
}

blockquote {
  font-size: 36px;
  font-weight: 600;
  color: var(--white);
  line-height: 1.5;
  margin-bottom: 32px;
}

.highlight {
  color: var(--blue-light);
  font-weight: 800;
}

cite {
  font-size: 16px;
  font-style: normal;
  color: rgba(255, 255, 255, 0.5);
}

.proof-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
}

.stat-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  padding: 40px 32px;
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-8px);
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(59, 130, 246, 0.3);
}

.stat-value {
  font-size: 56px;
  font-weight: 900;
  color: var(--blue-light);
  margin-bottom: 8px;
}

.stat-label {
  font-size: 15px;
  color: rgba(255, 255, 255, 0.6);
}

@media (max-width: 768px) {
  blockquote { font-size: 24px; }
  .quote-mark { font-size: 100px; }
  .proof-stats { grid-template-columns: 1fr; }
  .stat-value { font-size: 40px; }
}
</style>

