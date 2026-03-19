// paginasi
const mangaData = [
    { 
        title: "Jujutsu Kaisen, vol 1", 
        author: "Gege Akutami", 
        year: "2018",
        genre: ["Action", "Fantasy", "Horror"],
        cover: "logo/Jujutsu_kaisen.jpg"
    },
    { 
        title: "One Piece, vol 1", 
        author: "Eiichiro Oda", 
        year: "1997",
        genre: ["Action", "Adventure", "Fantasy"],
        cover: "data:image/jpeg;base64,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"
    },
    { 
        title: "Attack on Titan, vol 1", 
        author: "Hajime Isayama", 
        year: "2009",
        genre: ["Action", "Horror", "Mystery"],
        cover: "logo/Attack_on_Titan.jpg"
    },
    { 
        title: "Demon Slayer, vol 1", 
        author: "Koyoharu Gotouge", 
        year: "2016",
        genre: ["Action", "Fantasy", "Horror"],
        cover: "logo/Demon_Slayer.jpg"
    },
    { 
        title: "My Hero Academia, vol 1", 
        author: "Kohei Horikoshi", 
        year: "2014",
        genre: ["Action", "Comedy", "Sci-Fi"],
        cover: "logo/My_Hero_Academia.jpg"
    },
    { 
        title: "Chainsaw Man, vol 1", 
        author: "Tatsuki Fujimoto", 
        year: "2018",
        genre: ["Action", "Horror", "Comedy"],
        cover: "logo/Chainsaw_Man.jpg"
    },
    { 
        title: "Spy x Family, vol 1", 
        author: "Tatsuya Endo", 
        year: "2019",
        genre: ["Action", "Comedy", "Romance"],
        cover: "logo/Spy_x_Family.jpg"
    },
    { 
        title: "Tokyo Revengers, vol 1", 
        author: "Ken Wakui", 
        year: "2017",
        genre: ["Action", "Drama", "Sci-Fi"],
        cover: "logo/Tokyo_Revengers.jpg"
    },
    { 
        title: "Death Note, vol 1", 
        author: "Tsugumi Ohba", 
        year: "2003",
        genre: ["Mystery", "Horror", "Thriller"],
        cover: "logo/Death_Note.jpg"
    },
    { 
        title: "Naruto, vol 1", 
        author: "Masashi Kishimoto", 
        year: "1999",
        genre: ["Action", "Adventure", "Fantasy"],
        cover: "logo/Naruto.jpg"
    },
    { 
        title: "Bleach, vol 1", 
        author: "Tite Kubo", 
        year: "2001",
        genre: ["Action", "Adventure", "Fantasy"],
        cover: "logo/Bleach.jpg"
    },
    { 
        title: "Dragon Ball, vol 1", 
        author: "Akira Toriyama", 
        year: "1984",
        genre: ["Action", "Adventure", "Comedy"],
        cover: "logo/Dragon_Ball.jpg"
    },
    { 
        title: "Hunter x Hunter, vol 1", 
        author: "Yoshihiro Togashi", 
        year: "1998",
        genre: ["Action", "Adventure", "Fantasy"],
        cover: "logo/Hunter_x_Hunter.jpg"
    }
];

// Pagination Variables
const itemsPerPage = 8;
let currentPage = 1;
let filteredData = [...mangaData];

// DOM Elements
const genreFilter = document.getElementById('genreFilter');
const yearFilter = document.getElementById('yearFilter');
const resetFilters = document.getElementById('resetFilters');
const searchInput = document.getElementById('searchInput');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    displayManga(currentPage);
    
    // Event listeners for filters
    genreFilter.addEventListener('change', applyFilters);
    yearFilter.addEventListener('change', applyFilters);
    resetFilters.addEventListener('click', resetAllFilters);
    
    // Search functionality
    searchInput.addEventListener('input', function() {
        applyFilters();
    });
});

// Apply all filters
function applyFilters() {
    const selectedGenre = genreFilter.value;
    const selectedYear = yearFilter.value;
    const searchTerm = searchInput.value.toLowerCase();
    
    filteredData = mangaData.filter(manga => {
        // Genre filter
        const genreMatch = !selectedGenre || manga.genre.includes(selectedGenre);
        
        // Year filter
        const yearMatch = !selectedYear || manga.year === selectedYear;
        
        // Search filter
        const searchMatch = !searchTerm || 
            manga.title.toLowerCase().includes(searchTerm) || 
            manga.author.toLowerCase().includes(searchTerm);
        
        return genreMatch && yearMatch && searchMatch;
    });
    
    currentPage = 1;
    displayManga(currentPage);
}

// Reset all filters
function resetAllFilters() {
    genreFilter.value = '';
    yearFilter.value = '';
    searchInput.value = '';
    filteredData = [...mangaData];
    currentPage = 1;
    displayManga(currentPage);
}

// Display Manga Function
function displayManga(page) {
    const mangaContainer = document.getElementById('mangaContainer');
    mangaContainer.innerHTML = '';

    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedItems = filteredData.slice(startIndex, endIndex);

    if (paginatedItems.length === 0) {
        const noResults = document.createElement('div');
        noResults.className = 'no-results';
        noResults.textContent = 'No books found matching your criteria.';
        mangaContainer.appendChild(noResults);
    } else {
        paginatedItems.forEach(manga => {
            const mangaCard = document.createElement('div');
            mangaCard.className = 'manga-card';
            mangaCard.innerHTML = `
                <div class="manga-cover" style="background-image: url('${manga.cover}')"></div>
                <div class="manga-info">
                    <h3 class="manga-title">${manga.title}</h3>
                    <div class="manga-meta">
                        <p>by ${manga.author}</p>
                        <p>published ${manga.year}</p>
                        <div class="genre-tags">
                            ${manga.genre.map(g => `<span class="manga-genre">${g}</span>`).join('')}
                        </div>
                    </div>
                    <a href="borrow.html" class="borrow-btn">Borrow now</a>
                </div>
            `;
            mangaContainer.appendChild(mangaCard);
        });
    }

    // Update pagination
    updatePagination();
}

// Update Pagination Function
function updatePagination() {
    const pagination = document.getElementById('pagination');
    pagination.innerHTML = '';

    const pageCount = Math.ceil(filteredData.length / itemsPerPage);

    // Previous button
    if (currentPage > 1) {
        const prevLink = document.createElement('a');
        prevLink.href = '#';
        prevLink.innerHTML = '&laquo;';
        prevLink.addEventListener('click', (e) => {
            e.preventDefault();
            currentPage--;
            displayManga(currentPage);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        pagination.appendChild(prevLink);
    }

    // Page numbers
    for (let i = 1; i <= pageCount; i++) {
        const pageLink = document.createElement('a');
        pageLink.href = '#';
        pageLink.textContent = i;
        if (i === currentPage) {
            pageLink.className = 'active';
        }
        pageLink.addEventListener('click', (e) => {
            e.preventDefault();
            currentPage = i;
            displayManga(currentPage);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        pagination.appendChild(pageLink);
    }

    // Next button
    if (currentPage < pageCount) {
        const nextLink = document.createElement('a');
        nextLink.href = '#';
        nextLink.innerHTML = '&raquo;';
        nextLink.addEventListener('click', (e) => {
            e.preventDefault();
            currentPage++;
            displayManga(currentPage);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        pagination.appendChild(nextLink);
    }
}