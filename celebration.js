// Celebration Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Add continuous magical effects
    setTimeout(() => {
        startContinuousEffects();
    }, 3000);
    
    // Add click effects to image frame
    const imageFrame = document.querySelector('.image-frame');
    if (imageFrame) {
        imageFrame.addEventListener('click', createImageClickEffect);
    }
    
    // Add image loading effect
    const heroImage = document.querySelector('.hero-image');
    if (heroImage) {
        heroImage.addEventListener('load', function() {
            this.style.animation = 'imageReveal 1s ease-out, imageFloat 4s ease-in-out 1s infinite, imageGlow 3s ease-in-out 1s infinite alternate';
        });
    }
    
    // Add hover effects to orbiting elements
    addOrbitHoverEffects();
});

function addOrbitHoverEffects() {
    const imageFrame = document.querySelector('.image-frame');
    if (imageFrame) {
        imageFrame.addEventListener('mouseenter', function() {
            // Speed up orbits on hover
            const orbits = document.querySelectorAll('.diamond-orbit');
            orbits.forEach(orbit => {
                orbit.style.animationDuration = '5s';
            });
            
            // Create hover sparkles
            createHoverSparkles(this);
        });
        
        imageFrame.addEventListener('mouseleave', function() {
            // Restore normal orbit speed
            const orbits = document.querySelectorAll('.diamond-orbit');
            orbits.forEach((orbit, index) => {
                const durations = ['10s', '15s', '8s'];
                orbit.style.animationDuration = durations[index] || '10s';
            });
        });
    }
}

function createHoverSparkles(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '✨';
            sparkle.style.cssText = `
                position: fixed;
                font-size: 12px;
                left: ${rect.left + Math.random() * rect.width}px;
                top: ${rect.top + Math.random() * rect.height}px;
                pointer-events: none;
                z-index: 25;
                animation: hoverSparkle 1s ease-out forwards;
                color: #FFD700;
            `;
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                if (document.body.contains(sparkle)) {
                    document.body.removeChild(sparkle);
                }
            }, 1000);
        }, i * 100);
    }
    
    if (!document.getElementById('hoverSparkleAnimation')) {
        const style = document.createElement('style');
        style.id = 'hoverSparkleAnimation';
        style.textContent = `
            @keyframes hoverSparkle {
                0% {
                    transform: scale(0) rotate(0deg);
                    opacity: 1;
                }
                50% {
                    transform: scale(1) rotate(180deg);
                    opacity: 1;
                }
                100% {
                    transform: scale(0) rotate(360deg);
                    opacity: 0;
                }
            }
            
            @keyframes imageReveal {
                0% {
                    opacity: 0;
                    transform: scale(0.8);
                    filter: blur(5px);
                }
                100% {
                    opacity: 1;
                    transform: scale(1);
                    filter: blur(0px);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Create Magic Function
function createMagic() {
    const overlay = document.getElementById('magicOverlay');
    const button = document.querySelector('.magic-button');
    
    // Show magic overlay
    overlay.classList.add('show');
    
    // Create magical effects
    createWishEffects();
    
    // Hide overlay after magic completes
    setTimeout(() => {
        overlay.classList.remove('show');
        
        // Show completion message
        showMagicCompletionMessage();
    }, 4000);
}

// Show Surprise Function
function showSurprise() {
    const modal = document.getElementById('surpriseModal');
    modal.classList.add('show');
    
    // Create surprise effects
    createSurpriseEffects();
}

// Close Surprise Function
function closeSurprise() {
    const modal = document.getElementById('surpriseModal');
    modal.classList.remove('show');
}

// Go Back Function
function goBack() {
    // Create transition effect
    createBackTransition();
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Open Chat Function
function openChat() {
    // Create transition effect
    createChatTransition();
    
    setTimeout(() => {
        window.location.href = 'chat.html';
    }, 1000);
}

// Create Chat Transition
function createChatTransition() {
    // Create chat bubble effect
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            createChatBubble();
        }, i * 150);
    }
    
    // Create overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(45deg, rgba(147, 112, 219, 0.8), rgba(0, 0, 0, 0.9));
        z-index: 1000;
        animation: chatOverlayFade 1s ease-out;
    `;
    
    document.body.appendChild(overlay);
    
    if (!document.getElementById('chatTransitionAnimation')) {
        const style = document.createElement('style');
        style.id = 'chatTransitionAnimation';
        style.textContent = `
            @keyframes chatOverlayFade {
                0% { opacity: 0; }
                100% { opacity: 1; }
            }
            
            @keyframes chatBubbleFloat {
                0% {
                    opacity: 0;
                    transform: scale(0) translateY(0);
                }
                50% {
                    opacity: 1;
                    transform: scale(1.2) translateY(-50px);
                }
                100% {
                    opacity: 0;
                    transform: scale(0.8) translateY(-100px);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function createChatBubble() {
    const bubbles = ['💬', '💌', '💕', '🗨️'];
    const bubble = document.createElement('div');
    
    bubble.innerHTML = bubbles[Math.floor(Math.random() * bubbles.length)];
    bubble.style.cssText = `
        position: fixed;
        left: ${Math.random() * window.innerWidth}px;
        bottom: -50px;
        font-size: ${Math.random() * 15 + 20}px;
        pointer-events: none;
        z-index: 1001;
        animation: chatBubbleFloat 2s ease-out forwards;
        color: #9370DB;
        text-shadow: 0 0 20px rgba(147, 112, 219, 0.8);
    `;
    
    document.body.appendChild(bubble);
    
    setTimeout(() => {
        if (document.body.contains(bubble)) {
            document.body.removeChild(bubble);
        }
    }, 2000);
}

// Start Continuous Effects
function startContinuousEffects() {
    // Create floating particles
    setInterval(() => {
        if (Math.random() < 0.4) {
            createFloatingParticle();
        }
    }, 2000);
    
    // Create occasional magical bursts
    setInterval(() => {
        if (Math.random() < 0.2) {
            createMagicalBurst();
        }
    }, 5000);
    
    // Create diamond rain occasionally
    setInterval(() => {
        if (Math.random() < 0.15) {
            createDiamondRain();
        }
    }, 8000);
}

// Create Floating Particle
function createFloatingParticle() {
    const particles = ['✨', '⭐', '💫', '🌟', '💎', '💍'];
    const particle = document.createElement('div');
    
    particle.innerHTML = particles[Math.floor(Math.random() * particles.length)];
    particle.style.cssText = `
        position: fixed;
        font-size: ${Math.random() * 15 + 12}px;
        left: ${Math.random() * 100}%;
        bottom: -30px;
        pointer-events: none;
        z-index: 20;
        animation: particleFloat 6s linear forwards;
        text-shadow: 0 0 20px rgba(255, 255, 255, 0.8);
    `;
    
    // Add particle float animation
    if (!document.getElementById('particleFloatAnimation')) {
        const style = document.createElement('style');
        style.id = 'particleFloatAnimation';
        style.textContent = `
            @keyframes particleFloat {
                0% {
                    transform: translateY(0) rotate(0deg);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100vh) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(particle);
    
    setTimeout(() => {
        if (document.body.contains(particle)) {
            document.body.removeChild(particle);
        }
    }, 6000);
}

// Create Magical Burst
function createMagicalBurst() {
    const burstCenter = {
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight
    };
    
    // Create multiple particles for burst effect
    for (let i = 0; i < 12; i++) {
        setTimeout(() => {
            createBurstParticle(burstCenter.x, burstCenter.y, i);
        }, i * 50);
    }
}

function createBurstParticle(centerX, centerY, index) {
    const particle = document.createElement('div');
    const angle = (index * 30) * Math.PI / 180;
    const distance = Math.random() * 150 + 100;
    
    particle.innerHTML = '✨';
    particle.style.cssText = `
        position: fixed;
        font-size: 16px;
        left: ${centerX}px;
        top: ${centerY}px;
        pointer-events: none;
        z-index: 25;
        color: ${Math.random() > 0.5 ? '#FFD700' : '#FF69B4'};
        animation: burstParticle 2s ease-out forwards;
        text-shadow: 0 0 15px currentColor;
    `;
    
    particle.style.setProperty('--end-x', Math.cos(angle) * distance + 'px');
    particle.style.setProperty('--end-y', Math.sin(angle) * distance + 'px');
    
    if (!document.getElementById('burstParticleAnimation')) {
        const style = document.createElement('style');
        style.id = 'burstParticleAnimation';
        style.textContent = `
            @keyframes burstParticle {
                0% {
                    transform: translate(-50%, -50%) scale(0);
                    opacity: 1;
                }
                50% {
                    transform: translate(calc(-50% + var(--end-x, 0px)), calc(-50% + var(--end-y, 0px))) scale(1.2);
                    opacity: 1;
                }
                100% {
                    transform: translate(calc(-50% + var(--end-x, 0px)), calc(-50% + var(--end-y, 0px))) scale(0);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(particle);
    
    setTimeout(() => {
        if (document.body.contains(particle)) {
            document.body.removeChild(particle);
        }
    }, 2000);
}

// Create Diamond Rain
function createDiamondRain() {
    const diamondCount = 8;
    
    for (let i = 0; i < diamondCount; i++) {
        setTimeout(() => {
            createRainDiamond();
        }, i * 200);
    }
}

function createRainDiamond() {
    const diamond = document.createElement('div');
    diamond.innerHTML = '💎';
    diamond.style.cssText = `
        position: fixed;
        font-size: ${Math.random() * 10 + 15}px;
        left: ${Math.random() * 100}%;
        top: -30px;
        pointer-events: none;
        z-index: 15;
        animation: diamondRainFall 4s ease-in forwards;
        text-shadow: 0 0 25px rgba(255, 255, 255, 0.9);
    `;
    
    if (!document.getElementById('diamondRainAnimation')) {
        const style = document.createElement('style');
        style.id = 'diamondRainAnimation';
        style.textContent = `
            @keyframes diamondRainFall {
                0% {
                    transform: translateY(-30px) rotate(0deg);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(100vh) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(diamond);
    
    setTimeout(() => {
        if (document.body.contains(diamond)) {
            document.body.removeChild(diamond);
        }
    }, 4000);
}

// Create Wish Effects
function createWishEffects() {
    // Create spiral of magic
    createMagicSpiral();
    
    // Create floating wishes
    setTimeout(() => {
        createFloatingWishes();
    }, 1000);
    
    // Create final burst
    setTimeout(() => {
        createWishBurst();
    }, 2500);
}

function createMagicSpiral() {
    const spiralContainer = document.createElement('div');
    spiralContainer.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 300px;
        height: 300px;
        pointer-events: none;
        z-index: 1001;
    `;
    
    // Create spiral particles
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.innerHTML = '✨';
        particle.style.cssText = `
            position: absolute;
            font-size: 14px;
            color: #FFD700;
            animation: spiralMove 3s linear forwards;
            animation-delay: ${i * 0.1}s;
            text-shadow: 0 0 15px currentColor;
        `;
        
        const angle = (i * 18) * Math.PI / 180;
        const radius = 50 + (i * 8);
        
        particle.style.left = (150 + Math.cos(angle) * radius) + 'px';
        particle.style.top = (150 + Math.sin(angle) * radius) + 'px';
        
        spiralContainer.appendChild(particle);
    }
    
    if (!document.getElementById('spiralAnimation')) {
        const style = document.createElement('style');
        style.id = 'spiralAnimation';
        style.textContent = `
            @keyframes spiralMove {
                0% {
                    transform: scale(0) rotate(0deg);
                    opacity: 0;
                }
                50% {
                    transform: scale(1) rotate(180deg);
                    opacity: 1;
                }
                100% {
                    transform: scale(0.5) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(spiralContainer);
    
    setTimeout(() => {
        if (document.body.contains(spiralContainer)) {
            document.body.removeChild(spiralContainer);
        }
    }, 3500);
}

function createFloatingWishes() {
    const wishes = ['💖', '🌟', '🎂', '🎉', '💫'];
    
    wishes.forEach((wish, index) => {
        setTimeout(() => {
            const wishElement = document.createElement('div');
            wishElement.innerHTML = wish;
            wishElement.style.cssText = `
                position: fixed;
                font-size: 30px;
                left: ${20 + (index * 15)}%;
                top: 80%;
                pointer-events: none;
                z-index: 1001;
                animation: wishFloat 2s ease-out forwards;
                text-shadow: 0 0 20px rgba(255, 255, 255, 0.8);
            `;
            
            document.body.appendChild(wishElement);
            
            setTimeout(() => {
                if (document.body.contains(wishElement)) {
                    document.body.removeChild(wishElement);
                }
            }, 2000);
        }, index * 200);
    });
    
    if (!document.getElementById('wishFloatAnimation')) {
        const style = document.createElement('style');
        style.id = 'wishFloatAnimation';
        style.textContent = `
            @keyframes wishFloat {
                0% {
                    transform: translateY(0) scale(0);
                    opacity: 0;
                }
                50% {
                    transform: translateY(-100px) scale(1.2);
                    opacity: 1;
                }
                100% {
                    transform: translateY(-200px) scale(1);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function createWishBurst() {
    const burstCenter = {
        x: window.innerWidth / 2,
        y: window.innerHeight / 2
    };
    
    for (let i = 0; i < 16; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            const angle = (i * 22.5) * Math.PI / 180;
            const distance = 200;
            
            particle.innerHTML = '⭐';
            particle.style.cssText = `
                position: fixed;
                font-size: 20px;
                left: ${burstCenter.x}px;
                top: ${burstCenter.y}px;
                pointer-events: none;
                z-index: 1001;
                color: #FFD700;
                animation: wishBurstParticle 1.5s ease-out forwards;
                text-shadow: 0 0 25px currentColor;
            `;
            
            particle.style.setProperty('--burst-x', Math.cos(angle) * distance + 'px');
            particle.style.setProperty('--burst-y', Math.sin(angle) * distance + 'px');
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                if (document.body.contains(particle)) {
                    document.body.removeChild(particle);
                }
            }, 1500);
        }, i * 30);
    }
    
    if (!document.getElementById('wishBurstAnimation')) {
        const style = document.createElement('style');
        style.id = 'wishBurstAnimation';
        style.textContent = `
            @keyframes wishBurstParticle {
                0% {
                    transform: translate(-50%, -50%) scale(0);
                    opacity: 1;
                }
                70% {
                    transform: translate(calc(-50% + var(--burst-x, 0px)), calc(-50% + var(--burst-y, 0px))) scale(1.5);
                    opacity: 1;
                }
                100% {
                    transform: translate(calc(-50% + var(--burst-x, 0px)), calc(-50% + var(--burst-y, 0px))) scale(0.5);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Show Magic Completion Message
function showMagicCompletionMessage() {
    const message = document.createElement('div');
    message.innerHTML = '🌟 Your wishes have been sent to the stars! 🌟';
    message.style.cssText = `
        position: fixed;
        top: 20%;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(45deg, rgba(255, 215, 0, 0.9), rgba(255, 105, 180, 0.9));
        color: white;
        padding: 20px 30px;
        border-radius: 25px;
        font-size: 1.2rem;
        font-weight: 600;
        text-align: center;
        z-index: 1000;
        animation: messageAppear 3s ease-out forwards;
        backdrop-filter: blur(10px);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    `;
    
    if (!document.getElementById('messageAppearAnimation')) {
        const style = document.createElement('style');
        style.id = 'messageAppearAnimation';
        style.textContent = `
            @keyframes messageAppear {
                0% {
                    opacity: 0;
                    transform: translateX(-50%) translateY(-20px) scale(0.8);
                }
                20% {
                    opacity: 1;
                    transform: translateX(-50%) translateY(0) scale(1);
                }
                80% {
                    opacity: 1;
                    transform: translateX(-50%) translateY(0) scale(1);
                }
                100% {
                    opacity: 0;
                    transform: translateX(-50%) translateY(-20px) scale(0.8);
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        if (document.body.contains(message)) {
            document.body.removeChild(message);
        }
    }, 3000);
}

// Create Surprise Effects
function createSurpriseEffects() {
    // Create confetti explosion
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            createConfettiPiece();
        }, i * 50);
    }
    
    // Create fireworks
    setTimeout(() => {
        createCelebrationFireworks();
    }, 500);
}

function createConfettiPiece() {
    const colors = ['#FFD700', '#FF69B4', '#9370DB', '#00BFFF', '#FF6347'];
    const confetti = document.createElement('div');
    
    confetti.style.cssText = `
        position: fixed;
        width: ${Math.random() * 8 + 4}px;
        height: ${Math.random() * 8 + 4}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        left: ${Math.random() * 100}%;
        top: -10px;
        border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
        pointer-events: none;
        z-index: 1002;
        animation: confettiFall ${Math.random() * 2 + 3}s linear forwards;
    `;
    
    if (!document.getElementById('confettiAnimation')) {
        const style = document.createElement('style');
        style.id = 'confettiAnimation';
        style.textContent = `
            @keyframes confettiFall {
                0% {
                    transform: translateY(-10px) rotate(0deg);
                    opacity: 1;
                }
                100% {
                    transform: translateY(100vh) rotate(${Math.random() * 720}deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(confetti);
    
    setTimeout(() => {
        if (document.body.contains(confetti)) {
            document.body.removeChild(confetti);
        }
    }, 5000);
}

function createCelebrationFireworks() {
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight * 0.6;
            createFirework(x, y);
        }, i * 500);
    }
}

function createFirework(x, y) {
    const colors = ['#FFD700', '#FF69B4', '#9370DB', '#00BFFF'];
    
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        const angle = (i * 24) * Math.PI / 180;
        const velocity = Math.random() * 120 + 80;
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        particle.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: ${color};
            border-radius: 50%;
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
            z-index: 1002;
            box-shadow: 0 0 10px ${color};
        `;
        
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        particle.style.animation = 'fireworkParticle 1.5s ease-out forwards';
        particle.style.setProperty('--fx', vx + 'px');
        particle.style.setProperty('--fy', vy + 'px');
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (document.body.contains(particle)) {
                document.body.removeChild(particle);
            }
        }, 1500);
    }
    
    if (!document.getElementById('fireworkAnimation')) {
        const style = document.createElement('style');
        style.id = 'fireworkAnimation';
        style.textContent = `
            @keyframes fireworkParticle {
                0% {
                    transform: translate(0, 0);
                    opacity: 1;
                }
                100% {
                    transform: translate(var(--fx, 0), var(--fy, 0));
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Create Image Click Effect
function createImageClickEffect(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Create heart effect
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            createHeartParticle(centerX, centerY, i);
        }, i * 80);
    }
    
    // Create sparkle burst
    setTimeout(() => {
        createSparkleBurst(centerX, centerY);
    }, 200);
    
    // Create image pulse effect
    const imageFrame = event.currentTarget;
    imageFrame.style.animation = 'none';
    setTimeout(() => {
        imageFrame.style.animation = 'frameGlow 3s ease-in-out infinite alternate, frameBounce 4s ease-in-out infinite, imagePulse 0.6s ease-out';
    }, 10);
}

function createSparkleBurst(centerX, centerY) {
    const sparkles = ['✨', '⭐', '💫', '🌟'];
    
    for (let i = 0; i < 12; i++) {
        const sparkle = document.createElement('div');
        const angle = (i * 30) * Math.PI / 180;
        const distance = 60;
        
        sparkle.innerHTML = sparkles[Math.floor(Math.random() * sparkles.length)];
        sparkle.style.cssText = `
            position: fixed;
            font-size: 16px;
            left: ${centerX}px;
            top: ${centerY}px;
            pointer-events: none;
            z-index: 35;
            animation: sparkleBurst 1.5s ease-out forwards;
            text-shadow: 0 0 10px currentColor;
        `;
        
        sparkle.style.setProperty('--sparkle-x', Math.cos(angle) * distance + 'px');
        sparkle.style.setProperty('--sparkle-y', Math.sin(angle) * distance + 'px');
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            if (document.body.contains(sparkle)) {
                document.body.removeChild(sparkle);
            }
        }, 1500);
    }
    
    if (!document.getElementById('sparkleBurstAnimation')) {
        const style = document.createElement('style');
        style.id = 'sparkleBurstAnimation';
        style.textContent = `
            @keyframes sparkleBurst {
                0% {
                    transform: translate(-50%, -50%) scale(0) rotate(0deg);
                    opacity: 1;
                }
                70% {
                    transform: translate(calc(-50% + var(--sparkle-x, 0px)), calc(-50% + var(--sparkle-y, 0px))) scale(1.2) rotate(180deg);
                    opacity: 1;
                }
                100% {
                    transform: translate(calc(-50% + var(--sparkle-x, 0px)), calc(-50% + var(--sparkle-y, 0px))) scale(0.5) rotate(360deg);
                    opacity: 0;
                }
            }
            
            @keyframes imagePulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.1); }
                100% { transform: scale(1); }
            }
        `;
        document.head.appendChild(style);
    }
}

function createHeartParticle(centerX, centerY, index) {
    const heart = document.createElement('div');
    const angle = (index * 60) * Math.PI / 180;
    const distance = 80;
    
    heart.innerHTML = '💖';
    heart.style.cssText = `
        position: fixed;
        font-size: 20px;
        left: ${centerX}px;
        top: ${centerY}px;
        pointer-events: none;
        z-index: 30;
        animation: heartFloat 2s ease-out forwards;
    `;
    
    heart.style.setProperty('--heart-x', Math.cos(angle) * distance + 'px');
    heart.style.setProperty('--heart-y', Math.sin(angle) * distance + 'px');
    
    if (!document.getElementById('heartFloatAnimation')) {
        const style = document.createElement('style');
        style.id = 'heartFloatAnimation';
        style.textContent = `
            @keyframes heartFloat {
                0% {
                    transform: translate(-50%, -50%) scale(0);
                    opacity: 1;
                }
                50% {
                    transform: translate(calc(-50% + var(--heart-x, 0px)), calc(-50% + var(--heart-y, 0px))) scale(1.5);
                    opacity: 1;
                }
                100% {
                    transform: translate(calc(-50% + var(--heart-x, 0px)), calc(-50% + var(--heart-y, 0px) - 30px)) scale(1);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        if (document.body.contains(heart)) {
            document.body.removeChild(heart);
        }
    }, 2000);
}

// Create Back Transition
function createBackTransition() {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: radial-gradient(circle, rgba(0,0,0,0.8) 0%, #000 100%);
        z-index: 1000;
        animation: backTransition 1s ease-out forwards;
    `;
    
    if (!document.getElementById('backTransitionAnimation')) {
        const style = document.createElement('style');
        style.id = 'backTransitionAnimation';
        style.textContent = `
            @keyframes backTransition {
                0% { opacity: 0; }
                100% { opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(overlay);
}