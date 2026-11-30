const totalPhotos = 100;
const categories = ["nature", "architecture", "portraits", "urban"];

const photos = [];
for (let i = 1; i <= totalPhotos; i++) {
  photos.push({
    src: "data/pic (" + i + ").jpg",
    title: "Photo " + i,
    category: categories[(i - 1) % categories.length],
  });
}

let filteredPhotos = photos.slice();
let currentIndex = 0;

const gallery = document.getElementById("gallery");
const photoCount = document.getElementById("photo-count");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");

function showGallery() {
  gallery.innerHTML = "";
  photoCount.textContent = filteredPhotos.length + " Photos";

  for (let i = 0; i < filteredPhotos.length; i++) {
    const photo = filteredPhotos[i];

    const card = document.createElement("div");
    card.className = "card";
    card.onclick = function () {
      openLightbox(i);
    };

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.title;
    img.loading = "lazy";

    const info = document.createElement("div");
    info.className = "card-info";
    info.innerHTML = "<span>" + photo.title + " (" + photo.category + ")</span>";

    card.appendChild(img);
    card.appendChild(info);
    gallery.appendChild(card);
  }
}

function filterPhotos(category, btn) {
  const buttons = document.querySelectorAll(".filter-btn");
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }
  btn.classList.add("active");

  if (category === "all") {
    filteredPhotos = photos.slice();
  } else {
    filteredPhotos = photos.filter(function (photo) {
      return photo.category === category;
    });
  }

  showGallery();
}

function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  lightbox.classList.add("open");
}

function closeLightbox() {
  lightbox.classList.remove("open");
}

function updateLightbox() {
  if (filteredPhotos.length === 0) return;
  const photo = filteredPhotos[currentIndex];
  lightboxImg.src = photo.src;
  lightboxImg.alt = photo.title;
  lightboxCaption.textContent =
    photo.title + " - " + (currentIndex + 1) + " / " + filteredPhotos.length;
}

function nextPhoto() {
  if (filteredPhotos.length === 0) return;
  currentIndex = (currentIndex + 1) % filteredPhotos.length;
  updateLightbox();
}

function prevPhoto() {
  if (filteredPhotos.length === 0) return;
  currentIndex = (currentIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
  updateLightbox();
}

lightbox.addEventListener("click", function (e) {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", function (e) {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") nextPhoto();
  if (e.key === "ArrowLeft") prevPhoto();
});

showGallery();
