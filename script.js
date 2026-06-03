// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add sparkle effect to the page
    createSparkles();
    
    // Add dynamic confetti
    createDynamicConfetti();
    
    // Add birthday song audio (optional)
    // Uncomment the next line if you want background music
    // playBirthdayMusic();
});

// Make a wish function
function makeAWish() {
    const button = document.querySelector('.wish-button');
    const candles = document.querySelectorAll('.flame');
    
    // Change button text
    button.innerHTML = '✨ Blowing out candles... ✨';
    button.style.pointerEvents = 'none';
    
    // Animate candles going out
    candles.forEach((flame, index) => {
        setTimeout(() => {
            flame.style.animation = 'none';
            flame.style.opacity = '0';
        }, index * 200);
    });
    
    // Show wish message
    setTimeout(() => {
        button.innerHTML = '🎉 Wish Made! 🎉';
        showWishMessage();
        
        // Restart candles after a moment
        setTimeout(() => {
            candles.forEach(flame => {
                flame.style.opacity = '1';
                flame.style.animation = 'flicker 1s ease-in-out infinite alternate';
            });
            button.innerHTML = '🌟 Make Another Wish! 🌟';
            button.style.pointerEvents = 'auto';
        }, 3000);
    }, 1000);
}

// Show wish message
function showWishMessage() {
    const wishMessages = [
        "May all your dreams come true! ✨",
        "Wishing you happiness and joy! 🌟",
        "Hope your special day is wonderful! 🎂",
        "May this year bring you amazing adventures! 🎈",
        "Sending you love and best wishes! ❤️"
    ];
    
    const randomMessage = wishMessages[Math.floor(Math.random() * wishMessages.length)];
    
    // Create temporary message element
    const messageDiv = document.createElement('div');
    messageDiv.textContent = randomMessage;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20%;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(45deg, #667eea, #764ba2);
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        font-size: 1.1rem;
        font-weight: 600;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 1000;
        animation: messageSlideIn 0.5s ease-out;
    `;
    
    // Add animation keyframes
    if (!document.getElementById('wishMessageStyles')) {
        const style = document.createElement('style');
        style.id = 'wishMessageStyles';
        style.textContent = `
            @keyframes messageSlideIn {
                0% { opacity: 0; transform: translateX(-50%) translateY(-20px); }
                100% { opacity: 1; transform: translateX(-50%) translateY(0); }
            }
            @keyframes messageSlideOut {
                0% { opacity: 1; transform: translateX(-50%) translateY(0); }
                100% { opacity: 0; transform: translateX(-50%) translateY(-20px); }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(messageDiv);
    
    // Remove message after 3 seconds
    setTimeout(() => {
        messageDiv.style.animation = 'messageSlideOut 0.5s ease-out';
        setTimeout(() => {
            document.body.removeChild(messageDiv);
        }, 500);
    }, 2500);
}

// Open gift function
function openGift() {
    const giftBox = document.querySelector('.gift-box');
    const surpriseMessage = document.getElementById('surpriseMessage');
    
    // Animate gift box
    giftBox.style.transform = 'scale(0.8) rotate(10deg)';
    
    setTimeout(() => {
        giftBox.style.transform = 'scale(1.2) rotate(-10deg)';
        
        setTimeout(() => {
            giftBox.style.transform = 'scale(0)';
            
            // Show surprise message
            setTimeout(() => {
                surpriseMessage.classList.add('show');
                createFireworks();
            }, 300);
        }, 200);
    }, 200);
}

// Close surprise message
function closeSurprise() {
    const surpriseMessage = document.getElementById('surpriseMessage');
    const giftBox = document.querySelector('.gift-box');
    
    surpriseMessage.classList.remove('show');
    
    // Restore gift box
    setTimeout(() => {
        giftBox.style.transform = 'scale(1) rotate(0deg)';
    }, 300);
}

// Create sparkle effects
function createSparkles() {
    const sparkleCount = 20;
    
    for (let i = 0; i < sparkleCount; i++) {
        setTimeout(() => {
            createSparkle();
        }, i * 200);
    }
    
    // Continue creating sparkles periodically
    setInterval(() => {
        if (Math.random() < 0.3) {
            createSparkle();
        }
    }, 2000);
}

function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.innerHTML = '✨';
    sparkle.style.cssText = `
        position: fixed;
        pointer-events: none;
        font-size: ${Math.random() * 20 + 10}px;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        z-index: 1000;
        animation: sparkleAnimation 3s ease-out forwards;
    `;
    
    // Add sparkle animation if not exists
    if (!document.getElementById('sparkleStyles')) {
        const style = document.createElement('style');
        style.id = 'sparkleStyles';
        style.textContent = `
            @keyframes sparkleAnimation {
                0% {
                    opacity: 0;
                    transform: scale(0) rotate(0deg);
                }
                50% {
                    opacity: 1;
                    transform: scale(1) rotate(180deg);
                }
                100% {
                    opacity: 0;
                    transform: scale(0) rotate(360deg);
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(sparkle);
    
    // Remove sparkle after animation
    setTimeout(() => {
        if (document.body.contains(sparkle)) {
            document.body.removeChild(sparkle);
        }
    }, 3000);
}

// Create dynamic confetti
function createDynamicConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7', '#a29bfe'];
    
    setInterval(() => {
        if (Math.random() < 0.4) {
            createConfettiPiece(colors[Math.floor(Math.random() * colors.length)]);
        }
    }, 500);
}

function createConfettiPiece(color) {
    const confetti = document.createElement('div');
    confetti.style.cssText = `
        position: fixed;
        width: ${Math.random() * 8 + 4}px;
        height: ${Math.random() * 8 + 4}px;
        background: ${color};
        left: ${Math.random() * 100}%;
        top: -10px;
        border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
        pointer-events: none;
        z-index: 2;
        animation: confettiFall ${Math.random() * 3 + 3}s linear forwards;
    `;
    
    // Add confetti fall animation if not exists
    if (!document.getElementById('confettiStyles')) {
        const style = document.createElement('style');
        style.id = 'confettiStyles';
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
    
    // Remove confetti after animation
    setTimeout(() => {
        if (document.body.contains(confetti)) {
            document.body.removeChild(confetti);
        }
    }, 6000);
}

// Create fireworks effect
function createFireworks() {
    const fireworksCount = 5;
    
    for (let i = 0; i < fireworksCount; i++) {
        setTimeout(() => {
            createFirework();
        }, i * 300);
    }
}

function createFirework() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7'];
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight * 0.6;
    
    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: 50%;
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
            z-index: 1001;
        `;
        
        const angle = (i * 30) * Math.PI / 180;
        const velocity = Math.random() * 100 + 50;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        particle.style.animation = `fireworkParticle 1s ease-out forwards`;
        particle.style.setProperty('--vx', vx + 'px');
        particle.style.setProperty('--vy', vy + 'px');
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (document.body.contains(particle)) {
                document.body.removeChild(particle);
            }
        }, 1000);
    }
    
    // Add firework animation if not exists
    if (!document.getElementById('fireworkStyles')) {
        const style = document.createElement('style');
        style.id = 'fireworkStyles';
        style.textContent = `
            @keyframes fireworkParticle {
                0% {
                    transform: translate(0, 0);
                    opacity: 1;
                }
                100% {
                    transform: translate(var(--vx, 0), var(--vy, 0));
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Optional: Play birthday music (uncomment if needed)
function playBirthdayMusic() {
    // This would require an audio file
    // const audio = new Audio('happy-birthday.mp3');
    // audio.volume = 0.3;
    // audio.loop = true;
    // audio.play().catch(e => console.log('Auto-play prevented'));
}

// Add click effects to the birthday card
document.addEventListener('click', function(e) {
    if (e.target.closest('.birthday-card')) {
        createClickEffect(e.clientX, e.clientY);
    }
});

function createClickEffect(x, y) {
    const effect = document.createElement('div');
    effect.innerHTML = '🎉';
    effect.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        font-size: 20px;
        pointer-events: none;
        z-index: 1000;
        animation: clickEffect 0.6s ease-out forwards;
        transform: translate(-50%, -50%);
    `;
    
    // Add click effect animation if not exists
    if (!document.getElementById('clickEffectStyles')) {
        const style = document.createElement('style');
        style.id = 'clickEffectStyles';
        style.textContent = `
            @keyframes clickEffect {
                0% {
                    opacity: 1;
                    transform: translate(-50%, -50%) scale(0);
                }
                50% {
                    transform: translate(-50%, -50%) scale(1.2);
                }
                100% {
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(0.8) translateY(-30px);
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(effect);
    
    setTimeout(() => {
        if (document.body.contains(effect)) {
            document.body.removeChild(effect);
        }
    }, 600);
}