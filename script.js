let allMovies = document.querySelector('.movie-container');
let userInput = document.querySelector('input');
let searchBtn = document.querySelector('#searchBtn');

// DISPLAY FUNCTION
function displayMovies(movieList) {
  if (movieList.length === 0) {
    allMovies.innerHTML = "<h2>No Movie Found 😢</h2>";
    return;
  }

  allMovies.innerHTML = movieList.map(e => `
    <div class="movie">
      <img src="${e.image}" alt="movie">
      <h2>${e.name}</h2>
      <h3>${e.category}</h3>
      <p>${e.releaseDate}</p>
    </div>
  `).join("");
}

// INITIAL LOAD
displayMovies(movies);

// 🔍 BUTTON SEARCH
searchBtn.addEventListener('click', () => {
  let value = userInput.value.toLowerCase();

  let filtered = movies.filter(m =>
    m.name.toLowerCase().includes(value)
  );

  displayMovies(filtered);
});

// 🔥 LIVE SEARCH (typing)
let timeout;

userInput.addEventListener('input', () => {
  clearTimeout(timeout);

  timeout = setTimeout(() => {
    let value = userInput.value.toLowerCase();

    let filtered = movies.filter(m =>
      m.name.toLowerCase().includes(value)
    );

    displayMovies(filtered);
  }, 300);
});

// ⌨️ ENTER KEY
userInput.addEventListener('keypress', (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});

// 🎯 CATEGORY FILTER
let categoryBtns = document.querySelectorAll('.category-btns button');

categoryBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    let category = btn.textContent;

    if (category === "All") {
      displayMovies(movies);
    } else {
      let filtered = movies.filter(m => m.category === category);
      displayMovies(filtered);
    }
  });
});