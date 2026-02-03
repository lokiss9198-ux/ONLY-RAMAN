// Disable Right Click and Context Menu
document.addEventListener('contextmenu', event => event.preventDefault());

// Disable ESC key
document.addEventListener('keydown', function(e) {
    if(e.key === "Escape") {
        e.preventDefault();
    }
});

// System Check Animation
const checkText = document.getElementById('check-text');
const messages = [
    "Checking browser...",
    "Verifying location...",
    "Validating age...",
    "Secure checks passed."
];

let msgIndex = 0;

function rotateMessages() {
    if (msgIndex < messages.length) {
        checkText.style.opacity = 0;
        
        setTimeout(() => {
            checkText.innerText = messages[msgIndex];
            checkText.style.opacity = 1;
            msgIndex++;
        }, 300);
    } else {
        msgIndex = 0; // Loop or stop? Request says "cycling", so loop roughly
    }
}

// Start cycling messages
setInterval(rotateMessages, 2000);

// Popup interactions
const enterBtn = document.getElementById('btn-enter');
const exitBtn = document.getElementById('btn-exit');
const popup = document.getElementById('age-popup');
const mainContent = document.getElementById('main-content');
const body = document.body;

// Sound effect (simple beep using AudioContext)
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playClickSound() {
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(300, audioCtx.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 0.1);
}

enterBtn.addEventListener('click', () => {
    playClickSound();
    
    // Show "Access granted" logic? width button text change
    enterBtn.innerText = "ACCESS GRANTED";
    enterBtn.style.background = "#25D366";
    enterBtn.style.color = "white";
    
    setTimeout(() => {
        popup.style.opacity = '0';
        setTimeout(() => {
            popup.style.display = 'none';
            mainContent.classList.remove('hidden');
            mainContent.classList.add('visible');
            body.classList.remove('no-scroll');
            
            // Re-trigger layout reflow if needed or just let CSS handle fade in
        }, 800);
    }, 500);
});

exitBtn.addEventListener('click', () => {
    window.location.href = "https://youtu.be/020g-0hhCAU?si=Xn1n7QS5Vk3NOVFE";
});
