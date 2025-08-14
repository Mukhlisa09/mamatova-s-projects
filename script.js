// Custom cursor functionality
const cursor = document.querySelector('.custom-cursor');
let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

// Update mouse position
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Create star trail
    createStar(e.clientX, e.clientY);
});

// Smooth cursor animation
function animateCursor() {
    const diffX = mouseX - cursorX;
    const diffY = mouseY - cursorY;
    
    cursorX += diffX * 0.1;
    cursorY += diffY * 0.1;
    
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    
    requestAnimationFrame(animateCursor);
}

// Start cursor animation
animateCursor();

// Star trail effect
function createStar(x, y) {
    const star = document.createElement('div');
    star.className = 'star';
    
    // Random offset for more natural look
    const offsetX = (Math.random() - 0.5) * 20;
    const offsetY = (Math.random() - 0.5) * 20;
    
    star.style.left = (x + offsetX) + 'px';
    star.style.top = (y + offsetY) + 'px';
    
    // Random size variation
    const size = Math.random() * 6 + 4;
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    
    // Random rotation
    const rotation = Math.random() * 360;
    star.style.transform = `rotate(${rotation}deg)`;
    
    document.body.appendChild(star);
    
    // Animate star appearance
    setTimeout(() => {
        star.style.opacity = '0.8';
    }, 10);
    
    // Remove star after animation
    setTimeout(() => {
        star.style.opacity = '0';
        setTimeout(() => {
            if (star.parentNode) {
                star.parentNode.removeChild(star);
            }
        }, 300);
    }, 400);
}

// Project card interactions
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    // Hover effects
    card.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
    });
    
    card.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
    });
    
    // Click to open project
    card.addEventListener('click', () => {
        const url = card.dataset.url;
        if (url) {
            // Add click animation
            card.style.transform = 'scale(0.98) translateY(-8px)';
            
            setTimeout(() => {
                window.open(url, '_blank');
                card.style.transform = '';
            }, 150);
        }
    });
});

// Add hover effect to cursor on interactive elements
document.addEventListener('mouseover', (e) => {
    if (e.target.closest('.project-card') || 
        e.target.tagName === 'A' || 
        e.target.tagName === 'BUTTON') {
        cursor.classList.add('hover');
    } else {
        cursor.classList.remove('hover');
    }
});

// Intersection Observer for scroll animations (if needed for future sections)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe elements with animation class
document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        const focused = document.activeElement;
        if (focused.classList.contains('project-card')) {
            e.preventDefault();
            focused.click();
        }
    }
});

// Make project cards keyboard accessible
projectCards.forEach((card, index) => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Open project ${index + 1}`);
});

// Performance optimization: throttle star creation
let lastStarTime = 0;
const starThrottle = 50; // milliseconds

document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastStarTime > starThrottle) {
        createStar(e.clientX, e.clientY);
        lastStarTime = now;
    }
});

// Clean up old stars periodically to prevent memory leaks
setInterval(() => {
    const oldStars = document.querySelectorAll('.star');
    if (oldStars.length > 50) {
        for (let i = 0; i < 10; i++) {
            if (oldStars[i] && oldStars[i].parentNode) {
                oldStars[i].parentNode.removeChild(oldStars[i]);
            }
        }
    }
}, 2000);