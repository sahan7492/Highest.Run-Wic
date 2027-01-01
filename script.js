const STORAGE_KEY = 'playerAutoMergeStats_v1';
let players = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

const nameInput = document.getElementById('playerName');
const runInput = document.getElementById('playerRuns');
const wktInput = document.getElementById('playerWickets');
const listBody = document.getElementById('listBody');

function saveAndRender() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(players));
    render();
}

function render() {
    listBody.innerHTML = '';

    let sumRuns = 0;
    let sumWickets = 0;

    players.forEach((p, idx) => {
        sumRuns += p.runs;
        sumWickets += p.wickets;

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="name-cell">
                <span class="${p.isRecent ? 'updated-name' : ''}">${p.name}</span>
            </td>
            <td>${p.matches}</td>
            <td>
                <span class="last-badge">+${p.lastRuns}R / +${p.lastWickets}W</span>
            </td>
            <td class="run-num">${p.runs}</td>
            <td class="wkt-num">${p.wickets}</td>
            <td>
                <button class="btn-del" onclick="deletePlayer(${idx})">মুছুন</button>
            </td>
        `;
        listBody.appendChild(tr);
    });

    document.getElementById('totalPlayers').textContent = players.length;
    document.getElementById('totalRuns').textContent = sumRuns;
    document.getElementById('totalWickets').textContent = sumWickets;
}

function deletePlayer(index) {
    players.splice(index, 1);
    saveAndRender();
}

document.getElementById('addBtn').addEventListener('click', () => {
    const rawName = nameInput.value.trim();
    if (!rawName) {
        alert('প্লেয়ারের নাম দাও বন্ধু!');
        return;
    }

    const addRuns = parseInt(runInput.value, 10) || 0;
    const addWickets = parseInt(wktInput.value, 10) || 0;
    const normalizedKey = rawName.toLowerCase();

    // আগের সব রো-এর হাইলাইট রিসেট করে শুধু সর্বশেষ আপডেট হওয়া প্লেয়ারকে হাইলাইট করবে
    players.forEach(p => {
        p.isRecent = false;
    });

    const existingIndex = players.findIndex(p => p.name.toLowerCase() === normalizedKey);

    if (existingIndex !== -1) {
        players[existingIndex].matches += 1;
        players[existingIndex].runs += addRuns;
        players[existingIndex].wickets += addWickets;
        players[existingIndex].lastRuns = addRuns;
        players[existingIndex].lastWickets = addWickets;
        players[existingIndex].isRecent = true;
    } else {
        players.push({
            name: rawName,
            matches: 1,
            runs: addRuns,
            wickets: addWickets,
            lastRuns: addRuns,
            lastWickets: addWickets,
            isRecent: true
        });
    }

    nameInput.value = '';
    runInput.value = 0;
    wktInput.value = 0;
    nameInput.focus();
    saveAndRender();
});

document.getElementById('clearAllBtn').addEventListener('click', () => {
    if (confirm('সব প্লেয়ারের হিসাব মুছে ফেলবে?')) {
        players = [];
        saveAndRender();
    }
});

render();