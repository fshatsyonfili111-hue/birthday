// Landing Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Add extra sparkles and effects
    setTimeout(() => {
        createFloatingSparkles();
    }, 6000);
    
    // Add periodic effects
    setInterval(() => {
        if (Math.random() < 0.3) {
            createMagicalEffect();
        }
    }, 3000);
});

// Enter Celebration Function
function enterCelebration() {
    const overlay = document.getElementById('transitionOverlay');
    const button = document.querySelector('.cinematic-button');
    
    // Disable button
    button.style.pointerEvents = 'none';
    button.style.opacity = '0.7';
    
    // Show transition overlay
    overlay.classList.add('show');
    
    // Add dramatic transition effects
    createTransitionEffects();
    
    // Navigate to questions page first
    setTimeout(() => {
        window.location.href = 'questions.html';
    }, 3000);
}

// Create Floating Sparkles
function createFloatingSparkles() {
    const sparkleCount = 15;
    
    for (let i = 0; i < sparkleCount; i++) {
        setTimeout(() => {
            createSparkle();
        }, i * 300);
    }
}

function createSparkle() {
    const sparkle = document.createElement('div');
    const sparkleTypes = ['✨', '⭐', '💫', '🌟'];
    
    sparkle.innerHTML = sparkleTypes[Math.floor(Math.random() * sparkleTypes.length)];
    sparkle.style.cssText = `
        position: fixed;
        font-size: ${Math.random() * 15 + 10}px;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        pointer-events: none;
        z-index: 20;
        animation: sparkleLife 4s ease-out forwards;
        color: ${Math.random() > 0.5 ? '#FFD700' : '#FF69B4'};
    `;
    
    // Add sparkle animation if not exists
    if (!document.getElementById('sparkleAnimations')) {
        const style = document.createElement('style');
        style.id = 'sparkleAnimations';
        style.textContent = `
            @keyframes sparkleLife {
                0% {
                    opacity: 0;
                    transform: scale(0) rotate(0deg);
                }
                20% {
                    opacity: 1;
                    transform: scale(1) rotate(90deg);
                }
                80% {
                    opacity: 1;
                    transform: scale(1.2) rotate(270deg);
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
    }, 4000);
}

// Create Magical Effects
function createMagicalEffect() {
    const effectTypes = ['createShootingStar', 'createMagicCircle', 'createColorWave'];
    const randomEffect = effectTypes[Math.floor(Math.random() * effectTypes.length)];
    
    switch(randomEffect) {
        case 'createShootingStar':
            createShootingStar();
            break;
        case 'createMagicCircle':
            createMagicCircle();
            break;
        case 'createColorWave':
            createColorWave();
            break;
    }
}

function createShootingStar() {
    const star = document.createElement('div');
    star.innerHTML = '⭐';
    star.style.cssText = `
        position: fixed;
        font-size: 20px;
        right: -50px;
        top: ${Math.random() * 30 + 10}%;
        pointer-events: none;
        z-index: 15;
        animation: shootingStar 2s linear forwards;
        text-shadow: 0 0 20px rgba(255, 255, 255, 1);
    `;
    
    // Add shooting star animation
    if (!document.getElementById('shootingStarAnimation')) {
        const style = document.createElement('style');
        style.id = 'shootingStarAnimation';
        style.textContent = `
            @keyframes shootingStar {
                0% {
                    transform: translateX(0) translateY(0);
                    opacity: 1;
                }
                100% {
                    transform: translateX(-${window.innerWidth + 100}px) translateY(200px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(star);
    
    setTimeout(() => {
        if (document.body.contains(star)) {
            document.body.removeChild(star);
        }
    }, 2000);
}

function createMagicCircle() {
    const circle = document.createElement('div');
    circle.style.cssText = `
        position: fixed;
        width: 100px;
        height: 100px;
        border: 2px solid rgba(255, 215, 0, 0.6);
        border-radius: 50%;
        left: ${Math.random() * (window.innerWidth - 100)}px;
        top: ${Math.random() * (window.innerHeight - 100)}px;
        pointer-events: none;
        z-index: 15;
        animation: magicCircleExpand 3s ease-out forwards;
    `;
    
    if (!document.getElementById('magicCircleAnimation')) {
        const style = document.createElement('style');
        style.id = 'magicCircleAnimation';
        style.textContent = `
            @keyframes magicCircleExpand {
                0% {
                    transform: scale(0) rotate(0deg);
                    opacity: 1;
                    border-color: rgba(255, 215, 0, 0.8);
                }
                50% {
                    transform: scale(2) rotate(180deg);
                    opacity: 0.6;
                    border-color: rgba(255, 105, 180, 0.8);
                }
                100% {
                    transform: scale(4) rotate(360deg);
                    opacity: 0;
                    border-color: rgba(147, 112, 219, 0.8);
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(circle);
    
    setTimeout(() => {
        if (document.body.contains(circle)) {
            document.body.removeChild(circle);
        }
    }, 3000);
}

function createColorWave() {
    const wave = document.createElement('div');
    wave.style.cssText = `
        position: fixed;
        width: 100%;
        height: 3px;
        background: linear-gradient(90deg, 
            transparent, 
            rgba(255, 215, 0, 0.8), 
            rgba(255, 105, 180, 0.8), 
            rgba(147, 112, 219, 0.8), 
            transparent
        );
        top: ${Math.random() * window.innerHeight}px;
        left: -100%;
        pointer-events: none;
        z-index: 15;
        animation: colorWaveMove 2s ease-out forwards;
    `;
    
    if (!document.getElementById('colorWaveAnimation')) {
        const style = document.createElement('style');
        style.id = 'colorWaveAnimation';
        style.textContent = `
            @keyframes colorWaveMove {
                0% {
                    left: -100%;
                    opacity: 0;
                }
                20% {
                    opacity: 1;
                }
                80% {
                    opacity: 1;
                }
                100% {
                    left: 100%;
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(wave);
    
    setTimeout(() => {
        if (document.body.contains(wave)) {
            document.body.removeChild(wave);
        }
    }, 2000);
}

// Create Transition Effects
function createTransitionEffects() {
    // Create multiple diamonds flying effect
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            createFlyingDiamond();
        }, i * 200);
    }
    
    // Create light burst effect
    setTimeout(() => {
        createLightBurst();
    }, 1000);
}

function createFlyingDiamond() {
    const diamond = document.createElement('div');
    diamond.innerHTML = '💎';
    diamond.style.cssText = `
        position: fixed;
        font-size: ${Math.random() * 20 + 15}px;
        left: ${Math.random() * 100}%;
        bottom: -50px;
        pointer-events: none;
        z-index: 1001;
        animation: diamondFlyUp 2s ease-out forwards;
        text-shadow: 0 0 30px rgba(255, 255, 255, 1);
    `;
    
    if (!document.getElementById('diamondFlyAnimation')) {
        const style = document.createElement('style');
        style.id = 'diamondFlyAnimation';
        style.textContent = `
            @keyframes diamondFlyUp {
                0% {
                    transform: translateY(0) rotate(0deg) scale(1);
                    opacity: 1;
                }
                100% {
                    transform: translateY(-${window.innerHeight + 100}px) rotate(720deg) scale(1.5);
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
    }, 2000);
}

function createLightBurst() {
    const burst = document.createElement('div');
    burst.style.cssText = `
        position: fixed;
        width: 10px;
        height: 10px;
        background: radial-gradient(circle, rgba(255, 215, 0, 1) 0%, transparent 70%);
        border-radius: 50%;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        pointer-events: none;
        z-index: 1001;
        animation: lightBurstExpand 1.5s ease-out forwards;
    `;
    
    if (!document.getElementById('lightBurstAnimation')) {
        const style = document.createElement('style');
        style.id = 'lightBurstAnimation';
        style.textContent = `
            @keyframes lightBurstExpand {
                0% {
                    transform: translate(-50%, -50%) scale(1);
                    opacity: 1;
                }
                100% {
                    transform: translate(-50%, -50%) scale(100);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(burst);
    
    setTimeout(() => {
        if (document.body.contains(burst)) {
            document.body.removeChild(burst);
        }
    }, 1500);
}