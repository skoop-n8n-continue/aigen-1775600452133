function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    const clockElement = document.getElementById('clock');
    if (clockElement) {
        clockElement.textContent = `${hours}:${minutes}:${seconds}`;
    }
}

// Update clock every second
setInterval(updateClock, 1000);
updateClock();

// Automatic color pulse for the greeting
const greeting = document.getElementById('greeting');
let hue = 176; // Start around #00b7af (approx 176deg)
function animateGreeting() {
    hue = (hue + 1) % 360;
    // We keep it in the teal/blue range for branding consistency
    // but a slight shift adds "digital signage" life
    if (greeting) {
        // Just a subtle effect
        const s = 100;
        const l = 36; // Luminance of #00b7af
        greeting.style.color = `hsl(${hue}, ${s}%, ${l}%)`;
    }
    requestAnimationFrame(animateGreeting);
}

// Uncomment below to enable subtle animation
// animateGreeting();
