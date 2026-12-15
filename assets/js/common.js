function renderLayout(active) {
  const inPages = location.pathname.includes('/pages/');
  const prefix = inPages ? '../' : '';
  const nav = [
    { href: prefix + 'index.html',          id: 'catalog', label: 'Каталог' },
    { href: prefix + 'pages/orders.html',   id: 'orders',  label: 'Заказы' },
    { href: prefix + 'pages/reader.html',   id: 'reader',  label: 'Кабинет читателя' },
    { href: prefix + 'pages/books.html',    id: 'books',   label: 'Книги (склад)' },
    { href: prefix + 'pages/reports.html',  id: 'reports', label: 'Отчёты' },
  ];
  document.body.innerHTML = `
    <div class="layout">
      <header class="header">
        <span class="logo">📚 Библиотека</span>
        <input class="search" placeholder="Поиск">
        <div class="header-icons">
          <span>🔔</span><span>▦</span><span class="avatar">А</span>
        </div>
      </header>
      <aside class="sidebar">
        ${nav.map(n => `<a href="${n.href}" class="${n.id === active ? 'active' : ''}">${n.label}</a>`).join('')}
      </aside>
      <main class="main" id="app"></main>
      <footer class="footer">
        <span>© 2026 Библиотека · г. Москва</span>
        <span>Контакты · О портале</span>
      </footer>
    </div>`;
}