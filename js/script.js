const galleryGrid = document.querySelector("#galleryGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const photoDetail = document.querySelector("#photoDetail");

let allPhotos = [];

async function getPhotos() {
  const response = await fetch("data/photos.json");
  const photos = await response.json();
  return photos;
}

/* ---------------- GALLERY ---------------- */
async function loadGalleryPage() {
  if (!galleryGrid) return;

  try {
    allPhotos = await getPhotos();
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
          <a href="photo.html?id=${photo.id}" class="gallery-card-link">
            <div class="gallery-card-image">
              <img src="${photo.image}" alt="${photo.title}" />
            </div>
            <div class="gallery-card-content">
              <p class="gallery-category">${formatCategory(photo.category)}</p>
              <h3>${photo.title}</h3>
              <div class="gallery-card-bottom">
                <span class="price">${photo.price} €</span>
                <span class="btn btn-small">Details</span>
              </div>
            </div>
          </a>
        </article>
      `;
    })
    .join("");
}

function setupFilters() {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;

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

/* ---------------- PHOTO DETAIL ---------------- */
async function loadPhotoDetailPage() {
  if (!photoDetail) return;

  try {
    const photos = await getPhotos();
    const params = new URLSearchParams(window.location.search);
    const photoId = Number(params.get("id"));

    const selectedPhoto = photos.find((photo) => photo.id === photoId);

    if (!selectedPhoto) {
      photoDetail.innerHTML = `
        <div class="photo-not-found">
          <h2>Foto nicht gefunden</h2>
          <p>Das angeforderte Bild existiert nicht oder konnte nicht geladen werden.</p>
          <a href="gallery.html" class="btn btn-primary">Zur Galerie zurück</a>
        </div>
      `;
      return;
    }

    renderPhotoDetail(selectedPhoto);
  } catch (error) {
    photoDetail.innerHTML =
      "<p>Fehler beim Laden der Fotodetails. Bitte später erneut versuchen.</p>";
    console.error("Photo detail loading error:", error);
  }
}

function renderPhotoDetail(photo) {
  photoDetail.innerHTML = `
    <article class="photo-detail-card">
      <div class="photo-detail-image">
        <img src="${photo.image}" alt="${photo.title}" />
      </div>

      <div class="photo-detail-content">
        <p class="gallery-category">${formatCategory(photo.category)}</p>
        <h2>${photo.title}</h2>
        <p class="photo-detail-description">${photo.description}</p>

        <div class="photo-detail-meta">
          <div class="photo-meta-box">
            <span class="photo-meta-label">Preis</span>
            <strong>${photo.price} €</strong>
          </div>

          <div class="photo-meta-box">
            <span class="photo-meta-label">Format</span>
            <strong>Fine Art Print</strong>
          </div>
        </div>

        <div class="photo-detail-actions">
          <a href="contact.html" class="btn btn-primary">Print anfragen</a>
          <a href="gallery.html" class="btn btn-secondary">Zurück zur Galerie</a>
        </div>
      </div>
    </article>
  `;
}

/* ---------------- HELPERS ---------------- */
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

/* ---------------- INIT ---------------- */
loadGalleryPage();
loadPhotoDetailPage();