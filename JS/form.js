// ---------- Проверка заполненности обязательных полей ----------
function isFormFilled() {
  const name  = nameInput.value.trim();
  const email = emailInput.value.trim();
  return name.length >= 2 && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
}

function updateSubmitState() {
  submitBtn.disabled = !isFormFilled();
}

// ---------- Слушатели полей ----------
nameInput.addEventListener("input", updateSubmitState);
emailInput.addEventListener("input", updateSubmitState);

// ---------- Отправка формы ----------
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name  = nameInput.value.trim();
  const email = emailInput.value.trim();

  if (name.length < 2) {
    formMsg.textContent = "Укажите имя (минимум 2 символа)";
    formMsg.className = "form__msg form__msg--error";
    return;
  }

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    formMsg.textContent = "Введите корректный email";
    formMsg.className = "form__msg form__msg--error";
    return;
  }

  if (Object.keys(cart).length === 0) {
    formMsg.textContent = "Корзина пуста — добавьте книги";
    formMsg.className = "form__msg form__msg--error";
    return;
  }

  formMsg.textContent = `Заказ на ${Object.keys(cart).length} книг принят, ${name}! Мы свяжемся по ${email}.`;
  formMsg.className = "form__msg form__msg--ok";

  form.reset();
  Object.keys(cart).forEach(id => delete cart[id]);
  renderCatalog();
  renderCart();
  updateSubmitState(); // после reset поля пустые → кнопка снова disabled
});

// ---------- Начальное состояние кнопки ----------
updateSubmitState();