const surpriseBtn = document.getElementById('surpriseBtn');
const surpriseMessage = document.getElementById('surpriseMessage');
const sparkleLayer = document.querySelector('.sparkle-layer');
const backTop = document.getElementById('backTop');

surpriseBtn.addEventListener('click', () => {
  const opened = surpriseMessage.classList.toggle('show');
  surpriseBtn.innerHTML = opened ? 'A hug for you! <span>💗</span>' : 'Tap for a surprise <span>💌</span>';
  if (opened) celebrate();
});

function celebrate() {
  const pieces = ['💗','💖','💕','✨','🌸','🎀','💘'];
  for (let i = 0; i < 34; i++) {
    const bit = document.createElement('span');
    bit.className = 'confetti';
    bit.textContent = pieces[Math.floor(Math.random() * pieces.length)];
    bit.style.left = `${Math.random() * 100}%`;
    bit.style.animationDelay = `${Math.random() * .8}s`;
    bit.style.fontSize = `${14 + Math.random() * 17}px`;
    sparkleLayer.appendChild(bit);
    setTimeout(() => bit.remove(), 3600);
  }
}

window.addEventListener('scroll', () => {
  backTop.classList.toggle('visible', window.scrollY > 450);
});
backTop.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));

// Gentle entrance for the surprise section when it enters the screen.
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.15});
document.querySelectorAll('.wish-card, .surprise-section').forEach(el => observer.observe(el));

// A tiny wish jar: every tap reveals a sweet little wish.
const wishJarBtn = document.getElementById('wishJarBtn');
const wishJarMessage = document.getElementById('wishJarMessage');
const littleWishes = [
  'May a lovely surprise find you when you least expect it! 🌷',
  'May your dreams grow bigger and your worries feel smaller. ✨',
  'May 2027 bring you peaceful days and happy memories. 💗',
  'May you always find a reason to smile, even on ordinary days. 🌸',
  'A little more laughter, a little more love, and lots of good luck! 🍀'
];
let lastWish = -1;
wishJarBtn.addEventListener('click', () => {
  let nextWish;
  do { nextWish = Math.floor(Math.random() * littleWishes.length); } while (nextWish === lastWish);
  lastWish = nextWish;
  wishJarMessage.textContent = littleWishes[nextWish];
  wishJarMessage.classList.remove('show');
  void wishJarMessage.offsetWidth;
  wishJarMessage.classList.add('show');
  celebrate();
});
