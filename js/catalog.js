// ---------- Сценарий 1: отрисовка каталога + фильтр (input/change) ----------
function renderCatalog() {
  const query = searchInput.value.trim().toLowerCase();
  const genre = genreSelect.value;

  grid.innerHTML = "";
  const filtered = BOOKS.filter(b => {
    const matchText = b.title.toLowerCase().includes(query) || b.author.toLowerCase().includes(query);
    const matchGenre = genre === "all" || b.genre === genre;
    return matchText && matchGenre;
  });

  if (filtered.length === 0) {
    emptyMsg.hidden = false;
    return;
  }
  emptyMsg.hidden = true;

  filtered.forEach(book => {
    const card = document.createElement("article");
    card.className = "card";

    const img = document.createElement("img");
    img.className = "card__img";
    img.src = book.img;
    img.alt = `Обложка книги «${book.title}»`;
    img.loading = "lazy";

    const title = document.createElement("h3");
    title.className = "card__title";
    title.textContent = book.title;

    const author = document.createElement("p");
    author.className = "card__author";
    author.textContent = book.author;

    const rating = document.createElement("p");
    rating.className = "card__rating";
    rating.textContent = `★ ${book.rating.toFixed(1)}`;

    const price = document.createElement("p");
    price.className = "card__price";
    price.textContent = `${book.price} ₽`;

    const actions = createCartActions(book);

    card.append(img, title, author, rating, price, actions);

    card.addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      openBookModal(book);
    });

    grid.append(card);
  });
}

// ---------- Изменение корзины из каталога ----------
function addToCart(book) {
  cart[book.id] = (cart[book.id] || 0) + 1;
  renderCatalog();
  renderCart();
  renderBestsellers();
}

function decreaseFromCart(book) {
  if (!cart[book.id]) return;
  cart[book.id] -= 1;
  if (cart[book.id] <= 0) delete cart[book.id];
  renderCatalog();
  renderCart();
  renderBestsellers();
}