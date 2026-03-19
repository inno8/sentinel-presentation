<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'

const title = ref(null)
const cards = ref(null)

onMounted(() => {
  gsap.fromTo(title.value, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
  gsap.fromTo(cards.value.children, { opacity: 0, y: 50, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.15, ease: 'power3.out', delay: 0.2 })
})
</script>

<template>
  <div class="slide pricing-slide">
    <div ref="title" class="title-section">
      <span class="tag">OPTIONS DE PAIEMENT</span>
      <h2>Choisissez votre <span class="highlight">formule</span></h2>
    </div>
    
    <div ref="cards" class="pricing-grid">
      <div class="pricing-card">
        <div class="card-header">
          <h3>Année 1</h3>
          <p>Paiement unique</p>
        </div>
        <div class="price">
          <span class="amount">$20,330</span>
        </div>
        <ul class="features">
          <li>✓ Développement complet</li>
          <li>✓ Tout le matériel inclus</li>
          <li>✓ Formation équipe</li>
          <li>✓ Support 12 mois</li>
        </ul>
        <button class="btn btn-secondary">Demander un devis</button>
      </div>
      
      <div class="pricing-card featured">
        <div class="badge">⭐ RECOMMANDÉ</div>
        <div class="card-header">
          <h3>Paiement échelonné</h3>
          <p>Plus accessible</p>
        </div>
        <div class="price">
          <span class="amount">$700</span>
          <span class="period">/mois</span>
        </div>
        <div class="price-detail">× 24 mois, puis $450/mois</div>
        <ul class="features">
          <li>✓ Même système complet</li>
          <li>✓ Démarrage immédiat</li>
          <li>✓ Flexibilité budgétaire</li>
          <li>✓ Support prioritaire</li>
        </ul>
        <button class="btn btn-primary">Commencer maintenant</button>
      </div>
      
      <div class="pricing-card">
        <div class="card-header">
          <h3>Années 2+</h3>
          <p>Renouvellement annuel</p>
        </div>
        <div class="price">
          <span class="amount">$5,400</span>
          <span class="period">/an</span>
        </div>
        <ul class="features">
          <li>✓ Support continu 24/7</li>
          <li>✓ Mises à jour incluses</li>
          <li>✓ Bracelets de remplacement</li>
          <li>✓ Formation continue</li>
        </ul>
        <button class="btn btn-secondary">En savoir plus</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pricing-slide {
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
  font-size: 48px;
  font-weight: 800;
  color: var(--white);
}

.highlight { color: var(--green); }

.pricing-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
  max-width: 1200px;
  width: 100%;
  align-items: center;
}

.pricing-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 28px;
  padding: 40px 32px;
  text-align: center;
  position: relative;
  transition: all 0.3s ease;
}

.pricing-card:hover {
  transform: translateY(-8px);
  background: rgba(255, 255, 255, 0.05);
}

.pricing-card.featured {
  background: linear-gradient(180deg, rgba(16, 185, 129, 0.15) 0%, rgba(16, 185, 129, 0.05) 100%);
  border-color: var(--green);
  transform: scale(1.05);
  box-shadow: 0 20px 60px rgba(16, 185, 129, 0.2);
}

.pricing-card.featured:hover {
  transform: scale(1.05) translateY(-8px);
}

.badge {
  position: absolute;
  top: -16px;
  left: 50%;
  transform: translateX(-50%);
  padding: 8px 20px;
  background: var(--green);
  border-radius: 100px;
  font-size: 12px;
  font-weight: 700;
  color: var(--white);
  white-space: nowrap;
}

.card-header {
  margin-bottom: 24px;
}

.card-header h3 {
  font-size: 22px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 4px;
}

.card-header p {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.5);
}

.price {
  margin-bottom: 8px;
}

.amount {
  font-size: 56px;
  font-weight: 900;
  color: var(--white);
}

.period {
  font-size: 20px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.5);
}

.price-detail {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.5);
  margin-bottom: 24px;
}

.features {
  list-style: none;
  padding: 0;
  margin: 32px 0;
  text-align: left;
}

.features li {
  font-size: 15px;
  color: rgba(255, 255, 255, 0.7);
  padding: 12px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.features li:last-child {
  border-bottom: none;
}

.btn {
  width: 100%;
  padding: 16px 24px;
  border-radius: 14px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
}

.btn-primary {
  background: var(--green);
  color: var(--white);
}

.btn-primary:hover {
  background: #059669;
  transform: translateY(-2px);
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.1);
  color: var(--white);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.15);
}

@media (max-width: 1024px) {
  .pricing-grid { grid-template-columns: 1fr; max-width: 400px; }
  .pricing-card.featured { transform: scale(1); }
  h2 { font-size: 36px; }
}
</style>

