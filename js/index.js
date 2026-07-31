function scalePreviews(){
  document.querySelectorAll('.formato-preview').forEach(container => {
    const iframe = container.querySelector('.preview-iframe');
    if(!iframe) return;
    const scale = container.clientWidth / 1280;
    iframe.style.transform = 'scale(' + scale + ')';
  });
}
window.addEventListener('load', scalePreviews);
let previewResizeTimeout;
window.addEventListener('resize', () => {
  clearTimeout(previewResizeTimeout);
  previewResizeTimeout = setTimeout(scalePreviews, 150);
});

function openModal(src, title){
  document.getElementById('modal-iframe').src = src;
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-overlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeModal(){
  document.getElementById('modal-overlay').classList.remove('active');
  document.getElementById('modal-iframe').src = '';
  document.body.style.overflow = '';
}
document.getElementById('modal-overlay').addEventListener('click', (e) => {
  if(e.target.id === 'modal-overlay') closeModal();
});
document.addEventListener('keydown', (e) => {
  if(e.key === 'Escape') closeModal();
});

// Hero animated network background
(function(){
  const canvas = document.getElementById('hero-canvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  const hero = document.querySelector('.hero');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w, h, particles, rafId;
  const palette = [
    [167, 139, 250], // violeta
    [99, 102, 241],  // indigo
    [34, 211, 238],  // cian
    [244, 114, 182], // rosa
    [96, 165, 250],  // celeste
    [52, 211, 153],  // verde agua
    [168, 85, 247],  // violeta intenso
    [74, 222, 128],  // verde
    [236, 72, 153]   // rosa fuerte
  ];

  function resize(){
    w = canvas.width = hero.offsetWidth;
    h = canvas.height = hero.offsetHeight;
  }
  function initParticles(){
    const count = Math.min(80, Math.max(24, Math.floor((w * h) / 16000)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.6,
      c: palette[Math.floor(Math.random() * palette.length)]
    }));
  }
  function drawStatic(){
    ctx.clearRect(0, 0, w, h);
    for(const p of particles){
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + p.c.join(',') + ',0.9)';
      ctx.fill();
    }
  }
  function step(){
    ctx.clearRect(0, 0, w, h);
    for(const p of particles){
      p.x += p.vx; p.y += p.vy;
      if(p.x < 0) p.x = w; if(p.x > w) p.x = 0;
      if(p.y < 0) p.y = h; if(p.y > h) p.y = 0;
    }
    for(let i = 0; i < particles.length; i++){
      for(let j = i + 1; j < particles.length; j++){
        const a = particles[i], b = particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if(dist < 130){
          const mix = [
            Math.round((a.c[0] + b.c[0]) / 2),
            Math.round((a.c[1] + b.c[1]) / 2),
            Math.round((a.c[2] + b.c[2]) / 2)
          ];
          ctx.strokeStyle = 'rgba(' + mix.join(',') + ',' + (0.28 * (1 - dist/130)) + ')';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    for(const p of particles){
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + p.c.join(',') + ',0.9)';
      ctx.fill();
    }
    rafId = requestAnimationFrame(step);
  }

  resize();
  initParticles();
  if(!reduceMotion){ step(); } else { drawStatic(); }

  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      cancelAnimationFrame(rafId);
      resize();
      initParticles();
      if(!reduceMotion){ step(); } else { drawStatic(); }
    }, 150);
  });
})();
