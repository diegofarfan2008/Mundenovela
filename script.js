// Sample data for demonstration
const animeData = [
    {
        id: 1,
        title: "One Piece",
        image: "https://via.placeholder.com/300x450/ff6b6b/ffffff?text=One+Piece",
        type: "Anime",
        episodes: 1070,
        rating: 9.2,
        status: "En emisión"
    },
    {
        id: 2,
        title: "Naruto Shippuden",
        image: "https://via.placeholder.com/300x450/4ecdc4/ffffff?text=Naruto",
        type: "Anime",
        episodes: 500,
        rating: 8.9,
        status: "Finalizado"
    },
    {
        id: 3,
        title: "Attack on Titan",
        image: "https://via.placeholder.com/300x450/ffe66d/000000?text=AOT",
        type: "Anime",
        episodes: 87,
        rating: 9.5,
        status: "Finalizado"
    },
    {
        id: 4,
        title: "Demon Slayer",
        image: "https://via.placeholder.com/300x450/ff8787/ffffff?text=Demon+Slayer",
        type: "Anime",
        episodes: 44,
        rating: 9.1,
        status: "En emisión"
    },
    {
        id: 5,
        title: "My Hero Academia",
        image: "https://via.placeholder.com/300x450/7c4dff/ffffff?text=MHA",
        type: "Anime",
        episodes: 138,
        rating: 8.7,
        status: "En emisión"
    },
    {
        id: 6,
        title: "Jujutsu Kaisen",
        image: "https://via.placeholder.com/300x450/ff6b6b/ffffff?text=JJK",
        type: "Anime",
        episodes: 47,
        rating: 9.0,
        status: "En emisión"
    }
];

const mangaData = [
    {
        id: 7,
        title: "Berserk",
        image: "https://via.placeholder.com/300x450/2d3436/ffffff?text=Berserk",
        type: "Manga",
        chapters: 374,
        rating: 9.8,
        status: "En publicación"
    },
    {
        id: 8,
        title: "One Piece",
        image: "https://via.placeholder.com/300x450/ff6b6b/ffffff?text=One+Piece",
        type: "Manga",
        chapters: 1090,
        rating: 9.6,
        status: "En publicación"
    },
    {
        id: 9,
        title: "Attack on Titan",
        image: "https://via.placeholder.com/300x450/ffe66d/000000?text=AOT",
        type: "Manga",
        chapters: 139,
        rating: 9.4,
        status: "Finalizado"
    },
    {
        id: 10,
        title: "Death Note",
        image: "https://via.placeholder.com/300x450/000000/ffffff?text=Death+Note",
        type: "Manga",
        chapters: 108,
        rating: 9.7,
        status: "Finalizado"
    },
    {
        id: 11,
        title: "Tokyo Ghoul",
        image: "https://via.placeholder.com/300x450/c0392b/ffffff?text=Tokyo+Ghoul",
        type: "Manga",
        chapters: 143,
        rating: 8.8,
        status: "Finalizado"
    },
    {
        id: 12,
        title: "Chainsaw Man",
        image: "https://via.placeholder.com/300x450/f39c12/ffffff?text=CSM",
        type: "Manga",
        chapters: 150,
        rating: 9.2,
        status: "En publicación"
    }
];

const novelasData = [
    {
        id: 13,
        title: "Sword Art Online",
        image: "https://via.placeholder.com/300x450/3498db/ffffff?text=SAO",
        type: "Novela",
        chapters: 280,
        rating: 8.5,
        status: "En publicación"
    },
    {
        id: 14,
        title: "Re:Zero",
        image: "https://via.placeholder.com/300x450/9b59b6/ffffff?text=ReZero",
        type: "Novela",
        chapters: 350,
        rating: 9.0,
        status: "En publicación"
    },
    {
        id: 15,
        title: "Overlord",
        image: "https://via.placeholder.com/300x450/2c3e50/ffffff?text=Overlord",
        type: "Novela",
        chapters: 200,
        rating: 8.8,
        status: "En publicación"
    },
    {
        id: 16,
        title: "No Game No Life",
        image: "https://via.placeholder.com/300x450/e74c3c/ffffff?text=NGNL",
        type: "Novela",
        chapters: 180,
        rating: 8.9,
        status: "En publicación"
    },
    {
        id: 17,
        title: "Konosuba",
        image: "https://via.placeholder.com/300x450/1abc9c/ffffff?text=Konosuba",
        type: "Novela",
        chapters: 160,
        rating: 8.7,
        status: "Finalizado"
    },
    {
        id: 18,
        title: "That Time I Got Reincarnated as a Slime",
        image: "https://via.placeholder.com/300x450/3498db/ffffff?text=Slime",
        type: "Novela",
        chapters: 250,
        rating: 8.6,
        status: "En publicación"
    }
];

// Combine all data for latest updates
const allContent = [...animeData, ...mangaData, ...novelasData];

// DOM Elements
const latestContentEl = document.getElementById('latestContent');
const animeContentEl = document.getElementById('animeContent');
const mangaContentEl = document.getElementById('mangaContent');
const novelasContentEl = document.getElementById('novelasContent');
const themeToggle = document.getElementById('themeToggle');
const searchInput = document.getElementById('searchInput');

// Theme Toggle
let isLightTheme = false;

themeToggle.addEventListener('click', () => {
    isLightTheme = !isLightTheme;
    document.body.classList.toggle('light-theme', isLightTheme);
    themeToggle.innerHTML = isLightTheme ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    localStorage.setItem('theme', isLightTheme ? 'light' : 'dark');
});

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    isLightTheme = true;
    document.body.classList.add('light-theme');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

// Create content card HTML
function createContentCard(item) {
    const episodeLabel = item.type === 'Anime' ? 'Ep' : 'Cap';
    return `
        <div class="content-card ${item.type === 'Anime' ? 'update-item' : ''}" data-title="${item.title.toLowerCase()}" data-type="${item.type.toLowerCase()}">
            <div class="card-image">
                <img src="${item.image}" alt="${item.title}" loading="lazy">
                <div class="card-overlay">
                    <div class="play-button">
                        <i class="fas fa-play"></i>
                    </div>
                </div>
                <span class="card-type">${item.type}</span>
                ${item.type === 'Anime' ? `<span class="update-episode">${episodeLabel} ${item.episodes}</span>` : ''}
            </div>
            <div class="card-info">
                <h3 class="card-title">${item.title}</h3>
                <div class="card-meta">
                    <div class="rating">
                        <i class="fas fa-star"></i>
                        <span>${item.rating}</span>
                    </div>
                    <span class="episode-count">${episodeLabel}: ${item.episodes}</span>
                </div>
            </div>
        </div>
    `;
}

// Render content grids
function renderContent() {
    // Latest updates (show first 8 from all categories)
    if (latestContentEl) {
        latestContentEl.innerHTML = allContent.slice(0, 8).map(item => createContentCard(item)).join('');
    }
    
    // Anime section
    if (animeContentEl) {
        animeContentEl.innerHTML = animeData.map(item => createContentCard(item)).join('');
    }
    
    // Manga section
    if (mangaContentEl) {
        mangaContentEl.innerHTML = mangaData.map(item => createContentCard(item)).join('');
    }
    
    // Novelas section
    if (novelasContentEl) {
        novelasContentEl.innerHTML = novelasData.map(item => createContentCard(item)).join('');
    }
}

// Search functionality
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const cards = document.querySelectorAll('.content-card');
    
    cards.forEach(card => {
        const title = card.getAttribute('data-title');
        const type = card.getAttribute('data-type');
        
        if (title.includes(searchTerm) || type.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
});

// Add click event to cards
document.addEventListener('click', (e) => {
    const card = e.target.closest('.content-card');
    if (card) {
        const title = card.querySelector('.card-title').textContent;
        const type = card.getAttribute('data-type');
        
        // Redirect to appropriate page based on type
        let targetPage = '';
        switch(type) {
            case 'anime':
                targetPage = 'anime.html';
                break;
            case 'manga':
                targetPage = 'manga.html';
                break;
            case 'novela':
                targetPage = 'novelas.html';
                break;
        }
        
        // For demo purposes, show alert
        console.log(`Clicked: ${title} (${type}) - Would redirect to ${targetPage}`);
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', renderContent);

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe content cards after they're rendered
setTimeout(() => {
    document.querySelectorAll('.content-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        observer.observe(card);
    });
}, 100);
