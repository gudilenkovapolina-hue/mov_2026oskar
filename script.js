const searchInput = document.getElementById("searchInput");
const genreFilter = document.getElementById("genreFilter");
const cards = document.querySelectorAll(".card");

function filterMovies(){

const search = searchInput.value.toLowerCase();
const genre = genreFilter.value;

cards.forEach(card=>{
    
const name = card.dataset.name.toLowerCase();
const cardGenre = card.dataset.genre;

const matchSearch = name.includes(search);
const matchGenre = genre === "all" || cardGenre === genre;

card.style.display =
(matchSearch && matchGenre)
? "block"
: "none";

});
}

searchInput.addEventListener("input",filterMovies);
genreFilter.addEventListener("change",filterMovies);
