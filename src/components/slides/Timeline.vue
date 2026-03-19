<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'

const title = ref(null)
const timeline = ref(null)

onMounted(() => {
  gsap.fromTo(title.value, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
  gsap.fromTo(timeline.value.children, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.15, ease: 'power3.out', delay: 0.2 })
})
</script>

<template>
  <div class="slide timeline-slide">
    <div ref="title" class="title-section">
      <span class="tag">MISE EN ŒUVRE</span>
      <h2><span class="highlight">6 semaines</span> jusqu'à mise en service</h2>
    </div>
    
    <div ref="timeline" class="timeline">
      <div class="timeline-item">
        <div class="timeline-marker">
          <span class="week">S1-2</span>
        </div>
        <div class="timeline-content">
          <h3>Développement</h3>
          <p>Configuration du système et installation du matériel</p>
        </div>
      </div>
      
      <div class="timeline-connector"></div>
      
      <div class="timeline-item">
        <div class="timeline-marker blue">
          <span class="week">S3</span>
        </div>
        <div class="timeline-content">
          <h3>Formation</h3>
          <p>2 jours de formation pour votre équipe</p>
        </div>
      </div>
      
      <div class="timeline-connector"></div>
      
      <div class="timeline-item">
        <div class="timeline-marker green">
          <span class="week">S4</span>
        </div>
        <div class="timeline-content">
          <h3>Pilote</h3>
          <p>Test en maternité uniquement</p>
        </div>
      </div>
      
      <div class="timeline-connector"></div>
      
      <div class="timeline-item active">
        <div class="timeline-marker success">
          <span class="week">S5-6</span>
        </div>
        <div class="timeline-content">
          <h3>Déploiement complet</h3>
          <p>Système opérationnel dans tout l'hôpital</p>
          <span class="badge">✓ TERMINÉ</span>
        </div>
      </div>
    </div>
    
    <div class="progress-track">
      <div class="progress-bar">
        <div class="progress-fill"></div>
      </div>
      <div class="progress-labels">
        <span>Semaine 1</span>
        <span>Semaine 6</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.timeline-slide {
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
  margin-bottom: 80px;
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

.timeline {
  display: flex;
  align-items: flex-start;
  gap: 0;
  max-width: 1200px;
  width: 100%;
}

.timeline-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.timeline-marker {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  border: 3px solid rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
  transition: all 0.3s ease;
}

.timeline-marker:hover {
  transform: scale(1.1);
}

.timeline-marker.blue {
  background: rgba(59, 130, 246, 0.2);
  border-color: var(--blue-light);
}

.timeline-marker.green {
  background: rgba(16, 185, 129, 0.2);
  border-color: var(--green);
}

.timeline-marker.success {
  background: var(--green);
  border-color: var(--green);
  box-shadow: 0 0 40px rgba(16, 185, 129, 0.4);
}

.week {
  font-size: 16px;
  font-weight: 800;
  color: var(--white);
}

.timeline-connector {
  width: 80px;
  height: 4px;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.3) 100%);
  margin-top: 40px;
}

.timeline-content {
  max-width: 200px;
}

.timeline-content h3 {
  font-size: 20px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 8px;
}

.timeline-content p {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
  line-height: 1.5;
}

.timeline-item.active .timeline-content h3 {
  color: var(--green);
}

.badge {
  display: inline-block;
  margin-top: 12px;
  padding: 6px 12px;
  background: rgba(16, 185, 129, 0.2);
  border-radius: 100px;
  font-size: 11px;
  font-weight: 700;
  color: var(--green);
}

.progress-track {
  margin-top: 60px;
  width: 100%;
  max-width: 800px;
}

.progress-bar {
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  width: 100%;
  background: linear-gradient(90deg, var(--blue-light) 0%, var(--green) 100%);
  border-radius: 4px;
}

.progress-labels {
  display: flex;
  justify-content: space-between;
  margin-top: 12px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
}

@media (max-width: 1024px) {
  .timeline {
    flex-direction: column;
    gap: 24px;
    align-items: flex-start;
  }
  
  .timeline-connector {
    width: 4px;
    height: 40px;
    margin: 0 0 0 38px;
  }
  
  .timeline-item {
    flex-direction: row;
    text-align: left;
    gap: 24px;
  }
  
  h2 { font-size: 36px; }
}
</style>

