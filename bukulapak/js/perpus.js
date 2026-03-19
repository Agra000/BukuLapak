// Library data
const libraryData = [
    {
        name: "Central Public Library",
        address: "Jl. Merdeka No. 12, Jakarta Pusat",
        distance: "1.2 km",
        books: "12,345",
        image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    {
        name: "South Jakarta Library",
        address: "Jl. Prapanca Raya No. 9, Jakarta Selatan",
        distance: "2.5 km",
        books: "8,732",
        image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    {
        name: "West Jakarta Community Library",
        address: "Jl. Kembangan Raya No. 45, Jakarta Barat",
        distance: "3.1 km",
        books: "5,621",
        image: "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    {
        name: "East Jakarta Knowledge Center",
        address: "Jl. Pemuda No. 23, Jakarta Timur",
        distance: "4.3 km",
        books: "9,876",
        image: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    {
        name: "North Jakarta Reading Hub",
        address: "Jl. Pluit Raya No. 78, Jakarta Utara",
        distance: "5.7 km",
        books: "7,543",
        image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    }
];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    displayLibraries(libraryData);
    
    // Search functionality
    const searchInput = document.getElementById('librarySearch');
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const filteredLibraries = libraryData.filter(library => {
            return library.name.toLowerCase().includes(searchTerm) || 
                    library.address.toLowerCase().includes(searchTerm);
        });
        displayLibraries(filteredLibraries);
    });
});

// Display Libraries Function
function displayLibraries(libraries) {
    const libraryContainer = document.getElementById('libraryContainer');
    libraryContainer.innerHTML = '';

    if (libraries.length === 0) {
        libraryContainer.innerHTML = '<p class="no-results">No libraries found matching your search.</p>';
        return;
    }

    libraries.forEach(library => {
        const libraryCard = document.createElement('div');
        libraryCard.className = 'library-card';
        libraryCard.innerHTML = `
            <div class="library-image">
                <img src="${library.image}" alt="${library.name}">
            </div>
            <div class="library-info">
                <div>
                    <h3 class="library-name">${library.name}</h3>
                    <p class="library-address">${library.address}</p>
                </div>
                <div class="library-meta">
                    <span class="library-distance">
                        <span class="material-symbols-outlined">location_on</span>
                        ${library.distance} away
                    </span>
                    <span class="library-books">${library.books} books</span>
                </div>
            </div>
        `;

        libraryCard.addEventListener("click", function(){ window.location.href='listBookPerpus.html' } );

        libraryContainer.appendChild(libraryCard);
    });
}