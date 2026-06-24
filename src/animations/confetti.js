import { $ } from '../dom/elements.js';

export function launchConfetti() {
  const canvas = $('confettiCanvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.classList.add('active');

  const colors = ['#ff6b35', '#00d9a6', '#fbbf24', '#f72585', '#10b981', '#ffffff', '#ff8855', '#84cc16'];
  const particles = [];
  const centerX = canvas.width / 2;
  const centerY = canvas.height * 0.35;

  for (let i = 0; i < 120; i++) {
    const angle = (Math.PI * 2 * i) / 120 + (Math.random() - 0.5) * 0.5;
    const speed = Math.random() * 12 + 5;
    particles.push({
      x: centerX, y: centerY, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 3,
      gravity: 0.25, size: Math.random() * 10 + 5, color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360, rotationSpeed: (Math.random() - 0.5) * 15,
      shape: Math.random() > 0.5 ? 'rect' : 'circle', life: 1, decay: 0.004 + Math.random() * 0.003
    });
  }

  for (let i = 0; i < 80; i++) {
    particles.push({
      x: Math.random() * canvas.width, y: -30 - Math.random() * 200,
      vx: (Math.random() - 0.5) * 4, vy: Math.random() * 3 + 2, gravity: 0.15,
      size: Math.random() * 8 + 4, color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360, rotationSpeed: (Math.random() - 0.5) * 12,
      shape: Math.random() > 0.5 ? 'rect' : 'circle', life: 1, decay: 0.003 + Math.random() * 0.002
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += p.gravity; p.vx *= 0.99;
      p.rotation += p.rotationSpeed; p.life -= p.decay;

      if (p.life > 0 && p.y < canvas.height + 50) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation * Math.PI / 180);
        ctx.fillStyle = p.color;
        if (p.shape === 'rect') ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
        else { ctx.beginPath(); ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
      }
    });

    if (alive) requestAnimationFrame(animate);
    else { canvas.classList.remove('active'); ctx.clearRect(0, 0, canvas.width, canvas.height); }
  }
  animate();
}