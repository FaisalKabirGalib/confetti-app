// Particle shapes for variety
export type ParticleShape = 'circle' | 'square' | 'rectangle' | 'star';

// Individual confetti particle
export class Particle {
  x: number;
  y: number;
  vx: number; // velocity x
  vy: number; // velocity y
  rotation: number;
  angularVelocity: number;
  color: string;
  shape: ParticleShape;
  size: number;
  opacity: number;
  life: number; // 0 to 1, decreases over time

  constructor(
    x: number,
    y: number,
    color: string,
    shape: ParticleShape,
    spread: number = 1,
    speed: number = 1
  ) {
    this.x = x;
    this.y = y;

    // Raycast-style: Strong upward burst with wide horizontal spread
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 0.8 * spread; // Upward cone
    const velocity = (Math.random() * 15 + 10) * speed; // Strong initial velocity
    this.vx = Math.cos(angle) * velocity;
    this.vy = Math.sin(angle) * velocity;

    this.rotation = Math.random() * Math.PI * 2;
    this.angularVelocity = (Math.random() - 0.5) * 0.3; // Fast rotation

    this.color = color;
    this.shape = shape;
    this.size = Math.random() * 10 + 8; // Larger particles: 8-18px
    this.opacity = 1;
    this.life = 1;
  }

  // Update particle physics
  update(deltaTime: number, gravity: number, drag: number) {
    // Apply gentle gravity for elegant falling
    this.vy += gravity * deltaTime;

    // Apply air resistance/drag for smooth deceleration
    this.vx *= (1 - drag * deltaTime);
    this.vy *= (1 - drag * deltaTime);

    // Update position
    this.x += this.vx * deltaTime;
    this.y += this.vy * deltaTime;

    // Update rotation with damping for smooth motion
    this.rotation += this.angularVelocity * deltaTime;
    this.angularVelocity *= (1 - drag * deltaTime * 0.5);

    // Gradually decrease life and opacity for smooth fade-out
    this.life -= deltaTime * 0.0008; // Slow fade for elegance
    this.opacity = Math.max(0, this.life);
  }

  // Render particle on canvas (Raycast-style: clean and crisp)
  draw(ctx: CanvasRenderingContext2D) {
    if (this.opacity <= 0) return;

    ctx.save();
    ctx.globalAlpha = this.opacity;

    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);

    // Subtle glow for depth (Raycast-style)
    ctx.shadowBlur = 8;
    ctx.shadowColor = this.color;

    // Solid fill with slight gradient
    const gradient = ctx.createLinearGradient(0, -this.size, 0, this.size);
    gradient.addColorStop(0, this.adjustColorBrightness(this.color, 10));
    gradient.addColorStop(1, this.adjustColorBrightness(this.color, -10));
    ctx.fillStyle = gradient;

    switch (this.shape) {
      case 'circle':
        ctx.beginPath();
        ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'square':
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        break;

      case 'rectangle':
        // Raycast-style: Thin ribbons
        ctx.fillRect(-this.size / 3, -this.size * 2 / 2, this.size / 1.5, this.size * 2);
        break;

      case 'star':
        this.drawStar(ctx, 5, this.size / 2, this.size / 4);
        break;
    }

    ctx.restore();
  }

  // Helper to adjust color brightness
  private adjustColorBrightness(color: string, amount: number): string {
    const hex = color.replace('#', '');
    const r = Math.max(0, Math.min(255, parseInt(hex.substring(0, 2), 16) + amount));
    const g = Math.max(0, Math.min(255, parseInt(hex.substring(2, 4), 16) + amount));
    const b = Math.max(0, Math.min(255, parseInt(hex.substring(4, 6), 16) + amount));
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
  }

  // Draw a star shape
  private drawStar(ctx: CanvasRenderingContext2D, points: number, outerRadius: number, innerRadius: number) {
    ctx.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const radius = i % 2 === 0 ? outerRadius : innerRadius;
      const angle = (i * Math.PI) / points - Math.PI / 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.closePath();
    ctx.fill();
  }

  // Check if particle is still alive and visible
  isAlive(): boolean {
    return this.life > 0 && this.opacity > 0;
  }
}

// Confetti system manager
export class ConfettiSystem {
  private particles: Particle[] = [];
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private animationFrame: number | null = null;
  private lastTime: number = 0;

  // Configuration (Raycast-style defaults)
  public gravity: number = 0.6; // Stronger gravity for dynamic fall
  public drag: number = 0.012; // Less drag for longer flight
  public particleCount: number = 300; // More particles for impact
  public spread: number = 1.8; // Wide spread
  public speed: number = 1.2; // Faster initial speed

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not get canvas context');
    }
    this.ctx = ctx;
    this.resizeCanvas();

    // Handle window resize
    window.addEventListener('resize', () => this.resizeCanvas());
  }

  private resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  // Create a burst of confetti (Raycast-style from bottom center)
  burst(colors: string[], x?: number, y?: number) {
    const shapes: ParticleShape[] = ['circle', 'square', 'rectangle', 'star'];
    // Raycast-style: Start from bottom center
    const centerX = x ?? this.canvas.width / 2;
    const centerY = y ?? this.canvas.height - 50; // Bottom of screen

    for (let i = 0; i < this.particleCount; i++) {
      const color = colors[Math.floor(Math.random() * colors.length)];
      const shape = shapes[Math.floor(Math.random() * shapes.length)];
      this.particles.push(
        new Particle(centerX, centerY, color, shape, this.spread, this.speed)
      );
    }

    if (!this.animationFrame) {
      this.lastTime = performance.now();
      this.animate();
    }
  }

  // Animation loop
  private animate = () => {
    const currentTime = performance.now();
    const deltaTime = Math.min(currentTime - this.lastTime, 100); // Cap delta time
    this.lastTime = currentTime;

    // Clear canvas completely for crisp visuals
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Update and draw all particles
    this.particles = this.particles.filter(particle => {
      particle.update(deltaTime, this.gravity, this.drag);
      particle.draw(this.ctx);
      return particle.isAlive() && particle.y < this.canvas.height + 100; // Remove off-screen particles
    });

    // Continue animation if particles remain
    if (this.particles.length > 0) {
      this.animationFrame = requestAnimationFrame(this.animate);
    } else {
      this.animationFrame = null;
      // Clear canvas completely when done
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  };

  // Clear all particles and stop animation
  clear() {
    this.particles = [];
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
      this.animationFrame = null;
    }
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  // Cleanup
  destroy() {
    this.clear();
    window.removeEventListener('resize', () => this.resizeCanvas());
  }
}
