function openBookModal(book) {
  modalCover.src = book.img;
  modalCover.alt = `Обложка книги «${book.title}»`;
  modalTitle.textContent  = book.title;
  modalAuthor.textContent = book.author;
  modalDesc.textContent   = DESCRIPTIONS[book.id] || "Описание скоро появится.";
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeBookModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeBookModal);
modalOverlay.addEventListener("click", closeBookModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeBookModal();
});