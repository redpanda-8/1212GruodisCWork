document.addEventListener("DOMContentLoaded", async () => {
    const loading = document.getElementById("loading");
    const carouselContent = document.getElementById("carousel-content");
    const quoteCarousel = document.getElementById("quote-carousel");
    const quoteCount = document.getElementById("quote-count");
    const favoritesList = document.getElementById("favorites-list");
    const favoritesUl = document.getElementById("favorites-ul");
    const viewFavoritesBtn = document.getElementById("view-favorites");
 
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
 
    try {
        const res = await fetch("https://dummyjson.com/quotes");
        const data = await res.json();
 
        loading.style.display = "none";
        quoteCarousel.style.display = "block";
 
        const quotes = data.quotes;
        const total = quotes.length;
 
        quotes.forEach((q, i) => {
            const div = document.createElement("div");
            div.classList.add("carousel-item");
            if (i === 0) div.classList.add("active");
 
            div.innerHTML = `
                <div class="text-center" style="padding:40px;">
                    <h4>${q.quote}</h4>
                    <p>– ${q.author}</p>
                    <button class="heart-icon" data-id="${q.id}" data-quote="${q.quote}" data-author="${q.author}">
                        <i class="bi bi-heart"></i>
                    </button>
                </div>
            `;
            carouselContent.appendChild(div);
        });
 
        quoteCount.textContent = `Citata 1 iš ${total}`;
 
        const heartIcons = document.querySelectorAll('.heart-icon');
        heartIcons.forEach(icon => {
            icon.addEventListener('click', function() {
                const quoteId = this.getAttribute('data-id');
                const quoteText = this.getAttribute('data-quote');
                const quoteAuthor = this.getAttribute('data-author');
                const heartIcon = this.querySelector('i');
                const quoteItem = this.closest('.carousel-item');
 
                const isFavorited = favorites.some(f => f.id === quoteId);
 
                if (heartIcon.classList.contains('bi-heart-fill')) {
                    heartIcon.classList.remove('bi-heart-fill');
                    heartIcon.classList.add('bi-heart');
                    favorites = favorites.filter(f => f.id !== quoteId);
                } else if (!isFavorited) {
                    heartIcon.classList.remove('bi-heart');
                    heartIcon.classList.add('bi-heart-fill');
                    favorites.push({ id: quoteId, quote: quoteText, author: quoteAuthor });
                }
 
                localStorage.setItem("favorites", JSON.stringify(favorites));
            });
        });
 
        $("#quote-carousel").on("slid.bs.carousel", function (e) {
            const index = $(e.relatedTarget).index() + 1;
            quoteCount.textContent = `Citata ${index} iš ${total}`;
        });
 
        viewFavoritesBtn.addEventListener('click', () => {
            favoritesList.style.display = favorites.length > 0 ? 'block' : 'none';
            favoritesUl.innerHTML = '';
 
            if (favorites.length > 0) {
                favorites.forEach(fav => {
                    const li = document.createElement("li");
                    li.classList.add("list-group-item");
                    li.innerHTML = `<strong>${fav.quote}</strong> – ${fav.author}`;
                    favoritesUl.appendChild(li);
                });
            } else {
                favoritesUl.classList.add('empty');
                favoritesUl.innerHTML = 'Kol kas neturite mėgstamų citatų.';
            }
        });
 
    } catch (error) {
        loading.textContent = "Nepavyko gauti citatų";
    }
 
});

/*
 <div id="favorites-list" style="display: none;">
            <h3 class="text-center mt-4">Mėgstamos</h3>
            <ul id="favorites-ul" class="list-group"></ul>
        </div>
*/
// _________________________________________________________________

