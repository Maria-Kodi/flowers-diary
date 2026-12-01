const folder = "images/";

const flowers = [
  { file: "landscape.jpg",   name: "Landscape",       note: "Taken with my phone.", wiki: "",      fav: false },
  { file: "tulips.jpg",      name: "Tulips",          note: "Taken with my phone.", wiki: "Tulip", fav: false },
  { file: "view.jpg",        name: "View",            note: "Taken with my phone.", wiki: "",      fav: false },
  { file: "beauty.jpg",      name: "Beauty",          note: "Taken with my phone.", wiki: "",      fav: false },
  { file: "tulipsbloom.jpg", name: "Tulips in bloom", note: "Taken with my phone.", wiki: "Tulip", fav: false },
  { file: "gallery.jpg",     name: "Gallery",         note: "Taken with my phone.", wiki: "",      fav: false },
  { file: "tulips1.jpg",     name: "Tulips I",        note: "Taken with my phone.", wiki: "Tulip", fav: false },
  { file: "tulips2.jpg",     name: "Tulips II",       note: "Taken with my phone.", wiki: "Tulip", fav: false },
  { file: "tulips3.jpg",     name: "Tulips III",      note: "Taken with my phone.", wiki: "Tulip", fav: false }
];

// find the elements on the page
const gallery = document.getElementById("gallery");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalNote = document.getElementById("modal-note");
const modalFact = document.getElementById("modal-fact");

let currentFilter = "all";

// show the gallery, a loop creates one card for each photo
function showGallery() {
  gallery.innerHTML = "";

  for (const flower of flowers) {
    // skip non-favorites when the "Favorites" filter is on
    if (currentFilter === "fav" && !flower.fav) continue;

    const card = document.createElement("figure");
    card.className = "card";

    const img = document.createElement("img");
    img.src = folder + flower.file;
    img.alt = flower.name;
    img.addEventListener("click", () => openModal(flower));

    const caption = document.createElement("figcaption");
    caption.textContent = flower.name;

    const heart = document.createElement("button");
    heart.className = flower.fav ? "heart liked" : "heart";
    heart.textContent = "♥";
    heart.setAttribute("aria-label", "Add to favorites");
    heart.addEventListener("click", () => {
      flower.fav = !flower.fav;
      showGallery();
    });

    caption.appendChild(heart);
    card.appendChild(img);
    card.appendChild(caption);
    gallery.appendChild(card);
  }

  // message when there are no favorites yet
  if (gallery.innerHTML === "") {
    gallery.innerHTML = "<p class='empty'>No favorites yet. Tap a heart on any photo.</p>";
  }
}

// open the pop-up and load a short fact from Wikipedia (fetch)
async function openModal(flower) {
  modalImg.src = folder + flower.file;
  modalImg.alt = flower.name;
  modalTitle.textContent = flower.name;
  modalNote.textContent = flower.note;
  modalFact.textContent = "";
  modal.showModal();

  if (flower.wiki === "") return;

  modalFact.textContent = "Loading a fact...";
  try {
    const response = await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + flower.wiki);
    const data = await response.json();
    modalFact.textContent = data.extract.split(". ")[0] + ".";
  } catch (error) {
    modalFact.textContent = "";
  }
}

// close the pop-up: with the button or by clicking outside it
document.getElementById("close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

// filter buttons
const buttons = document.querySelectorAll(".filters button");
for (const button of buttons) {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    for (const b of buttons) b.classList.remove("active");
    button.classList.add("active");
    showGallery();
  });
}

showGallery();