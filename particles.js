(function() {
    const PARTICLE_COUNT = 60;
    const MAX_SPEED = 0.5;
    const MIN_SPEED = 0.2;
    const WIND = 0.1;
    let canvas, ctx, width, height, particles = [];
    let animationId = null;

    function initParticles() {
        if (!document.body) return;
        canvas = document.createElement('canvas');
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '0';
        document.body.appendChild(canvas);
        
        ctx = canvas.getContext('2d');
        resizeCanvas();
        window.addEventListener('resize', () => {
            resizeCanvas();
            createParticles();
        });
        createParticles();
        animate();
    }

    function resizeCanvas() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    }

    function createParticles() {
        particles = [];
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: Math.random() * 2.5 + 1,
                speedY: MIN_SPEED + Math.random() * (MAX_SPEED - MIN_SPEED),
                speedX: (Math.random() - 0.5) * WIND,
                opacity: Math.random() * 0.5 + 0.2,
                flicker: Math.random() * Math.PI * 2,
                flickerSpeed: 0.01 + Math.random() * 0.015,
                color: ['#bf77ff', '#ff6bff', '#00d4ff', '#ff77aa'][Math.floor(Math.random() * 4)]
            });
        }
    }

    function drawParticle(p) {
        const alpha = p.opacity + Math.sin(Date.now() * p.flickerSpeed + p.flicker) * 0.15;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0.1, Math.min(0.8, alpha));
        ctx.fill();
    }

    function updateParticles() {
        for (let p of particles) {
            p.y += p.speedY;
            p.x += p.speedX;
            if (p.y > height) {
                p.y = -p.radius;
                p.x = Math.random() * width;
            }
            if (p.x > width) p.x = -p.radius;
            if (p.x < -p.radius) p.x = width + p.radius;
        }
    }

    function animate() {
        if (!ctx) return;
        ctx.clearRect(0, 0, width, height);
        updateParticles();
        for (let p of particles) drawParticle(p);
        animationId = requestAnimationFrame(animate);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initParticles);
    } else {
        initParticles();
    }
})();