const cart = {}; // { id: quantity }

function getCartQty(id) {
  return cart[id] || 0;
}

function removeFromCart(id) {
  delete cart[id];
  renderCatalog();
  renderCart();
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