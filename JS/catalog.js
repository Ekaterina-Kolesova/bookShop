function renderCatalog() {
  const query = searchInput.value.trim().toLowerCase();
  const genre = genreSelect.value;

  grid.innerHTML = "";
  const filtered = BOOKS.filter(b => {
    const matchText = b.title.toLowerCase().includes(query) || b.author.toLowerCase().includes(query);
    const matchGenre = genre === "all" || b.genre === genre;
    return matchText && matchGenre;
  });

  if (filtered.length === 0) { emptyMsg.hidden = false; return; }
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

    const actions = document.createElement("div");
    actions.className = "card__actions";

    const qty = getCartQty(book.id);

    if (qty === 0) {
      const addBtn = document.createElement("button");
      addBtn.className = "btn btn--emerald btn--small";
      addBtn.type = "button";
      addBtn.textContent = "В корзину";
      addBtn.addEventListener("click", () => addToCart(book));
      actions.append(addBtn);
    } else {
      const label = document.createElement("span");
      label.className = "card__in-cart";
      label.textContent = "В корзине";

      const minus = document.createElement("button");
      minus.className = "btn btn--powder btn--small";
      minus.type = "button";
      minus.textContent = "−";
      minus.addEventListener("click", () => decreaseFromCart(book));

      const count = document.createElement("span");
      count.className = "card__qty";
      count.textContent = qty;

      const plus = document.createElement("button");
      plus.className = "btn btn--emerald btn--small";
      plus.type = "button";
      plus.textContent = "+";
      plus.addEventListener("click", () => addToCart(book));

      actions.append(label, minus, count, plus);
    }

    card.append(img, title, author, rating, price, actions);

    card.addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      openBookModal(book);
    });

    grid.append(card);
  });
}

function addToCart(book) {
  cart[book.id] = (cart[book.id] || 0) + 1;
  renderCatalog();
  renderCart();
}

function decreaseFromCart(book) {
  if (!cart[book.id]) return;
  cart[book.id] -= 1;
  if (cart[book.id] <= 0) delete cart[book.id];
  renderCatalog();
  renderCart();
}