// --- Déclarations ---
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const resultsContainer = document.getElementById("results-container");
const audioPlayer = document.getElementById("audio-player");

// --- Bouton de recherche ---
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if(query) {
    searchTracks(query);
  }
});

// --- Fonction pour chercher les pistes via l'API Deezer ---
async function searchTracks(query) {
  resultsContainer.innerHTML = "<p>Chargement...</p>";

  try {
    // Utilisation du proxy Deezer (pour éviter CORS)
    const res = await fetch(`https://api.allorigins.win/get?url=${encodeURIComponent(`https://api.deezer.com/search?q=${query}`)}`);
    const dataWrapped = await res.json();
    const data = JSON.parse(dataWrapped.contents);

    displayTracks(data.data);
  } catch(err) {
    console.error(err);
    resultsContainer.innerHTML = "<p>Erreur lors de la recherche.</p>";
  }
}

// --- Affichage des pistes ---
function displayTracks(tracks) {
  resultsContainer.innerHTML = "";
  if(tracks.length === 0) {
    resultsContainer.innerHTML = "<p>Aucun résultat trouvé.</p>";
    return;
  }

  tracks.forEach(track => {
    const card = document.createElement("div");
    card.classList.add("track-card");
    card.innerHTML = `
      <img src="${track.album.cover_medium}" alt="${track.title}">
      <div class="track-info">
        <div class="track-title">${track.title}</div>
        <div class="track-artist">${track.artist.name}</div>
        <button class="play-btn">▶️ Écouter</button>
      </div>
    `;

    // Bouton play
    const playBtn = card.querySelector(".play-btn");
    playBtn.addEventListener("click", () => {
      if(audioPlayer.src === track.preview && !audioPlayer.paused) {
        audioPlayer.pause();
        playBtn.textContent = "▶️ Écouter";
      } else {
        audioPlayer.src = track.preview;
        audioPlayer.play();
        updatePlayButtons(card);
      }
    });

    resultsContainer.appendChild(card);
  });
}

// --- Mettre à jour le texte des boutons play ---
function updatePlayButtons(activeCard) {
  const allButtons = document.querySelectorAll(".play-btn");
  allButtons.forEach(btn => {
    if(btn !== activeCard.querySelector(".play-btn")) btn.textContent = "▶️ Écouter";
    else btn.textContent = "⏸️ Pause";
  });
}