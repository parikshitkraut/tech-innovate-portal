/**
 * ===================================================================
 * 3D TILT PHYSICS & HOLOGRAPHIC GLARE CONTROLLER
 * Smooth 3D card tilt with mouse-tracking specular highlights
 * ===================================================================
 */

export function init3DTilt() {
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canHover || reducedMotion) return;

  const cards = document.querySelectorAll('.glass-panel, .tilt-card');

  cards.forEach(card => {
    if (card.dataset.tiltBound === 'true') return;
    card.dataset.tiltBound = 'true';

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const deltaX = (x - centerX) / centerX;
      const deltaY = (y - centerY) / centerY;

      // Subtle Apple-style lift tilt (gentle 3.5 degrees)
      const maxAngle = 3.5;
      const rotateX = -deltaY * maxAngle;
      const rotateY = deltaX * maxAngle;

      card.style.transform = `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(2px)`;

      // Subtle cool specular reflection
      const glare = card.querySelector('.hologram-glare');
      if (glare) {
        const percentX = (x / rect.width) * 100;
        const percentY = (y / rect.height) * 100;
        glare.style.background = `radial-gradient(circle 240px at ${percentX}% ${percentY}%, rgba(255, 255, 255, 0.45), transparent 72%)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = '';
      const glare = card.querySelector('.hologram-glare');
      if (glare) {
        glare.style.background = 'transparent';
      }
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.1s ease-out';
    });
  });
}
