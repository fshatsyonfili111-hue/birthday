// Birthday Questions JavaScript
let currentQuestion = 1;
let answers = {};
let noButtonMoveCount = 0;
let escapeMessageIndex = 0;

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    updateProgress();
    startMagicalEffects();
});

function setupEventListeners() {
    // Answer 1 textarea
    const answer1 = document.getElementById('answer1');
    const counter1 = document.getElementById('counter1');
    const next1 = document.getElementById('next1');
    
    answer1.addEventListener('input', function() {
        const length = this.value.length;
        counter1.textContent = length;
        next1.disabled = length < 10; // Require at least 10 characters
        
        if (length >= 10) {
            next1.style.animation = 'buttonGlow 1s ease-in-out infinite alternate';
        } else {
            next1.style.animation = '';
        }
    });
    
    // Answer 2 textarea
    const answer2 = document.getElementById('answer2');
    const counter2 = document.getElementById('counter2');
    const next2 = document.getElementById('next2');
    
    answer2.addEventListener('input', function() {
        const length = this.value.length;
        counter2.textContent = length;
        next2.disabled = length < 10; // Require at least 10 characters
        
        if (length >= 10) {
            next2.style.animation = 'buttonGlow 1s ease-in-out infinite alternate';
        } else {
            next2.style.animation = '';
        }
    });
    
    // Add button glow animation
    if (!document.getElementById('buttonGlowAnimation')) {
        const style = document.createElement('style');
        style.id = 'buttonGlowAnimation';
        style.textContent = `
            @keyframes buttonGlow {
                0% { 
                    box-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
                }
                100% { 
                    box-shadow: 0 0 40px rgba(255, 215, 0, 0.8);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function nextQuestion(questionNum) {
    // Save current answer
    const answerElement = document.getElementById(`answer${questionNum}`);
    answers[`question${questionNum}`] = answerElement.value.trim();
    
    // Hide current question
    document.getElementById(`question${questionNum}`).removeAttribute('data-active');
    
    // Show next question
    currentQuestion = questionNum + 1;
    
    setTimeout(() => {
        document.getElementById(`question${currentQuestion}`).setAttribute('data-active', 'true');
        updateProgress();
        createTransitionEffect();
    }, 300);
    
    // Save answers to localStorage for sharing
    localStorage.setItem('birthdayAnswers', JSON.stringify(answers));
}

function previousQuestion(questionNum) {
    // Hide current question
    document.getElementById(`question${questionNum}`).removeAttribute('data-active');
    
    // Show previous question
    currentQuestion = questionNum - 1;
    
    setTimeout(() => {
        document.getElementById(`question${currentQuestion}`).setAttribute('data-active', 'true');
        updateProgress();
    }, 300);
}

function updateProgress() {
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    const percentage = (currentQuestion / 3) * 100;
    progressFill.style.width = percentage + '%';
    progressText.textContent = `Question ${currentQuestion} of 3`;
}

function moveNoButton() {
    const noBtn = document.getElementById('noBtn');
    const container = document.querySelector('.yes-no-buttons');
    const containerRect = container.getBoundingClientRect();
    
    noButtonMoveCount++;
    
    // Add moving class for smooth animation
    noBtn.classList.add('moving');
    
    // Calculate new position (avoid the yes button area)
    const maxX = containerRect.width - noBtn.offsetWidth;
    const maxY = containerRect.height - noBtn.offsetHeight;
    
    let newX, newY;
    
    // Make it increasingly difficult to catch
    const difficulty = Math.min(noButtonMoveCount * 0.3, 0.9);
    
    do {
        newX = Math.random() * maxX * difficulty;
        newY = Math.random() * maxY * difficulty;
    } while (newX < 200 && newY < 50); // Avoid yes button area
    
    // Apply new position
    noBtn.style.left = newX + 'px';
    noBtn.style.top = newY + 'px';
    
    // Show escape message
    showEscapeMessage(noBtn);
    
    // Remove moving class after animation
    setTimeout(() => {
        noBtn.classList.remove('moving');
    }, 500);
    
    // Create chase effect
    createChaseEffect(newX + containerRect.left, newY + containerRect.top);
    
    // After many attempts, make it even more playful
    if (noButtonMoveCount >= 5) {
        noBtn.textContent = "😅 I'm not giving up!";
        noBtn.style.fontSize = '0.9rem';
    }
    
    if (noButtonMoveCount >= 10) {
        noBtn.textContent = "🏃‍♂️ Catch me!";
        noBtn.style.transform = 'rotate(' + (Math.random() * 360) + 'deg)';
    }
    
    if (noButtonMoveCount >= 15) {
        // Make the no button smaller and faster
        noBtn.style.transform = 'scale(0.8) rotate(' + (Math.random() * 720) + 'deg)';
        noBtn.textContent = "🤹‍♀️ Never!";
    }
}

function showEscapeMessage(noBtn) {
    const messages = document.querySelectorAll('.escape-message');
    const message = messages[escapeMessageIndex % messages.length];
    
    // Position message near the no button
    const rect = noBtn.getBoundingClientRect();
    message.style.left = (rect.left + Math.random() * 100 - 50) + 'px';
    message.style.top = (rect.top - 60 + Math.random() * 40) + 'px';
    
    // Show message with animation
    message.style.animation = 'messageFloat 2s ease-out forwards';
    
    escapeMessageIndex++;
    
    // Reset animation for next use
    setTimeout(() => {
        message.style.animation = '';
    }, 2000);
}

function answerYes() {
    // Save that they chose yes
    answers.celebration = 'yes';
    localStorage.setItem('birthdayAnswers', JSON.stringify(answers));
    
    // Create celebration effect
    createYesEffect();
    
    // Show responses modal
    setTimeout(() => {
        showResponsesModal();
    }, 1000);
}

function showResponsesModal() {
    const modal = document.getElementById('responsesModal');
    const displayAnswer1 = document.getElementById('displayAnswer1');
    const displayAnswer2 = document.getElementById('displayAnswer2');
    
    // Populate responses
    displayAnswer1.textContent = answers.question1 || 'No answer provided';
    displayAnswer2.textContent = answers.question2 || 'No answer provided';
    
    // Show modal
    modal.classList.add('show');
    
    // Create modal sparkles
    createModalSparkles();
}

function shareResponses() {
    // Create shareable text
    const shareText = `🎉 Birthday Responses 🎉\n\n💫 What makes today special:\n"${answers.question1}"\n\n🌟 Challenge conquered:\n"${answers.question2}"\n\n#BirthdayMagic ✨`;
    
    // Try to use Web Share API if available
    if (navigator.share) {
        navigator.share({
            title: 'Birthday Responses',
            text: shareText
        }).catch(err => {
            // Fallback to clipboard
            copyToClipboard(shareText);
        });
    } else {
        // Fallback to clipboard
        copyToClipboard(shareText);
    }
}

function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showNotification('📋 Responses copied to clipboard!');
        }).catch(() => {
            fallbackCopy(text);
        });
    } else {
        fallbackCopy(text);
    }
}

function fallbackCopy(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        document.execCommand('copy');
        showNotification('📋 Responses copied to clipboard!');
    } catch (err) {
        showNotification('❌ Could not copy responses');
    }
    
    document.body.removeChild(textArea);
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(45deg, rgba(76, 175, 80, 0.9), rgba(139, 195, 74, 0.9));
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        font-size: 1rem;
        font-weight: 600;
        z-index: 2000;
        animation: notificationSlide 3s ease-out forwards;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        backdrop-filter: blur(10px);
    `;
    
    document.body.appendChild(notification);
    
    // Add notification animation if not exists
    if (!document.getElementById('notificationAnimation')) {
        const style = document.createElement('style');
        style.id = 'notificationAnimation';
        style.textContent = `
            @keyframes notificationSlide {
                0% {
                    opacity: 0;
                    transform: translateX(-50%) translateY(-30px);
                }
                15% {
                    opacity: 1;
                    transform: translateX(-50%) translateY(0);
                }
                85% {
                    opacity: 1;
                    transform: translateX(-50%) translateY(0);
                }
                100% {
                    opacity: 0;
                    transform: translateX(-50%) translateY(-30px);
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    setTimeout(() => {
        if (document.body.contains(notification)) {
            document.body.removeChild(notification);
        }
    }, 3000);
}

function continueToCelebration() {
    // Create celebration transition
    createCelebrationTransition();
    
    // Navigate to celebration page
    setTimeout(() => {
        window.location.href = 'celebration.html';
    }, 2000);
}

// Visual Effects Functions
function startMagicalEffects() {
    // Create continuous floating sparkles
    setInterval(() => {
        if (Math.random() < 0.4) {
            createFloatingSparkle();
        }
    }, 2000);
}

function createFloatingSparkle() {
    const sparkles = ['✨', '⭐', '💫', '🌟'];
    const sparkle = document.createElement('div');
    
    sparkle.innerHTML = sparkles[Math.floor(Math.random() * sparkles.length)];
    sparkle.style.cssText = `
        position: fixed;
        left: ${Math.random() * window.innerWidth}px;
        bottom: -30px;
        font-size: ${Math.random() * 10 + 15}px;
        pointer-events: none;
        z-index: 60;
        animation: sparkleRise 4s ease-out forwards;
        color: ${Math.random() > 0.5 ? '#FFD700' : '#FF69B4'};
        text-shadow: 0 0 10px currentColor;
    `;
    
    document.getElementById('magicEffects').appendChild(sparkle);
    
    setTimeout(() => {
        if (sparkle.parentNode) {
            sparkle.parentNode.removeChild(sparkle);
        }
    }, 4000);
    
    if (!document.getElementById('sparkleRiseAnimation')) {
        const style = document.createElement('style');
        style.id = 'sparkleRiseAnimation';
        style.textContent = `
            @keyframes sparkleRise {
                0% {
                    opacity: 0;
                    transform: translateY(0) rotate(0deg);
                }
                20% {
                    opacity: 1;
                }
                100% {
                    opacity: 0;
                    transform: translateY(-100vh) rotate(360deg);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function createTransitionEffect() {
    // Create transition sparkles
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            createTransitionSparkle();
        }, i * 100);
    }
}

function createTransitionSparkle() {
    const sparkle = document.createElement('div');
    sparkle.innerHTML = '✨';
    sparkle.style.cssText = `
        position: fixed;
        left: ${Math.random() * window.innerWidth}px;
        top: ${Math.random() * window.innerHeight}px;
        font-size: 20px;
        pointer-events: none;
        z-index: 100;
        animation: transitionSparkle 1s ease-out forwards;
        color: #FFD700;
    `;
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        if (document.body.contains(sparkle)) {
            document.body.removeChild(sparkle);
        }
    }, 1000);
    
    if (!document.getElementById('transitionSparkleAnimation')) {
        const style = document.createElement('style');
        style.id = 'transitionSparkleAnimation';
        style.textContent = `
            @keyframes transitionSparkle {
                0% {
                    opacity: 0;
                    transform: scale(0) rotate(0deg);
                }
                50% {
                    opacity: 1;
                    transform: scale(1.5) rotate(180deg);
                }
                100% {
                    opacity: 0;
                    transform: scale(0) rotate(360deg);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function createChaseEffect(x, y) {
    const effect = document.createElement('div');
    effect.innerHTML = '💨';
    effect.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        font-size: 25px;
        pointer-events: none;
        z-index: 400;
        animation: chaseEffect 0.8s ease-out forwards;
    `;
    
    document.body.appendChild(effect);
    
    setTimeout(() => {
        if (document.body.contains(effect)) {
            document.body.removeChild(effect);
        }
    }, 800);
    
    if (!document.getElementById('chaseEffectAnimation')) {
        const style = document.createElement('style');
        style.id = 'chaseEffectAnimation';
        style.textContent = `
            @keyframes chaseEffect {
                0% {
                    opacity: 1;
                    transform: scale(0.5);
                }
                100% {
                    opacity: 0;
                    transform: scale(2) rotate(180deg);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function createYesEffect() {
    // Create celebration burst
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            createCelebrationParticle();
        }, i * 50);
    }
    
    // Create heart shower
    setTimeout(() => {
        createHeartShower();
    }, 500);
}

function createCelebrationParticle() {
    const particles = ['🎉', '🎊', '✨', '🌟', '💖', '🎂'];
    const particle = document.createElement('div');
    
    particle.innerHTML = particles[Math.floor(Math.random() * particles.length)];
    particle.style.cssText = `
        position: fixed;
        left: ${Math.random() * window.innerWidth}px;
        top: -30px;
        font-size: ${Math.random() * 15 + 20}px;
        pointer-events: none;
        z-index: 300;
        animation: celebrationFall 3s ease-out forwards;
    `;
    
    document.getElementById('magicEffects').appendChild(particle);
    
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    }, 3000);
    
    if (!document.getElementById('celebrationFallAnimation')) {
        const style = document.createElement('style');
        style.id = 'celebrationFallAnimation';
        style.textContent = `
            @keyframes celebrationFall {
                0% {
                    opacity: 0;
                    transform: translateY(-30px) rotate(0deg);
                }
                10% {
                    opacity: 1;
                }
                100% {
                    opacity: 0;
                    transform: translateY(100vh) rotate(720deg);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function createHeartShower() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '💖';
            heart.style.cssText = `
                position: fixed;
                left: ${Math.random() * window.innerWidth}px;
                top: -30px;
                font-size: ${Math.random() * 10 + 25}px;
                pointer-events: none;
                z-index: 250;
                animation: heartShower 4s ease-out forwards;
            `;
            
            document.getElementById('magicEffects').appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 4000);
        }, i * 200);
    }
    
    if (!document.getElementById('heartShowerAnimation')) {
        const style = document.createElement('style');
        style.id = 'heartShowerAnimation';
        style.textContent = `
            @keyframes heartShower {
                0% {
                    opacity: 0;
                    transform: translateY(-30px) scale(0.5);
                }
                10% {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
                90% {
                    opacity: 1;
                }
                100% {
                    opacity: 0;
                    transform: translateY(100vh) scale(1.2);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function createModalSparkles() {
    const sparklesContainer = document.getElementById('modalSparkles');
    
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '✨';
            sparkle.style.cssText = `
                position: absolute;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                font-size: ${Math.random() * 5 + 15}px;
                animation: modalSparkle 2s ease-out infinite;
                color: ${Math.random() > 0.5 ? '#FFD700' : '#FF69B4'};
            `;
            
            sparklesContainer.appendChild(sparkle);
        }, i * 200);
    }
    
    if (!document.getElementById('modalSparkleAnimation')) {
        const style = document.createElement('style');
        style.id = 'modalSparkleAnimation';
        style.textContent = `
            @keyframes modalSparkle {
                0%, 100% {
                    opacity: 0.3;
                    transform: scale(0.8) rotate(0deg);
                }
                50% {
                    opacity: 1;
                    transform: scale(1.2) rotate(180deg);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function createCelebrationTransition() {
    // Create final celebration effect
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: radial-gradient(circle, rgba(255, 215, 0, 0.3) 0%, rgba(255, 105, 180, 0.2) 50%, rgba(0, 0, 0, 0.9) 100%);
        z-index: 1500;
        animation: celebrationOverlay 2s ease-out;
    `;
    
    document.body.appendChild(overlay);
    
    // Create final burst of effects
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            createFinalSparkle();
        }, i * 40);
    }
    
    if (!document.getElementById('celebrationOverlayAnimation')) {
        const style = document.createElement('style');
        style.id = 'celebrationOverlayAnimation';
        style.textContent = `
            @keyframes celebrationOverlay {
                0% { opacity: 0; }
                50% { opacity: 1; }
                100% { opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
}

function createFinalSparkle() {
    const sparkles = ['🎉', '🎊', '✨', '🌟', '💖', '🎂', '👑', '💎'];
    const sparkle = document.createElement('div');
    
    sparkle.innerHTML = sparkles[Math.floor(Math.random() * sparkles.length)];
    sparkle.style.cssText = `
        position: fixed;
        left: ${Math.random() * window.innerWidth}px;
        top: ${Math.random() * window.innerHeight}px;
        font-size: ${Math.random() * 20 + 25}px;
        pointer-events: none;
        z-index: 1600;
        animation: finalSparkle 2s ease-out forwards;
    `;
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        if (document.body.contains(sparkle)) {
            document.body.removeChild(sparkle);
        }
    }, 2000);
    
    if (!document.getElementById('finalSparkleAnimation')) {
        const style = document.createElement('style');
        style.id = 'finalSparkleAnimation';
        style.textContent = `
            @keyframes finalSparkle {
                0% {
                    opacity: 0;
                    transform: scale(0) rotate(0deg);
                }
                50% {
                    opacity: 1;
                    transform: scale(1.5) rotate(360deg);
                }
                100% {
                    opacity: 0;
                    transform: scale(2) rotate(720deg);
                }
            }
        `;
        document.head.appendChild(style);
    }
}