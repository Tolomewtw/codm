// Initial Tournament Mock Data
let tournaments = [
    {
        id: 1,
        title: "CODM World Open: SnD",
        mode: "Search & Destroy",
        region: "Global",
        prize: 1500,
        registered: 12,
        maxSlots: 16
    },
    {
        id: 2,
        title: "Battle Royale Isolated Showdown",
        mode: "Battle Royale",
        region: "North America",
        prize: 800,
        registered: 24,
        maxSlots: 25
    },
    {
        id: 3,
        title: "Hardpoint Pro Invitation",
        mode: "Hardpoint",
        region: "Europe & MENA",
        prize: 2000,
        registered: 8,
        maxSlots: 8
    }
];

let activeFilter = 'all';

// Load stored tournaments from LocalStorage if available
document.addEventListener("DOMContentLoaded", () => {
    const saved = localStorage.getItem("codm_tournaments");
    if (saved) {
        tournaments = JSON.parse(saved);
    }
    renderTournaments();
});

function saveTournaments() {
    localStorage.setItem("codm_tournaments", JSON.stringify(tournaments));
}

// Render Tournament Cards
function renderTournaments() {
    const grid = document.getElementById("tournamentGrid");
    grid.innerHTML = "";

    const filtered = activeFilter === 'all' 
        ? tournaments 
        : tournaments.filter(t => t.mode.toLowerCase() === activeFilter.toLowerCase());

    if (filtered.length === 0) {
        grid.innerHTML = `<p style="color: var(--text-muted);">No tournaments found for this category.</p>`;
        return;
    }

    filtered.forEach(t => {
        const isFull = t.registered >= t.maxSlots;
        const card = document.createElement("div");
        card.className = "tourney-card";
        card.innerHTML = `
            <div>
                <div class="card-top">
                    <span class="tourney-tag">${t.mode}</span>
                    <span style="font-size: 0.8rem; color: var(--text-muted);">${t.region}</span>
                </div>
                <h3>${t.title}</h3>
                <ul class="tourney-meta">
                    <li>Prize Pool: <span>$${t.prize.toLocaleString()}</span></li>
                    <li>Registered: <span>${t.registered} / ${t.maxSlots} Slots</span></li>
                </ul>
            </div>
            <button 
                class="btn-primary" 
                style="width: 100%;" 
                onclick="openRegModal(${t.id})"
                ${isFull ? 'disabled style="opacity: 0.5; cursor: not-allowed;"' : ''}>
                ${isFull ? 'Tournament Full' : 'Register Now'}
            </button>
        `;
        grid.appendChild(card);
    });
}

// Filter Function
function filterTournaments(category) {
    activeFilter = category;
    document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
    event.target.classList.add("active");
    renderTournaments();
}

// Open Registration Modal
function openRegModal(tournamentId) {
    const tourney = tournaments.find(t => t.id === tournamentId);
    if (!tourney) return;

    document.getElementById("regTourneyId").value = tourney.id;
    document.getElementById("modalTourneyTitle").innerText = `Register: ${tourney.title}`;
    document.getElementById("regModal").classList.add("active");
}

// Handle Player Registration
function handleRegistration(e) {
    e.preventDefault();
    const id = parseInt(document.getElementById("regTourneyId").value);
    const ign = document.getElementById("regIgn").value;
    const uid = document.getElementById("regUid").value;

    const tourney = tournaments.find(t => t.id === id);
    if (tourney && tourney.registered < tourney.maxSlots) {
        tourney.registered += 1;
        saveTournaments();
        renderTournaments();
        closeModal("regModal");

        alert(`Registration Confirmed!\n\nPlayer: ${ign}\nUID: ${uid}\nTournament: ${tourney.title}\n\nPlease check your Discord for lobby credentials.`);
        document.getElementById("regForm").reset();
    }
}

// Open Host Tournament Modal
function openCreateModal() {
    document.getElementById("createModal").classList.add("active");
}

// Handle Tournament Creation
function handleCreateTournament(e) {
    e.preventDefault();
    const title = document.getElementById("createTitle").value;
    const mode = document.getElementById("createMode").value;
    const prize = parseInt(document.getElementById("createPrize").value);
    const maxSlots = parseInt(document.getElementById("createMaxSlots").value);

    const newTourney = {
        id: Date.now(),
        title,
        mode,
        region: "Global",
        prize,
        registered: 0,
        maxSlots
    };

    tournaments.unshift(newTourney);
    saveTournaments();
    renderTournaments();
    closeModal("createModal");
    document.getElementById("createForm").reset();
}

// Close Modal
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove("active");
}
