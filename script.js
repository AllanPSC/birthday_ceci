const cursor = document.getElementById('cursor');

document.addEventListener('mousemove', e => {
  cursor.style.left = (e.clientX - 10) + 'px';
  cursor.style.top  = (e.clientY - 10) + 'px';
});

const sparkleEmojis = ['✨', '⭐', '💖', '🌟', '🎉', '💜', '🎊', '🌸'];

document.addEventListener('click', e => {
  for (let i = 0; i < 5; i++) {
    const s = document.createElement('div');
    s.className = 'sparkle';
    s.textContent = sparkleEmojis[Math.floor(Math.random() * sparkleEmojis.length)];
    s.style.left = (e.clientX + (Math.random() - 0.5) * 60) + 'px';
    s.style.top  = (e.clientY + (Math.random() - 0.5) * 60) + 'px';
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 900);
  }
});

const balloonEmojis = ['🎈', '🎀', '🎁', '⭐', '💜', '🌸', '✨', '🎊'];
const balloonsContainer = document.getElementById('balloons');

for (let i = 0; i < 14; i++) {
  const b = document.createElement('div');
  b.className = 'balloon';
  b.textContent = balloonEmojis[i % balloonEmojis.length];
  b.style.left            = (Math.random() * 95) + '%';
  b.style.animationDuration = (8 + Math.random() * 10) + 's';
  b.style.animationDelay    = (Math.random() * 10) + 's';
  balloonsContainer.appendChild(b);
}

let blown = false;

function blowCandles() {
  if (blown) return;
  blown = true;

  const flames = document.getElementById('flames');
  const smoke  = document.getElementById('smoke');
  const msg    = document.getElementById('blow-message');
  const btn    = document.getElementById('blow-btn');

  flames.style.transition = 'opacity 0.6s';
  flames.style.opacity    = '0';

  smoke.style.transition = 'opacity 0.6s';
  smoke.style.opacity    = '1';

  btn.textContent        = '✅ Velas apagadas!';
  btn.style.background   = 'linear-gradient(135deg, #4ECDC4, #1a0533)';

  launchConfetti();

  setTimeout(() => {
    msg.textContent = '🌟 Seu pedido foi feito! Que realize! 🌟';
  }, 700);
}

function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx    = canvas.getContext('2d');

  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#FF6B9D', '#FFD93D', '#4ECDC4', '#A855F7', '#FF6B6B', '#fff'];
  const pieces = [];

  for (let i = 0; i < 150; i++) {
    pieces.push({
      x:     Math.random() * canvas.width,
      y:     -20,
      w:     8 + Math.random() * 8,
      h:     5 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx:    (Math.random() - 0.5) * 6,
      vy:    2 + Math.random() * 4,
      rot:   Math.random() * 360,
      vrot:  (Math.random() - 0.5) * 8,
      alpha: 1,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    pieces.forEach(p => {
      p.x   += p.vx;
      p.y   += p.vy;
      p.vy  += 0.05;
      p.rot += p.vrot;

      if (p.y > canvas.height * 0.8) p.alpha -= 0.02;

      if (p.alpha > 0) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = Math.max(p.alpha, 0);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot * Math.PI / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
    });

    if (alive) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  draw();
}

let audioCtx  = null;
let isPlaying = false;

const notes = [
  261.63, 261.63, 293.66, 261.63, 349.23, 329.63,
  261.63, 261.63, 293.66, 261.63, 392.00, 349.23,
  261.63, 261.63, 523.25, 440.00, 349.23, 329.63, 293.66,
  466.16, 466.16, 440.00, 349.23, 392.00, 349.23,
];

const durations = [
  0.3, 0.3, 0.6, 0.6, 0.6, 1.2,
  0.3, 0.3, 0.6, 0.6, 0.6, 1.2,
  0.3, 0.3, 0.6, 0.6, 0.6, 0.6, 1.2,
  0.3, 0.3, 0.6, 0.6, 0.6, 1.2,
];

function playMusic() {
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  let t = audioCtx.currentTime + 0.1;

  notes.forEach((freq, i) => {
    const osc  = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);

    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.3, t + 0.05);
    gain.gain.linearRampToValueAtTime(0, t + durations[i] * 0.9);

    osc.start(t);
    osc.stop(t + durations[i]);

    t += durations[i];
  });
}

function toggleMusic() {
  const disc    = document.getElementById('disc');
  const playBtn = document.getElementById('play-btn');

  isPlaying = !isPlaying;

  if (isPlaying) {
    disc.classList.add('spinning');
    playBtn.textContent = '⏸';
    playMusic();
  } else {
    disc.classList.remove('spinning');
    playBtn.textContent = '▶';
    if (audioCtx) audioCtx.close();
  }
}

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
      entry.target.style.opacity    = '1';
      entry.target.style.transform  = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.wish-card, .message-card, .music-card').forEach(el => {
  el.style.opacity   = '0';
  el.style.transform = 'translateY(30px)';
  revealObserver.observe(el);
});

window.addEventListener('resize', () => {
  const canvas  = document.getElementById('confetti-canvas');
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
});
