// Admin Dashboard JavaScript
let autoRefreshInterval;
let lastResponses = null;

// Initialize admin dashboard
document.addEventListener('DOMContentLoaded', function() {
    checkForResponses();
    startAutoRefresh();
});

function checkForResponses() {
    try {
        // Get responses from localStorage
        const savedAnswers = localStorage.getItem('birthdayAnswers');
        
        if (savedAnswers) {
            const answers = JSON.parse(savedAnswers);
            displayResponses(answers);
        } else {
            showNoResponses();
        }
        
        // Update last check time
        updateLastCheckTime();
        
    } catch (error) {
        console.error('Error checking responses:', error);
        showNoResponses();
    }
}

function displayResponses(answers) {
    const noResponses = document.getElementById('noResponses');
    const responsesContent = document.getElementById('responsesContent');
    const response1 = document.getElementById('response1');
    const response2 = document.getElementById('response2');
    const celebrationResponse = document.getElementById('celebrationResponse');
    
    // Hide no responses message
    noResponses.style.display = 'none';
    responsesContent.style.display = 'block';
    
    // Display answers
    if (answers.question1) {
        response1.innerHTML = `<p>${escapeHtml(answers.question1)}</p>`;
        document.getElementById('timestamp1').textContent = formatTimestamp(new Date());
    }
    
    if (answers.question2) {
        response2.innerHTML = `<p>${escapeHtml(answers.question2)}</p>`;
        document.getElementById('timestamp2').textContent = formatTimestamp(new Date());
    }
    
    // Display celebration response
    if (answers.celebration === 'yes') {
        celebrationResponse.innerHTML = `
            <p style="color: #4CAF50; font-weight: 600;">
                ✅ Yes! She's ready for the magical celebration! 🎉
            </p>
        `;
    } else {
        celebrationResponse.innerHTML = `
            <p style="color: rgba(255, 255, 255, 0.6);">
                ⏳ Waiting for her final answer...
            </p>
        `;
    }
    
    // Check if this is new data
    const currentDataString = JSON.stringify(answers);
    if (lastResponses !== currentDataString) {
        lastResponses = currentDataString;
        createNotificationEffect();
    }
}

function showNoResponses() {
    const noResponses = document.getElementById('noResponses');
    const responsesContent = document.getElementById('responsesContent');
    
    noResponses.style.display = 'block';
    responsesContent.style.display = 'none';
}

function startAutoRefresh() {
    autoRefreshInterval = setInterval(() => {
        checkForResponses();
    }, 3000); // Check every 3 seconds
}

function stopAutoRefresh() {
    if (autoRefreshInterval) {
        clearInterval(autoRefreshInterval);
    }
}

function updateLastCheckTime() {
    const lastCheckTime = document.getElementById('lastCheckTime');
    const now = new Date();
    lastCheckTime.textContent = now.toLocaleTimeString();
}

function formatTimestamp(date) {
    return date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Export Functions
function exportResponses() {
    const modal = document.getElementById('exportModal');
    modal.classList.add('show');
    
    // Prepare export data
    prepareExportData();
}

function closeExportModal() {
    const modal = document.getElementById('exportModal');
    modal.classList.remove('show');
}

function prepareExportData() {
    try {
        const savedAnswers = localStorage.getItem('birthdayAnswers');
        
        if (savedAnswers) {
            const answers = JSON.parse(savedAnswers);
            const exportPreview = document.getElementById('exportPreview');
            
            const textFormat = formatAsText(answers);
            exportPreview.value = textFormat;
        } else {
            const exportPreview = document.getElementById('exportPreview');
            exportPreview.value = 'No responses available yet.';
        }
    } catch (error) {
        console.error('Error preparing export:', error);
    }
}

function formatAsText(answers) {
    const timestamp = new Date().toLocaleString();
    
    return `🎉 BIRTHDAY RESPONSES 🎉
Generated: ${timestamp}

💫 WHAT MAKES TODAY SPECIAL:
${answers.question1 || 'No response yet'}

🌟 CHALLENGE CONQUERED THIS YEAR:
${answers.question2 || 'No response yet'}

🎂 READY FOR CELEBRATION:
${answers.celebration === 'yes' ? '✅ Yes! Ready to celebrate!' : '⏳ Waiting for response'}

────────────────────────────────
Generated by Birthday Magic Dashboard ✨`;
}

function formatAsJSON(answers) {
    return JSON.stringify({
        timestamp: new Date().toISOString(),
        responses: {
            specialDay: answers.question1 || null,
            challengeConquered: answers.question2 || null,
            readyToCelebrate: answers.celebration || null
        }
    }, null, 2);
}

function exportAsText() {
    try {
        const savedAnswers = localStorage.getItem('birthdayAnswers');
        
        if (savedAnswers) {
            const answers = JSON.parse(savedAnswers);
            const textData = formatAsText(answers);
            downloadFile('birthday-responses.txt', textData, 'text/plain');
        } else {
            showNotification('No responses available to export', 'error');
        }
    } catch (error) {
        console.error('Error exporting as text:', error);
        showNotification('Error exporting responses', 'error');
    }
}

function exportAsJSON() {
    try {
        const savedAnswers = localStorage.getItem('birthdayAnswers');
        
        if (savedAnswers) {
            const answers = JSON.parse(savedAnswers);
            const jsonData = formatAsJSON(answers);
            downloadFile('birthday-responses.json', jsonData, 'application/json');
        } else {
            showNotification('No responses available to export', 'error');
        }
    } catch (error) {
        console.error('Error exporting as JSON:', error);
        showNotification('Error exporting responses', 'error');
    }
}

function copyToClipboard() {
    const exportPreview = document.getElementById('exportPreview');
    const textToCopy = exportPreview.value;
    
    if (textToCopy.trim() === '' || textToCopy === 'No responses available yet.') {
        showNotification('No responses available to copy', 'error');
        return;
    }
    
    if (navigator.clipboard) {
        navigator.clipboard.writeText(textToCopy).then(() => {
            showNotification('📋 Responses copied to clipboard!', 'success');
        }).catch(err => {
            fallbackCopyToClipboard(textToCopy);
        });
    } else {
        fallbackCopyToClipboard(textToCopy);
    }
}

function fallbackCopyToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        document.execCommand('copy');
        showNotification('📋 Responses copied to clipboard!', 'success');
    } catch (err) {
        showNotification('❌ Could not copy to clipboard', 'error');
    }
    
    document.body.removeChild(textArea);
}

function downloadFile(filename, content, contentType) {
    const blob = new Blob([content], { type: contentType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    link.href = url;
    link.download = filename;
    link.style.display = 'none';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    URL.revokeObjectURL(url);
    showNotification(`📄 ${filename} downloaded successfully!`, 'success');
}

// Navigation Functions
function openChat() {
    // Check if responses exist to prefill user context
    const savedAnswers = localStorage.getItem('birthdayAnswers');
    if (savedAnswers) {
        // Set admin user for chat
        localStorage.setItem('birthdayUser', 'best-friend');
    }
    
    window.open('chat.html', '_blank');
}

function goToCelebration() {
    window.open('celebration.html', '_blank');
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.textContent = message;
    
    const colors = {
        success: 'linear-gradient(45deg, rgba(76, 175, 80, 0.9), rgba(139, 195, 74, 0.9))',
        error: 'linear-gradient(45deg, rgba(244, 67, 54, 0.9), rgba(233, 30, 99, 0.9))',
        info: 'linear-gradient(45deg, rgba(255, 215, 0, 0.9), rgba(255, 105, 180, 0.9))'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        font-size: 1rem;
        font-weight: 600;
        z-index: 2000;
        animation: notificationSlide 4s ease-out forwards;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        backdrop-filter: blur(10px);
        max-width: 350px;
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
                    transform: translateX(100%);
                }
                15% {
                    opacity: 1;
                    transform: translateX(0);
                }
                85% {
                    opacity: 1;
                    transform: translateX(0);
                }
                100% {
                    opacity: 0;
                    transform: translateX(100%);
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    setTimeout(() => {
        if (document.body.contains(notification)) {
            document.body.removeChild(notification);
        }
    }, 4000);
}

// Visual Effects
function createNotificationEffect() {
    // Create sparkle effect for new responses
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            createNotificationSparkle();
        }, i * 100);
    }
    
    // Play notification sound (if browser allows)
    playNotificationSound();
}

function createNotificationSparkle() {
    const sparkle = document.createElement('div');
    sparkle.innerHTML = '✨';
    sparkle.style.cssText = `
        position: fixed;
        right: ${Math.random() * 100 + 50}px;
        top: ${Math.random() * 200 + 100}px;
        font-size: ${Math.random() * 10 + 15}px;
        pointer-events: none;
        z-index: 1500;
        animation: notificationSparkle 2s ease-out forwards;
        color: #FFD700;
    `;
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        if (document.body.contains(sparkle)) {
            document.body.removeChild(sparkle);
        }
    }, 2000);
    
    if (!document.getElementById('notificationSparkleAnimation')) {
        const style = document.createElement('style');
        style.id = 'notificationSparkleAnimation';
        style.textContent = `
            @keyframes notificationSparkle {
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
                    transform: scale(0.5) rotate(360deg);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function playNotificationSound() {
    // Create a simple notification beep
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.frequency.setValueAtTime(600, audioContext.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(0, audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.01);
        gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + 0.2);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.2);
    } catch (error) {
        // Ignore audio errors
    }
}

// Close modal when clicking outside
document.addEventListener('click', function(event) {
    const modal = document.getElementById('exportModal');
    if (modal.classList.contains('show') && event.target === modal) {
        closeExportModal();
    }
});

// Cleanup on page unload
window.addEventListener('beforeunload', function() {
    stopAutoRefresh();
});