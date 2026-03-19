<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'

const step = ref(0)

onMounted(() => {
  // Title animation
  gsap.fromTo('.title-section',
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
  )
  
  // Scene elements appear
  gsap.fromTo('.scene-element',
    { opacity: 0, scale: 0.8 },
    { opacity: 1, scale: 1, duration: 0.5, stagger: 0.1, ease: 'back.out(1.7)', delay: 0.3 }
  )
  
  // Start the flow animation sequence
  setTimeout(() => animateFlow(), 1500)
})

const animateFlow = () => {
  // Step 1: Mother approaches
  step.value = 1
  
  setTimeout(() => {
    // Step 2: Guard scans mother
    step.value = 2
  }, 2000)
  
  setTimeout(() => {
    // Step 3: Guard scans baby
    step.value = 3
  }, 4000)
  
  setTimeout(() => {
    // Step 4: Verification OK - Door unlocks
    step.value = 4
  }, 6000)
  
  setTimeout(() => {
    // Step 5: They exit safely
    step.value = 5
  }, 8000)
  
  setTimeout(() => {
    // Reset and show alarm scenario
    step.value = 6
  }, 10000)
  
  setTimeout(() => {
    // Loop back
    step.value = 0
    setTimeout(() => animateFlow(), 1000)
  }, 14000)
}
</script>

<template>
  <div class="slide exit-security-slide">
    <div class="title-section">
      <span class="tag">CONTRÔLE SORTIE</span>
      <h2>Sécurité à <span class="highlight">100%</span></h2>
      <p class="subtitle">Porte verrouillée + scan obligatoire = aucun risque</p>
    </div>
    
    <div class="scene-container">
      <!-- The Scene -->
      <div class="hospital-scene">
        
        <!-- Exit Door -->
        <div class="scene-element door-frame" :class="{ 'door-open': step === 4 || step === 5 }">
          <div class="door-label">SORTIE MATERNITÉ</div>
          <div class="door">
            <div class="door-window"></div>
            <div class="door-handle"></div>
          </div>
          <div class="lock-indicator" :class="{ unlocked: step === 4 || step === 5, alarm: step === 6 }">
            <span v-if="step !== 4 && step !== 5 && step !== 6">🔒</span>
            <span v-else-if="step === 6">🚨</span>
            <span v-else>🔓</span>
          </div>
          <div class="lock-status">
            <span v-if="step < 4">VERROUILLÉ</span>
            <span v-else-if="step === 4 || step === 5" class="green">DÉVERROUILLÉ</span>
            <span v-else-if="step === 6" class="red">ALARME!</span>
          </div>
        </div>
        
        <!-- NFC Reader on Wall -->
        <div class="scene-element nfc-reader" :class="{ active: step === 2 || step === 3, success: step === 4 }">
          <div class="reader-screen">
            <span v-if="step < 2">Scannez</span>
            <span v-else-if="step === 2">Mère ✓</span>
            <span v-else-if="step === 3">Bébé ✓</span>
            <span v-else-if="step >= 4" class="green">OK ✓✓</span>
          </div>
          <div class="reader-body">📱</div>
          <div class="scan-wave" v-if="step === 2 || step === 3"></div>
        </div>
        
        <!-- Guard Station -->
        <div class="scene-element guard-station">
          <div class="guard-emoji">👮</div>
          <div class="guard-label">Agent Sécurité</div>
          <div class="guard-action" v-if="step === 2">
            <span class="action-text">Scan mère...</span>
          </div>
          <div class="guard-action" v-if="step === 3">
            <span class="action-text">Scan bébé...</span>
          </div>
          <div class="guard-action success" v-if="step === 4">
            <span class="action-text">✅ Liaison confirmée</span>
          </div>
          <div class="guard-action alert" v-if="step === 6">
            <span class="action-text">⚠️ STOP!</span>
          </div>
        </div>
        
        <!-- Mother with Baby -->
        <div class="scene-element patient-group" 
             :class="{ 
               approaching: step === 1, 
               'at-checkpoint': step >= 2 && step <= 4,
               exiting: step === 5,
               blocked: step === 6
             }">
          <div class="patient mother">
            <span class="patient-emoji">👩</span>
            <div class="bracelet blue">
              <span>NFC</span>
            </div>
          </div>
          <div class="patient baby">
            <span class="patient-emoji">👶</span>
            <div class="bracelet pink">
              <span>NFC</span>
            </div>
          </div>
          <div class="link-indicator" v-if="step >= 3 && step <= 5">
            🔗 Liés
          </div>
        </div>
        
        <!-- Intruder scenario -->
        <div class="scene-element intruder" v-if="step === 6">
          <div class="intruder-emoji">🚶</div>
          <div class="intruder-label">Sans scan!</div>
          <div class="blocked-x">✖</div>
        </div>
        
        <!-- Alarm Effect -->
        <div class="alarm-overlay" v-if="step === 6">
          <div class="alarm-text">🚨 ALARME DÉCLENCHÉE 🚨</div>
          <div class="alarm-details">
            <span>• Porte reste verrouillée</span>
            <span>• Notification envoyée</span>
            <span>• Caméra enregistre</span>
          </div>
        </div>
        
        <!-- Success message -->
        <div class="success-overlay" v-if="step === 5">
          <div class="success-text">✅ SORTIE AUTORISÉE</div>
          <div class="success-details">Mère + Bébé vérifiés et liés</div>
        </div>
        
      </div>
      
      <!-- Step Indicators -->
      <div class="step-indicators">
        <div class="step-item" :class="{ active: step >= 1, current: step === 1 }">
          <div class="step-num">1</div>
          <div class="step-text">Patient arrive</div>
        </div>
        <div class="step-arrow">→</div>
        <div class="step-item" :class="{ active: step >= 2, current: step === 2 }">
          <div class="step-num">2</div>
          <div class="step-text">Scan mère</div>
        </div>
        <div class="step-arrow">→</div>
        <div class="step-item" :class="{ active: step >= 3, current: step === 3 }">
          <div class="step-num">3</div>
          <div class="step-text">Scan bébé</div>
        </div>
        <div class="step-arrow">→</div>
        <div class="step-item" :class="{ active: step >= 4, current: step === 4 }">
          <div class="step-num">4</div>
          <div class="step-text">Vérification</div>
        </div>
        <div class="step-arrow">→</div>
        <div class="step-item" :class="{ active: step === 5, current: step === 5 }">
          <div class="step-num">5</div>
          <div class="step-text">Sortie OK</div>
        </div>
      </div>
      
      <!-- Key Points -->
      <div class="key-points">
        <div class="key-point">
          <span class="point-icon">🔒</span>
          <span class="point-text">Porte toujours verrouillée par défaut</span>
        </div>
        <div class="key-point">
          <span class="point-icon">👆</span>
          <span class="point-text">Double scan obligatoire (mère + bébé)</span>
        </div>
        <div class="key-point">
          <span class="point-icon">🔗</span>
          <span class="point-text">Système vérifie la liaison</span>
        </div>
        <div class="key-point">
          <span class="point-icon">🚨</span>
          <span class="point-text">Tentative sans scan = alarme immédiate</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.exit-security-slide {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: linear-gradient(180deg, #0F172A 0%, #1E293B 100%);
  padding: 40px 60px;
  position: relative;
  overflow: hidden;
}

.title-section {
  text-align: center;
  margin-bottom: 20px;
  z-index: 10;
}

.tag {
  display: inline-flex;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  padding: 6px 14px;
  border-radius: 100px;
  background: rgba(239, 68, 68, 0.15);
  color: #F87171;
  border: 1px solid rgba(239, 68, 68, 0.3);
  margin-bottom: 12px;
}

h2 {
  font-size: 36px;
  font-weight: 800;
  color: var(--white);
  margin-bottom: 8px;
}

.highlight { color: var(--green); }

.subtitle {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.6);
}

.scene-container {
  flex: 1;
  width: 100%;
  max-width: 1100px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* Hospital Scene */
.hospital-scene {
  flex: 1;
  position: relative;
  background: linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.9) 100%);
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  overflow: hidden;
  min-height: 320px;
}

/* Door */
.door-frame {
  position: absolute;
  right: 80px;
  top: 50%;
  transform: translateY(-50%);
  width: 120px;
  height: 200px;
  background: linear-gradient(180deg, #374151 0%, #1F2937 100%);
  border-radius: 8px 8px 0 0;
  border: 3px solid #4B5563;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 10px;
}

.door-label {
  font-size: 8px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.6);
  letter-spacing: 1px;
  margin-bottom: 10px;
}

.door {
  width: 90px;
  height: 150px;
  background: linear-gradient(135deg, #6B7280 0%, #4B5563 100%);
  border-radius: 4px;
  position: relative;
  transition: transform 0.5s ease;
  transform-origin: left center;
}

.door-frame.door-open .door {
  transform: perspective(500px) rotateY(-70deg);
}

.door-window {
  position: absolute;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  width: 50px;
  height: 60px;
  background: rgba(59, 130, 246, 0.3);
  border-radius: 4px;
  border: 2px solid #9CA3AF;
}

.door-handle {
  position: absolute;
  right: 10px;
  top: 50%;
  width: 8px;
  height: 20px;
  background: #D1D5DB;
  border-radius: 2px;
}

.lock-indicator {
  position: absolute;
  top: -30px;
  left: 50%;
  transform: translateX(-50%);
  width: 50px;
  height: 50px;
  background: rgba(239, 68, 68, 0.2);
  border: 2px solid #EF4444;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  transition: all 0.3s ease;
}

.lock-indicator.unlocked {
  background: rgba(16, 185, 129, 0.2);
  border-color: #10B981;
}

.lock-indicator.alarm {
  background: rgba(239, 68, 68, 0.4);
  border-color: #EF4444;
  animation: alarm-pulse 0.5s ease-in-out infinite;
}

@keyframes alarm-pulse {
  0%, 100% { transform: translateX(-50%) scale(1); }
  50% { transform: translateX(-50%) scale(1.2); }
}

.lock-status {
  position: absolute;
  bottom: -25px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 10px;
  font-weight: 700;
  color: #EF4444;
  white-space: nowrap;
}

.lock-status .green { color: #10B981; }
.lock-status .red { color: #EF4444; animation: blink 0.5s infinite; }

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

/* NFC Reader */
.nfc-reader {
  position: absolute;
  right: 220px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.reader-screen {
  background: #1F2937;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.7);
  border: 2px solid #374151;
  min-width: 80px;
  text-align: center;
}

.nfc-reader.active .reader-screen {
  border-color: #3B82F6;
  color: #60A5FA;
}

.nfc-reader.success .reader-screen {
  border-color: #10B981;
  color: #10B981;
}

.reader-screen .green { color: #10B981; }

.reader-body {
  font-size: 40px;
  background: linear-gradient(135deg, #374151 0%, #1F2937 100%);
  padding: 15px;
  border-radius: 12px;
  border: 2px solid #4B5563;
}

.scan-wave {
  position: absolute;
  width: 100px;
  height: 100px;
  border: 3px solid #3B82F6;
  border-radius: 50%;
  animation: scan-wave 1s ease-out infinite;
}

@keyframes scan-wave {
  0% { transform: scale(0.5); opacity: 1; }
  100% { transform: scale(1.5); opacity: 0; }
}

/* Guard Station */
.guard-station {
  position: absolute;
  right: 320px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.guard-emoji {
  font-size: 60px;
}

.guard-label {
  font-size: 12px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.7);
}

.guard-action {
  background: rgba(59, 130, 246, 0.2);
  border: 1px solid #3B82F6;
  padding: 6px 12px;
  border-radius: 8px;
  animation: fade-in 0.3s ease;
}

.guard-action.success {
  background: rgba(16, 185, 129, 0.2);
  border-color: #10B981;
}

.guard-action.alert {
  background: rgba(239, 68, 68, 0.3);
  border-color: #EF4444;
  animation: shake 0.5s ease-in-out infinite;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}

.action-text {
  font-size: 11px;
  font-weight: 600;
  color: var(--white);
}

/* Patient Group */
.patient-group {
  position: absolute;
  left: 80px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  gap: 20px;
  align-items: flex-end;
  transition: all 1s ease;
}

.patient-group.approaching {
  left: 200px;
}

.patient-group.at-checkpoint {
  left: 420px;
}

.patient-group.exiting {
  left: calc(100% + 100px);
}

.patient-group.blocked {
  left: 420px;
}

.patient {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
}

.patient-emoji {
  font-size: 50px;
}

.baby .patient-emoji {
  font-size: 35px;
}

.bracelet {
  padding: 3px 8px;
  border-radius: 10px;
  font-size: 8px;
  font-weight: 700;
}

.bracelet.blue {
  background: rgba(59, 130, 246, 0.3);
  border: 1px solid #3B82F6;
  color: #60A5FA;
}

.bracelet.pink {
  background: rgba(236, 72, 153, 0.3);
  border: 1px solid #EC4899;
  color: #F472B6;
}

.link-indicator {
  position: absolute;
  bottom: -30px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(16, 185, 129, 0.2);
  border: 1px solid #10B981;
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 10px;
  font-weight: 600;
  color: #10B981;
  white-space: nowrap;
}

/* Intruder */
.intruder {
  position: absolute;
  left: 450px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  animation: blocked-shake 0.3s ease-in-out infinite;
}

@keyframes blocked-shake {
  0%, 100% { transform: translateY(-50%) translateX(0); }
  50% { transform: translateY(-50%) translateX(10px); }
}

.intruder-emoji {
  font-size: 50px;
  filter: grayscale(0.5);
}

.intruder-label {
  font-size: 10px;
  font-weight: 700;
  color: #EF4444;
}

.blocked-x {
  position: absolute;
  top: 0;
  font-size: 60px;
  color: #EF4444;
  font-weight: 900;
}

/* Overlays */
.alarm-overlay {
  position: absolute;
  inset: 0;
  background: rgba(239, 68, 68, 0.15);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 15px;
  animation: alarm-bg 0.5s ease-in-out infinite;
}

@keyframes alarm-bg {
  0%, 100% { background: rgba(239, 68, 68, 0.15); }
  50% { background: rgba(239, 68, 68, 0.25); }
}

.alarm-text {
  font-size: 28px;
  font-weight: 800;
  color: #EF4444;
  animation: alarm-text-pulse 0.5s ease-in-out infinite;
}

@keyframes alarm-text-pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.alarm-details {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
}

.success-overlay {
  position: absolute;
  inset: 0;
  background: rgba(16, 185, 129, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.success-text {
  font-size: 28px;
  font-weight: 800;
  color: #10B981;
}

.success-details {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
}

/* Step Indicators */
.step-indicators {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 15px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 16px;
}

.step-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.05);
  transition: all 0.3s ease;
}

.step-item.active {
  background: rgba(16, 185, 129, 0.15);
}

.step-item.current {
  background: rgba(59, 130, 246, 0.2);
  border: 1px solid #3B82F6;
}

.step-num {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
}

.step-item.active .step-num {
  background: #10B981;
}

.step-item.current .step-num {
  background: #3B82F6;
}

.step-text {
  font-size: 11px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.7);
}

.step-arrow {
  color: rgba(255, 255, 255, 0.3);
  font-size: 14px;
}

/* Key Points */
.key-points {
  display: flex;
  justify-content: center;
  gap: 24px;
  flex-wrap: wrap;
}

.key-point {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 10px;
}

.point-icon {
  font-size: 18px;
}

.point-text {
  font-size: 12px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.8);
}

/* Animations */
@keyframes fade-in {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Responsive */
@media (max-width: 1024px) {
  h2 { font-size: 28px; }
  
  .hospital-scene {
    transform: scale(0.85);
    transform-origin: center;
  }
  
  .step-indicators {
    flex-wrap: wrap;
  }
  
  .key-points {
    gap: 12px;
  }
}
</style>

