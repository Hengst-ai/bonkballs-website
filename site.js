// Put your links between the quotes. A button without a link stays hidden.
const LINKS = {
  crazygames: '',
  y8: 'https://www.y8.com/games/bonkballs',
};

for (const a of document.querySelectorAll('[data-link]')) {
  const url = LINKS[a.dataset.link];
  if (url) a.href = url;
  a.hidden = !url;
}
document.querySelector('#soon').hidden = !!LINKS.crazygames;

const balls = document.querySelectorAll('.ball');
function see(ball) {
  for (const b of balls) b.setAttribute('aria-pressed', b === ball);
  document.querySelector('#seenIcon').src = ball.querySelector('img').src;
  document.querySelector('#seenName').textContent = ball.querySelector('span').textContent;
  document.querySelector('#seenText').textContent = ball.dataset.text;
}
for (const b of balls) b.addEventListener('click', () => see(b));
see(document.querySelector('.ball[data-id=dragon]'));
