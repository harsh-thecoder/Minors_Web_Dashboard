// Thunder FC Players
const thunderPlayers = [
    {
        number: 1,
        name: "John Martinez",
        position: "Goalkeeper",
        stats: {
            appearances: 25,
            cleanSheets: 12,
            saves: 89,
            goalsConceeded: 18
        }
    },
    {
        number: 4,
        name: "Marcus Silva",
        position: "Defender",
        stats: {
            appearances: 28,
            goals: 3,
            assists: 2,
            tackles: 67
        }
    },
    {
        number: 7,
        name: "Alex Johnson",
        position: "Midfielder",
        stats: {
            appearances: 30,
            goals: 8,
            assists: 12,
            passAccuracy: "87%"
        }
    },
    {
        number: 10,
        name: "David Rodriguez",
        position: "Forward",
        stats: {
            appearances: 29,
            goals: 22,
            assists: 7,
            shotsOnTarget: 58
        }
    }
];

// Phoenix United Players
const phoenixPlayers = [
    {
        number: 9,
        name: "Ryan Thompson",
        position: "Forward",
        stats: {
            appearances: 28,
            goals: 19,
            assists: 8,
            shotsOnTarget: 52
        }
    },
    {
        number: 3,
        name: "Lucas Chen",
        position: "Defender",
        stats: {
            appearances: 30,
            goals: 1,
            assists: 3,
            tackles: 78
        }
    },
    {
        number: 11,
        name: "Miguel Santos",
        position: "Midfielder",
        stats: {
            appearances: 27,
            goals: 10,
            assists: 14,
            passAccuracy: "89%"
        }
    },
    {
        number: 1,
        name: "Emma Davis",
        position: "Goalkeeper",
        stats: {
            appearances: 30,
            cleanSheets: 15,
            saves: 102,
            goalsConceeded: 15
        }
    }
];

// Thunder FC Fixtures
const thunderFixtures = [
    {
        date: "2024-12-01",
        homeTeam: "Thunder FC",
        awayTeam: "Lightning United",
        venue: "Thunder Stadium",
        time: "15:00"
    },
    {
        date: "2024-12-08",
        homeTeam: "Storm City",
        awayTeam: "Thunder FC",
        venue: "Storm Arena",
        time: "18:30"
    },
    {
        date: "2024-12-15",
        homeTeam: "Thunder FC",
        awayTeam: "Hurricane FC",
        venue: "Thunder Stadium",
        time: "20:00"
    }
];

// Phoenix United Fixtures
const phoenixFixtures = [
    {
        date: "2024-12-02",
        homeTeam: "Phoenix United",
        awayTeam: "Blaze FC",
        venue: "Phoenix Arena",
        time: "16:00"
    },
    {
        date: "2024-12-09",
        homeTeam: "Inferno City",
        awayTeam: "Phoenix United",
        venue: "Fire Stadium",
        time: "19:00"
    },
    {
        date: "2024-12-16",
        homeTeam: "Phoenix United",
        awayTeam: "Ember Athletic",
        venue: "Phoenix Arena",
        time: "17:30"
    }
];

// Switch between teams
function switchTeam(team) {
    // Update button states
    document.querySelectorAll('.team-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`.team-btn.${team}`).classList.add('active');

    // Show/hide team sections
    document.querySelectorAll('.team-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(`${team}-section`).classList.add('active');
}

// Toggle player statistics
function toggleStats(playerId, buttonElem, team) {
    const statsElement = document.getElementById(`${team}-stats-${playerId}`);
    const active = statsElement.classList.toggle('active');
    buttonElem.textContent = active ? 'Hide Statistics' : 'Show Statistics';
}

// Helper to create readable labels from camelCase keys
function prettifyKey(key) {
    return key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1');
}

// Render players
function renderPlayers(players, gridId, team) {
    const grid = document.getElementById(gridId);
    grid.innerHTML = '';

    players.forEach((player, index) => {
        const card = document.createElement('div');
        card.className = `player-card ${team}`;

        card.innerHTML = `
            <div class="player-header">
                <div class="player-number">#${player.number}</div>
            </div>
            <div class="player-name">${player.name}</div>
            <div class="player-position">${player.position}</div>
            <button class="stats-toggle">Show Statistics</button>
            <div class="player-stats" id="${team}-stats-${index}">
                ${Object.entries(player.stats).map(([key, value]) => `
                    <div class="stat-row">
                        <span class="stat-label">${prettifyKey(key)}:</span>
                        <span class="stat-value">${value}</span>
                    </div>
                `).join('')}
            </div>
        `;

        grid.appendChild(card);

        const button = card.querySelector('.stats-toggle');
        button.addEventListener('click', () => toggleStats(index, button, team));
    });
}

// Render fixtures
function renderFixtures(fixtures, containerId, team) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    fixtures.forEach(fixture => {
        const fixtureDiv = document.createElement('div');
        fixtureDiv.className = `fixture ${team}`;

        fixtureDiv.innerHTML = `
            <div class="fixture-header">
                <span class="fixture-date">${new Date(fixture.date).toLocaleDateString('en-US', { 
                    weekday: 'short', 
                    year: 'numeric', 
                    month: 'short', 
                    day: 'numeric' 
                })}</span>
                <span class="fixture-date">${fixture.time}</span>
            </div>
            <div class="fixture-teams">
                ${fixture.homeTeam} vs ${fixture.awayTeam}
            </div>
            <div class="fixture-venue">📍 ${fixture.venue}</div>
        `;

        container.appendChild(fixtureDiv);
    });
}

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    renderPlayers(thunderPlayers, 'thunder-grid', 'thunder');
    renderPlayers(phoenixPlayers, 'phoenix-grid', 'phoenix');
    renderFixtures(thunderFixtures, 'thunder-fixtures', 'thunder');
    renderFixtures(phoenixFixtures, 'phoenix-fixtures', 'phoenix');
});