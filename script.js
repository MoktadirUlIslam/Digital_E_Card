// Create animated particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = window.innerWidth < 768 ? 15 : 25;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random properties
        const size = Math.random() * (window.innerWidth < 768 ? 4 : 6) + 2;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const delay = Math.random() * 20;
        const duration = Math.random() * 10 + 10;
        
        // Apply styles
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}%`;
        particle.style.top = `${posY}%`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;
        
        // Random color
        const colors = [
            'rgba(106, 17, 203, 0.3)',
            'rgba(37, 117, 252, 0.3)',
            'rgba(138, 43, 226, 0.3)',
            'rgba(0, 191, 255, 0.3)'
        ];
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        particlesContainer.appendChild(particle);
    }
}

// Add interactive animations
document.addEventListener('DOMContentLoaded', function() {
    createParticles();
    
    // Add click ripple effect to sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.addEventListener('click', function(e) {
            const ripple = document.createElement('div');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size/2;
            const y = e.clientY - rect.top - size/2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(138, 43, 226, 0.2);
                transform: scale(0);
                animation: ripple-animation 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                top: ${y}px;
                left: ${x}px;
                pointer-events: none;
            `;
            
            this.appendChild(ripple);
            
            // Remove ripple after animation
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add typing effect to name
    const nameElement = document.querySelector('.name');
    const originalName = nameElement.textContent;
    nameElement.textContent = '';
    
    let i = 0;
    function typeWriter() {
        if (i < originalName.length) {
            nameElement.textContent += originalName.charAt(i);
            i++;
            setTimeout(typeWriter, window.innerWidth < 768 ? 80 : 100);
        }
    }
    
    // Start typing effect after a delay
    setTimeout(typeWriter, 800);
    
    // Hover effect for profile picture
    const profilePic = document.querySelector('.profile-picture');
    profilePic.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.08) rotate(3deg)';
        this.style.boxShadow = '0 12px 30px rgba(0, 0, 0, 0.5), 0 0 20px rgba(106, 17, 203, 0.5)';
    });
    
    profilePic.addEventListener('mouseleave', function() {
        this.style.transform = '';
        this.style.boxShadow = '';
    });
    
    // Add animation to education items
    const educationItems = document.querySelectorAll('.education-item');
    educationItems.forEach((item, index) => {
        item.style.animationDelay = `${0.2 + (index * 0.1)}s`;
        item.style.animation = 'fadeInUp 0.8s ease-out forwards';
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        // Clear and recreate particles
        document.getElementById('particles').innerHTML = '';
        createParticles();
    });
    
    // Add hover effect to social icons
    const socialItems = document.querySelectorAll('.social-item');
    socialItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });
});