// Fusionzzz Ports — small bits of interactivity

// Search ports as you type
const searchInput = document.getElementById('portSearch');
const portCards = document.querySelectorAll('.port-card');
const noResults = document.getElementById('noResults');

// Keep the nav count in sync with the ports
document.getElementById('portCount').textContent = portCards.length;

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
});

// Open games in a full-screen view with just the header and a back button
const gamePlayer = document.getElementById('gamePlayer');
const gameFrame = document.getElementById('gameFrame');
const backButton = document.getElementById('backButton');

function closeGame() {
  gamePlayer.hidden = true;
  gameFrame.src = 'about:blank';
  document.body.classList.remove('game-open');
  backButton.hidden = true;
}

document.querySelectorAll('.play-button').forEach((button) => {
  button.addEventListener('click', () => {
    gameFrame.title = button.dataset.title;
    gameFrame.src = button.dataset.game;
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
