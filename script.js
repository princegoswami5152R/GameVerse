const API_URL = "https://api.balldontlie.io/v1/players";
const API_KEY = "9dafeaf4-9669-4ca0-828e-ec4588de91d8";

const searchInput = document.getElementById("searchInput");
const positionFilter = document.getElementById("positionFilter");
const sortSelect = document.getElementById("sortSelect");
const playersContainer = document.getElementById("playersContainer");
const statusMessage = document.getElementById("statusMessage");

let allPlayers = [];

async function fetchPlayers() {
  statusMessage.textContent = "Loading players...";

  try {
    const response = await fetch(API_URL, {
      headers: {
        Authorization: API_KEY
      }
    });

    if (!response.ok) {
      throw new Error("Failed to fetch player data.");
    }

    const result = await response.json();

    // Save the API data so we can search, filter, and sort it later.
    allPlayers = result.data || [];
    updatePlayersList();
  } catch (error) {
    statusMessage.textContent = "Could not load players. Please try again.";
    playersContainer.innerHTML = "";
    console.error(error);
  }
}

function filterPlayers(players) {
  const searchValue = searchInput.value.trim().toLowerCase();
  const selectedPosition = positionFilter.value;

  return players.filter((player) => {
    const fullName = `${player.first_name} ${player.last_name}`.toLowerCase();
    const matchesSearch = fullName.includes(searchValue);

    // Some players may have values like G-F or F-C, so includes works well here.
    const matchesPosition =
      selectedPosition === "all" || player.position.includes(selectedPosition);

    return matchesSearch && matchesPosition;
  });
}

function sortPlayers(players) {
  const sortedPlayers = [...players];

  sortedPlayers.sort((firstPlayer, secondPlayer) => {
    const firstName = `${firstPlayer.first_name} ${firstPlayer.last_name}`;
    const secondName = `${secondPlayer.first_name} ${secondPlayer.last_name}`;

    if (sortSelect.value === "za") {
      return secondName.localeCompare(firstName);
    }

    return firstName.localeCompare(secondName);
  });

  return sortedPlayers;
}

function renderPlayers(players) {
  playersContainer.innerHTML = "";

  if (players.length === 0) {
    statusMessage.textContent = "No players matched your search.";
    return;
  }

  statusMessage.textContent = `Showing ${players.length} players`;

  players.forEach((player) => {
    const card = document.createElement("article");
    card.className = "player-card";

    const teamName = player.team?.full_name || "Unknown Team";
    const position = player.position || "N/A";
    const conference = player.team?.conference || "N/A";

    card.innerHTML = `
      <h2 class="player-name">${player.first_name} ${player.last_name}</h2>
      <p class="player-info"><strong>Team:</strong> ${teamName}</p>
      <p class="player-info"><strong>Position:</strong> ${position}</p>
      <p class="player-info"><strong>Conference:</strong> ${conference}</p>
    `;

    playersContainer.appendChild(card);
  });
}

function updatePlayersList() {
  const filteredPlayers = filterPlayers(allPlayers);
  const sortedPlayers = sortPlayers(filteredPlayers);
  renderPlayers(sortedPlayers);
}

searchInput.addEventListener("input", updatePlayersList);
positionFilter.addEventListener("change", updatePlayersList);
sortSelect.addEventListener("change", updatePlayersList);

// Load the player data when the page opens.
fetchPlayers();
