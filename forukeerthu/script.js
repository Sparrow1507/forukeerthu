let noCount = 0;

function dodgeButton() {
    const btn = document.getElementById('no-btn');
    noCount++;

    // Random position
    const x = Math.random() * (window.innerWidth - btn.offsetWidth);
    const y = Math.random() * (window.innerHeight - btn.offsetHeight);
    
    btn.style.position = 'absolute';
    btn.style.left = x + 'px';
    btn.style.top = y + 'px';

    // Make it smaller every time!
    if (noCount < 5) {
        btn.style.transform = `scale(${1 - noCount * 0.1})`;
    } else {
        btn.innerText = "Okay, fine... YES! ❤️";
        btn.style.backgroundColor = "#ff4d6d";
        btn.onmouseover = null; 
        btn.onclick = () => nextScene(2);
    }
}

function nextScene(n) {
    document.querySelectorAll('.scene').forEach(s => s.classList.remove('active'));
    document.getElementById(`scene${n}`).classList.add('active');
}

function triggerReveal() {
    // 1. Camera Flash
    const flash = document.getElementById('flash-overlay');
    flash.classList.add('flash-active');
    setTimeout(() => flash.classList.remove('flash-active'), 500);

    // 2. Confetti Explosion
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff4d6d', '#ff758f', '#ffb3c1']
    });

    // 3. Go to final scene
    setTimeout(() => nextScene(3), 200);
}
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'fixed';
    heart.style.bottom = '20px';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = Math.random() * 20 + 10 + 'px';
    heart.style.opacity = '0.7';
    heart.style.pointerEvents = 'none';
    heart.style.transition = 'transform 3s linear, opacity 3s linear';
    
    document.body.appendChild(heart);

    // Animate up
    setTimeout(() => {
        heart.style.transform = `translateY(-100vh) translateX(${Math.random() * 50 - 25}px)`;
        heart.style.opacity = '0';
    }, 100);

    // Remove from DOM
    setTimeout(() => heart.remove(), 3000);
}

// Trigger this inside your triggerReveal() function!
// setInterval(createFloatingHeart, 300);