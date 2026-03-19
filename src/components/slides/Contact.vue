<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'

const leftSection = ref(null)
const rightSection = ref(null)

onMounted(() => {
  gsap.fromTo(leftSection.value, { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out' })
  gsap.fromTo(rightSection.value, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out', delay: 0.2 })
})
</script>

<template>
  <div class="slide contact-slide">
    <div class="content-wrapper">
      <div ref="leftSection" class="faq-section">
        <h2>Questions <span class="highlight">fréquentes</span></h2>
        
        <div class="faq-list">
          <div class="faq-item">
            <div class="faq-question">
              <span class="q-icon">Q</span>
              <span>Que se passe-t-il en cas de panne d'internet?</span>
            </div>
            <div class="faq-answer">
              <span class="a-icon">A</span>
              <span>Le système fonctionne <strong>100% hors ligne</strong>. Vos données sont stockées localement.</span>
            </div>
          </div>
          
          <div class="faq-item">
            <div class="faq-question">
              <span class="q-icon">Q</span>
              <span>Combien de temps dure la formation?</span>
            </div>
            <div class="faq-answer">
              <span class="a-icon">A</span>
              <span><strong>2 jours</strong> de formation en français pour toute l'équipe.</span>
            </div>
          </div>
          
          <div class="faq-item">
            <div class="faq-question">
              <span class="q-icon">Q</span>
              <span>Peut-on annuler si ça ne convient pas?</span>
            </div>
            <div class="faq-answer">
              <span class="a-icon">A</span>
              <span>Oui! <strong>Pilote de 1 mois</strong> avant engagement complet.</span>
            </div>
          </div>
        </div>
      </div>
      
      <div ref="rightSection" class="contact-section">
        <div class="contact-card">
          <h3>Contactez-nous</h3>
          
          <div class="contact-info">
            <div class="contact-item">
              <span class="contact-icon">📧</span>
              <div class="contact-text">
                <span class="label">Email</span>
                <span class="value">yanick007.dev@gmail.com</span>
              </div>
            </div>
            
            <div class="contact-item">
              <span class="contact-icon">🛡️</span>
              <div class="contact-text">
                <span class="label">Solution</span>
                <span class="value">Sentinel</span>
              </div>
            </div>
            
            <div class="contact-item">
              <span class="contact-icon">🌍</span>
              <div class="contact-text">
                <span class="label">Région</span>
                <span class="value">Afrique de l'Ouest</span>
              </div>
            </div>
          </div>
          
          <div class="thank-you">
            <span class="heart">❤️</span>
            <p>Merci pour votre temps et votre confiance</p>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Footer -->
    <div class="footer">
      <span>🛡️ Sentinel — Plateforme de Gestion Hospitalière</span>
      <span>© 2026 Sentinel</span>
    </div>
  </div>
</template>

<style scoped>
.contact-slide {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: linear-gradient(180deg, #0F172A 0%, #1E293B 100%);
  padding: 60px;
}

.content-wrapper {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  max-width: 1300px;
  width: 100%;
  margin: 0 auto;
}

.faq-section h2 {
  font-size: 42px;
  font-weight: 800;
  color: var(--white);
  margin-bottom: 40px;
}

.highlight { color: var(--blue-light); }

.faq-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.faq-item {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  padding: 24px;
}

.faq-question, .faq-answer {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}

.faq-question {
  margin-bottom: 16px;
}

.q-icon, .a-icon {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 800;
  flex-shrink: 0;
}

.q-icon {
  background: rgba(59, 130, 246, 0.2);
  color: var(--blue-light);
}

.a-icon {
  background: rgba(16, 185, 129, 0.2);
  color: var(--green);
}

.faq-question span:last-child {
  font-size: 16px;
  font-weight: 600;
  color: var(--white);
}

.faq-answer span:last-child {
  font-size: 15px;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.5;
}

.faq-answer strong {
  color: var(--white);
}

.contact-section {
  display: flex;
  align-items: center;
}

.contact-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 28px;
  padding: 48px;
  width: 100%;
}

.contact-card h3 {
  font-size: 28px;
  font-weight: 800;
  color: var(--white);
  margin-bottom: 32px;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 40px;
}

.contact-item {
  display: flex;
  gap: 16px;
  align-items: center;
}

.contact-icon {
  font-size: 28px;
}

.contact-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.contact-text .label {
  font-size: 12px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.5);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.contact-text .value {
  font-size: 17px;
  font-weight: 600;
  color: var(--white);
}

.thank-you {
  text-align: center;
  padding: 24px;
  background: rgba(236, 72, 153, 0.1);
  border-radius: 16px;
}

.heart {
  font-size: 32px;
  display: block;
  margin-bottom: 12px;
}

.thank-you p {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.8);
  font-style: italic;
}

.footer {
  position: absolute;
  bottom: 24px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  padding: 0 60px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.4);
}

@media (max-width: 1024px) {
  .content-wrapper {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .faq-section h2 { font-size: 32px; }
}

@media (max-width: 768px) {
  .contact-slide {
    padding: 60px 16px 80px;
    min-height: 100vh;
    height: auto;
  }
  
  .content-wrapper {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  
  .faq-section h2 {
    font-size: 22px !important;
    margin-bottom: 20px;
  }
  
  .faq-list {
    gap: 12px;
  }
  
  .faq-item {
    padding: 14px;
    border-radius: 14px;
  }
  
  .faq-question {
    margin-bottom: 10px;
    gap: 10px;
  }
  
  .faq-answer {
    gap: 10px;
  }
  
  .q-icon, .a-icon {
    width: 26px;
    height: 26px;
    font-size: 11px;
    border-radius: 6px;
  }
  
  .faq-question span:last-child {
    font-size: 13px;
  }
  
  .faq-answer span:last-child {
    font-size: 12px;
  }
  
  .contact-card {
    padding: 20px;
    border-radius: 18px;
  }
  
  .contact-card h3 {
    font-size: 20px;
    margin-bottom: 20px;
  }
  
  .contact-info {
    gap: 16px;
    margin-bottom: 24px;
  }
  
  .contact-item {
    gap: 12px;
  }
  
  .contact-icon {
    font-size: 22px;
  }
  
  .contact-text .label {
    font-size: 10px;
  }
  
  .contact-text .value {
    font-size: 14px;
  }
  
  .thank-you {
    padding: 16px;
    border-radius: 12px;
  }
  
  .heart {
    font-size: 24px;
    margin-bottom: 8px;
  }
  
  .thank-you p {
    font-size: 13px;
  }
  
  .footer {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 12px 16px;
    font-size: 10px;
    background: rgba(15, 23, 42, 0.9);
    backdrop-filter: blur(10px);
  }
}
</style>

