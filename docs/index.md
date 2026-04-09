---
layout: page
---

<GameHero />

<style>
.features-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
  max-width: 1000px;
  margin: 0 auto;
  padding: 50px 24px;
}

.feature-card {
  background: #0c1028;
  border: 1px solid #1a2244;
  border-radius: 12px;
  padding: 28px;
  text-align: center;
  transition: border-color 0.3s, box-shadow 0.3s;
}

.feature-card:hover {
  border-color: #4488ff;
  box-shadow: 0 4px 20px rgba(68, 136, 255, 0.15);
}

.feature-icon {
  font-size: 2.4rem;
  margin-bottom: 12px;
  display: block;
}

.feature-card h3 {
  color: #88bbff;
  margin-bottom: 8px;
  font-size: 1.1rem;
}

.feature-card p {
  color: #6680aa;
  font-size: 0.9rem;
  line-height: 1.5;
}
</style>

<div class="features-section">
  <div class="feature-card">
    <h3>Full 3D Gameplay</h3>
    <p>A beautifully rendered 3D game board with satisfying block-drop animations, celebration effects, and dynamic lighting.</p>
  </div>
  <div class="feature-card">
    <h3>Augmented Reality</h3>
    <p>Place the board on any real-world surface. Walk around it, pinch to resize, and rotate to find the perfect angle.</p>
  </div>
  <div class="feature-card">
    <h3>Explosive Mechanics</h3>
    <p>Bombs blast surrounding blocks. Chevrons shift entire rows. Trigger a Colour Surge by clearing matching blocks.</p>
  </div>
  <div class="feature-card">
    <h3>Combo Streaks</h3>
    <p>Chain line clears for escalating combos with voice celebrations, screen shake, and camera pushes.</p>
  </div>
</div>
