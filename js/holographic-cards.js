document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.project-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', handleMouseMove);
        card.addEventListener('mouseleave', handleMouseLeave);
        card.addEventListener('mouseenter', handleMouseEnter);
    });

    function handleMouseMove(e) {
        const card = this;
        const cardRect = card.getBoundingClientRect();

        // Calculate mouse position relative to card center
        const cardCenterX = cardRect.left + cardRect.width / 2;
        const cardCenterY = cardRect.top + cardRect.height / 2;

        const mouseX = e.clientX - cardCenterX;
        const mouseY = e.clientY - cardCenterY;

        // Calculate rotation (max 15 degrees)
        const rotateX = (mouseY / (cardRect.height / 2)) * -10;
        const rotateY = (mouseX / (cardRect.width / 2)) * 10;

        // Apply transform
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

        // Glare effect
        const glareX = 50 + (mouseX / cardRect.width) * 100;
        const glareY = 50 + (mouseY / cardRect.height) * 100;

        // Dynamic gradient for premium feel
        card.style.background = `
            radial-gradient(
                circle at ${e.clientX - cardRect.left}px ${e.clientY - cardRect.top}px, 
                rgba(255, 255, 255, 0.1) 0%, 
                transparent 80%
            ),
            var(--card-bg)
        `;
    }

    function handleMouseLeave(e) {
        const card = this;

        // Reset transform smoothly
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';

        // Reset background
        card.style.background = 'var(--card-bg)';

        // Wait for transition to clear allow smooth reset
        setTimeout(() => {
            card.style.transition = 'transform 0.5s ease, background 0.5s ease';
        }, 0);
    }

    function handleMouseEnter(e) {
        // Remove transition for instant response tracking
        this.style.transition = 'none';

        // Re-enable smooth transform for scale effect
        // this.style.transition = 'transform 0.1s ease';
    }
});
