<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'

const title = ref(null)
const statsRow = ref(null)
const problemsGrid = ref(null)

onMounted(() => {
  const tl = gsap.timeline()
  
  tl.fromTo(title.value,
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
  )
  .fromTo(statsRow.value.children,
    { opacity: 0, y: 20, scale: 0.95 },
    { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.1, ease: 'power3.out' },
    '-=0.3'
  )
  .fromTo(problemsGrid.value.children,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'power3.out' },
    '-=0.2'
  )
})
</script>

<template>
  <div class="slide chu-slide">
    <!-- Header -->
    <div class="slide-header">
      <div class="logo">
        <span class="logo-icon">🏥</span>
        <span class="logo-text">Hôpital Type</span>
      </div>
    </div>
    
    <!-- Main content -->
    <div class="content-wrapper">
      <div ref="title" class="title-section">
        <h2>Votre hôpital <span class="highlight">aujourd'hui</span></h2>
        <p class="subtitle">Situation actuelle de la maternité</p>
      </div>
      
      <!-- Stats row -->
      <div ref="statsRow" class="stats-row">
        <div class="stat-box">
          <div class="stat-header">
            <span class="stat-icon">🛏️</span>
            <span class="stat-title">CAPACITÉ</span>
          </div>
          <div class="stat-number blue">200</div>
          <div class="stat-unit">lits disponibles</div>
        </div>
        
        <div class="stat-box">
          <div class="stat-header">
            <span class="stat-icon">👶</span>
            <span class="stat-title">NAISSANCES</span>
          </div>
          <div class="stat-number green">2,000+</div>
          <div class="stat-unit">par année</div>
        </div>
        
        <div class="stat-box danger">
          <div class="stat-header">
            <span class="stat-icon">⚠️</span>
            <span class="stat-title">SÉCURITÉ</span>
          </div>
          <div class="stat-number red">0</div>
          <div class="stat-unit">système de vérification</div>
        </div>
      </div>
      
      <!-- Problems grid -->
      <div ref="problemsGrid" class="problems-grid">
        <div class="problem-card">
          <div class="problem-icon red">✕</div>
          <div class="problem-text">
            <strong>Enregistrement manuel</strong>
            <span>Papier et stylo uniquement</span>
          </div>
        </div>
        
        <div class="problem-card">
          <div class="problem-icon red">✕</div>
          <div class="problem-text">
            <strong>Pas de lien mère-bébé</strong>
            <span>Aucune connexion vérifiable</span>
          </div>
        </div>
        
        <div class="problem-card">
          <div class="problem-icon red">✕</div>
          <div class="problem-text">
            <strong>Aucun outil sécurité</strong>
            <span>Personnel sans équipement</span>
          </div>
        </div>
        
        <div class="problem-card">
          <div class="problem-icon red">✕</div>
          <div class="problem-text">
            <strong>N'importe qui peut sortir</strong>
            <span>Zéro contrôle à la sortie</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.chu-slide {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #0F172A 0%, #1E293B 100%);
  padding: 60px;
}

.slide-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  font-size: 28px;
}

.logo-text {
  font-size: 18px;
  font-weight: 700;
  color: var(--white);
}

.content-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.title-section {
  text-align: center;
  margin-bottom: 60px;
}

h2 {
  font-size: 56px;
  font-weight: 800;
  color: var(--white);
  margin-bottom: 12px;
}

.highlight {
  color: var(--blue-light);
}

.subtitle {
  font-size: 18px;
  color: rgba(255, 255, 255, 0.6);
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-bottom: 48px;
}

.stat-box {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  padding: 32px;
  text-align: center;
  transition: transform 0.3s ease, background 0.3s ease;
}

.stat-box:hover {
  transform: translateY(-5px);
  background: rgba(255, 255, 255, 0.06);
}

.stat-box.danger {
  border-color: rgba(239, 68, 68, 0.3);
  background: rgba(239, 68, 68, 0.08);
}

.stat-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 16px;
}

.stat-icon {
  font-size: 20px;
}

.stat-title {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
  color: rgba(255, 255, 255, 0.5);
}

.stat-number {
  font-size: 64px;
  font-weight: 900;
  line-height: 1;
  margin-bottom: 8px;
}

.stat-number.blue { color: var(--blue-light); }
.stat-number.green { color: var(--green); }
.stat-number.red { color: var(--red); }

.stat-unit {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.5);
}

.problems-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.problem-card {
  background: rgba(239, 68, 68, 0.08);
  border: 1px solid rgba(239, 68, 68, 0.15);
  border-radius: 16px;
  padding: 24px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  transition: transform 0.3s ease;
}

.problem-card:hover {
  transform: scale(1.02);
}

.problem-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 700;
  flex-shrink: 0;
}

.problem-icon.red {
  background: rgba(239, 68, 68, 0.2);
  color: var(--red);
}

.problem-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.problem-text strong {
  font-size: 15px;
  font-weight: 700;
  color: var(--white);
}

.problem-text span {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
}

@media (max-width: 1024px) {
  .chu-slide {
    padding: 40px;
  }
  
  h2 {
    font-size: 40px;
  }
  
  .stats-row {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  
  .stat-number {
    font-size: 48px;
  }
  
  .problems-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .chu-slide {
    padding: 60px 16px 80px;
    min-height: 100vh;
    height: auto;
  }
  
  .slide-header {
    margin-bottom: 20px;
  }
  
  .logo-icon {
    font-size: 20px;
  }
  
  .logo-text {
    font-size: 14px;
  }
  
  .title-section {
    margin-bottom: 30px;
  }
  
  h2 {
    font-size: 24px !important;
    margin-bottom: 8px;
  }
  
  .subtitle {
    font-size: 13px;
  }
  
  .stats-row {
    grid-template-columns: 1fr;
    gap: 12px;
    margin-bottom: 24px;
  }
  
  .stat-box {
    padding: 16px;
    border-radius: 16px;
  }
  
  .stat-header {
    margin-bottom: 8px;
  }
  
  .stat-icon {
    font-size: 16px;
  }
  
  .stat-title {
    font-size: 9px;
    letter-spacing: 1px;
  }
  
  .stat-number {
    font-size: 36px;
    margin-bottom: 4px;
  }
  
  .stat-unit {
    font-size: 11px;
  }
  
  .problems-grid {
    grid-template-columns: 1fr;
    gap: 10px;
  }
  
  .problem-card {
    padding: 14px;
    border-radius: 12px;
    gap: 12px;
  }
  
  .problem-icon {
    width: 28px;
    height: 28px;
    font-size: 12px;
  }
  
  .problem-text strong {
    font-size: 13px;
  }
  
  .problem-text span {
    font-size: 11px;
  }
}
</style>

