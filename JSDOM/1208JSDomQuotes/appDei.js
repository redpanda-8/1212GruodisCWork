document.addEventListener('DOMContentLoaded', async () => {
    const loadingElement = document.getElementById('loading');
    const carouselContent = document.getElementById('carousel-content');
    const quoteCountElement = document.getElementById('quote-count');
    const quoteCarousel = document.getElementById('quote-carousel');
 
    try {
        const response = await fetch('https://dummyjson.com/quotes');
        const data = await response.json();
 
        if (!data || !data.quotes) {
            throw new Error("No quotes received.");
        }
 
        const quotes = data.quotes;
        const total = quotes.length;
 
   
        loadingElement.style.display = 'none';
        quoteCarousel.style.display = 'block';
 
     
        quotes.forEach((q, index) => {
            const item = document.createElement('div');
            item.classList.add('carousel-item');
            if (index === 0) item.classList.add('active');
 
            item.innerHTML = `
                <div class="d-flex justify-content-center align-items-center" style="height: 280px;">
                    <div class="text-center">
                        <p class="h4">${q.quote}</p>
                        <p class="text-muted">— ${q.author}</p>
                    </div>
                </div>
            `;
 
            carouselContent.appendChild(item);
        });
 
        quoteCountElement.textContent = `Citata 1 iš ${total}`;

        const carousel = new bootstrap.Carousel('#quote-carousel', {
            interval: 5000,  
            ride: false
        });
 
        const carouselElement = document.querySelector('#quote-carousel');
 
        carouselElement.addEventListener('slid.bs.carousel', (event) => {
            const index = event.to + 1;
            quoteCountElement.textContent = `Citata ${index} iš ${total}`;
        });
 
    } catch (err) {
        loadingElement.innerHTML = `<p style="color:red;">Klaida: nepavyko įkelti citatų.</p>`;
    }
});