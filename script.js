// Fusionzzz Ports — small bits of interactivity

// Search ports as you type
const searchInput = document.getElementById('portSearch');
const portCards = document.querySelectorAll('.port-card');
const noResults = document.getElementById('noResults');

// Keep the count beside the search bar in sync with the ports
const totalPorts = portCards.length;
const portTotal = document.getElementById('portTotal');

function updatePortTotal(visible) {
  portTotal.textContent = visible === totalPorts
    ? `${totalPorts} ${totalPorts === 1 ? 'port' : 'ports'}`
    : `${visible} of ${totalPorts} ports`;
}

updatePortTotal(totalPorts);

searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;

  portCards.forEach((card) => {
    const title = card.querySelector('h3').textContent.toLowerCase();
    const show = title.includes(query);
    card.hidden = !show;
    if (show) visible++;
  });

  noResults.hidden = visible !== 0;
  updatePortTotal(visible);
});

// Reveal content once as it scrolls into view, with a subtle group stagger
const revealItems = document.querySelectorAll('.reveal');

revealItems.forEach((item) => {
  const siblings = Array.from(item.parentElement.children).filter((el) => el.classList.contains('reveal'));
  item.style.setProperty('--reveal-delay', `${Math.min(siblings.indexOf(item), 5) * 60}ms`);
});

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// Open games in a full-screen view with just the header and a back button
const gamePlayer = document.getElementById('gamePlayer');
const backButton = document.getElementById('backButton');
let gameFrame = null;

function closeGame() {
  // Remove the iframe entirely so the browser can free the game's memory
  if (gameFrame) {
    gameFrame.remove();
    gameFrame = null;
  }
  gamePlayer.hidden = true;
  document.body.classList.remove('game-open');
  backButton.hidden = true;
}

document.querySelectorAll('.play-button').forEach((button) => {
  button.addEventListener('click', () => {
    if (gameFrame) gameFrame.remove();

    gameFrame = document.createElement('iframe');
    gameFrame.title = button.dataset.title;
    gameFrame.src = button.dataset.game;
    gameFrame.allow = 'fullscreen; gamepad; autoplay';
    gameFrame.allowFullscreen = true;
    gamePlayer.appendChild(gameFrame);

    gamePlayer.hidden = false;
    document.body.classList.add('game-open');
    backButton.hidden = false;
  });
});

backButton.addEventListener('click', closeGame);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !gamePlayer.hidden) closeGame();
});

// Mobile menu
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('siteNav');

navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});
