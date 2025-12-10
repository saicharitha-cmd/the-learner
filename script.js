const books = [
  {
    id: 'novel-michener',
    title: 'The Novel',
    author: 'James A. Michener',
    subtitle: 'The Novel by James A. Michener | Goodreads',
    links: [
      { title: 'Goodreads', url: 'https://www.goodreads.com', rating: '3.7/5' },
      { title: 'Amazon.com', url: 'https://www.amazon.com', rating: '4.3/5' },
      { title: 'Amazon.in', url: 'https://www.amazon.in', rating: '' }
    ],
    description: 'A sweeping novel by James A. Michener — example listing.'
  },
  {
    id: 'blue-umbrella',
    title: 'The Blue Umbrella',
    author: 'Ruskin Bond',
    subtitle: 'Ruskin Bond book',
    links: [
      { title: 'Goodreads', url: 'https://www.goodreads.com', rating: '4.0/5' },
    ],
    description: 'A charming short story about innocence and kindness.'
  },
  {
    id: 'that-night',
    title: 'That Night',
    author: 'charitha / Various',
    subtitle: 'That Night — book info',
    links: [
      { title: 'Goodreads', url: 'https://www.goodreads.com' },
      { title: 'Amazon', url: 'https://www.amazon.com' }
    ],
    description: 'A dramatic emotional novel recommended for readers.'
  }
];

function renderBooks(filter=''){
  const container = document.getElementById('books-grid');
  container.innerHTML = '';
  const q = filter.trim().toLowerCase();
  const filtered = books.filter(b => (b.title + ' ' + b.author + ' ' + b.subtitle + ' ' + b.description).toLowerCase().includes(q));
  filtered.forEach(b => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <div class="cover">${b.title.split(' ').slice(0,3).map(s=>s[0]).join('')}</div>
      <div class="meta">
        <h3><a href="#" data-id="${b.id}" class="open-book" style="color:inherit;text-decoration:none">${b.title}</a></h3>
        <p class="muted small">${b.author} · ${b.subtitle}</p>
        <p>${b.description}</p>
        <div class="links">
          ${b.links.map(l => `<a class="chip" target="_blank" href="${l.url}">${l.title}${l.rating ? ' • ' + l.rating : ''}</a>`).join('')}
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}
renderBooks();
document.getElementById('search').addEventListener('input', e=> renderBooks(e.target.value));
