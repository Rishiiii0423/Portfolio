/* Particles.js Configuration */
particlesJS("particles-js", {
    "particles": {
        "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
        "color": { "value": "#00f7ff" },
        "shape": { "type": "circle" },
        "opacity": { "value": 0.5, "random": false },
        "size": { "value": 3, "random": true },
        "line_linked": { "enable": true, "distance": 150, "color": "#00f7ff", "opacity": 0.4, "width": 1 },
        "move": { "enable": true, "speed": 2, "direction": "none", "random": false, "straight": false, "out_mode": "out", "bounce": false }
    },
    "interactivity": {
        "detect_on": "canvas",
        "events": { "onhover": { "enable": true, "mode": "grab" }, "onclick": { "enable": true, "mode": "push" }, "resize": true },
        "modes": { "grab": { "distance": 140, "line_linked": { "opacity": 1 } }, "push": { "particles_nb": 4 } }
    },
    "retina_detect": true
});

/* Typing Effect */
const typingText = document.getElementById('typing-text');
const phrases = ["Gamer by Heart 🎮", "Hardware Enthusiast 💻", "Future Innovator 🚀", "GPU Tech Specialist ⚡"];
let i = 0;
let j = 0;
let currentPhrase = "";
let isDeleting = false;

function type() {
    currentPhrase = phrases[i];
    
    if (isDeleting) {
        typingText.textContent = currentPhrase.substring(0, j - 1);
        j--;
    } else {
        typingText.textContent = currentPhrase.substring(0, j + 1);
        j++;
    }

    if (!isDeleting && j === currentPhrase.length) {
        isDeleting = true;
        setTimeout(type, 2000);
    } else if (isDeleting && j === 0) {
        isDeleting = false;
        i = (i + 1) % phrases.length;
        setTimeout(type, 500);
    } else {
        setTimeout(type, isDeleting ? 50 : 100);
    }
}

document.addEventListener('DOMContentLoaded', type);

/* Scroll Reveal */
const reveals = document.querySelectorAll('.reveal');

function reveal() {
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;
        const revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
            el.classList.add('active');
        }
    });
}

window.addEventListener('scroll', reveal);
reveal(); // Initial check

/* Cursor Trail */
const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d');
document.body.appendChild(canvas);

canvas.style.position = 'fixed';
canvas.style.top = '0';
canvas.style.left = '0';
canvas.style.pointerEvents = 'none';
canvas.style.zIndex = '9999';

let width, height;
function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

const points = [];
const maxPoints = 20;

window.addEventListener('mousemove', e => {
    points.push({ x: e.clientX, y: e.clientY, age: 0 });
});

function animateCursor() {
    ctx.clearRect(0, 0, width, height);
    
    for (let i = 0; i < points.length; i++) {
        const p = points[i];
        p.age++;
        
        const opacity = 1 - (p.age / maxPoints);
        const radius = 3 * opacity;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 247, 255, ${opacity})`;
        ctx.fill();
        
        if (p.age > maxPoints) {
            points.splice(i, 1);
            i--;
        }
    }
    requestAnimationFrame(animateCursor);
}
animateCursor();

/* Modal Logic */
const modal = document.getElementById('projectModal');
function openModal() {
    modal.style.display = "flex";
    playSound();
}
function closeModal() {
    modal.style.display = "none";
}
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}

/* Chat Widget logic */
const chatBox = document.getElementById('chat-box');
const chatTrigger = document.getElementById('chat-trigger');

chatTrigger.addEventListener('click', () => {
    chatBox.classList.toggle('open');
    playSound();
});

function toggleChat() {
    chatBox.classList.remove('open');
}

/* Audio Logic */
const clickSound = document.getElementById('click-sound');
function playSound() {
    clickSound.currentTime = 0;
    clickSound.play().catch(e => console.log("Audio play blocked by browser"));
}

document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', playSound);
});
