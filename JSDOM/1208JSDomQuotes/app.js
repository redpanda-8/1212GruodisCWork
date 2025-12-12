const carousel = document.getElementById("quotesCarousel");
const inner = document.querySelector(".carousel-inner");
const loading = document.getElementById("loading");
const errorMsg = document.getElementById("error");
const counter = document.getElementById("counter");
const favoriteBtn = document.getElementById("showFavorites");
const favoritesList = document.getElementById("favoritesList");
const API_URL = "https://dummyjson.com/quotes"; // API

// Visos citatos ir loved masyvas
let allQuotes = [];
let favorites = [];

// visas pakraunam
async function loadQuotes(){
    try{
        const response = await fetch(API_URL);
        const data = await response.json();

        if (!data || !data.quotes){
            throw new Error("Klaida" + response.status);
        }

        const quotes = data.quotes; // visos - old
        allQuotes = data.quotes; // visos 

        createSlides(allQuotes); // slideris

        loading.classList.add("d-none"); // hide kraunama..
        carousel.classList.remove("d-none"); // karusele show

        counter.textContent = `Rodoma 1 iš ${allQuotes.length}`;
        // atnaujint skaiciu kai next slide
        carousel.addEventListener("slid.bs.carousel", (event) => {
            const index = event.to +1;
            counter.textContent = `Rodoma ${index} iš ${quotes.length}`;
        });
        /*
        const bsCarousel = new bootstrap.Carousel(carousel, {
            interval: 5000 // auto-slinkimas kas 5 s
        }); */

    } catch(error){
        loading.classList.add("d-none");
        errorMsg.textContent = "Nepavyko atsiusti";
        console.error(error);
    }
}
// slide
function createSlides(quotes){
    inner.innerHTML = "";

    quotes.forEach((quoteObj, index)=>{
        const div = document.createElement("div");
        div.classList.add("carousel-item");
        // pirmas slide active
        if (index===0) div.classList.add("active");

        div.innerHTML = `
        <div class="d-flex flex-column justify-content-center align-items-center" style="height: 300px;">
            <p class="fs-4 text-center">"${quoteObj.quote}"</p>
            <p class="fw-bold mt-3">– ${quoteObj.author}</p>
            <button class="btn btn-outline-danger btn-sm favorite-btn mt-3" data-id="${quoteObj.id}"> ♡ </button>
        </div>
        `;
        inner.appendChild(div);
    });

    // prijungti eventListenr prie ♡
    attachFavoriteListeners();
    // atstatyt pagal favorites masyva
    updateHeartStyles();
}

// _________________________________________________________ 2 dalis  -  localStorage  ___________________________________
// is localStorage ikelimas
function loadFromStorage(){
    const stored = localStorage.getItem("favourites");
    if(stored){
        try {
            favorites = JSON.parse(stored);
        } catch (e){
            favorites = [];
        }
    }
}

function saveToStorage(){
    localStorage.setItem("favorites", JSON.stringify(favorites));
}
// jungiam click prie visu ♡
function attachFavoriteListeners(){
    const heartButtons = document.querySelectorAll(".favorite-btn");

    heartButtons.forEach((btn)=>{
        btn.addEventListener("click", () => {
        const id = Number(btn.dataset.id);
        toggleFavorite(id);
    });
});
}
function toggleFavorite(id){
    const index = favorites.findIndex((f)=>f.id === id);

    if(index === -1){
        //nerasta - pridet
        const q = allQuotes.find((q)=>q.id === id);
        if (!q) return;


    }
}




loadQuotes();



// _________________________________ nebaigta - dar patikrinti ar gerai _________________________________
/*
function toggleFavorite(id) {
  const index = favorites.findIndex((f) => f.id === id);

  if (index === -1) {
    // nerasta – pridedam
    const q = allQuotes.find((q) => q.id === id);
    if (!q) return;

    favorites.push({
      id: q.id,
      quote: q.quote,
      author: q.author
    });
  } else {
    // jei yra – pašalinam
    favorites.splice(index, 1);
  }

  saveFavoritesToStorage();
  updateHeartStyles();
}

// --- Širdelių stiliaus atnaujinimas pagal favorites masyvą ---
function updateHeartStyles() {
  const heartButtons = document.querySelectorAll(".favorite-btn");

  heartButtons.forEach((btn) => {
    const id = Number(btn.dataset.id);
    const isFav = favorites.some((f) => f.id === id);

    if (isFav) {
      // aktyvi būsena
      btn.classList.remove("btn-outline-danger");
      btn.classList.add("btn-danger");
      btn.textContent = "♥";
    } else {
      // neaktyvi būsena
      btn.classList.add("btn-outline-danger");
      btn.classList.remove("btn-danger");
      btn.textContent = "♡";
    }
  });
}

// --- Mėgstamų sąrašo atvaizdavimas ---
favoritesBtn.addEventListener("click", () => {
  if (favorites.length === 0) {
    favoritesList.innerHTML =
      '<p class="text-center text-muted">Kol kas neturite mėgstamų citatų.</p>';
    return;
  }

  let html = '<ul class="list-group">';
  favorites.forEach((f) => {
    html += `
      <li class="list-group-item">
        "${f.quote}"<br>
        <strong>– ${f.author}</strong>
      </li>
    `;
  });
  html += "</ul>";

  favoritesList.innerHTML = html;
});

// --- Startas: pirma įkeliame favorites iš localStorage, tada citatas ---
loadFavoritesFromStorage();
loadQuotes();

*/