<template>
  <div class="game-hero">
    <!-- Animated background -->
    <div class="bg-gradient"></div>
    <div class="grid-lines"></div>

    <!-- Floating blocks -->
    <div class="block block-1"><div class="block-inner red"></div></div>
    <div class="block block-2"><div class="block-inner blue"></div></div>
    <div class="block block-3"><div class="block-inner green"></div></div>
    <div class="block block-4"><div class="block-inner orange"></div></div>
    <div class="block block-5"><div class="block-inner purple"></div></div>
    <div class="block block-6"><div class="block-inner yellow"></div></div>
    <div class="block block-7"><div class="block-inner blue"></div></div>
    <div class="block block-8"><div class="block-inner red"></div></div>

    <!-- Bomb -->
    <div class="bomb bomb-1">
      <div class="bomb-body"></div>
      <div class="bomb-fuse"></div>
      <div class="bomb-spark"></div>
    </div>

    <!-- Glow orbs -->
    <div class="glow glow-1"></div>
    <div class="glow glow-2"></div>
    <div class="glow glow-3"></div>

    <!-- Content -->
    <div class="hero-content">
      <img src="/logo.svg" class="game-logo" alt="Block Bomb Chevron">
      <p class="tagline">3D Block Puzzle with AR Mode</p>
      <p class="subtitle">Drop blocks. Clear lines. Go 3D.</p>
      <a href="#" class="store-badge">
        <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="Download on the App Store">
      </a>
    </div>
  </div>
</template>

<style scoped>
.game-hero {
  position: relative;
  width: 100%;
  height: 600px;
  overflow: hidden;
  user-select: none;
}

/* Background */
.bg-gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, #040620 0%, #0a1040 40%, #141850 70%, #0a0830 100%);
}

html:not(.dark) .bg-gradient {
  background: linear-gradient(180deg, #d8e0f8 0%, #c0ccee 40%, #b0bce4 70%, #c8d4f0 100%);
}

/* Subtle grid pattern */
.grid-lines {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(68, 136, 255, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(68, 136, 255, 0.04) 1px, transparent 1px);
  background-size: 40px 40px;
  animation: gridScroll 20s linear infinite;
}

html:not(.dark) .grid-lines {
  background-image:
    linear-gradient(rgba(68, 136, 255, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(68, 136, 255, 0.08) 1px, transparent 1px);
}

@keyframes gridScroll {
  0% { transform: translateY(0); }
  100% { transform: translateY(40px); }
}

/* Floating blocks */
.block {
  position: absolute;
  z-index: 2;
}

.block-inner {
  width: 36px;
  height: 36px;
  border-radius: 6px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.4);
  border: 2px solid rgba(255,255,255,0.15);
}

.block-inner.red { background: linear-gradient(135deg, #ff4444, #cc2222); }
.block-inner.blue { background: linear-gradient(135deg, #4488ff, #2255cc); }
.block-inner.green { background: linear-gradient(135deg, #44cc55, #228833); }
.block-inner.orange { background: linear-gradient(135deg, #ff8822, #cc6611); }
.block-inner.purple { background: linear-gradient(135deg, #aa44ee, #7722aa); }
.block-inner.yellow { background: linear-gradient(135deg, #ffcc22, #ddaa11); }

.block-1 { top: 15%; left: 8%; animation: float1 6s ease-in-out infinite; }
.block-2 { top: 25%; right: 12%; animation: float2 7s ease-in-out infinite; }
.block-3 { top: 60%; left: 6%; animation: float3 5s ease-in-out infinite; }
.block-4 { top: 70%; right: 8%; animation: float1 8s ease-in-out infinite reverse; }
.block-5 { top: 40%; left: 15%; animation: float2 6s ease-in-out infinite; }
.block-6 { top: 80%; left: 20%; animation: float3 7s ease-in-out infinite; }
.block-7 { top: 20%; right: 22%; animation: float1 5s ease-in-out infinite; }
.block-8 { top: 55%; right: 18%; animation: float2 9s ease-in-out infinite reverse; }

@keyframes float1 {
  0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.6; }
  50% { transform: translateY(-20px) rotate(12deg); opacity: 0.8; }
}

@keyframes float2 {
  0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.5; }
  50% { transform: translateY(-15px) rotate(-8deg); opacity: 0.7; }
}

@keyframes float3 {
  0%, 100% { transform: translateY(0) rotate(5deg); opacity: 0.4; }
  50% { transform: translateY(-25px) rotate(-5deg); opacity: 0.7; }
}

/* Bomb */
.bomb-1 {
  position: absolute;
  top: 35%;
  right: 10%;
  z-index: 3;
  animation: float2 5s ease-in-out infinite;
}

.bomb-body {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #555, #222, #111);
  box-shadow: 0 4px 16px rgba(0,0,0,0.5), inset 0 -4px 8px rgba(0,0,0,0.3);
  border: 2px solid rgba(255,255,255,0.08);
}

.bomb-fuse {
  position: absolute;
  top: -8px;
  left: 50%;
  transform: translateX(-50%);
  width: 3px;
  height: 12px;
  background: #8B7355;
  border-radius: 1px;
}

.bomb-spark {
  position: absolute;
  top: -14px;
  left: 50%;
  transform: translateX(-50%);
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ffaa00;
  box-shadow: 0 0 12px #ff6600, 0 0 24px #ff4400;
  animation: spark 0.6s ease-in-out infinite alternate;
}

@keyframes spark {
  0% { opacity: 0.6; transform: translateX(-50%) scale(0.8); }
  100% { opacity: 1; transform: translateX(-50%) scale(1.3); }
}

/* Glow orbs */
.glow {
  position: absolute;
  border-radius: 50%;
  z-index: 1;
  filter: blur(60px);
}

.glow-1 {
  width: 300px; height: 300px;
  background: rgba(68, 136, 255, 0.12);
  top: 10%; left: -5%;
  animation: pulse1 8s ease-in-out infinite;
}

.glow-2 {
  width: 250px; height: 250px;
  background: rgba(136, 68, 255, 0.10);
  top: 50%; right: -5%;
  animation: pulse1 10s ease-in-out infinite reverse;
}

.glow-3 {
  width: 200px; height: 200px;
  background: rgba(255, 68, 68, 0.08);
  bottom: 5%; left: 30%;
  animation: pulse1 6s ease-in-out infinite;
}

html:not(.dark) .glow-1 { background: rgba(68, 136, 255, 0.15); }
html:not(.dark) .glow-2 { background: rgba(136, 68, 255, 0.12); }
html:not(.dark) .glow-3 { background: rgba(255, 68, 68, 0.10); }

@keyframes pulse1 {
  0%, 100% { opacity: 0.5; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.2); }
}

/* Content */
.hero-content {
  position: relative;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 50px;
  text-align: center;
}

.game-logo {
  width: 480px;
  max-width: 90vw;
  height: auto;
  margin-bottom: 16px;
  border-radius: 20px;
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.4), 0 0 60px rgba(68, 136, 255, 0.15);
}

.tagline {
  font-size: 1.2rem;
  color: #8899cc;
  margin: 0 0 6px;
  font-weight: 600;
}

html:not(.dark) .tagline {
  color: #334466;
}

.subtitle {
  font-size: 1rem;
  color: #556688;
  margin: 0 0 20px;
}

html:not(.dark) .subtitle {
  color: #556688;
}

.store-badge img {
  height: 48px;
  transition: transform 0.2s;
}

.store-badge img:hover {
  transform: scale(1.05);
}

@media (max-width: 640px) {
  .game-hero { height: 500px; }
  .game-logo { width: 300px; }
  .block-5, .block-6, .block-7, .block-8 { display: none; }
  .hero-content { padding-top: 20px; }
}
</style>
