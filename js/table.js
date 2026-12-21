function renderBestsellers() {
  const tbody = document.querySelector("#bestsellersBody");
  if (!tbody) return;

  tbody.innerHTML = "";

  const top10 = [...BOOKS].sort((a, b) => b.sales - a.sales).slice(0, 10);

  top10.forEach((book, index) => {
    const place = index + 1;

    const tr = document.createElement("tr");
    tr.dataset.id = book.id;

    if (place === 1) tr.classList.add("row--gold");
    else if (place === 2) tr.classList.add("row--silver");
    else if (place === 3) tr.classList.add("row--bronze");

    const tdPlace = document.createElement("td");
    tdPlace.className = "bestsellers__place";
    tdPlace.textContent = place;

    const tdTitle = document.createElement("td");
    tdTitle.textContent = book.title;

    const tdAuthor = document.createElement("td");
    tdAuthor.textContent = book.author;

    const tdPrice = document.createElement("td");
    tdPrice.textContent = `${book.price} ₽`;

    const tdRating = document.createElement("td");
    tdRating.className = "bestsellers__rating";
    tdRating.textContent = `★ ${book.rating.toFixed(1)}`;

    const tdAction = document.createElement("td");
    const btn = document.createElement("button");
    btn.className = "btn btn--emerald btn--small";
    btn.type = "button";
    btn.textContent = "В корзину";
    btn.addEventListener("click", () => addToCart(book));
    tdAction.append(btn);

    tr.append(tdPlace, tdTitle, tdAuthor, tdPrice, tdRating, tdAction);
    tbody.append(tr);
  });
}