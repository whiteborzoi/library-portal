function renderCatalog(root) {
  root.innerHTML = `
    <h1>Каталог книг</h1>
    <div style="display:grid;grid-template-columns:2fr 1fr;gap:24px">
      <div id="book-list"></div>
      <aside class="filters">
        <b>Книга есть в наличии</b><br>
        <label><input type="radio" name="av" value="all" checked> Все</label>
        <label><input type="radio" name="av" value="1"> Да</label>
        <label><input type="radio" name="av" value="0"> Нет</label>
        <label>Жанр</label><select id="f-genre"><option>Все</option></select>
        <label>Автор</label><input type="text" id="f-author">
      </aside>
    </div>`;
  const render = () => {
    const av = document.querySelector('input[name=av]:checked').value;
    const genre = document.getElementById('f-genre').value;
    const author = document.getElementById('f-author').value.toLowerCase();
    const list = BOOKS.filter(b =>
      (av === 'all' || String(+b.available) === av) &&
      (genre === 'Все' || b.genre === genre) &&
      b.author.toLowerCase().includes(author));
    document.getElementById('book-list').innerHTML = list.map(b => `
      <div class="card">
        <img src="${b.cover}" alt="">
        <div class="card-body">
          <h3>${b.title}</h3>
          <p>${b.author} · ${b.genre} · ${b.year} · ${b.age}</p>
          <p style="color:#6B7280">${b.desc}</p>
          <div style="margin-top:12px;display:flex;gap:12px;align-items:center">
            <button class="btn btn-primary" onclick="alert('Забронировано: ${b.title}')">Забронировать</button>
            <button class="btn btn-secondary">В избранное</button>
            <span class="badge ${b.available?'badge-success':'badge-error'}">${b.available?'В наличии':'Нет в наличии'}</span>
          </div>
        </div>
      </div>`).join('');
  };
  const genres = [...new Set(BOOKS.map(b=>b.genre))];
  document.getElementById('f-genre').insertAdjacentHTML('beforeend',
    genres.map(g=>`<option>${g}</option>`).join(''));
  document.querySelectorAll('input[name=av], #f-genre, #f-author')
    .forEach(el => el.addEventListener('input', render));
  render();
}