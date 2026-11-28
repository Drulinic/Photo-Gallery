const cards = document.querySelectorAll(".image-card");
const preview = document.querySelector("#preview-image");
const placeholder = document.querySelector("#preview-placeholder");
const caption = document.querySelector("#preview-caption");

function showImage(card) {
  preview.src = card.dataset.image;
  preview.alt = card.dataset.title;
  preview.hidden = false;
  placeholder.hidden = true;
  caption.textContent = card.dataset.title;
  caption.hidden = false;

  cards.forEach((item) => {
    const selected = item === card;
    item.classList.toggle("is-selected", selected);
    item.setAttribute("aria-pressed", String(selected));
  });
}

cards.forEach((card) => {
  card.addEventListener("mouseenter", () => showImage(card));
  card.addEventListener("focus", () => showImage(card));
  card.addEventListener("click", () => showImage(card));
});
