<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'

const title = ref(null)
const grid = ref(null)

onMounted(() => {
  gsap.fromTo(title.value, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
  gsap.fromTo(grid.value.children, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5, stagger: 0.1, ease: 'power3.out', delay: 0.2 })
})
</script>

<template>
  <div class="slide benefits-slide">
    <div ref="title" class="title-section">
      <h2>Pourquoi votre hôpital <span class="highlight">a besoin de Sentinel</span></h2>
    </div>
    
    <div ref="grid" class="benefits-grid">
      <div class="benefit-card blue">
        <div class="card-icon">🛡️</div>
        <h3>SÉCURITÉ</h3>
        <ul>
          <li>Zéro sortie non autorisée</li>
          <li>Protection de chaque famille</li>
          <li>Vérification à 100%</li>
        </ul>
      </div>
      
      <div class="benefit-card green">
        <div class="card-icon">⚡</div>
        <h3>EFFICACITÉ</h3>
        <ul>
          <li>&lt;3 minutes enregistrement</li>
          <li>&lt;10 secondes vérification</li>
          <li>Zéro paperasse</li>
        </ul>
      </div>
      
      <div class="benefit-card orange">
        <div class="card-icon">📋</div>
        <h3>CONFORMITÉ</h3>
        <ul>
          <li>Journal d'audit complet</li>
          <li>Protection juridique</li>
          <li>Traçabilité totale</li>
        </ul>
      </div>
      
      <div class="benefit-card purple">
        <div class="card-icon">⭐</div>
        <h3>RÉPUTATION</h3>
        <ul>
          <li>Premier hôpital au Togo avec Sentinel</li>
          <li>Leader en sécurité patient</li>
          <li>Confiance des familles</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.benefits-slide {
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
  font-size: 48px;
  font-weight: 800;
  color: var(--white);
}

.highlight { color: var(--blue-light); }

.benefits-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  max-width: 1400px;
  width: 100%;
}

.benefit-card {
  background: rgba(255, 255, 255, 0.03);
  border-radius: 28px;
  padding: 40px 32px;
  text-align: center;
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.benefit-card:hover {
  transform: translateY(-10px);
}

.benefit-card.blue {
  background: linear-gradient(180deg, rgba(59, 130, 246, 0.15) 0%, rgba(59, 130, 246, 0.05) 100%);
  border-color: rgba(59, 130, 246, 0.3);
}

.benefit-card.green {
  background: linear-gradient(180deg, rgba(16, 185, 129, 0.15) 0%, rgba(16, 185, 129, 0.05) 100%);
  border-color: rgba(16, 185, 129, 0.3);
}

.benefit-card.orange {
  background: linear-gradient(180deg, rgba(249, 115, 22, 0.15) 0%, rgba(249, 115, 22, 0.05) 100%);
  border-color: rgba(249, 115, 22, 0.3);
}

.benefit-card.purple {
  background: linear-gradient(180deg, rgba(168, 85, 247, 0.15) 0%, rgba(168, 85, 247, 0.05) 100%);
  border-color: rgba(168, 85, 247, 0.3);
}

.card-icon {
  font-size: 56px;
  margin-bottom: 20px;
}

.benefit-card h3 {
  font-size: 16px;
  font-weight: 800;
  letter-spacing: 2px;
  margin-bottom: 24px;
}

.benefit-card.blue h3 { color: var(--blue-light); }
.benefit-card.green h3 { color: var(--green); }
.benefit-card.orange h3 { color: var(--orange); }
.benefit-card.purple h3 { color: #A855F7; }

.benefit-card ul {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.benefit-card li {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
}

@media (max-width: 1200px) {
  .benefits-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 768px) {
  .benefits-grid { grid-template-columns: 1fr; }
  h2 { font-size: 36px; }
}
</style>

