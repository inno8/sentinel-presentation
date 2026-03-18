<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'

const title = ref(null)
const chart = ref(null)
const details = ref(null)

onMounted(() => {
  gsap.fromTo(title.value, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
  gsap.fromTo(chart.value, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out', delay: 0.2 })
  gsap.fromTo(details.value.children, { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out', delay: 0.4 })
})
</script>

<template>
  <div class="slide budget-slide">
    <div ref="title" class="title-section">
      <span class="tag">INVESTISSEMENT</span>
      <h2>Année 1: <span class="highlight">$20,330</span></h2>
    </div>
    
    <div class="budget-content">
      <div ref="chart" class="chart-section">
        <div class="donut-chart">
          <svg viewBox="0 0 200 200">
            <circle class="segment segment-1" cx="100" cy="100" r="80" />
            <circle class="segment segment-2" cx="100" cy="100" r="80" />
            <circle class="segment segment-3" cx="100" cy="100" r="80" />
          </svg>
          <div class="chart-center">
            <span class="total">$20,330</span>
            <span class="label">Total</span>
          </div>
        </div>
        
        <div class="chart-legend">
          <div class="legend-item">
            <span class="legend-color blue"></span>
            <span class="legend-text">Développement 49%</span>
          </div>
          <div class="legend-item">
            <span class="legend-color green"></span>
            <span class="legend-text">Support 36%</span>
          </div>
          <div class="legend-item">
            <span class="legend-color orange"></span>
            <span class="legend-text">Matériel 15%</span>
          </div>
        </div>
      </div>
      
      <div ref="details" class="details-section">
        <div class="detail-card">
          <div class="card-header">
            <span class="card-icon">💻</span>
            <span class="card-title">Développement</span>
          </div>
          <div class="card-value">$11,500</div>
          <div class="card-desc">Logiciel + configuration + tests</div>
        </div>
        
        <div class="detail-card">
          <div class="card-header">
            <span class="card-icon">🔧</span>
            <span class="card-title">Matériel</span>
          </div>
          <div class="card-value">$3,430</div>
          <div class="card-desc">Serveur + lecteurs NFC + bracelets</div>
        </div>
        
        <div class="detail-card">
          <div class="card-header">
            <span class="card-icon">🛠️</span>
            <span class="card-title">Support Année 1</span>
          </div>
          <div class="card-value">$5,400</div>
          <div class="card-desc">Formation + maintenance + mises à jour</div>
        </div>
        
        <div class="roi-card">
          <div class="roi-header">
            <span class="roi-icon">💰</span>
            <span>RETOUR SUR INVESTISSEMENT</span>
          </div>
          <div class="roi-content">
            <p>Un seul incident évité = <strong>$20,000-50,000+</strong> économisés</p>
            <p class="highlight">Coût par lit: ~<strong>$100</strong></p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.budget-slide {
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

.budget-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  max-width: 1200px;
  width: 100%;
  align-items: center;
}

.chart-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
}

.donut-chart {
  position: relative;
  width: 280px;
  height: 280px;
}

.donut-chart svg {
  transform: rotate(-90deg);
}

.segment {
  fill: none;
  stroke-width: 30;
  stroke-linecap: round;
}

.segment-1 {
  stroke: var(--blue-light);
  stroke-dasharray: 246 504; /* 49% */
  stroke-dashoffset: 0;
}

.segment-2 {
  stroke: var(--green);
  stroke-dasharray: 181 504; /* 36% */
  stroke-dashoffset: -246;
}

.segment-3 {
  stroke: var(--orange);
  stroke-dasharray: 75 504; /* 15% */
  stroke-dashoffset: -427;
}

.chart-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

.total {
  display: block;
  font-size: 32px;
  font-weight: 900;
  color: var(--white);
}

.chart-center .label {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.5);
}

.chart-legend {
  display: flex;
  gap: 24px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.legend-color {
  width: 12px;
  height: 12px;
  border-radius: 4px;
}

.legend-color.blue { background: var(--blue-light); }
.legend-color.green { background: var(--green); }
.legend-color.orange { background: var(--orange); }

.legend-text {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
}

.details-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.detail-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 20px 24px;
  display: flex;
  align-items: center;
  gap: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
}

.card-icon { font-size: 28px; }

.card-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--white);
}

.card-value {
  font-size: 24px;
  font-weight: 800;
  color: var(--blue-light);
}

.card-desc {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
  max-width: 140px;
  text-align: right;
}

.roi-card {
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.3);
  border-radius: 16px;
  padding: 24px;
  margin-top: 8px;
}

.roi-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
  color: var(--green);
}

.roi-icon { font-size: 24px; }

.roi-content p {
  font-size: 15px;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 8px;
}

.roi-content strong {
  color: var(--white);
}

.roi-content .highlight {
  color: var(--green);
}

@media (max-width: 1024px) {
  .budget-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  h2 { font-size: 40px; }
}
</style>
