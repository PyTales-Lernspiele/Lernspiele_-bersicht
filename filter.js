const filters = document.querySelector('.filters');
const cards = [...document.querySelectorAll('article')];
filters.hidden = false;
for (const button of filters.querySelectorAll('button')) {
  button.addEventListener('click', () => {
    const group = button.textContent;
    for (const option of filters.querySelectorAll('button')) {
      option.setAttribute('aria-pressed', String(option === button));
    }
    for (const card of cards) {
      card.hidden = group !== 'Alle' && card.dataset.gruppe !== group;
    }
    const count = cards.filter(card => !card.hidden).length;
    document.querySelector('#status').textContent = count === 1 ? 'Ein Spiel angezeigt.' : count + ' Spiele angezeigt.';
  });
}
