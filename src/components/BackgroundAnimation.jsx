import { useEffect, useRef } from "react";
import "./BackgroundAnimation.css";

export default function BackgroundAnimation() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let dpr = window.devicePixelRatio || 1;
    let width = 0;
    let height = 0;

    // Mouse tracking for interactive physics
    const mouse = {
      x: null,
      y: null,
      radius: 150,
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    const resizeCanvas = () => {
      dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);
      initParticles();
    };

    // Particle nodes for AI/Neural Network aesthetic
    let particles = [];
    let shootingStars = [];

    class Particle {
      constructor() {
        this.reset(true);
      }

      reset(initial = false) {
        this.x = initial ? Math.random() * width : Math.random() * width;
        this.y = initial ? Math.random() * height : Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.7;
        this.vy = (Math.random() - 0.5) * 0.7;
        this.baseRadius = Math.random() * 2 + 1.2;
        this.radius = this.baseRadius;
        this.baseAlpha = Math.random() * 0.45 + 0.35;
        this.alpha = this.baseAlpha;
        this.pulseAngle = Math.random() * Math.PI * 2;
        this.pulseSpeed = 0.02 + Math.random() * 0.03;
        this.theme = Math.random();
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < -20) this.x = width + 20;
        else if (this.x > width + 20) this.x = -20;
        if (this.y < -20) this.y = height + 20;
        else if (this.y > height + 20) this.y = -20;

        this.pulseAngle += this.pulseSpeed;
        this.alpha = this.baseAlpha + Math.sin(this.pulseAngle) * 0.2;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            const force = (1 - dist / mouse.radius) * 1.8;
            const angle = Math.atan2(dy, dx);
            this.x -= Math.cos(angle) * force;
            this.y -= Math.sin(angle) * force;
            this.radius = this.baseRadius * 1.6;
          } else {
            this.radius = this.baseRadius;
          }
        }
      }

      draw() {
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, Math.max(0.8, this.radius), 0, Math.PI * 2);

        let color;
        if (this.theme < 0.45) {
          color = `rgba(169, 154, 255, ${Math.min(1, Math.max(0.1, this.alpha))})`;
        } else if (this.theme < 0.8) {
          color = `rgba(97, 229, 255, ${Math.min(1, Math.max(0.1, this.alpha))})`;
        } else {
          color = `rgba(121, 92, 255, ${Math.min(1, Math.max(0.1, this.alpha))})`;
        }

        ctx.fillStyle = color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = color;
        ctx.fill();
        ctx.restore();
      }
    }

    class ShootingStar {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * (width * 1.3);
        this.y = Math.random() * (height * 0.35);
        this.length = Math.random() * 90 + 50;
        this.speed = Math.random() * 8 + 6;
        this.angle = Math.PI / 4 + (Math.random() - 0.5) * 0.15;
        this.alpha = 1;
        this.active = false;
        this.cooldown = Math.floor(Math.random() * 240 + 120);
      }

      update() {
        if (!this.active) {
          this.cooldown--;
          if (this.cooldown <= 0) {
            this.active = true;
          }
          return;
        }

        this.x -= Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;
        this.alpha -= 0.016;

        if (this.alpha <= 0 || this.y > height || this.x < -100) {
          this.reset();
        }
      }

      draw() {
        if (!this.active || this.alpha <= 0) return;

        ctx.save();
        ctx.beginPath();
        const headX = this.x;
        const headY = this.y;
        const tailX = this.x + Math.cos(this.angle) * this.length;
        const tailY = this.y - Math.sin(this.angle) * this.length;

        const gradient = ctx.createLinearGradient(headX, headY, tailX, tailY);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${this.alpha * 0.95})`);
        gradient.addColorStop(0.35, `rgba(97, 229, 255, ${this.alpha * 0.7})`);
        gradient.addColorStop(1, "rgba(121, 92, 255, 0)");

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.8;
        ctx.lineCap = "round";
        ctx.moveTo(headX, headY);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
        ctx.restore();
      }
    }

    const initParticles = () => {
      const isMobile = width < 768;
      const count = isMobile ? 32 : 68;
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
      shootingStars = [new ShootingStar(), new ShootingStar()];
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave, { passive: true });
    window.addEventListener("resize", resizeCanvas);

    resizeCanvas();

    const maxDistance = width < 768 ? 90 : 135;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const pCount = particles.length;
      for (let i = 0; i < pCount; i++) {
        const p1 = particles[i];
        p1.update();
        p1.draw();

        for (let j = i + 1; j < pCount; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const edgeAlpha = (1 - dist / maxDistance) * 0.32;
            ctx.save();
            ctx.beginPath();
            ctx.strokeStyle = `rgba(139, 92, 246, ${edgeAlpha})`;
            ctx.lineWidth = 0.95;
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
            ctx.restore();
          }
        }

        if (mouse.x !== null && mouse.y !== null) {
          const dx = p1.x - mouse.x;
          const dy = p1.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            const mouseAlpha = (1 - dist / mouse.radius) * 0.55;
            ctx.save();
            ctx.beginPath();
            ctx.strokeStyle = `rgba(97, 229, 255, ${mouseAlpha})`;
            ctx.lineWidth = 1.3;
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      for (let k = 0; k < shootingStars.length; k++) {
        shootingStars[k].update();
        shootingStars[k].draw();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <div className="dynamic-background-container" aria-hidden="true">
      {/* Drifting Cyber Spatial Grid */}
      <div className="cyber-grid-animated"></div>

      {/* Floating Organic Aurora Plasma Blobs */}
      <div className="aurora-blob orb-purple"></div>
      <div className="aurora-blob orb-cyan"></div>
      <div className="aurora-blob orb-indigo"></div>
      <div className="aurora-blob orb-magenta"></div>

      {/* Sweeping Luminous Energy Beam */}
      <div className="sweeping-light-beam"></div>

      {/* Neural AI Nodes & Interactive Synaptic Particle Canvas */}
      <canvas ref={canvasRef} className="particles-canvas" />

      {/* Soft Vignette Focus */}
      <div className="vignette-overlay"></div>
    </div>
  );
}
