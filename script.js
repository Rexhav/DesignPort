document.addEventListener("DOMContentLoaded", () => {
    
    // Intersection Observer for Scroll Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    // Optional: Subtle parallax on mouse move for the background orbs
    // (Adds a layer of interactivity without heavy JS)
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;

        const orbs = document.querySelectorAll('.orb');
        
        orbs.forEach((orb, index) => {
            const speed = (index + 1) * 20; // different speeds
            const xOffset = (window.innerWidth / 2 - e.clientX) / speed;
            const yOffset = (window.innerHeight / 2 - e.clientY) / speed;

            // Apply slight offset to existing CSS animation
            // Note: This mixes with CSS animation via transform, so we use margin to nudge
            // or we can just let CSS handle the flow to keep it performant and glitch-free.
            // Keeping it simple is often better for "stunning" performance.
            // Let's rely on the CSS keyframes defined in style.css for the smoothest result.
        });
    });
});