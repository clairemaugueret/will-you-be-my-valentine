/**
 * ==============================================
 * WILL YOU BE MY VALENTINE?
 * Interactive Valentine's Day Card
 * ==============================================
 *
 * Features:
 * - Animated floating hearts background
 * - Dodging "NO" button with progressive reactions
 * - Button merge animation when user persists
 * - Celebration screen with confetti
 *
 * Author: Claire
 * Year: 2025
 */

// ==============================================
// DOM Elements
// ==============================================
const heartsBg = document.getElementById('heartsBg');
const btnNo = document.getElementById('btnNo');
const btnYes = document.getElementById('btnYes');
const buttonsContainer = document.getElementById('buttonsContainer');

// ==============================================
// URL Parameters - Personalization
// ==============================================
/**
 * Reads URL parameters and personalizes the page
 * Usage: ?prenom=Marie&genre=f (or genre=m for masculine)
 * Examples:
 *   ?prenom=Marie&genre=f  → "Marie, veux-tu être ma Valentine ?"
 *   ?prenom=Lucas&genre=m  → "Lucas, veux-tu être mon Valentin ?"
 *   ?prenom=Alex           → "Alex, veux-tu être mon Valentin ?" (default: masculine)
 */
function personalizeFromURL() {
    const params = new URLSearchParams(window.location.search);
    const prenom = params.get('prenom');
    const genre = params.get('genre')?.toLowerCase();

    if (prenom) {
        const nameElement = document.getElementById('recipientName');
        nameElement.textContent = prenom + ',';
    }

    const labelElement = document.getElementById('valentineLabel');
    if (genre === 'f') {
        labelElement.textContent = 'ma Valentine';
    } else if (genre === 'm') {
        labelElement.textContent = 'mon Valentin';
    }
}

// ==============================================
// Configuration
// ==============================================
const heartEmojis = ['❤️', '💕', '💗', '💖', '💘', '💝', '🩷'];
const confettiEmojis = ['❤️', '💕', '💖', '✨', '💗', '🩷', '💘', '🎉', '💝', '🥂'];
const miniHearts = ['❤️', '💕', '💗', '💖', '🩷'];

let dodgeCount = 0;
let lastDodgeTime = 0;
const dodgeCooldown = 600; // ms between dodges
let heartsInterval = null;

// ==============================================
// Floating Hearts Background
// ==============================================

/**
 * Creates a floating heart element and adds it to the background
 * Hearts float upward with random positions, sizes, and speeds
 */
function createFloatingHeart() {
    const heart = document.createElement('span');
    heart.classList.add('heart');
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 1.5 + 0.8) + 'rem';
    heart.style.animationDuration = (Math.random() * 8 + 6) + 's';
    heart.style.animationDelay = (Math.random() * 2) + 's';
    heartsBg.appendChild(heart);

    // Remove heart after animation completes
    setTimeout(() => heart.remove(), 16000);
}

/**
 * Initialize floating hearts on page load
 */
function initFloatingHearts() {
    // Create initial burst of hearts
    for (let i = 0; i < 12; i++) {
        setTimeout(createFloatingHeart, i * 400);
    }
    // Continue creating hearts periodically
    setInterval(createFloatingHeart, 1200);
}

// ==============================================
// NO Button - Dodging Logic
// ==============================================

/**
 * Calculates a random position for the NO button to dodge to
 * Ensures button stays within card bounds and doesn't overlap YES button
 * @returns {{x: number, y: number}} The x,y offset from center
 */
function getRandomPosition() {
    const card = document.querySelector('.card');
    const cardRect = card.getBoundingClientRect();

    // Pick a random angle and distance
    const angle = Math.random() * Math.PI * 2;
    const distance = 60 + Math.random() * 80;
    let x = Math.cos(angle) * distance;
    let y = Math.sin(angle) * distance;

    // Avoid overlapping with the YES button
    if (Math.abs(x) < 60) {
        x = x >= 0 ? 60 + Math.random() * 60 : -(60 + Math.random() * 60);
    }

    // Keep within card bounds
    const maxX = (cardRect.width / 2) - 40;
    const maxY = 100;
    x = Math.max(-maxX, Math.min(maxX, x));
    y = Math.max(-maxY, Math.min(maxY, y));

    return { x, y };
}

/**
 * Makes the NO button dodge away from the cursor
 * Progressive reactions: text changes, button shrinks, eventually merges with YES
 */
function dodgeButton() {
    const now = Date.now();
    if (now - lastDodgeTime < dodgeCooldown) return;
    lastDodgeTime = now;

    dodgeCount++;
    const pos = getRandomPosition();

    btnNo.style.transform = `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px))`;

    // Progressive button reactions based on dodge count
    if (dodgeCount === 3) {
        btnNo.style.fontSize = '0.85rem';
        btnNo.style.padding = '10px 24px';
        btnNo.textContent = 'NON... 😰';
    }
    if (dodgeCount === 5) {
        btnNo.textContent = '😱';
        btnNo.style.padding = '10px 20px';
    }
    if (dodgeCount === 6) {
        btnNo.style.opacity = '0.4';
        btnNo.textContent = '💀';
    }
    if (dodgeCount >= 7) {
        // Game over for NO button - merge with YES
        mergeWithYes();
        return;
    }
}

/**
 * Event handler for dodge interactions
 * @param {Event} e - The triggering event
 */
function dodgeHandler(e) {
    e.preventDefault();
    dodgeButton();
}

/**
 * Handles proximity-based dodging on desktop
 * Triggers dodge when cursor gets within 60px of button center
 * @param {MouseEvent} e - The mouse move event
 */
function proximityHandler(e) {
    const rect = btnNo.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distance = Math.hypot(e.clientX - centerX, e.clientY - centerY);
    if (distance < 60) {
        dodgeButton();
    }
}

// ==============================================
// Button Merge Animation
// ==============================================

/**
 * Animates the NO button merging into the YES button
 * Creates a dramatic absorption effect with shockwaves
 */
function mergeWithYes() {
    // Remove dodge listeners
    btnNo.removeEventListener('mouseenter', dodgeHandler);
    btnNo.removeEventListener('touchstart', dodgeHandler);
    document.removeEventListener('mousemove', proximityHandler);
    btnNo.style.pointerEvents = 'none';

    const btnNoWrapper = document.getElementById('btnNoWrapper');

    // Calculate NO → YES position delta
    const yesRect = btnYes.getBoundingClientRect();
    const noRect = btnNo.getBoundingClientRect();
    const deltaX = yesRect.left + yesRect.width / 2 - (noRect.left + noRect.width / 2);
    const deltaY = yesRect.top + yesRect.height / 2 - (noRect.top + noRect.height / 2);

    // Collapse wrapper → YES naturally centers via flex
    buttonsContainer.classList.add('merged');

    // NO slides toward YES center and fades behind it
    btnNo.style.zIndex = '0';
    btnNo.style.transition = 'all 1.2s ease-in-out';
    btnNo.style.transform = `translate(calc(-50% + ${deltaX}px), calc(-50% + ${deltaY}px))`;
    btnNo.style.opacity = '0';

    // Create shockwave effect when absorption completes
    setTimeout(() => {
        for (let i = 0; i < 3; i++) {
            const ring = document.createElement('div');
            ring.classList.add('shockwave');
            btnYes.appendChild(ring);
            setTimeout(() => ring.remove(), 1200);
        }
        btnNo.style.display = 'none';
    }, 1300);

    // Start soft pulse animation
    setTimeout(() => {
        btnYes.classList.add('pulse-attract');
    }, 1800);

    // Upgrade to neon glow
    setTimeout(() => {
        btnYes.classList.remove('pulse-attract');
        btnYes.classList.add('neon-glow');
    }, 4100);

    // Final stage: neon + emanating hearts
    setTimeout(() => {
        btnYes.classList.remove('neon-glow');
        btnYes.classList.add('neon-hearts');
        startEmanatingHearts();
    }, 6300);
}

// ==============================================
// Emanating Hearts Effect
// ==============================================

/**
 * Starts the emanating hearts effect from the YES button
 * Creates mini hearts that float outward in random directions
 */
function startEmanatingHearts() {
    heartsInterval = setInterval(() => {
        const heart = document.createElement('span');
        heart.classList.add('mini-heart');
        heart.textContent = miniHearts[Math.floor(Math.random() * miniHearts.length)];

        // Random direction from center of button
        const angle = Math.random() * Math.PI * 2;
        const distance = 40 + Math.random() * 50;
        heart.style.setProperty('--tx', `${Math.cos(angle) * distance}px`);
        heart.style.setProperty('--ty', `${Math.sin(angle) * distance}px`);

        // Start from center of button
        heart.style.left = '50%';
        heart.style.top = '50%';

        btnYes.appendChild(heart);
        setTimeout(() => heart.remove(), 1500);
    }, 200);
}

/**
 * Stops the emanating hearts effect and cleans up
 */
function stopEmanatingHearts() {
    if (heartsInterval) {
        clearInterval(heartsInterval);
        heartsInterval = null;
    }
    // Clean up any remaining hearts
    btnYes.querySelectorAll('.mini-heart').forEach(h => h.remove());
}

// ==============================================
// YES Button - Celebration
// ==============================================

/**
 * Handles the YES button click
 * Transitions to celebration screen and launches confetti
 */
function sayYes() {
    const questionScreen = document.getElementById('questionScreen');
    const celebrationScreen = document.getElementById('celebrationScreen');

    stopEmanatingHearts();
    questionScreen.classList.add('hidden');
    celebrationScreen.classList.add('active');
    document.getElementById('btnClose').classList.remove('hidden');

    // Launch confetti celebration
    launchConfetti();

    // Change background to more celebratory gradient
    document.body.style.background = 'linear-gradient(135deg, #3d1020 0%, #5c1a2e 25%, #8c2848 50%, #a03050 75%, #c04868 100%)';
    document.body.style.backgroundSize = '400% 400%';
}

// ==============================================
// Confetti Animation
// ==============================================

/**
 * Launches the confetti celebration
 * Creates an initial burst followed by a gentle continuous stream
 */
function launchConfetti() {
    const container = document.getElementById('confettiContainer');

    /**
     * Creates a single confetti heart element
     */
    function createConfettiHeart() {
        const heart = document.createElement('span');
        heart.classList.add('confetti-heart');
        heart.textContent = confettiEmojis[Math.floor(Math.random() * confettiEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 2 + 1) + 'rem';
        heart.style.animationDuration = (Math.random() * 2 + 2) + 's';
        container.appendChild(heart);
        setTimeout(() => heart.remove(), 4000);
    }

    // Initial burst of confetti
    for (let i = 0; i < 30; i++) {
        setTimeout(createConfettiHeart, i * 60);
    }

    // Continued gentle confetti stream
    let count = 0;
    const interval = setInterval(() => {
        createConfettiHeart();
        count++;
        if (count > 40) clearInterval(interval);
    }, 300);
}

// ==============================================
// Navigation
// ==============================================

/**
 * Reloads the page to go back to the initial state
 */
function goBack() {
    location.reload();
}

// ==============================================
// Event Listeners Setup
// ==============================================

// Desktop: dodge on hover
btnNo.addEventListener('mouseenter', dodgeHandler);

// Mobile: dodge on touch
btnNo.addEventListener('touchstart', dodgeHandler, { passive: false });

// Desktop: proximity-based dodging
document.addEventListener('mousemove', proximityHandler);

// ==============================================
// Initialize
// ==============================================
personalizeFromURL();
initFloatingHearts();
