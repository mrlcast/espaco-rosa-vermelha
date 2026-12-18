const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
  mainNav.classList.toggle("is-open", !isOpen);
});

mainNav.addEventListener("click", event => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
    mainNav.classList.remove("is-open");
  }
});

const today = new Date();
const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 10);
const arrival = document.querySelector("#arrival");
const departure = document.querySelector("#departure");
const form = document.querySelector("#booking-form");
const formError = document.querySelector("#form-error");

arrival.min = localDate;
departure.min = localDate;

arrival.addEventListener("change", () => {
  departure.min = arrival.value || localDate;
  if (departure.value && departure.value <= arrival.value) {
    departure.value = "";
  }
  formError.hidden = true;
});

departure.addEventListener("change", () => {
  formError.hidden = true;
});

form.addEventListener("submit", event => {
  event.preventDefault();
  if (!arrival.value || !departure.value || departure.value <= arrival.value) {
    formError.hidden = false;
    return;
  }

  const guests = document.querySelector("#guests").value;
  const message = `Olá! Gostaria de consultar disponibilidade no Espaço Rosa Vermelha. Chegada: ${arrival.value}; saída: ${departure.value}; hóspedes: ${guests}.`;
  window.open(`https://wa.me/5545999266790?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

const photoTrack = document.querySelector("#photo-track");
const photoCards = [...photoTrack.querySelectorAll(".gallery-card")];
const photoStatus = document.querySelector("#gallery-status");
const previousPhotos = document.querySelector("#previous-photos");
const nextPhotos = document.querySelector("#next-photos");
let photoIndex = 0;

function updatePhotoCarousel() {
  const cardsPerView = window.matchMedia("(max-width: 680px)").matches
    ? 1
    : window.matchMedia("(max-width: 900px)").matches ? 2 : 3;
  const lastIndex = Math.max(0, photoCards.length - cardsPerView);
  photoIndex = Math.min(photoIndex, lastIndex);
  const gap = parseFloat(getComputedStyle(photoTrack).columnGap) || 0;
  const cardWidth = photoCards[0].getBoundingClientRect().width;

  photoTrack.style.transform = `translateX(-${photoIndex * (cardWidth + gap)}px)`;
  photoStatus.textContent = `${String(photoIndex + 1).padStart(2, "0")}–${String(Math.min(photoIndex + cardsPerView, photoCards.length)).padStart(2, "0")} de ${String(photoCards.length).padStart(2, "0")} fotos`;
  previousPhotos.disabled = photoIndex === 0;
  nextPhotos.disabled = photoIndex >= lastIndex;
}

previousPhotos.addEventListener("click", () => {
  photoIndex = Math.max(0, photoIndex - 1);
  updatePhotoCarousel();
});
nextPhotos.addEventListener("click", () => {
  photoIndex += 1;
  updatePhotoCarousel();
});
window.addEventListener("resize", updatePhotoCarousel);
updatePhotoCarousel();
