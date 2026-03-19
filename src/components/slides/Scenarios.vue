<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'

const title = ref(null)
const cards = ref(null)

onMounted(() => {
  gsap.fromTo(title.value, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
  gsap.fromTo(cards.value.children, { opacity: 0, y: 40, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.1, ease: 'power3.out', delay: 0.2 })
})
</script>

<template>
  <div class="slide scenarios-slide">
    <div ref="title" class="title-section">
      <h2>Scénarios <span class="highlight">réels</span></h2>
      <p>Comment Sentinel protège dans chaque situation</p>
    </div>
    
    <div ref="cards" class="scenarios-grid">
      <div class="scenario-card success">
        <div class="card-header">
          <div class="icon-box success">✓</div>
          <span class="card-label">AUTORISÉ</span>
        </div>
        <h3>Sortie normale</h3>
        <p>Mère + bébé avec bracelets scannés</p>
        <div class="card-result success">
          <span class="result-icon">🚪</span>
          <span>SORTIE AUTORISÉE</span>
        </div>
      </div>
      
      <div class="scenario-card danger">
        <div class="card-header">
          <div class="icon-box danger">✕</div>
          <span class="card-label">ALERTE</span>
        </div>
        <h3>Personne non autorisée</h3>
        <p>Personne avec bébé, pas de bracelet</p>
        <div class="card-result danger">
          <span class="result-icon">🚨</span>
          <span>ALERTE SÉCURITÉ</span>
        </div>
      </div>
      
      <div class="scenario-card warning">
        <div class="card-header">
          <div class="icon-box warning">⚠</div>
          <span class="card-label">ATTENTION</span>
        </div>
        <h3>Mauvais bébé</h3>
        <p>Mère avec bracelet, bébé ne correspond pas</p>
        <div class="card-result warning">
          <span class="result-icon">🔄</span>
          <span>PAIRE NON ASSORTIE</span>
        </div>
      </div>
      
      <div class="scenario-card success">
        <div class="card-header">
          <div class="icon-box info">🔋</div>
          <span class="card-label">RÉSILIENCE</span>
        </div>
        <h3>Panne de courant</h3>
        <p>UPS + mode hors ligne activés</p>
        <div class="card-result success">
          <span class="result-icon">⚡</span>
          <span>CONTINUE DE FONCTIONNER</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.scenarios-slide {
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
  font-size: 56px;
  font-weight: 800;
  color: var(--white);
  margin-bottom: 16px;
}

.highlight { color: var(--blue-light); }

.title-section p {
  font-size: 20px;
  color: rgba(255, 255, 255, 0.6);
}

.scenarios-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  max-width: 1400px;
  width: 100%;
}

.scenario-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  padding: 32px;
  transition: all 0.3s ease;
}

.scenario-card:hover {
  transform: translateY(-8px);
  background: rgba(255, 255, 255, 0.06);
}

.scenario-card.success { border-color: rgba(16, 185, 129, 0.3); }
.scenario-card.danger { border-color: rgba(239, 68, 68, 0.3); }
.scenario-card.warning { border-color: rgba(249, 115, 22, 0.3); }

.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

.icon-box {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 700;
}

.icon-box.success { background: rgba(16, 185, 129, 0.2); color: var(--green); }
.icon-box.danger { background: rgba(239, 68, 68, 0.2); color: var(--red); }
.icon-box.warning { background: rgba(249, 115, 22, 0.2); color: var(--orange); }
.icon-box.info { background: rgba(59, 130, 246, 0.2); color: var(--blue-light); }

.card-label {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
  color: rgba(255, 255, 255, 0.5);
}

.scenario-card h3 {
  font-size: 20px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 8px;
}

.scenario-card p {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.5);
  margin-bottom: 24px;
  line-height: 1.5;
}

.card-result {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
}

.card-result.success { background: rgba(16, 185, 129, 0.15); color: var(--green); }
.card-result.danger { background: rgba(239, 68, 68, 0.15); color: var(--red); }
.card-result.warning { background: rgba(249, 115, 22, 0.15); color: var(--orange); }

.result-icon { font-size: 18px; }

@media (max-width: 1200px) {
  .scenarios-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 768px) {
  .scenarios-grid { grid-template-columns: 1fr; }
  h2 { font-size: 40px; }
}
</style>

