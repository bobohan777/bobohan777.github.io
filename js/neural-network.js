const canvas = document.getElementById('neural-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];

// Configuration
const config = {
    particleColor: 'rgba(0, 243, 255, 0.7)', // Cyan
    lineColor: 'rgba(189, 0, 255, 0.15)', // Purple
    particleAmount: 100,
    defaultSpeed: 0.5,
    variantSpeed: 1,
    linkRadius: 150,
};

// Resize handling
function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

// Particle Class
class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * config.defaultSpeed;
        this.vy = (Math.random() - 0.5) * config.defaultSpeed;
        this.size = Math.random() * 2 + 0.5;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off edges
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = config.particleColor;
        ctx.fill();
    }
}

// Initialize
function init() {
    resize();
    particles = [];
    // Adjust particle count based on screen size
    const count = window.innerWidth < 768 ? 50 : config.particleAmount;
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }
}

// Mouse State
let mouse = { x: null, y: null, size: 0 };

// Mouse Interaction
window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
});

window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
});

// Animation Loop
function animate() {
    ctx.clearRect(0, 0, width, height);

    // Update and Draw Particles
    particles.forEach((p, index) => {
        p.update();
        p.draw();

        // Draw Connections between particles
        for (let j = index + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const distance = Math.hypot(p.x - p2.x, p.y - p2.y);

            if (distance < config.linkRadius) {
                ctx.beginPath();
                ctx.strokeStyle = config.lineColor;
                ctx.lineWidth = 1 - distance / config.linkRadius;
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
            }
        }

        // Draw Connections to Mouse
        if (mouse.x != null) {
            const distanceMouse = Math.hypot(p.x - mouse.x, p.y - mouse.y);
            if (distanceMouse < config.linkRadius * 1.5) { // Slightly larger radius for mouse
                ctx.beginPath();
                ctx.strokeStyle = 'rgba(0, 243, 255, 0.4)'; // Brighter Cyan for mouse links
                ctx.lineWidth = 1 - distanceMouse / (config.linkRadius * 1.5);
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.stroke();
            }
        }
    });

    requestAnimationFrame(animate);
}

// Event Listeners
window.addEventListener('resize', () => {
    resize();
    init();
});

// Start
init();
animate();
