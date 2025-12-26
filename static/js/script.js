const shows = [
    {name: "Fallout", genre: "Post-apocalyptic", rating: 8.5, thumbnail: "fallout.jpg"},
    {name: "The Haunting of Hill House", genre: "Horror", rating: 8.6, thumbnail: "haunting of hill house.jpg"},
    {name: "The Office", genre: "Comedy", rating: 9.0, thumbnail: "the office.jpg"},
    {name: "Bocchi the Rock", genre: "Music, Slice of Life", rating: 8.2, thumbnail: "bocchi the rock.jpg"},
    {name: "Frieren: Beyond Journey's End", genre: "Fantasy, Adventure", rating: 8.7, thumbnail: "frieren beyond journeys end.jpg"}
];

window.onload = function () {
    const show_list = document.getElementById('show_list');
    const searchInput = document.getElementById('search_input');

    function renderShows(list) {
        show_list.innerHTML = ""; 

        list.forEach(show => {
            const card = document.createElement('div');
            card.className = 'show_card hoverable';


            //INNER HTML IMAGE PAIN POINT (had to add /static/img/ to the path for images to load properly)
            card.innerHTML = `
                <img src="/static/img/${show.thumbnail}" alt="${show.name} poster" class="show_img">
                <h2 class="show_header">${show.name}</h2>
                <p><strong>Genre:</strong> ${show.genre}</p>
                <p><strong>Rating:</strong> ${show.rating}</p>
            `;

            show_list.appendChild(card);
        });
    }

    renderShows(shows);

    searchInput.addEventListener("input", () => {
        const text = searchInput.value.toLowerCase();
        
        const filtered = shows.filter(show =>
            show.name.toLowerCase().includes(text)
        );

        renderShows(filtered);
    });
};
