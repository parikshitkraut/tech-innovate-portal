/**
 * ===================================================================
 * INTERACTIVE NEURAL CONSTELLATION & QUANTUM MESH CANVAS
 * High-performance 60FPS physics particles with cursor gravity,
 * neural synapse links, and moving laser pulse packets.
 * ===================================================================
 */

export class NeuralCanvas {
  constructor(canvasId = 'neuralCanvas') {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.pulses = [];
    this.mouse = { x: -1000, y: -1000, radius: 160 };
    this.animationId = null;
    this.width = 0;
    this.height = 0;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.handleResize = () => this.resize();
    this.handleMouseMove = (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    };
    this.handleMouseOut = (e) => {
      if (!e.relatedTarget) {
        this.mouse.x = -1000;
        this.mouse.y = -1000;
      }
    };
    this.handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        this.mouse.x = e.touches[0].clientX;
        this.mouse.y = e.touches[0].clientY;
      }
    };
    this.handleTouchEnd = () => {
      this.mouse.x = -1000;
      this.mouse.y = -1000;
    };

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', this.handleResize);
    window.addEventListener('mousemove', this.handleMouseMove);
    window.addEventListener('mouseout', this.handleMouseOut);
    window.addEventListener('touchmove', this.handleTouchMove, { passive: true });
    window.addEventListener('touchend', this.handleTouchEnd);

    this.createParticles();
    if (this.reducedMotion) {
      this.drawFrame(false);
    } else {
      this.animate();
    }
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * dpr);
    this.canvas.height = Math.floor(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.pulses = [];
    if (this.particles.length > 0) {
      this.createParticles();
      if (this.reducedMotion) {
        this.drawFrame(false);
      }
    }
  }

  createParticles() {
    this.particles = [];
    const isMobile = this.width < 768;
    // Optimized particle count: 32 for phones (battery & 60FPS friendly), up to 90 for laptops
    const count = isMobile
      ? Math.min(Math.floor((this.width * this.height) / 22000), 32)
      : Math.min(Math.floor((this.width * this.height) / 16000), 90);

    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        radius: Math.random() * 2 + 1.2,
        baseColor: i % 3 === 0 ? 'rgba(17, 18, 20,' : (i % 3 === 1 ? 'rgba(154, 111, 28,' : 'rgba(134, 134, 139,'),
        pulseAngle: Math.random() * Math.PI * 2
      });
    }
  }

  spawnPulse(p1, p2) {
    if (Math.random() < 0.008 && this.pulses.length < 25) {
      this.pulses.push({
        x1: p1.x,
        y1: p1.y,
        x2: p2.x,
        y2: p2.y,
        progress: 0,
        speed: 0.025 + Math.random() * 0.035,
        color: p1.baseColor
      });
    }
  }

  drawFrame(updatePhysics = true) {
    this.ctx.clearRect(0, 0, this.width, this.height);

    // 1. Update and draw particles
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];

      if (updatePhysics) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) {
          p.x = 0;
          p.vx *= -1;
        } else if (p.x > this.width) {
          p.x = this.width;
          p.vx *= -1;
        }
        if (p.y < 0) {
          p.y = 0;
          p.vy *= -1;
        } else if (p.y > this.height) {
          p.y = this.height;
          p.vy *= -1;
        }

        p.pulseAngle += 0.03;
      }

      // Mouse proximity repulsion
      const dx = this.mouse.x - p.x;
      const dy = this.mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (updatePhysics && dist < this.mouse.radius && dist > 0) {
        const force = (this.mouse.radius - dist) / this.mouse.radius;
        const angle = Math.atan2(dy, dx);
        p.x = Math.max(0, Math.min(this.width, p.x - Math.cos(angle) * force * 3));
        p.y = Math.max(0, Math.min(this.height, p.y - Math.sin(angle) * force * 3));
      }

      // Draw particle
      const alpha = 0.14 + Math.sin(p.pulseAngle) * 0.08;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = `${p.baseColor} ${alpha})`;
      this.ctx.fill();

      // 2. Connect with neighbors
      for (let j = i + 1; j < this.particles.length; j++) {
        const p2 = this.particles[j];
        const distance = Math.hypot(p.x - p2.x, p.y - p2.y);
        const maxDist = 130;

        if (distance < maxDist) {
          const lineAlpha = (1 - distance / maxDist) * 0.06;
          this.ctx.beginPath();
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.strokeStyle = `rgba(29, 29, 31, ${lineAlpha})`;
          this.ctx.lineWidth = 0.65;
          this.ctx.stroke();

          if (updatePhysics) {
            this.spawnPulse(p, p2);
          }
        }
      }

      // Connect to mouse if close
      if (updatePhysics && dist < 150) {
        const mouseAlpha = (1 - dist / 150) * 0.16;
        this.ctx.beginPath();
        this.ctx.moveTo(p.x, p.y);
        this.ctx.lineTo(this.mouse.x, this.mouse.y);
        this.ctx.strokeStyle = `rgba(154, 111, 28, ${mouseAlpha})`;
        this.ctx.lineWidth = 0.85;
        this.ctx.stroke();
      }
    }

    // 3. Update & render travelling pulses
    if (updatePhysics) {
      for (let k = this.pulses.length - 1; k >= 0; k--) {
        const pulse = this.pulses[k];
        pulse.progress += pulse.speed;

        if (pulse.progress >= 1) {
          this.pulses.splice(k, 1);
          continue;
        }

        const curX = pulse.x1 + (pulse.x2 - pulse.x1) * pulse.progress;
        const curY = pulse.y1 + (pulse.y2 - pulse.y1) * pulse.progress;

        this.ctx.beginPath();
        this.ctx.arc(curX, curY, 1.8, 0, Math.PI * 2);
        this.ctx.fillStyle = `${pulse.color} 0.35)`;
        this.ctx.shadowBlur = 3;
        this.ctx.shadowColor = '#9A6F1C';
        this.ctx.fill();
        this.ctx.shadowBlur = 0;
      }
    }
  }

  animate() {
    this.drawFrame(true);
    this.animationId = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('mousemove', this.handleMouseMove);
    window.removeEventListener('mouseout', this.handleMouseOut);
    window.removeEventListener('touchmove', this.handleTouchMove);
    window.removeEventListener('touchend', this.handleTouchEnd);
  }
}
