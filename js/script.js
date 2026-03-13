const galleryGrid = document.querySelector("#galleryGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

let allPhotos = [];
let currentFilter = "all";

async function loadPhotos() {
  if (!galleryGrid) return;

  try {
    const response = await fetch("data/photos.json");
    const photos = await response.json();

    allPhotos = photos;
    renderGallery(allPhotos);
    setupFilters();
  } catch (error) {
    galleryGrid.innerHTML =
      "<p>Fehler beim Laden der Galerie. Bitte später erneut versuchen.</p>";
    console.error("Gallery loading error:", error);
  }
}

function renderGallery(photos) {
  if (!galleryGrid) return;

  if (photos.length === 0) {
    galleryGrid.innerHTML = "<p>Keine Bilder in dieser Kategorie gefunden.</p>";
    return;
  }

  galleryGrid.innerHTML = photos
    .map((photo) => {
      return `
        <article class="gallery-card">
          <div class="gallery-card-image">
            <img src="${photo.image}" alt="${photo.title}" />
          </div>
          <div class="gallery-card-content">
            <p class="gallery-category">${formatCategory(photo.category)}</p>
            <h3>${photo.title}</h3>
            <div class="gallery-card-bottom">
              <span class="price">${photo.price} €</span>
              <a href="contact.html" class="btn btn-small">Anfragen</a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function setupFilters() {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;
      currentFilter = selectedFilter;

      updateActiveButton(selectedFilter);

      if (selectedFilter === "all") {
        renderGallery(allPhotos);
        return;
      }

      const filteredPhotos = allPhotos.filter(
        (photo) => photo.category === selectedFilter
      );

      renderGallery(filteredPhotos);
    });
  });
}

function updateActiveButton(selectedFilter) {
  filterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === selectedFilter);
  });
}

function formatCategory(category) {
  switch (category) {
    case "nature":
      return "Natur";
    case "city":
      return "Stadt";
    case "sea":
      return "Meer";
    default:
      return category;
  }
}

loadPhotos();