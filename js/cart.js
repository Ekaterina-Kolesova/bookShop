const cart = {}; // { id: quantity }

function getCartQty(id) {
  return cart[id] || 0;
}

function removeFromCart(id) {
  delete cart[id];
  renderCatalog();
  renderCart();
  renderBestsellers()
}

function renderCart() {
  cartList.innerHTML = "";
  let total = 0;

  Object.keys(cart).forEach(id => {
    const book = BOOKS.find(b => b.id === Number(id));
    if (!book) return;
    const qty = cart[id];
    const sum = book.price * qty;
    total += sum;

    const li = document.createElement("li");
    li.className = "cart__item";

    const text = document.createElement("span");
    text.textContent = `${book.title} — ${book.price} ₽ × ${qty} = ${sum} ₽`;

    const del = document.createElement("button");
    del.className = "btn btn--powder btn--small";
    del.type = "button";
    del.textContent = "Удалить";
    del.addEventListener("click", () => removeFromCart(book.id));

    li.append(text, del);
    cartList.append(li);
  });

  cartTotal.textContent = `${total} ₽`;
}

// ---------- Блок действий с корзиной (используется в каталоге и таблице) ----------
function createCartActions(book) {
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

  return actions;
}
