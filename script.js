const overlay = document.getElementById('welcome-overlay');
const heartsLayer = document.getElementById('hearts-layer');
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function launchHearts(amount = 22) {
  const symbols = ['♥', '♡', '✦', '💗'];
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${12 + Math.random() * 20}px`;
    heart.style.animationDuration = `${3.2 + Math.random() * 2.5}s`;
    heart.style.animationDelay = `${Math.random() * .8}s`;
    heartsLayer.appendChild(heart);
    heart.addEventListener('animationend', () => heart.remove(), { once: true });
  }
}

function enterSite() {
  overlay.classList.add('hidden');
  document.body.classList.remove('locked');
  launchHearts(28);
  showToast('Welcome, Cutie! This little world is all yours. 💗');
}

document.body.classList.add('locked');
document.getElementById('enter-site').addEventListener('click', enterSite);
document.getElementById('open-surprise').addEventListener('click', () => {
  launchHearts(30);
  document.getElementById('countdown').scrollIntoView({ behavior: 'smooth' });
  showToast('A whole website, just to celebrate you. ❤️');
});

// Countdown to the next December 18, using the visitor's local time.
function getNextBirthday() {
  const now = new Date();
  let year = now.getFullYear();
  let target = new Date(year, 11, 18, 0, 0, 0);
  if (now >= target) target = new Date(year + 1, 11, 18, 0, 0, 0);
  return target;
}
const birthdayTarget = getNextBirthday();
function updateCountdown() {
  const now = new Date();
  const diff = Math.max(0, birthdayTarget.getTime() - now.getTime());
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  document.getElementById('days').textContent = String(days).padStart(2, '0');
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
  const message = document.getElementById('countdown-message');
  if (diff === 0) message.textContent = "It's your birthday, Pradnya! Let the celebrating begin. 🎂";
  else if (days === 0) message.textContent = "It's almost time, birthday girl. Your special day is here!";
}
updateCountdown();
setInterval(updateCountdown, 1000);
document.getElementById('year').textContent = new Date().getFullYear();

// Birthday cake interaction.
let candlesBlown = false;
document.getElementById('blow-candles').addEventListener('click', (event) => {
  const cake = document.querySelector('.cake-wrap');
  const message = document.getElementById('wish-message');
  if (!candlesBlown) {
    cake.classList.add('blown');
    message.textContent = 'Wish sent! ✨ May every little dream find its way to you.';
    event.currentTarget.textContent = 'Relight the candles 🕯️';
    launchHearts(18);
    candlesBlown = true;
  } else {
    cake.classList.remove('blown');
    message.textContent = 'Candles are back! You get unlimited wishes today. 💗';
    event.currentTarget.textContent = 'Blow out the candles ✨';
    candlesBlown = false;
  }
});

// Final hidden message.
const secretButton = document.getElementById('secret-button');
secretButton.addEventListener('click', () => {
  const secret = document.getElementById('secret-message');
  const isHidden = secret.hidden;
  secret.hidden = !isHidden;
  secretButton.textContent = isHidden ? 'You found the secret! 💖' : 'Click for one last surprise 💌';
  if (isHidden) {
    launchHearts(45);
    secret.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
});

// A gentle sparkle burst when she clicks anywhere in the page (not on controls).
document.addEventListener('click', (event) => {
  if (event.target.closest('button, a')) return;
  const sparkle = document.createElement('span');
  sparkle.className = 'floating-heart';
  sparkle.textContent = '✧';
  sparkle.style.left = `${event.clientX}px`;
  sparkle.style.bottom = `${window.innerHeight - event.clientY}px`;
  sparkle.style.animationDuration = '1.8s';
  heartsLayer.appendChild(sparkle);
  sparkle.addEventListener('animationend', () => sparkle.remove(), { once: true });
});
