const API = "https://cors-anywhere.herokuapp.com/https://www.freetogame.com/api/games";

async function fetchGames() {
  const grid = document.getElementById("gamesGrid");

  grid.innerHTML = "<p>Loading...</p>";

  try {
    const res = await fetch(API);
    const data = await res.json();

    grid.innerHTML = "";

    data.slice(0, 20).forEach(game => {
      grid.innerHTML += `
        <div style="border:1px solid #ccc; padding:10px; margin:10px;">
          <h3>${game.title}</h3>
          <p>${game.genre}</p>
          <img src="${game.thumbnail}" width="200"/>
        </div>
      `;
    });

  } catch (err) {
    grid.innerHTML = "<p>Error loading data</p>";
  }
}

fetchGames();