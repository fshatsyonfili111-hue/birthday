// Birthday Chat JavaScript
let currentUser = null;
let chatData = [];
let isTyping = false;
let lastMessageTime = 0;
let connectionStatus = 'connecting';
let checkInterval;

// Initialize chat when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeChat();
    setupEventListeners();
    startConnectionCheck();
});

function initializeChat() {
    // Check if user has already been selected
    const savedUser = localStorage.getItem('birthdayUser');
    if (savedUser) {
        currentUser = savedUser;
        document.getElementById('userSelection').style.display = 'none';
        loadMessages();
        updateConnectionStatus('connected');
    }
}

function setupEventListeners() {
    const messageInput = document.getElementById('messageInput');
    const sendBtn = document.getElementById('sendBtn');
    
    // Send message on Enter key
    messageInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    
    // Show typing indicator
    messageInput.addEventListener('input', function() {
        if (!isTyping && this.value.trim()) {
            showTypingIndicator(true);
            isTyping = true;
            
            // Hide typing indicator after user stops typing
            clearTimeout(this.typingTimeout);
            this.typingTimeout = setTimeout(() => {
                showTypingIndicator(false);
                isTyping = false;
            }, 1500);
        } else if (!this.value.trim()) {
            showTypingIndicator(false);
            isTyping = false;
        }
    });
    
    // Emoji picker toggle
    document.addEventListener('click', function(e) {
        const emojiPicker = document.getElementById('emojiPicker');
        if (e.target.id === 'sendBtn' && e.target.innerHTML.includes('😊')) {
            e.preventDefault();
            emojiPicker.classList.toggle('show');
        } else if (!emojiPicker.contains(e.target)) {
            emojiPicker.classList.remove('show');
        }
    });
    
    // Auto-scroll messages
    const messagesContainer = document.getElementById('messagesContainer');
    messagesContainer.addEventListener('DOMNodeInserted', function() {
        this.scrollTop = this.scrollHeight;
    });
}

function selectUser(userType) {
    currentUser = userType;
    localStorage.setItem('birthdayUser', userType);
    
    // Hide selection screen
    document.getElementById('userSelection').style.display = 'none';
    
    // Add welcome message
    addSystemMessage(`Welcome ${userType === 'birthday-girl' ? 'Birthday Queen' : 'Best Friend'}! 🎉`);
    
    // Load existing messages
    loadMessages();
    updateConnectionStatus('connected');
    
    // Create entrance effect
    createEntranceEffect();
}

function sendMessage() {
    const messageInput = document.getElementById('messageInput');
    const messageText = messageInput.value.trim();
    
    if (!messageText || !currentUser) return;
    
    // Create message object
    const message = {
        id: Date.now(),
        user: currentUser,
        text: messageText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    // Add message to chat
    addMessage(message);
    
    // Save to localStorage (simulates real-time sync)
    saveMessage(message);
    
    // Clear input
    messageInput.value = '';
    
    // Hide typing indicator
    showTypingIndicator(false);
    isTyping = false;
    
    // Create send effect
    createSendEffect();
    
    // Auto-reply simulation (for demo purposes)
    if (Math.random() < 0.3) {
        setTimeout(() => {
            simulateReply();
        }, 2000 + Math.random() * 3000);
    }
}

function addMessage(message) {
    const messagesContainer = document.getElementById('messages');
    const messageElement = document.createElement('div');
    messageElement.className = `message ${message.user}`;
    
    messageElement.innerHTML = `
        <div class="message-content">${escapeHtml(message.text)}</div>
        <div class="message-time">${message.timestamp}</div>
    `;
    
    messagesContainer.appendChild(messageElement);
    scrollToBottom();
    
    // Create message effect
    createMessageEffect(messageElement);
}

function addSystemMessage(text) {
    const messagesContainer = document.getElementById('messages');
    const messageElement = document.createElement('div');
    messageElement.className = 'system-message';
    messageElement.textContent = text;
    
    messagesContainer.appendChild(messageElement);
    scrollToBottom();
}

function saveMessage(message) {
    // Get existing messages
    const savedMessages = JSON.parse(localStorage.getItem('birthdayMessages') || '[]');
    savedMessages.push(message);
    
    // Keep only last 100 messages
    if (savedMessages.length > 100) {
        savedMessages.splice(0, savedMessages.length - 100);
    }
    
    localStorage.setItem('birthdayMessages', JSON.stringify(savedMessages));
    lastMessageTime = Date.now();
}

function loadMessages() {
    const savedMessages = JSON.parse(localStorage.getItem('birthdayMessages') || '[]');
    
    savedMessages.forEach(message => {
        if (message.timestamp) {
            addMessage(message);
        }
    });
    
    if (savedMessages.length === 0) {
        addSystemMessage("Start your birthday conversation! 💬✨");
    }
}

function showTypingIndicator(show) {
    const indicator = document.getElementById('typingIndicator');
    const typingText = indicator.querySelector('.typing-text');
    
    if (show) {
        const otherUser = currentUser === 'birthday-girl' ? 'Best Friend' : 'Birthday Queen';
        typingText.textContent = `${otherUser} is typing`;
        indicator.classList.add('show');
    } else {
        indicator.classList.remove('show');
    }
}

function updateConnectionStatus(status) {
    connectionStatus = status;
    const statusIndicator = document.querySelector('.status-indicator');
    const statusText = document.querySelector('.status-text');
    
    switch (status) {
        case 'connected':
            statusIndicator.classList.add('connected');
            statusText.textContent = 'Connected';
            break;
        case 'connecting':
            statusIndicator.classList.remove('connected');
            statusText.textContent = 'Connecting...';
            break;
        case 'disconnected':
            statusIndicator.classList.remove('connected');
            statusText.textContent = 'Disconnected';
            break;
    }
}

function startConnectionCheck() {
    checkInterval = setInterval(() => {
        // Simulate connection check by monitoring localStorage changes
        const savedMessages = JSON.parse(localStorage.getItem('birthdayMessages') || '[]');
        
        if (savedMessages.length > 0) {
            const latestMessage = savedMessages[savedMessages.length - 1];
            
            // Check if there's a new message from the other user
            if (latestMessage.user !== currentUser && latestMessage.id > lastMessageTime) {
                // New message detected, show it
                if (!document.querySelector(`[data-message-id="${latestMessage.id}"]`)) {
                    addMessage(latestMessage);
                    createReceiveEffect();
                }
                lastMessageTime = latestMessage.id;
                updateConnectionStatus('connected');
            }
        }
    }, 1000);
}

function simulateReply() {
    if (!currentUser) return;
    
    const replies = {
        'birthday-girl': [
            "Thank you so much! This is amazing! 🥳💖",
            "You're the best friend ever! ✨👑",
            "This made my day so special! 🎂💕",
            "I'm so lucky to have you! 🌟💎",
            "Best birthday surprise ever! 🎉❤️"
        ],
        'best-friend': [
            "Happy Birthday beautiful! 🎂👑",
            "Hope your day is as amazing as you are! ✨💖",
            "Sending you lots of love! 💕🎉",
            "You deserve all the happiness! 🌟💎",
            "Can't wait to celebrate with you! 🥳🎁"
        ]
    };
    
    const otherUser = currentUser === 'birthday-girl' ? 'best-friend' : 'birthday-girl';
    const possibleReplies = replies[otherUser];
    const randomReply = possibleReplies[Math.floor(Math.random() * possibleReplies.length)];
    
    const replyMessage = {
        id: Date.now(),
        user: otherUser,
        text: randomReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    saveMessage(replyMessage);
}

function addEmoji(emoji) {
    const messageInput = document.getElementById('messageInput');
    messageInput.value += emoji;
    messageInput.focus();
    
    // Hide emoji picker
    document.getElementById('emojiPicker').classList.remove('show');
    
    // Create emoji effect
    createEmojiEffect(emoji);
}

function goBack() {
    createTransitionOut();
    setTimeout(() => {
        window.location.href = 'celebration.html';
    }, 500);
}

// Visual Effects Functions
function createEntranceEffect() {
    const container = document.querySelector('.chat-container');
    container.style.animation = 'chatSlideIn 1s ease-out';
    
    // Add entrance particles
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createMagicParticle();
        }, i * 100);
    }
}

function createSendEffect() {
    const sendBtn = document.getElementById('sendBtn');
    
    // Button animation
    sendBtn.style.animation = 'sendPulse 0.3s ease-out';
    
    setTimeout(() => {
        sendBtn.style.animation = '';
    }, 300);
    
    // Create sparkles
    createSparkleEffect(sendBtn);
}

function createReceiveEffect() {
    createNotificationEffect();
    createFloatingHearts();
}

function createMessageEffect(messageElement) {
    // Add message glow
    messageElement.style.boxShadow = '0 0 20px rgba(255, 215, 0, 0.5)';
    
    setTimeout(() => {
        messageElement.style.boxShadow = '';
    }, 1000);
}

function createSparkleEffect(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '✨';
            sparkle.style.cssText = `
                position: fixed;
                left: ${rect.left + rect.width / 2}px;
                top: ${rect.top + rect.height / 2}px;
                font-size: 12px;
                pointer-events: none;
                z-index: 1000;
                animation: sparkleFloat 1s ease-out forwards;
            `;
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                if (document.body.contains(sparkle)) {
                    document.body.removeChild(sparkle);
                }
            }, 1000);
        }, i * 50);
    }
    
    // Add sparkle animation if not exists
    if (!document.getElementById('sparkleFloatAnimation')) {
        const style = document.createElement('style');
        style.id = 'sparkleFloatAnimation';
        style.textContent = `
            @keyframes sparkleFloat {
                0% {
                    transform: scale(0) translate(-50%, -50%);
                    opacity: 1;
                }
                100% {
                    transform: scale(1) translate(-50%, -80px);
                    opacity: 0;
                }
            }
            
            @keyframes sendPulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.2); }
                100% { transform: scale(1); }
            }
            
            @keyframes chatSlideIn {
                0% {
                    opacity: 0;
                    transform: translateY(30px);
                }
                100% {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function createMagicParticle() {
    const particles = ['💫', '⭐', '✨', '🌟'];
    const particle = document.createElement('div');
    
    particle.innerHTML = particles[Math.floor(Math.random() * particles.length)];
    particle.style.cssText = `
        position: fixed;
        left: ${Math.random() * window.innerWidth}px;
        top: ${window.innerHeight}px;
        font-size: ${Math.random() * 10 + 15}px;
        pointer-events: none;
        z-index: 60;
        animation: particleRise 3s ease-out forwards;
    `;
    
    document.getElementById('magicParticles').appendChild(particle);
    
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    }, 3000);
    
    if (!document.getElementById('particleRiseAnimation')) {
        const style = document.createElement('style');
        style.id = 'particleRiseAnimation';
        style.textContent = `
            @keyframes particleRise {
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

function createNotificationEffect() {
    const notification = document.createElement('div');
    notification.innerHTML = '💌';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        font-size: 30px;
        z-index: 1001;
        animation: notificationBounce 0.6s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (document.body.contains(notification)) {
            document.body.removeChild(notification);
        }
    }, 600);
    
    if (!document.getElementById('notificationAnimation')) {
        const style = document.createElement('style');
        style.id = 'notificationAnimation';
        style.textContent = `
            @keyframes notificationBounce {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.3); }
            }
        `;
        document.head.appendChild(style);
    }
}

function createFloatingHearts() {
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '💖';
            heart.style.cssText = `
                position: fixed;
                left: ${Math.random() * window.innerWidth}px;
                bottom: -30px;
                font-size: 20px;
                pointer-events: none;
                z-index: 55;
                animation: heartFloat 4s ease-out forwards;
            `;
            
            document.getElementById('magicParticles').appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 4000);
        }, i * 200);
    }
    
    if (!document.getElementById('heartFloatAnimation')) {
        const style = document.createElement('style');
        style.id = 'heartFloatAnimation';
        style.textContent = `
            @keyframes heartFloat {
                0% {
                    opacity: 0;
                    transform: translateY(0) scale(0.5);
                }
                20% {
                    opacity: 1;
                    transform: translateY(-20px) scale(1);
                }
                100% {
                    opacity: 0;
                    transform: translateY(-100vh) scale(0.8);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function createEmojiEffect(emoji) {
    const effect = document.createElement('div');
    effect.innerHTML = emoji;
    effect.style.cssText = `
        position: fixed;
        left: 50%;
        top: 50%;
        font-size: 40px;
        pointer-events: none;
        z-index: 1000;
        animation: emojiPop 0.8s ease-out forwards;
        transform: translate(-50%, -50%);
    `;
    
    document.body.appendChild(effect);
    
    setTimeout(() => {
        if (document.body.contains(effect)) {
            document.body.removeChild(effect);
        }
    }, 800);
    
    if (!document.getElementById('emojiPopAnimation')) {
        const style = document.createElement('style');
        style.id = 'emojiPopAnimation';
        style.textContent = `
            @keyframes emojiPop {
                0% {
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(0);
                }
                50% {
                    opacity: 1;
                    transform: translate(-50%, -50%) scale(1.5);
                }
                100% {
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(1) translateY(-50px);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function createTransitionOut() {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: radial-gradient(circle, rgba(0,0,0,0.8) 0%, #000 100%);
        z-index: 2000;
        animation: fadeIn 0.5s ease-out;
    `;
    
    document.body.appendChild(overlay);
    
    if (!document.getElementById('fadeInAnimation')) {
        const style = document.createElement('style');
        style.id = 'fadeInAnimation';
        style.textContent = `
            @keyframes fadeIn {
                0% { opacity: 0; }
                100% { opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
}

function scrollToBottom() {
    const messagesContainer = document.getElementById('messagesContainer');
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Cleanup on page unload
window.addEventListener('beforeunload', function() {
    if (checkInterval) {
        clearInterval(checkInterval);
    }
});