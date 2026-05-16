// PPL Live Data Loader
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. POINTS TABLE LIVE KARO
    async function loadPointsTable() {
        try {
            const res = await fetch('/api/points');
            const points = await res.json();
            
            const tbody = document.querySelector('.points-table tbody');
            tbody.innerHTML = ''; // Purana data hatao
            
            points.forEach((team, index) => {
                const row = `
                    <tr>
                        <td>${index + 1}</td>
                        <td>${team.team}</td>
                        <td>${team.played}</td>
                        <td>${team.won}</td>
                        <td>${team.lost}</td>
                        <td>${team.points}</td>
                        <td>${team.nrr > 0 ? '+' : ''}${team.nrr}</td>
                    </tr>
                `;
                tbody.innerHTML += row;
            });
        } catch (err) {
            console.log('Points load error:', err);
        }
    }

    // 2. SCHEDULE LIVE KARO
    async function loadSchedule() {
        try {
            const res = await fetch('/api/schedule');
            const matches = await res.json();
            
            const scheduleGrid = document.querySelector('.schedule-grid');
            scheduleGrid.innerHTML = ''; // Purana data hatao
            
            matches.forEach(match => {
                const statusClass = match.status === 'LIVE' ? 'live' : '';
                const card = `
                    <div class="match-card">
                        <div class="match-date">${match.date}</div>
                        <div class="match-teams">
                            <span>${match.team1}</span>
                            <span class="vs">VS</span>
                            <span>${match.team2}</span>
                        </div>
                        <div class="match-time">${match.time} | ${match.venue}</div>
                        <div class="match-status ${statusClass}">${match.status}</div>
                    </div>
                `;
                scheduleGrid.innerHTML += card;
            });
        } catch (err) {
            console.log('Schedule load error:', err);
        }
    }

    // 3. CTA BUTTON FIX
    const ctaBtn = document.querySelector('.cta-btn');
    ctaBtn.addEventListener('click', () => {
        document.querySelector('#schedule').scrollIntoView({ behavior: 'smooth' });
    });

    // PAGE LOAD PE DATA LAO
    loadPointsTable();
    loadSchedule();
    
    // HAR 30 SECOND MEIN AUTO REFRESH - LIVE MATCH KE LIYE
    setInterval(() => {
        loadPointsTable();
        loadSchedule();
    }, 30000);
});