// js/dashboard.js

async function initDashboard() {
    // Sincronizar con Firebase antes de renderizar
    if (typeof window.syncDataFromFirebase === 'function') {
        const btn = document.createElement('div');
        btn.innerHTML = `<div style="position:fixed; top:50%; left:50%; transform:translate(-50%,-50%); background:#222; padding:30px; border-radius:10px; color:white; font-size:1.5rem; border:2px solid var(--color-primary); z-index:9999;">${t('loading_data')}</div>`;
        document.body.appendChild(btn);
        
        await window.syncDataFromFirebase();
        
        document.body.removeChild(btn);
    }

    // 1. Check Auth (now Auth is global window.Auth)
    const currentUser = window.Auth.requireAuth();

    // 2. Setup UI
    if (currentUser.username === 'coach_1' && (currentUser.name === 'Carlos Martnez' || currentUser.name === 'Carlos Martinez')) {
        currentUser.name = 'Carlos Rodriguez';
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        const usersStr = localStorage.getItem('mockUsers');
        if (usersStr) {
            let users = JSON.parse(usersStr);
            users.forEach(u => { if (u.username === 'coach_1') u.name = 'Carlos Rodriguez'; });
            localStorage.setItem('mockUsers', JSON.stringify(users));
        }
    }
    document.getElementById('userNameDisplay').textContent = currentUser.name;
    document.getElementById('userRoleDisplay').textContent = getRoleName(currentUser.role);

    // 3. Initialize Stats Registry (Global for linking)
    window.statsRegistry = getStatsRegistry();
    Object.keys(window.statsRegistry.datasets).forEach(team => {
        mockData.rankings[team] = window.statsRegistry.datasets[team];
    });
    mockData.rankings.meta = { ...mockData.rankings.meta, ...window.statsRegistry.teamMeta };

    // 4. Render Sidebar and Default View
    renderSidebar(currentUser.role);
    loadView(currentUser.role, 'home');
}

// Ejecutar init en cuanto se cargue el mdulo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDashboard);
} else {
    initDashboard();
}

// Re-render dashboard when language changes
window.onLangChange = function() {
    const currentUser = Auth.getCurrentUser();
    if (currentUser) {
        document.getElementById('userRoleDisplay').textContent = getRoleName(currentUser.role);
        renderSidebar(currentUser.role);
        
        // Re-load current view to update translations (try to guess current view from active link)
        const activeLink = document.querySelector('.sidebar-nav a.active');
        if (activeLink) {
            activeLink.click();
        }
    }
};

function getRoleName(role) {
    if (role === 'board') return t('role_board');
    if (role === 'coach') return t('role_coach');
    return t('role_player');
}

function calculateAge(birthday) {
    if (!birthday) return 'N/A';
    const birthDate = new Date(birthday);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
}

function calculateCategory(birthday) {
    if (!birthday) return 'N/A';
    const birthYear = new Date(birthday).getFullYear();
    const currentSeasonYear = 2026;
    const ageForCategory = currentSeasonYear - birthYear;
    
    if (ageForCategory <= 9) return t('cat_benj'); // Pre-Benjamn
    if (ageForCategory <= 11) return ageForCategory === 10 ? t('cat_ben1') : t('cat_ben2');
    if (ageForCategory <= 13) return ageForCategory === 12 ? t('cat_ale1') : t('cat_ale2');
    if (ageForCategory <= 15) return ageForCategory === 14 ? t('cat_inf1') : t('cat_inf2');
    if (ageForCategory <= 17) return ageForCategory === 16 ? t('cat_cad1') : t('cat_cad2');
    if (ageForCategory <= 19) return ageForCategory === 18 ? t('cat_juv1') : t('cat_juv2');
    if (ageForCategory <= 21) {
        if (ageForCategory === 20) return t('cat_s21_1');
        if (ageForCategory === 21) return t('cat_s21_2');
        return t('cat_s21_3');
    }
    if (ageForCategory < 40) return t('cat_senior');
    
    // Veteranos subdivisions
    if (ageForCategory < 50) return t('cat_vet40');
    if (ageForCategory < 60) return t('cat_vet50');
    if (ageForCategory < 70) return t('cat_vet60');
    return t('cat_vet70');
}


function getPlayerWinPercentage(player, teamName) {
    if (!mockData.rankings) return null;
    
    // Strictly follow user request: DECOUPLED unless manually LINKED by coach
    if (player.linkedStatsId && player.linkedStatsTeam) {
        const teamStats = mockData.rankings[player.linkedStatsTeam];
        if (teamStats && teamStats[player.linkedStatsId]) {
            return formatPlayerStats(teamStats[player.linkedStatsId]);
        }
    }
    
    return null; // Return null if no manual link exists
}

function formatPlayerStats(stats) {
    if (!stats) return null;
    if (typeof stats === 'string') {
        return { pct: stats, pj: '-', pg: '-', pp: '-' };
    }
    const pj = parseInt(stats.pj) || 0;
    const pg = parseInt(stats.pg) || 0;
    return {
        ...stats,
        pj: stats.pj || 0,
        pg: stats.pg || 0,
        pp: stats.pp !== undefined ? stats.pp : (pj - pg),
        pct: stats.pct || stats.winrate || '0%'
    };
}

function getTeamHash(teamName) {
    const mapping = {
        'Divisin Honor Femenina': 'dhf',
        'Primera Nacional Femenina': 'primf',
        'Copa Catalana Femenina': 'copaf',
        'Tercera Nacional Masculina': 'termn',
        'Preferente': 'pref',
        'Segunda B': 'segb',
        'Tercera A': 'tera',
        'Tercera B': 'terb',
        '4a "A" (Grup 6)': 'quaa_6',
        '4a "B" (Grup 5)': 'quaa_5',
        'Veteranos 4a B': 'vet4b'
    };
    return mapping[teamName] || ';
}

function getTeamLink(teamName) {
    const hash = getTeamHash(teamName);
    return hash ? `teams.html#${hash}` : 'teams.html';
}

function renderSidebar(role) {
    const nav = document.getElementById('sidebarNav');
    let links = ';

    if (role === 'board') {
        const trials = JSON.parse(localStorage.getItem('trialRequests') || '[]');
        const pending = trials.filter(t => t.status === 'pendiente').length;
        const badge = pending > 0 ? ` <span style="background:var(--color-primary);color:white;border-radius:10px;padding:1px 7px;font-size:0.75rem;margin-left:6px;">${pending}</span>` : ';
        links = `
            <ul>
                <li><a href="#" class="${currentView === 'home' ? 'active' : '}" onclick="loadView('board', 'home', this)">${t('view_general')}</a></li>
                <li><a href="#" class="${currentView === 'users' ? 'active' : '}" onclick="loadView('board', 'users', this)">${t('manage_users')}</a></li>
                <li><a href="#" class="${currentView === 'news' ? 'active' : '}" onclick="loadView('board', 'news', this)">${t('nav_news')}</a></li>
                <li><a href="#" class="${currentView === 'attendance' ? 'active' : '}" onclick="loadView('board', 'attendance', this)">${t('attendance_nav')}</a></li>
                <li><a href="#" class="${currentView === 'trials' ? 'active' : '}" onclick="loadView('board', 'trials', this)">${t('nav_trials_dash')}${badge}</a></li>
                <li><a href="#" class="${currentView === 'callups_summary' ? 'active' : '}" onclick="loadView('board', 'callups_summary', this)">${t('nav_callups_summary')}</a></li>
                <li><a href="#" class="${currentView === 'chat' ? 'active' : '}" onclick="loadView('board', 'chat', this)">${t('global_chat')}</a></li>
            </ul>
        `;
    } else if (role === 'coach') {
        const trials = JSON.parse(localStorage.getItem('trialRequests') || '[]');
        const pending = trials.filter(t => t.status === 'pendiente').length;
        const badge = pending > 0 ? ` <span style="background:var(--color-primary);color:white;border-radius:10px;padding:1px 7px;font-size:0.75rem;margin-left:6px;">${pending}</span>` : ';
        links = `
            <ul>
                <li><a href="#" class="${currentView === 'home' ? 'active' : '}" onclick="loadView('coach', 'home', this)">${t('nav_teams_dash')}</a></li>
                <li><a href="#" class="${currentView === 'players' ? 'active' : '}" onclick="loadView('coach', 'players', this)">${t('nav_players_dash')}</a></li>
                <li><a href="#" class="${currentView === 'news' ? 'active' : '}" onclick="loadView('coach', 'news', this)">${t('nav_news')}</a></li>
                <li><a href="#" class="${currentView === 'attendance' ? 'active' : '}" onclick="loadView('coach', 'attendance', this)">${t('attendance_nav')}</a></li>
                <li><a href="#" class="${currentView === 'callups' ? 'active' : '}" onclick="loadView('coach', 'callups', this)">${t('nav_callups_dash')}</a></li>
                <li><a href="#" class="${currentView === 'callups_summary' ? 'active' : '}" onclick="loadView('coach', 'callups_summary', this)">${t('nav_callups_summary')}</a></li>
                <li><a href="#" class="${currentView === 'trials' ? 'active' : '}" onclick="loadView('coach', 'trials', this)">${t('nav_trials_dash')}${badge}</a></li>
                <li><a href="#" class="${currentView === 'youth' ? 'active' : '}" onclick="loadView('coach', 'youth', this)">Categoras de Edades</a></li>
                <li><a href="#" class="${currentView === 'stats' ? 'active' : '}" onclick="loadView('coach', 'stats', this)">${t('nav_stats')}</a></li>
                <li><a href="#" class="${currentView === 'chat' ? 'active' : '}" onclick="loadView('coach', 'chat', this)">${t('global_chat')}</a></li>
      </ul>
    `;
} else if (role === 'player') {
        const user = Auth.getCurrentUser();
        const birthYear = user.birthday ? new Date(user.birthday).getFullYear() : 0;
        const currentYear = 2026;
        const isYouth = (birthYear > 0 && (currentYear - birthYear) <= 21);
        const hasComps = (user.competitions && user.competitions.length > 0);

        links = `
            <ul>
                <li><a href="#" class="${currentView === 'home' ? 'active' : '}" onclick="loadView('player', 'home', this)">${t('nav_profile')}</a></li>
                ${(isYouth || hasComps) ? `<li><a href="#" class="${currentView === 'competitions' ? 'active' : '}" onclick="loadView('player', 'competitions', this)">${t('nav_u21_comps')}</a></li>` : '}
                <li><a href="#" class="${currentView === 'calendar' ? 'active' : '}" onclick="loadView('player', 'calendar', this)">${t('nav_calendar')}</a></li>
                <li><a href="#" class="${currentView === 'my_callup' ? 'active' : '}" onclick="loadView('player', 'my_callup', this)">${t('nav_my_callup')}</a></li>
                <li><a href="#" class="${currentView === 'availability' ? 'active' : '}" onclick="loadView('player', 'availability', this)">${t('nav_availability')}</a></li>
                <li><a href="#" class="${currentView === 'messages' ? 'active' : '}" onclick="loadView('player', 'messages', this)">${t('global_chat')}</a></li>
            </ul>
        `;
    }

    nav.innerHTML = links;
}

let currentView = 'home';

function loadView(role, view, element = null) {
    currentView = view;
    // Update active state
    if (element) {
        document.querySelectorAll('.sidebar-nav a').forEach(el => el.classList.remove('active'));
        element.classList.add('active');
    }

    const content = document.getElementById('contentArea');
    const pageTitle = document.getElementById('pageTitle');
    
    // 0. SHARED VIEWS: Chat
    if (view === 'chat' || view === 'messages') {
        renderGlobalChat(role);
        return;
    }

    // 1. BOARD VIEWS
    if (role === 'board') {
        if (view === 'home') {
            pageTitle.textContent = t('board_panel');
            content.innerHTML = `
                <div class="grid">
                    <div class="dash-card">
                        <h3>${t('users_registered')}</h3>
                        <div style="font-size: 2.5rem; font-weight: 700; color: var(--color-primary);">${mockData.users.length}</div>
                    </div>
                     <div class="dash-card">
                        <h3 class="text-gray">${t('chat_messages')}</h3>
                        <p style="font-size: 3rem; font-weight: bold; color: white; line-height: 1;">${mockData.messages.length}</p>
                    </div>
                </div>
            `;
            content.innerHTML += getCoachFormsHTML();
        } else if (view === 'users') {
            pageTitle.textContent = t('manage_users_title');
            let rows = mockData.users.map(u => `
                <tr>
                    <td style="font-weight: 500;">${u.name}</td>
                    <td class="text-gray">${u.username}</td>
                    <td><span style="background: rgba(255,255,255,0.1); padding: 4px 10px; border-radius: 20px; font-size: 0.75rem; text-transform:uppercase; font-weight:bold; color:var(--color-primary);">${t('role_' + u.role)}</span></td>
                    <td><button class="btn btn-outline" style="padding: 6px 12px; font-size: 0.8rem; border-color: #f44336; color: #f44336;" onclick="window.deletePlayer('${u.id}')">${t('delete_btn')}</button></td>
                </tr>
            `).join(');
            content.innerHTML = `
                <div class="dash-card">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                        <h3 style="margin: 0;">${t('system_users')}</h3>
                        <button class="btn btn-primary" onclick="window.toggleNewPlayerForm()">${t('new_user')}</button>
                    </div>
                    <table class="data-table">
                        <thead><tr><th>${t('name_header')}</th><th>${t('user_header')}</th><th>${t('role_header')}</th><th>${t('actions_header')}</th></tr></thead>
                        <tbody>${rows}</tbody>
                    </table>
                </div>
            `;
            content.innerHTML += getCoachFormsHTML();
        } else if (view === 'attendance') {
            pageTitle.textContent = t('attendance_nav');
            const attendance = JSON.parse(localStorage.getItem('attendanceLogs') || '[]');
            let rows = attendance.sort((a, b) => {
                if (a.date !== b.date) return b.date.localeCompare(a.date);
                const shiftA = a.shift || ';
                const shiftB = b.shift || ';
                return shiftB.localeCompare(shiftA);
            }).map(log => {
                const sat = Math.round((log.present.length / 20) * 100);
                const color = sat > 100 ? '#f44336' : (sat > 80 ? '#f39c12' : '#4caf50');
                const sortedPlayers = [...log.present].sort((a,b) => a.localeCompare(b));
                const playersShort = sortedPlayers.length > 5 ? sortedPlayers.slice(0, 5).join(', ') + '...' : sortedPlayers.join(', ');
                return `
                    <tr>
                        <td>${log.date}</td>
                        <td style="font-weight:500; font-size:0.85rem;">${log.shift || '-'}</td>
                        <td style="font-weight:bold;">${sortedPlayers.length}</td>
                        <td style="color:${color}; font-weight:bold;">${sat}%</td>
                        <td style="font-size:0.8rem; color:#888;" title="${sortedPlayers.join(', ')}">${playersShort}</td>
                    </tr>
                `;
            }).join(');
            content.innerHTML = `
                <div class="dash-card">
                    <table class="data-table">
                        <thead><tr><th>${t('date_label')}</th><th>${t('shift_header')}</th><th>${t('attendees_header')}</th><th>${t('saturation_header')}</th><th>${t('players_header')}</th></tr></thead>
                        <tbody>${rows || `<tr><td colspan="5" class="text-gray" style="text-align:center;">${t('no_attendance_records')}</td></tr>`}</tbody>
                    </table>
                </div>
            `;
        } else if (view === 'news') {
            renderNewsManagement();
        } else if (view === 'trials') {
            renderTrialsView('board');
        } else if (view === 'callups_summary') {
            renderCallupsSummary();
        }
    }

    // 2. COACH VIEWS
    else if (role === 'coach') {
        // 1. Migracin y Sincronizacin Automtica de Datos (Raz del Error)
        let migrated = false;
        
        // Migrar Nombres de Equipos en Usuarios
        mockData.users.forEach(u => {
            if (u.team === 'Primera Divisin Femenina' || u.team === 'Primera Divisi Femenina') { u.team = 'Primera Nacional Femenina'; migrated = true; }
            if (u.secondary_team === 'Primera Divisin Femenina' || u.secondary_team === 'Primera Divisi Femenina') { u.secondary_team = 'Primera Nacional Femenina'; migrated = true; }
        });

        // Migrar Nombres de Equipos en Calendario
        mockData.calendar.forEach(m => {
            if (m.team === 'Primera Divisin Femenina' || m.team === 'Primera Divisi Femenina') { m.team = 'Primera Nacional Femenina'; migrated = true; }
        });

        // Sincronizar jugadores faltantes y actualizar campos clave (Todos los equipos)
        window.defaultUsers.forEach(dp => {
            const index = mockData.users.findIndex(u => u.id == dp.id);
            if (index === -1) {
                // Auto-detectar gnero al aadir si el equipo es femenino
                if (!dp.gender && dp.team && dp.team.toLowerCase().includes('femenina')) dp.gender = 'F';
                mockData.users.push(dp);
                migrated = true;
            } else {
                // Asegurar que tengan gnero y equipo correcto (importante para jerarquas)
                const isFemaleTeam = (dp.team && dp.team.toLowerCase().includes('femenina')) || 
                                   (mockData.users[index].team && mockData.users[index].team.toLowerCase().includes('femenina'));
                
                if (isFemaleTeam) mockData.users[index].gender = 'F';

                if (mockData.users[index].team !== dp.team || mockData.users[index].gender !== dp.gender) {
                    if (dp.gender) mockData.users[index].gender = dp.gender;
                    migrated = true;
                }
            }
        });

        // Sincronizar partidos faltantes (Todos)
        window.defaultCalendar.forEach(dm => {
            if (!mockData.calendar.some(m => m.id == dm.id)) {
                mockData.calendar.push(dm);
                migrated = true;
            }
        });

        if (migrated) {
            localStorage.setItem('mockUsers', JSON.stringify(mockData.users));
            localStorage.setItem('mockCalendar', JSON.stringify(mockData.calendar));
        }

        if (view === 'home') {
            pageTitle.textContent = t('manage_teams_title');
            const allTeams = [
                'Divisin Honor Femenina', 'Primera Nacional Femenina', 'Copa Catalana Femenina',
                'Tercera Nacional Masculina', 'Preferente', 'Segunda B', 'Tercera A', 'Tercera B',
                '4a "A" (Grup 6)', '4a "B" (Grup 5)', 'Veteranos 4a B', 'Sin Equipo'
            ];
            
            let teamCards = allTeams.map(teamName => {
                const teamPlayers = mockData.users.filter(u => u.role === 'player' && (u.team === teamName || u.secondary_team === teamName || u.veteran_team === teamName));
                if (teamPlayers.length === 0 && teamName !== 'Sin Equipo') return '; 
                
                // Get next matches for THIS team (not played and in future)
                const today = new Date();
                today.setHours(0,0,0,0);
                const teamMatches = mockData.calendar.filter(m => m.team === teamName && !m.played);
                teamMatches.sort((a,b) => new Date(a.date) - new Date(b.date));
                const nextMatch = teamMatches.find(m => new Date(m.date) >= today);
                
                let playersList = teamPlayers.map(p => {
                    return `
                    <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #222; font-size: 0.9rem;">
                        <span>${p.name} <span class="text-gray" style="font-size: 0.75rem;">(${calculateCategory(p.birthday)})</span></span>
                        <button class="btn btn-outline" style="padding: 2px 8px; font-size: 0.7rem; border-color: #444;" onclick="window.editPlayer('${p.id}')">${t('edit_btn')}</button>
                    </div>
                `}).join(');
                
                const playersLabel = teamName.includes('Femenina') ? t('girl') : t('boy');
                
                return `
                    <div class="dash-card">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; border-bottom: 2px solid var(--color-primary); padding-bottom: 8px;">
                            <h3 style="margin: 0; font-size: 1.1rem;">${t(teamName)}</h3>
                            <span class="text-primary" style="font-size: 0.8rem; font-weight: bold;">${teamPlayers.length} ${playersLabel}</span>
                        </div>
                        
                        ${nextMatch ? `
                        <div style="background: rgba(255,152,0,0.1); padding: 12px; border-radius: 6px; margin-bottom: 15px; border-left: 4px solid #ff9800; cursor: pointer; transition: transform 0.2s, background 0.2s;" 
                             onclick="loadView('coach', 'callups', document.querySelector('[onclick*=\\'callups\\']')); setTimeout(() => { document.getElementById('callup-${teamName}')?.scrollIntoView({behavior:'smooth', block:'start'}); }, 100)"
                             onmouseover="this.style.background='rgba(255,152,0,0.15)'; this.style.transform='translateX(5px)'"
                             onmouseout="this.style.background='rgba(255,152,0,0.1)'; this.style.transform='translateX(0)'"
                             title="${t('nav_callups_dash')}">
                            <p style="margin: 0; font-size: 0.75rem; color: #ff9800; font-weight: bold; text-transform: uppercase; letter-spacing: 0.5px;">${t('next_match_dash')}: ${nextMatch.jornada}</p>
                            <p style="margin: 5px 0 0; font-weight: 700; font-size: 1rem; color: #fff;">vs ${nextMatch.opponent}</p>
                            <p style="margin: 3px 0 0; font-size: 0.8rem; color: #bbb;">${nextMatch.date}  ${nextMatch.time} h (${nextMatch.location === 'Fuera' ? t('away_loc') : t('home_loc')})</p>
                            <div style="margin-top: 8px; font-size: 0.7rem; color: #ff9800; font-weight: bold; display: flex; align-items: center; gap: 5px;">
                                <span style="font-size: 1rem;"></span> ${t('nav_callups_dash').toUpperCase()}
                            </div>
                        </div>
                        ` : '}

                        <div style="max-height: 250px; overflow-y: auto;">
                            ${playersList || `<p class="text-gray" style="font-size: 0.8rem;">${t('no_players')}</p>`}
                        </div>
                        <div style="margin-top: 15px; text-align: right;">
                             <a href="${getTeamLink(teamName)}" target="_blank" class="text-gray" style="font-size: 0.75rem; text-decoration: none;">${t('more_info')} </a>
                        </div>
                    </div>
                `;
            }).join(');

            content.innerHTML = `<div class="grid" style="grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));">${teamCards}</div>`;
            content.innerHTML += getCoachFormsHTML();
            
        } else if (view === 'players') {
            pageTitle.textContent = t('db_players');
                let players = mockData.users.filter(u => u.role === 'player').map(p => {
                    return `
                <tr>
                    <td style="font-weight: 500;">${p.name}</td>
                    <td>${p.gender === 'F' ? t('girl') : p.gender === 'M' ? t('boy') : '-'}</td>
                    <td class="text-gray">${calculateAge(p.birthday)} ${t('age_header').toLowerCase()}</td>
                    <td style="color: var(--color-primary); font-weight: 600;">${calculateCategory(p.birthday)}</td>
                    <td>
                        <div>${p.team}</div>
                        ${p.secondary_team ? `<div style="font-size:0.75rem; color:var(--color-primary); margin-top:3px;">+ ${p.secondary_team}</div>` : '}
                        ${p.veteran_team ? `<div style="font-size:0.75rem; color:#ff9800; margin-top:3px;">+ ${p.veteran_team}</div>` : '}
                    </td>
                    <td style="font-size: 0.8rem; color: #aaa;">
                        <div title="${t('lic_esp')}">E: ${p.n_ficha_esp || '-'}</div>
                        <div title="${t('lic_cat')}">C: ${p.n_ficha_cat || '-'}</div>
                    </td>
                    <td>
                        <button class="btn btn-outline" style="padding: 6px 12px; font-size: 0.7rem; border-color: #555; margin-right: 5px;" onclick="window.editPlayer('${p.id}')">${t('edit_btn')}</button>
                        <button class="btn btn-outline" style="padding: 6px 12px; font-size: 0.7rem; border-color: #f44336; color: #f44336;" onclick="window.deletePlayer('${p.id}')">${t('delete_btn')}</button>
                    </td>
                </tr>
            `}).join(');
            content.innerHTML = `
                <div class="dash-card">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                        <h3 style="margin: 0;">${t('db_players')}</h3>
                        <button class="btn btn-primary" onclick="window.toggleNewPlayerForm()">${t('new_user')}</button>
                    </div>
                    <table class="data-table">
                        <thead><tr><th>${t('nav_players_dash')}</th><th>${t('gender_header')}</th><th>${t('age_header')}</th><th>${t('category_header')}</th><th>${t('team_header_dash')}</th><th>${t('licenses_header')}</th><th>${t('actions_header')}</th></tr></thead>
                        <tbody>${players}</tbody>
                    </table>
                </div>
            `;
            content.innerHTML += getCoachFormsHTML();
        } else if (view === 'trials') {
            renderTrialsView('coach');
        } else if (view === 'callups_summary') {
            renderCallupsSummary();
        } else if (view === 'news') {
            renderNewsManagement();
        } else if (view === 'youth') {
            pageTitle.textContent = 'Categoras de Edades';
            const currentYear = new Date().getFullYear();
            
            const youthPlayers = mockData.users.filter(u => u.role === 'player' && u.birthday && (currentYear - new Date(u.birthday).getFullYear()) <= 21);
            youthPlayers.sort((a,b) => new Date(b.birthday) - new Date(a.birthday)); // Youngest first

            const groups = [
                { id: 'preben', name: 'Pre-Benjamines', maxAge: 9 },
                { id: 'benj', name: 'Benjamines', maxAge: 11 },
                { id: 'alev', name: 'Alevines', maxAge: 13 },
                { id: 'inf', name: 'Infantiles', maxAge: 15 },
                { id: 'cad', name: 'Cadetes', maxAge: 17 },
                { id: 'juv', name: 'Juveniles', maxAge: 19 },
                { id: 's21', name: 'Sub-21', maxAge: 21 }
            ];

            function renderSpecificTable(groupPlayersByGender) {
                if (groupPlayersByGender.length === 0) return `<p class="text-gray" style="font-size: 0.85rem; padding: 10px;">Sin jugadores registrados.</p>`;
                
                return `
                    <table class="data-table" style="margin-bottom: 0;">
                        <thead><tr><th>Jugador</th><th>Sub-Categora</th><th></th></tr></thead>
                        <tbody>
                            ${groupPlayersByGender.map(p => {
                                return `
                                <tr>
                                    <td style="font-weight: 500;">${p.name}</td>
                                    <td style="color: #aaa; font-size: 0.8rem;">${calculateCategory(p.birthday)}</td>
                                    <td><button class="btn btn-outline" style="padding: 4px 8px; font-size: 0.7rem; border-color: #555;" onclick="window.editPlayer('${p.id}')"><i class="fas fa-edit"></i></button></td>
                                </tr>
                                `;
                            }).join(')}
                        </tbody>
                    </table>
                `;
            }

            let html = ';
            let previousMax = 0;
            
            groups.forEach(g => {
                const groupPlayers = youthPlayers.filter(p => {
                    const sportAge = 2026 - new Date(p.birthday).getFullYear();
                    return sportAge > previousMax && sportAge <= g.maxAge;
                });

                if (groupPlayers.length > 0) {
                    const males = groupPlayers.filter(p => p.gender === 'M');
                    const females = groupPlayers.filter(p => p.gender === 'F');

                    html += `
                        <div style="margin-bottom: 30px;">
                            <h3 style="color: var(--color-primary); border-bottom: 2px solid var(--color-primary); padding-bottom: 5px; margin-bottom: 15px; text-transform: uppercase;">
                                ${g.name}
                            </h3>
                            <div class="grid" style="grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px;">
                                <div class="dash-card" style="padding: 15px;">
                                    <h4 style="margin: 0 0 10px 0; font-size: 1rem; border-bottom: 1px solid #333; padding-bottom: 8px;">Masculino</h4>
                                    ${renderSpecificTable(males)}
                                </div>
                                <div class="dash-card" style="padding: 15px;">
                                    <h4 style="margin: 0 0 10px 0; font-size: 1rem; border-bottom: 1px solid #333; padding-bottom: 8px;">Femenino</h4>
                                    ${renderSpecificTable(females)}
                                </div>
                            </div>
                        </div>
                    `;
                }
                previousMax = g.maxAge;
            });
            
            content.innerHTML = html || `<p class="text-gray" style="padding: 20px;">No hay jugadores de formacin registrados.</p>`;
        }

        else if (view === 'attendance') {
            renderMarkAttendance();
        } else if (view === 'callups') {
            renderCoachCallups();
        } else if (view === 'stats') {
            renderTeamStats();
        }
    } 
    // 3. PLAYER VIEWS
    else if (role === 'player') {
        const user = Auth.getCurrentUser();
        if (view === 'home') {
            pageTitle.textContent = t('profile_title');
            
            // Check callups for ALL teams the player belongs to
            let myTeams = [user.team];
            if (user.secondary_team) myTeams.push(user.secondary_team);
            if (user.veteran_team) myTeams.push(user.veteran_team);
            myTeams = [...new Set(myTeams.filter(t => t && t !== 'Sin Equipo'))];

            const today = new Date();
            today.setHours(0,0,0,0);
             
            let summariesHtml = ';
            myTeams.forEach(tName => {
                let teamMatches = (mockData.calendar || []).filter(m => m.team === tName && !m.played);
                teamMatches.sort((a,b) => new Date(a.date) - new Date(b.date));
                const nextMatch = teamMatches.find(m => new Date(m.date) >= today);
                 
                if (nextMatch) {
                    const callupData = JSON.parse(localStorage.getItem('teamCallups') || '{}');
                    const matchCallup = callupData[nextMatch.id];
                    if (matchCallup) {
                        const isRegular = Array.isArray(matchCallup) ? matchCallup.includes(user.id) : (matchCallup.selected && matchCallup.selected.includes(user.id));
                        const isReserve = !Array.isArray(matchCallup) && matchCallup.reserve && matchCallup.reserve.includes(user.id);
                        const isCalled = isRegular || isReserve;

                        summariesHtml += `
                            <div class="dash-card" style="margin-top: 15px; border-left: 5px solid ${isCalled ? '#4caf50' : '#f44336'};">
                                <div style="font-size:0.75rem; color:var(--color-primary); font-weight:bold; margin-bottom:10px; text-transform:uppercase;">${t(tName)}</div>
                                <div style="display: flex; justify-content: space-between; align-items: center;">
                                    <div>
                                        <p style="margin:0; font-weight:bold; font-size:1.1rem;">vs ${nextMatch.opponent}</p>
                                        <p class="text-gray" style="font-size:0.85rem; margin:0;">${nextMatch.date}  ${nextMatch.jornada}</p>
                                    </div>
                                    <div style="color: ${isCalled ? '#4caf50' : '#f44336'}; font-weight: bold; text-transform: uppercase; font-size:0.9rem; background: rgba(255,255,255,0.03); padding: 5px 10px; border-radius: 4px;">
                                        ${isRegular ? t('conv_regular') : (isReserve ? t('conv_reserve') : t('you_are_not_called'))}
                                    </div>
                                </div>
                                <div style="margin-top:15px; border-top: 1px solid #222; padding-top:15px;">
                                    <button class="btn btn-outline" style="padding: 5px 12px; font-size: 0.8rem;" onclick="loadView('player', 'my_callup', document.querySelector('[onclick*=\\'my_callup\\']'))">${t('more_info')} </button>
                                </div>
                            </div>
                        `;
                    }
                }
            });

            let callupSummary = summariesHtml;

            content.innerHTML = `
                <div class="dash-card" style="display: flex; gap: 40px; align-items:center; flex-wrap: wrap;">
                    <div style="width: 150px; height: 150px; border-radius: 50%; background: #222; border: 4px solid var(--color-primary); overflow: hidden; display: flex; align-items: center; justify-content: center;">
                        <img src="https://ui-avatars.com/api/?name=${user.name}&background=121212&color=fff&size=200" style="width: 100%;">
                    </div>
                    <div style="flex:1; min-width:300px;">
                        <h2 style="font-size: 2.2rem; margin-bottom: 10px; font-family: var(--font-heading); text-transform:uppercase;">${user.name}</h2>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px 40px;">
                            <div><strong class="text-gray">${t('gender_label')}:</strong> ${user.gender === 'F' ? t('girl') : user.gender === 'M' ? t('boy') : t('not_specified')}</div>
                            <div><strong class="text-gray">${t('age_header')}:</strong> ${calculateAge(user.birthday)} ${t('age_header').toLowerCase()}</div>
                            <div><strong class="text-gray">${t('category_header')}:</strong> ${calculateCategory(user.birthday)}</div>
                             <div>
                                <strong class="text-gray">${t('team_header_dash')}:</strong> 
                                <div style="display:inline-block; vertical-align:top; margin-left:5px;">
                                    <a href="${getTeamLink(user.team)}" target="_blank" class="text-primary" style="font-weight:bold; text-decoration:none;">${t(user.team)}</a>
                                    ${user.secondary_team ? `<br><small style="color:#aaa;">+ <a href="${getTeamLink(user.secondary_team)}" target="_blank" style="color:var(--color-primary); text-decoration:none;">${t(user.secondary_team)}</a></small>` : '}
                                    ${user.veteran_team ? `<br><small style="color:#aaa;">+ <a href="${getTeamLink(user.veteran_team)}" target="_blank" style="color:var(--color-primary); text-decoration:none;">${t(user.veteran_team)}</a></small>` : '}
                                </div>
                             </div>
                             <div><strong class="text-gray">${t('lic_esp')}:</strong> ${user.n_ficha_esp || '-'}</div>
                             <div><strong class="text-gray">${t('lic_cat')}:</strong> ${user.n_ficha_cat || '-'}</div>
                         </div>
                    </div>
                </div>

                <div class="dash-card" style="margin-top: 20px;">
                    <div style="display: flex; gap: 20px; align-items: stretch; flex-wrap: wrap;">
                        <div style="flex: 1.5; min-width: 300px;">
                            <h3 style="font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px; color: var(--color-primary); margin-bottom: 20px; border-bottom: 1px solid #333; padding-bottom: 10px;">Material Tcnic</h3>
                            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 15px;">
                                <div style="background: rgba(255,255,255,0.02); padding: 15px; border-radius: 8px; border: 1px solid #222;">
                                    <div style="font-size: 0.7rem; color: #888; text-transform: uppercase; margin-bottom: 5px;">Madera</div>
                                    <div style="font-weight: 600; color: #fff;">${user.blade || 'Sense especificar'}</div>
                                </div>
                                <div style="background: rgba(255,255,255,0.02); padding: 15px; border-radius: 8px; border: 1px solid #222;">
                                    <div style="font-size: 0.7rem; color: #888; text-transform: uppercase; margin-bottom: 5px;">Goma Dreta (FH)</div>
                                    <div style="font-weight: 600; color: #fff;">${user.rubberFH || 'Sense especificar'}</div>
                                </div>
                                <div style="background: rgba(255,255,255,0.02); padding: 15px; border-radius: 8px; border: 1px solid #222;">
                                    <div style="font-size: 0.7rem; color: #888; text-transform: uppercase; margin-bottom: 5px;">Goma Revs (BH)</div>
                                    <div style="font-weight: 600; color: #fff;">${user.rubberBH || 'Sense especificar'}</div>
                                </div>
                            </div>
                        </div>

                        ${(() => {
                            const stats = getPlayerWinPercentage(user);
                            if (!stats) return ';
                            return `
                            <div style="flex: 1; min-width: 250px; background: rgba(211,47,47,0.05); padding: 20px; border-radius: 12px; border: 1px solid rgba(211,47,47,0.2); display: flex; flex-direction: column; justify-content: center;">
                                <h3 style="font-size: 0.75rem; text-transform: uppercase; color: var(--color-primary); margin: 0 0 15px 0; font-weight: 800;">Estadstiques de Rendiment</h3>
                                <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 15px;">
                                    <div style="font-size: 2.8rem; font-weight: 900; color: #fff; line-height: 1;">${stats.pct}</div>
                                    <div style="font-size: 0.8rem; color: #888; text-transform: uppercase; font-weight: bold;">Victries</div>
                                </div>
                                <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 15px;">
                                    <div style="text-align: center;">
                                        <div style="font-size: 0.65rem; color: #888; text-transform: uppercase;">Jugats</div>
                                        <div style="font-weight: 700; color: #fff; font-size: 1.1rem;">${stats.pj}</div>
                                    </div>
                                    <div style="text-align: center;">
                                        <div style="font-size: 0.65rem; color: #4caf50; text-transform: uppercase;">Guanyats</div>
                                        <div style="font-weight: 700; color: #4caf50; font-size: 1.1rem;">${stats.pg}</div>
                                    </div>
                                    <div style="text-align: center;">
                                        <div style="font-size: 0.65rem; color: #f44336; text-transform: uppercase;">Perduts</div>
                                        <div style="font-weight: 700; color: #f44336; font-size: 1.1rem;">${stats.pp}</div>
                                    </div>
                                </div>
                                <div style="margin-top: 12px; font-size: 0.6rem; color: #666; text-align: center;">Vincle manual establert pel director tcnic</div>
                            </div>
                            `;
                        })()}
                    </div>
                </div>
                ${callupSummary}
            `;

        } else if (view === 'calendar') {
            pageTitle.textContent = t('next_jornadas');
            let myTeams = [user.team];
            if (user.secondary_team) myTeams.push(user.secondary_team);
            if (user.veteran_team) myTeams.push(user.veteran_team);
            myTeams = [...new Set(myTeams.filter(t => t && t !== 'Sin Equipo'))];

            let teamMatches = mockData.calendar.filter(m => myTeams.includes(m.team) && !m.played);
            teamMatches.sort((a,b) => new Date(a.date) - new Date(b.date));
            
            let rows = teamMatches.map(m => `
                <tr style="border-bottom: 1px solid #222;">
                    <td>
                        <div style="font-size:0.65rem; color:#888; text-transform:uppercase; margin-bottom:2px;">${t(m.team)}</div>
                        <div style="color: var(--color-primary); font-weight: 500;">${m.jornada || 'N/A'}</div>
                    </td>
                    <td>
                        <div style="font-weight: 600;">${m.date}</div>
                        <div class="text-gray" style="font-size: 0.8rem;">${m.time} h</div>
                    </td>
                    <td>
                        <div style="font-size: 1rem; font-weight: 600; color: #fff;">${m.opponent || 'TBD'}</div>
                        <div class="text-gray" style="font-size: 0.8rem;">${m.venue || '-'}</div>
                    </td>
                    <td>
                        <span style="display: inline-block; padding: 4px 10px; border-radius: 4px; font-size: 0.75rem; background: ${m.location === 'Fuera' ? 'rgba(255,255,255,0.05)' : 'rgba(211,47,47,0.1)'}; color: ${m.location === 'Fuera' ? '#888' : 'var(--color-primary)'}; border: 1px solid ${m.location === 'Fuera' ? '#333' : 'rgba(211,47,47,0.3)'};">
                            ${m.location === 'Fuera' ? t('away_loc') : t('home_loc')}
                        </span>
                    </td>
                </tr>
            `).join(');
            content.innerHTML = `
                <div class="dash-card">
                    <p class="text-gray mb-4">${t('calendar_p')}</p>
                    <table class="data-table">
                        <thead><tr><th>${t('jornada_header') || 'Jornada'}</th><th>${t('date_label')}</th><th>${t('rival_venue')}</th><th>${t('location_header')}</th></tr></thead>
                        <tbody>${rows || `<tr><td colspan="4" class="text-gray" style="text-align:center; padding:40px;">${t('no_scheduled')}</td></tr>`}</tbody>
                    </table>
                </div>
            `;
        } else if (view === 'my_callup') {
            renderMyCallup();
        } else if (view === 'availability') {
            renderPlayerAvailability();
        } else if (view === 'competitions') {
            renderPlayerCompetitions();
        }
    }
}

function renderNewsManagement() {
    const content = document.getElementById('contentArea');
    const news = JSON.parse(localStorage.getItem('clubNews') || '[]');
    
    let newsRows = news.map((item, index) => `
        <tr>
            <td style="font-weight: 500;">${item.title}</td>
            <td class="text-gray">${item.date}</td>
            <td><button class="btn btn-outline" style="border-color: #f44336; color: #f44336; padding: 4px 8px;" onclick="window.deleteNews(${index})">${t('delete_btn')}</button></td>
        </tr>
    `).join(');

    content.innerHTML = `
        <div class="dash-card">
            <div style="display: flex; justify-content: space-between; margin-bottom: 20px;">
                <h3>${t('nav_news')}</h3>
                <button class="btn btn-primary" onclick="window.toggleNewNewsForm()">${t('new_news_btn')}</button>
            </div>
            <table class="data-table">
                <thead><tr><th>Ttulo</th><th>Fecha</th><th>Acciones</th></tr></thead>
                <tbody>${newsRows || '<tr><td colspan="3">No hay noticias</td></tr>'}</tbody>
            </table>
        </div>
        <div id="newNewsForm" class="dash-card" style="display: none; margin-top:20px;">
            <h3>${t('new_news_btn')}</h3>
            <div class="form-group"><label>Ttulo</label><input type="text" id="newsTitle" class="form-control"></div>
            <div class="form-group"><label>Contenido</label><textarea id="newsContent" class="form-control" rows="4"></textarea></div>
            <div style="display: flex; gap: 10px; margin-top: 20px;">
                <button class="btn btn-primary" onclick="window.saveNews()">${t('save_btn')}</button>
                <button class="btn btn-outline" onclick="window.toggleNewNewsForm()">${t('cancel_btn')}</button>
            </div>
        </div>
    `;

    window.toggleNewNewsForm = () => {
        const form = document.getElementById('newNewsForm');
        form.style.display = form.style.display === 'none' ? 'block' : 'none';
    };

    window.saveNews = () => {
        const title = document.getElementById('newsTitle').value;
        const contentStr = document.getElementById('newsContent').value;
        if (!title || !contentStr) return alert('Completa todos los campos');
        
        const news = JSON.parse(localStorage.getItem('clubNews') || '[]');
        news.unshift({ title, content: contentStr, date: new Date().toLocaleDateString() });
        localStorage.setItem('clubNews', JSON.stringify(news));
        renderNewsManagement();
    };

    window.deleteNews = (index) => {
        if (!confirm('Borrar noticia?')) return;
        const news = JSON.parse(localStorage.getItem('clubNews') || '[]');
        news.splice(index, 1);
        localStorage.setItem('clubNews', JSON.stringify(news));
        renderNewsManagement();
    };
}

function renderTrialsView(role) {
    const content = document.getElementById('contentArea');
    const trials = JSON.parse(localStorage.getItem('trialRequests') || '[]');
    
    let rows = trials.map((tData, index) => {
        const cat = tData.birthdate ? calculateCategory(tData.birthdate) : 'N/A';
        const name = tData.name || ';
        const surname = tData.surname || ';
        const fullName = (name + ' ' + surname).trim() || 'Sin Nombre';
        const birthInfo = tData.birthdate ? `${tData.birthdate} (${cat})` : (tData.age ? `Edad: ${tData.age}` : 'N/A');

        return `
            <tr>
                <td>
                    <div style="font-weight:600; color: white;">${fullName}</div>
                    <div style="font-size:0.75rem; color:#888;">${birthInfo}</div>
                    <div style="font-size:0.75rem; color:#888;">${tData.phone || '-'} | ${tData.email || '-'}</div>
                </td>
                <td style="text-align:center;">
                    <input type="checkbox" ${tData.contacted ? 'checked' : '} onchange="window.updateTrialField(${index}, 'contacted', this.checked)" style="width:18px; height:18px; cursor:pointer;">
                </td>
                <td style="text-align:center;">
                    <input type="checkbox" ${tData.trial1 ? 'checked' : '} onchange="window.updateTrialField(${index}, 'trial1', this.checked)" style="width:18px; height:18px; cursor:pointer;">
                </td>
                <td style="text-align:center;">
                    <input type="checkbox" ${tData.trial2 ? 'checked' : '} onchange="window.updateTrialField(${index}, 'trial2', this.checked)" style="width:18px; height:18px; cursor:pointer;">
                </td>
                <td style="text-align:center;">
                    <input type="checkbox" ${tData.collectedForm ? 'checked' : '} onchange="window.updateTrialField(${index}, 'collectedForm', this.checked)" style="width:18px; height:18px; cursor:pointer;">
                </td>
                <td style="text-align:center;">
                    <input type="checkbox" ${tData.returnedForm ? 'checked' : '} onchange="window.updateTrialField(${index}, 'returnedForm', this.checked)" style="width:18px; height:18px; cursor:pointer;">
                </td>
                <td>
                    <div style="margin-bottom:8px;">
                        <span style="font-size: 0.75rem; text-transform: uppercase; font-weight: bold; color: ${tData.status === 'pendiente' ? '#ff9800' : tData.status === 'aprobado' ? '#4caf50' : '#f44336'}; padding: 4px 8px; background: rgba(255,255,255,0.03); border-radius: 4px;">
                            ${tData.status}
                        </span>
                    </div>
                    <div style="display:flex; gap:5px;">
                         ${tData.status === 'pendiente' ? `
                            <button class="btn btn-outline" style="padding: 4px 8px; font-size: 0.8rem; border-color: #4caf50; color: #4caf50;" onclick="window.updateTrialStatus(${index}, 'aprobado')" title="Aprobar"></button>
                            <button class="btn btn-outline" style="padding: 4px 8px; font-size: 0.8rem; border-color: #f44336; color: #f44336;" onclick="window.updateTrialStatus(${index}, 'rechazado')" title="Rechazar"></button>
                        ` : '}
                        <button class="btn btn-outline" style="padding: 4px 8px; font-size: 0.8rem; border-color: #444; color: #888;" onclick="window.deleteTrial(${index})" title="Eliminar"></button>
                    </div>
                </td>
            </tr>
        `;
    }).join(');

    content.innerHTML = `
        <div class="dash-card" style="padding: 0; overflow-x: auto;">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Interesado</th>
                        <th style="text-align:center;">${t('trial_contacted')}</th>
                        <th style="text-align:center;">${t('trial_first_day')}</th>
                        <th style="text-align:center;">${t('trial_second_day')}</th>
                        <th style="text-align:center;">${t('trial_form_collected')}</th>
                        <th style="text-align:center;">${t('trial_form_returned')}</th>
                        <th>${t('status_header')} / ${t('actions_header')}</th>
                    </tr>
                </thead>
                <tbody>
                    ${rows || `<tr><td colspan="7" class="text-gray" style="text-align:center; padding:40px;">${t('no_trials')}</td></tr>`}
                </tbody>
            </table>
        </div>
    `;

    // Window functions attached during render (to keep closure over role)
    window.updateTrialField = (index, field, value) => {
        const trials = JSON.parse(localStorage.getItem('trialRequests') || '[]');
        if (trials[index]) {
            trials[index][field] = value;
            localStorage.setItem('trialRequests', JSON.stringify(trials));
        }
    };

    window.updateTrialStatus = (index, newStatus) => {
        const trials = JSON.parse(localStorage.getItem('trialRequests') || '[]');
        if (trials[index]) {
            trials[index].status = newStatus;
            localStorage.setItem('trialRequests', JSON.stringify(trials));
            renderSidebar(role); 
            renderView(role, 'trials'); 
        }
    };

    window.deleteTrial = (index) => {
        if (!confirm(t('confirm_delete_trial') || 'Eliminar?')) return;
        const trials = JSON.parse(localStorage.getItem('trialRequests') || '[]');
        trials.splice(index, 1);
        localStorage.setItem('trialRequests', JSON.stringify(trials));
        renderSidebar(role);
        renderView(role, 'trials');
    };

    function renderView(role, view) {
        if (typeof loadView === 'function') {
            loadView(role, view);
        } else {
            renderTrialsView(role);
        }
    }
}

function renderGlobalChat(role) {
    const content = document.getElementById('contentArea');
    const pageTitle = document.getElementById('pageTitle');
    pageTitle.textContent = t('global_chat');
    
    // Auto-scroll logic needs to run after render
    content.innerHTML = `
        <div class="dash-card" style="height: calc(100vh - 250px); display: flex; flex-direction: column; padding: 0; overflow: hidden;">
            <div id="chatMessages" style="flex: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 15px; background: rgba(0,0,0,0.2);">
                <!-- Messages load here -->
            </div>
            <div style="padding: 20px; background: #1a1a1a; display: flex; gap: 10px; border-top: 1px solid #333;">
                <input type="text" id="chatInput" class="form-control" placeholder="${t('type_message')}" style="flex: 1;">
                <button class="btn btn-primary" onclick="window.sendGlobalMessage()">${t('send_btn')}</button>
            </div>
        </div>
    `;

    const chatContainer = document.getElementById('chatMessages');
    const currentUser = Auth.getCurrentUser();

    function updateChat() {
        const messages = mockData.messages || [];
        chatContainer.innerHTML = messages.map(m => {
            const isMe = m.senderId === currentUser.id;
            return `
                <div style="align-self: ${isMe ? 'flex-end' : 'flex-start'}; max-width: 70%; display: flex; flex-direction: column; align-items: ${isMe ? 'flex-end' : 'flex-start'};">
                    <div style="font-size: 0.7rem; color: #888; margin-bottom: 4px;">${m.senderName}  ${m.timestamp}</div>
                    <div style="padding: 10px 15px; border-radius: ${isMe ? '15px 15px 0 15px' : '0 15px 15px 15px'}; background: ${isMe ? 'var(--color-primary)' : '#333'}; color: white; font-size: 0.9rem; box-shadow: 0 2px 5px rgba(0,0,0,0.2);">
                        ${m.text}
                    </div>
                </div>
            `;
        }).join(');
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    updateChat();

    window.sendGlobalMessage = () => {
        const input = document.getElementById('chatInput');
        const text = input.value.trim();
        if (!text) return;
        
        const newMessage = {
            id: Date.now(),
            senderId: currentUser.id,
            senderName: currentUser.name,
            text: text,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        
        mockData.messages.push(newMessage);
        // In a real app, save to Firebase here
        if (typeof window.saveGlobalChatMessage === 'function') {
            window.saveGlobalChatMessage(newMessage);
        }
        
        input.value = ';
        updateChat();
    };

    // Listen for Enter key
    document.getElementById('chatInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') window.sendGlobalMessage();
    });
}

function renderMarkAttendance() {
    const content = document.getElementById('contentArea');
    const players = mockData.users.filter(u => u.role === 'player').sort((a,b) => a.name.localeCompare(b.name));
    
    let playersList = players.map(p => `
        <label style="display: flex; align-items: center; gap: 12px; padding: 12px; background: #1a1a1a; border-radius: 8px; cursor: pointer; transition: background 0.2s;">
            <input type="checkbox" class="attendance-check" value="${p.id}" data-name="${p.name}" style="width: 20px; height: 20px; accent-color: var(--color-primary);">
            <div style="flex: 1;">
                <div style="font-weight: 500;">${p.name}</div>
            </div>
        </label>
    `).join(');

    content.innerHTML = `
        <div class="dash-card">
            <div style="display: flex; flex-wrap: wrap; gap: 15px; margin-bottom: 25px; align-items: flex-end; background: rgba(0,0,0,0.2); padding: 20px; border-radius: 10px;">
                <div style="flex: 1; min-width: 200px;">
                    <label style="display: block; font-size: 0.8rem; color: #888; margin-bottom: 8px;">Da de entrenamiento</label>
                    <input type="date" id="attendanceDate" class="form-control" value="${new Date().toISOString().split('T')[0]}">
                </div>
                <div style="flex: 1; min-width: 200px;">
                    <label style="display: block; font-size: 0.8rem; color: #888; margin-bottom: 8px;">Franja horaria</label>
                    <select id="attendanceShift" class="form-control">
                        <option value="17:45 - 19:15">17:45 - 19:15</option>
                        <option value="19:15 - 21:00">19:15 - 21:00</option>
                    </select>
                </div>
                <button class="btn btn-primary" onclick="window.saveAttendance()" style="height: 42px; margin-left: auto;">${t('save_attendance_btn')}</button>
            </div>
            
            <div style="margin-bottom: 15px; display: flex; justify-content: space-between; align-items: center;">
                <h4 style="margin: 0;">Lista de Jugadores</h4>
                <div style="font-size: 0.8rem; color: #888;"><span id="attendanceCount">0</span> seleccionados</div>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 10px; max-height: 500px; overflow-y: auto; padding-right: 10px;">
                ${playersList}
            </div>
        </div>
    `;

    // Add count listener
    document.querySelectorAll('.attendance-check').forEach(cb => {
        cb.addEventListener('change', () => {
            const count = document.querySelectorAll('.attendance-check:checked').length;
            document.getElementById('attendanceCount').textContent = count;
        });
    });

    window.saveAttendance = () => {
        const date = document.getElementById('attendanceDate').value;
        const shift = document.getElementById('attendanceShift').value;
        const selectedChecks = document.querySelectorAll('.attendance-check:checked');
        
        if (selectedChecks.length === 0) {
            if (!confirm('No has marcado a nadie. Guardar asistencia vaca?')) return;
        }

        const presentNames = Array.from(selectedChecks).map(cb => cb.getAttribute('data-name'));
        
        let logs = JSON.parse(localStorage.getItem('attendanceLogs') || '[]');
        // Suppress previous logs for same date/shift if any
        logs = logs.filter(l => !(l.date === date && l.shift === shift));
        
        logs.push({
            date,
            shift,
            present: presentNames,
            timestamp: new Date().getTime()
        });

        localStorage.setItem('attendanceLogs', JSON.stringify(logs));
        alert(t('attendance_success'));
    };
}

function renderCoachCallups() {
    const content = document.getElementById('contentArea');
    const availData = JSON.parse(localStorage.getItem('playerAvailability') || '{}');
    const callupData = JSON.parse(localStorage.getItem('teamCallups') || '{}');
    
    // Migracin automtica de nombres de equipos
    let migrated = false;
    mockData.users.forEach(u => {
        if (u.team === 'Primera Divisin Femenina' || u.team === 'Primera Divisi Femenina') { u.team = 'Primera Nacional Femenina'; migrated = true; }
        if (u.secondary_team === 'Primera Divisin Femenina' || u.secondary_team === 'Primera Divisi Femenina') { u.secondary_team = 'Primera Nacional Femenina'; migrated = true; }
    });

    if (migrated) localStorage.setItem('mockUsers', JSON.stringify(mockData.users));
    
    const femaleTeams = [
        'Divisin Honor Femenina', 'Primera Nacional Femenina', 'Copa Catalana Femenina'
    ];

    const maleTeams = [
        'Tercera Nacional Masculina', 'Preferente', 'Segunda B', 'Tercera A', 'Tercera B',
        '4a "A" (Grup 6)', '4a "B" (Grup 5)', 'Veteranos 4a B'
    ];

    const teamHierarchy = {
        // Hierarquia Femenina
        'Divisin Honor Femenina': ['Primera Nacional Femenina', 'Copa Catalana Femenina'],
        'Primera Nacional Femenina': ['Copa Catalana Femenina'],
        'Copa Catalana Femenina': [],

        // Hierarquia Masculina
        'Tercera Nacional Masculina': ['Preferente', 'Segunda B', 'Tercera A', 'Tercera B', '4a "A" (Grup 6)', '4a "B" (Grup 5)'],
        'Preferente': ['Segunda B', 'Tercera A', 'Tercera B', '4a "A" (Grup 6)', '4a "B" (Grup 5)'],
        'Segunda B': ['Tercera A', 'Tercera B', '4a "A" (Grup 6)', '4a "B" (Grup 5)'],
        'Tercera A': ['Tercera B', '4a "A" (Grup 6)', '4a "B" (Grup 5)'],
        'Tercera B': ['4a "A" (Grup 6)', '4a "B" (Grup 5)'],
        '4a "A" (Grup 6)': ['4a "B" (Grup 5)'],
        '4a "B" (Grup 5)': [],
        'Veteranos 4a B': []
    };

    const renderHierarchySection = (title, teamsList) => {
        const sectionsHtml = teamsList.map(tn => {
            const nextMatches = mockData.calendar.filter(m => m.team === tn && !m.played)
                              .sort((a,b) => new Date(a.date) - new Date(b.date))
                              .filter(m => {
                                  const today = new Date();
                                  today.setHours(0,0,0,0);
                                  return new Date(m.date) >= today;
                              })
                              .slice(0, 4);

            if (nextMatches.length === 0) return ';
            
            const matchIdsArr = nextMatches.map(m => `'${m.id}'`).join(',');

            // Get all special callups across the system to find "loans"
            const allExtraPlayersIds = [];
            femaleTeams.concat(maleTeams).forEach(otherTn => {
                if (otherTn === tn) return; // Ignore self
                const otherExtras = JSON.parse(localStorage.getItem('extraPlayersInTeam_' + otherTn) || '[]');
                otherExtras.forEach(id => allExtraPlayersIds.push(id));
            });

            // Get standard team players, but EXCLUDE those who have been loaned to ANOTHER team
            // AND for female teams, ONLY include players with gender: 'F'
            const isFemaleTeam = tn.toLowerCase().includes('femenina');
            let teamPlayers = mockData.users.filter(u => {
                const isMyTeam = (u.team === tn || u.secondary_team === tn || u.veteran_team === tn);
                const isLoanedElsewhere = allExtraPlayersIds.some(id => id == u.id);
                const genderMatch = isFemaleTeam ? (u.gender === 'F') : true;
                return u.role === 'player' && isMyTeam && !isLoanedElsewhere && genderMatch;
            });
            
            // Get special callups stored in localStorage for THIS specific team
            const isSpecialPlayer = {};
            const extraPlayersInTeam = JSON.parse(localStorage.getItem('extraPlayersInTeam_' + tn) || '[]');
            extraPlayersInTeam.forEach(pid => {
                const ep = mockData.users.find(u => u.id == pid);
                if (ep && !teamPlayers.some(tp => tp.id == ep.id)) {
                    teamPlayers.push(ep);
                    isSpecialPlayer[ep.id] = true;
                }
            });

            // Ensure players assigned specifically to these matches are also in the list
            nextMatches.forEach(m => {
                const call = callupData[m.id] || {selected:[], reserve:[]};
                const sIds = Array.isArray(call) ? call : (call.selected || []);
                const rIds = Array.isArray(call) ? [] : (call.reserve || []);
                [...sIds, ...rIds].forEach(sid => {
                    if (!teamPlayers.some(tp => tp.id == sid)) {
                        const p = mockData.users.find(u => u.id == sid);
                        if (p) teamPlayers.push(p);
                    }
                });
            });

            // Headers
            let headersHtml = `<th style="text-align:left; padding-left:20px; color: #aaa; text-transform: uppercase; font-size: 0.75rem;">Jugador</th>`;
            nextMatches.forEach(m => {
                headersHtml += `
                    <th style="min-width: 140px; text-align: center; border-left: 1px solid #333;">
                        <div style="font-size: 0.85rem; color: #fff; margin-bottom:2px;">vs ${m.opponent}</div>
                        <div style="font-size: 0.65rem; color: #777; font-weight:normal;">${m.date} | ${m.jornada}</div>
                    </th>
                `;
            });

            // Rows
            let rowsHtml = teamPlayers.map(p => {
                const isSpecial = isSpecialPlayer[p.id];
                const isLoan = p.team !== tn;
                let cellsHtml = `
                    <td style="font-weight: 500; font-size: 0.9rem; padding: 12px 20px; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid #222;">
                        ${isSpecial ? `<span style="cursor:pointer; color: #f44336; font-size: 1.4rem; font-weight: bold; line-height: 1;" onclick="window.removeSpecialCallup('${tn}', '${p.id}')">&times;</span>` : '}
                        <div style="display: flex; flex-direction: column;">
                            <span style="font-weight: 600; color:#fff;">${p.name}</span>
                            ${isLoan ? `<span style="font-size: 0.65rem; color: var(--color-primary); background: rgba(211,47,47,0.1); padding: 1px 6px; border-radius: 4px; display: inline-block; width: fit-content; margin-top:3px;">${p.team}</span>` : '}
                        </div>
                    </td>
                `;
                nextMatches.forEach(match => {
                    const matchCallup = callupData[match.id] || { selected: [], reserve: [] };
                    const playerAvail = (availData[p.id] || {})[match.id] || 'pending';
                    const currentSelected = Array.isArray(matchCallup) ? matchCallup : (matchCallup.selected || []);
                    const currentReserve = Array.isArray(matchCallup) ? [] : (matchCallup.reserve || []);
                    const isSelected = currentSelected.some(sid => sid == p.id);
                    const isReserve = currentReserve.some(rid => rid == p.id);

                    let statusColor = '#555';
                    if (playerAvail === 'yes') statusColor = '#4caf50';
                    if (playerAvail === 'no') statusColor = '#f44336';

                    cellsHtml += `
                        <td style="text-align: center; border-left: 1px solid #222; background: rgba(255,255,255,0.01); padding: 12px 10px; border-bottom: 1px solid #222;">
                            <div style="display: flex; justify-content: center; gap: 10px;">
                                <label style="cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:3px;">
                                    <input type="radio" name="callup-${match.id}-${p.id}" value="S" ${isSelected ? 'checked' : '} style="accent-color: var(--color-primary);">
                                    <span style="font-size:0.6rem; color:${isSelected ? 'var(--color-primary)' : '#666'}; font-weight:bold;">TIT</span>
                                </label>
                                <label style="cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:3px;">
                                    <input type="radio" name="callup-${match.id}-${p.id}" value="R" ${isReserve ? 'checked' : '} style="accent-color: #ff9800;">
                                    <span style="font-size:0.6rem; color:${isReserve ? '#ff9800' : '#666'}; font-weight:bold;">RES</span>
                                </label>
                                <label style="cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:3px;">
                                    <input type="radio" name="callup-${match.id}-${p.id}" value="N" ${(!isSelected && !isReserve) ? 'checked' : '} style="accent-color: #333;">
                                    <span style="font-size:0.6rem; color:#444;">-</span>
                                </label>
                            </div>
                        </td>
                    `;
                });
                return `<tr>${cellsHtml}</tr>`;
            }).join(');

            // Special Callup Logic (Only for the NEXT matchday)
            const nextMatch = nextMatches[0];
            const lowerTeams = teamHierarchy[tn] || [];
            const isFemaleHierarchy = tn.toLowerCase().includes('femenina');
            
            const eligiblePlayers = mockData.users.filter(u => {
                const isPlayer = u.role === 'player' || (!u.role && u.password === '123' && u.username !== 'admin');
                const isInLowerTeam = lowerTeams.includes(u.team);
                const isNotAlreadyInList = !teamPlayers.some(tp => tp.id == u.id);
                // Si el equipo destino es femenino, solo permitir jugadoras (gender: F)
                const genderMatch = isFemaleHierarchy ? (u.gender === 'F') : true;
                return isPlayer && isInLowerTeam && isNotAlreadyInList && genderMatch;
            });

            let specialCallupHtml = ';
            if (eligiblePlayers.length > 0 && nextMatch) {
                const selectId = `special-callup-${tn.replace(/[^a-zA-Z0-9]/g, '_')}`;
                specialCallupHtml = `
                    <div style="margin: 0 20px 15px; display: flex; align-items: center; gap: 15px; background: rgba(211,47,47,0.05); padding:10px 15px; border-radius: 6px; border: 1px dashed var(--color-primary);">
                        <div style="flex:1;">
                           <div style="font-size:0.65rem; color:var(--color-primary); font-weight:bold; margin-bottom:4px; text-transform:uppercase;">Refor Especial - Siguiente Jornada (${nextMatch.jornada})</div>
                            <select id="${selectId}" class="form-control" style="background:#111; color:#fff; border:1px solid #444; font-size:0.85rem; height:34px; padding:0 10px;">
                                <option value="">+ Selecciona jugadora a pujar categoria...</option>
                                ${eligiblePlayers.map(ep => `<option value="${ep.id}">${ep.name} (${ep.team})</option>`).join(')}
                            </select>
                        </div>
                        <button class="btn btn-outline" style="padding: 0 20px; height:34px; font-size:0.75rem; align-self:flex-end;" onclick="window.addSpecialCallup('${tn}', '${selectId}')">Afegir</button>
                    </div>
                `;
            }

            return `
                <div id="callup-${tn.replace(/\s+/g, ')}" class="dash-card" style="padding: 0; overflow: hidden; margin-bottom: 40px; border: 1px solid #333;">
                    <div style="padding: 15px 20px; border-bottom: 1px solid #333; display: flex; justify-content: space-between; align-items: center; background: rgba(0,0,0,0.2);">
                        <div>
                            <h3 style="margin: 0; color: #fff; text-transform: uppercase; font-size: 1.1rem; letter-spacing: 0.5px;">${tn}</h3>
                        </div>
                        <button class="btn btn-primary" style="padding: 6px 20px; font-size: 0.85rem;" onclick="window.saveMultiCallup([${matchIdsArr}], '${tn}')">
                            <i class="fas fa-check" style="margin-right:8px;"></i> Guardar Convocatria
                        </button>
                    </div>
                    <div style="padding-top:15px;">
                        ${specialCallupHtml}
                    </div>
                    <div style="overflow-x: auto;">
                        <table class="data-table" style="margin: 0; width: 100%;">
                            <thead><tr style="background: rgba(255,255,255,0.02);">${headersHtml}</tr></thead>
                            <tbody>${rowsHtml}</tbody>
                        </table>
                    </div>
                </div>
            `;
        }).join(');

        return `
            <div style="margin-bottom: 60px;">
                <h2 style="font-size: 1.6rem; color: var(--color-primary); margin-bottom: 25px; display: flex; align-items: center; gap: 15px;">
                    <span style="width: 40px; height: 2px; background: var(--color-primary);"></span>
                    ${title}
                </h2>
                ${sectionsHtml || `<p class="text-gray" style="padding-left: 55px;">No hi ha partits programats per a aquesta secci.</p>`}
            </div>
        `;
    };

    content.innerHTML = `
        <div style="animation: fadeIn 0.5s ease-out;">
            ${renderHierarchySection('VNCLES FEMENINA (DHF / PNF)', femaleTeams)}
            ${renderHierarchySection('VNCLES ESTRUCTURA MASCULINA', maleTeams)}
        </div>
    `;

    window.addSpecialCallup = (teamName, selectId) => {
        const val = document.getElementById(selectId).value;
        if (!val) return;
        
        const extraList = JSON.parse(localStorage.getItem('extraPlayersInTeam_' + teamName) || '[]');
        if (!extraList.some(id => id == val)) {
            extraList.push(val);
            localStorage.setItem('extraPlayersInTeam_' + teamName, JSON.stringify(extraList));
            
            // Sincronizar con Firebase
            if (window.db) {
                window.db.collection('extraPlayers').doc(teamName).set({ ids: extraList, updatedAt: Date.now() })
                    .then(() => console.log('Refuerzo especial guardado en Firebase'))
                    .catch(e => console.error('Error al guardar refuerzo en Firebase:', e));
            }
        }
        renderCoachCallups();
    };

    window.removeSpecialCallup = (teamName, playerId) => {
        if (!confirm('Eliminar este jugador de la convocatoria especial?')) return;
        let extraList = JSON.parse(localStorage.getItem('extraPlayersInTeam_' + teamName) || '[]');
        extraList = extraList.filter(id => id != playerId);
        localStorage.setItem('extraPlayersInTeam_' + teamName, JSON.stringify(extraList));

        // Sincronizar con Firebase
        if (window.db) {
            window.db.collection('extraPlayers').doc(teamName).set({ ids: extraList, updatedAt: Date.now() })
                .then(() => console.log('Refuerzo especial eliminado en Firebase'))
                .catch(e => console.error('Error al eliminar refuerzo en Firebase:', e));
        }

        renderCoachCallups();
    };

    window.saveMultiCallup = (matchIds, teamName) => {
        let allCallups = JSON.parse(localStorage.getItem('teamCallups') || '{}');
        
        matchIds.forEach(matchId => {
            const selected = [];
            const reserve = [];
            const inputs = document.querySelectorAll(`input[name^="callup-${matchId}-"]:checked`);
            inputs.forEach(input => {
                const playerId = input.name.split('-')[2]; // Mantener como string/id original
                if (input.value === 'S') selected.push(playerId);
                else if (input.value === 'R') reserve.push(playerId);
            });
            allCallups[matchId] = { selected, reserve };
        });

        localStorage.setItem('teamCallups', JSON.stringify(allCallups));
        
        // Sincronizar con Firebase
        if (window.db) {
            // Guardamos las convocatorias agruperas por equipo en Firebase
            const teamMatches = {};
            matchIds.forEach(id => { teamMatches[id] = allCallups[id]; });
            
            window.db.collection('callups').doc(teamName.replace(/\//g, '_')).set({
                matches: teamMatches,
                updatedAt: Date.now()
            })
            .then(() => console.log('Convocatorias sincronizadas en Firebase'))
            .catch(e => console.error('Error al sincronizar convocatoria:', e));
        }

        alert(`Convocatorias guardadas correctamente para ${teamName}`);
        renderCoachCallups(); // Refresh to update highlights
    };
}

function renderMyCallup() {
    const content = document.getElementById('contentArea');
    const user = Auth.getCurrentUser();
    
    let myTeams = [user.team];
    if (user.secondary_team) myTeams.push(user.secondary_team);
    if (user.veteran_team) myTeams.push(user.veteran_team);
    myTeams = [...new Set(myTeams.filter(t => t && t !== 'Sin Equipo'))];

    const today = new Date();
    today.setHours(0,0,0,0);

    let html = ';

    myTeams.forEach(tName => {
        let teamMatches = mockData.calendar.filter(m => m.team === tName && !m.played);
        teamMatches.sort((a,b) => new Date(a.date) - new Date(b.date));
        const m = teamMatches.find(match => new Date(match.date) >= today);

        if (!m) return;

        const callupData = JSON.parse(localStorage.getItem('teamCallups') || '{}');
        const matchCallup = callupData[m.id] || { selected: [], reserve: [] };
        
        const sIds = Array.isArray(matchCallup) ? matchCallup : (matchCallup.selected || []);
        const rIds = Array.isArray(matchCallup) ? [] : (matchCallup.reserve || []);

        const isS = sIds.some(sid => sid == user.id);
        const isR = rIds.some(rid => rid == user.id);
        
        const cardColor = isS ? '#4caf50' : (isR ? '#ff9800' : '#f44336');
        const statusText = isS ? t('conv_regular') : (isR ? t('conv_reserve') : t('you_are_not_called'));

        html += `
            <div class="dash-card" style="border-top: 4px solid ${cardColor};">
                <div style="font-size:0.75rem; color:#888; text-transform:uppercase; font-weight:bold; margin-bottom:10px;">${t(tName)}</div>
                <h3 style="margin: 0; color: #fff;">Prxima Convocatoria: vs ${m.opponent}</h3>
                <p class="text-gray" style="margin-bottom: 25px;">${m.date}  ${m.time} h (${m.location === 'Fuera' ? t('away_loc') : t('home_loc')})</p>
                
                <div style="text-align: center; padding: 40px 20px; background: rgba(255,255,255,0.02); border-radius: 12px; border: 1px dashed #333;">
                    <div style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 2px; color: #888; margin-bottom: 10px;">Estado de convocatoria</div>
                    <div style="font-size: 2.2rem; font-weight: 800; color: ${cardColor}; margin-bottom: 15px;">${statusText}</div>
                    ${m.location === 'Casa' && (isS || isR) ? `<p style="font-size: 0.9rem; color: #ff9800;"><i class="fas fa-hammer"></i> ${t('montaje_info')}</p>` : '}
                </div>
                
                <div style="margin-top: 25px; display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                    <div style="background: rgba(0,0,0,0.2); padding: 15px; border-radius: 8px;">
                        <h4 style="margin: 0 0 10px 0; font-size: 0.85rem; color: #888;">${t('location')}</h4>
                        <p style="margin: 0; font-weight: 600;">${m.venue || '-'}</p>
                    </div>
                    <div style="background: rgba(0,0,0,0.2); padding: 15px; border-radius: 8px;">
                        <h4 style="margin: 0 0 10px 0; font-size: 0.85rem; color: #888;">Uniformidad</h4>
                        <p style="margin: 0; font-weight: 600;">Oficial Falcons SBD</p>
                    </div>
                </div>
            </div>
        `;
    });

    content.innerHTML = html || `<div class="dash-card"><p class="text-gray">${t('no_upcoming_callups')}</p></div>`;
}

function renderPlayerAvailability() {
    const content = document.getElementById('contentArea');
    const user = Auth.getCurrentUser();
    
    let myTeams = [user.team];
    if (user.secondary_team) myTeams.push(user.secondary_team);
    if (user.veteran_team) myTeams.push(user.veteran_team);
    myTeams = [...new Set(myTeams.filter(t => t && t !== 'Sin Equipo'))];

    const today = new Date();
    today.setHours(0,0,0,0);
    
    // Find next 4 matches for all my teams
    let upcomingMatches = mockData.calendar.filter(m => myTeams.includes(m.team) && !m.played && new Date(m.date) >= today)
                          .sort((a,b) => new Date(a.date) - new Date(b.date))
                          .slice(0, 4);

    if (upcomingMatches.length === 0) {
        content.innerHTML = `<div class="dash-card"><p class="text-gray">No hay partidos prximos programados.</p></div>`;
        return;
    }

    const availData = JSON.parse(localStorage.getItem('playerAvailability') || '{}')[user.id] || {};
    
    let listHtml = upcomingMatches.map(m => {
        const currentVal = availData[m.id] || 'pending';
        return `
            <div class="dash-card" style="margin-bottom: 15px; display: flex; justify-content: space-between; align-items: center; border-left: 4px solid ${currentVal === 'yes' ? '#4caf50' : currentVal === 'no' ? '#f44336' : '#555'};">
                <div style="flex: 1;">
                    <div style="font-size: 0.7rem; color: var(--color-primary); font-weight: bold; margin-bottom: 5px;">${t(m.team)}  ${m.jornada}</div>
                    <div style="font-weight: 600; font-size: 1.1rem;">vs ${m.opponent}</div>
                    <div class="text-gray" style="font-size: 0.85rem;">${m.date}  ${m.time} h</div>
                </div>
                <div style="display: flex; gap: 15px;">
                    <label style="display: flex; flex-direction: column; align-items: center; gap: 5px; cursor: pointer;">
                        <input type="radio" name="avail-${m.id}" value="yes" ${currentVal === 'yes' ? 'checked' : '} style="width: 20px; height: 20px; accent-color: #4caf50;">
                        <span style="font-size: 0.7rem; font-weight: bold; color: ${currentVal === 'yes' ? '#4caf50' : '#888'};">S</span>
                    </label>
                    <label style="display: flex; flex-direction: column; align-items: center; gap: 5px; cursor: pointer;">
                        <input type="radio" name="avail-${m.id}" value="no" ${currentVal === 'no' ? 'checked' : '} style="width: 20px; height: 20px; accent-color: #f44336;">
                        <span style="font-size: 0.7rem; font-weight: bold; color: ${currentVal === 'no' ? '#f44336' : '#888'};">NO</span>
                    </label>
                </div>
            </div>
        `;
    }).join(');

    content.innerHTML = `
        <div class="dash-card">
            <h3 style="margin-bottom: 10px;">${t('avail_p')}</h3>
            <p class="text-gray" style="margin-bottom: 25px; font-size: 0.9rem;">Indica tu disponibilidad para los prximos encuentros para que el entrenador pueda realizar la convocatoria.</p>
            ${listHtml}
            <div style="margin-top: 30px; text-align: center;">
                <button class="btn btn-primary" onclick="window.saveAvailability()" style="padding: 12px 40px; font-weight: bold;">Confirmar Disponibilidad</button>
            </div>
        </div>
    `;

    window.saveAvailability = () => {
        let allAvails = JSON.parse(localStorage.getItem('playerAvailability') || '{}');
        let myAvails = allAvails[user.id] || {};
        
        upcomingMatches.forEach(m => {
            const input = document.querySelector(`input[name="avail-${m.id}"]:checked`);
            if (input) myAvails[m.id] = input.value;
        });

        allAvails[user.id] = myAvails;
        localStorage.setItem('playerAvailability', JSON.stringify(allAvails));
        alert('Disponibilidad guardada correctamente.');
        renderPlayerAvailability();
    };
}

function renderPlayerCompetitions() {
    const content = document.getElementById('contentArea');
    const user = Auth.getCurrentUser();
    
    let html = `
        <div class="dash-card">
            <h3 style="margin-bottom: 20px;">Lligues i Competicions (U21 / Youth)</h3>
            <div style="background: rgba(255,255,255,0.03); padding: 20px; border-radius: 12px; border: 1px solid #333;">
                <p>Aqu se mostrarn las convocatorias de concentraciones y torneos especficos para las categoras de formacin y veteranos.</p>
                ${user.competitions ? `<div style="margin-top:20px; color:var(--color-primary); font-weight:bold;">Tus Competiciones: ${user.competitions.join(', ')}</div>` : '}
            </div>
        </div>
    `;
    content.innerHTML = html;
}

function getCoachFormsHTML() {
    return '; // Forms are now modals
}

window.toggleNewPlayerForm = () => {
    const modalHtml = `
        <div id="newPlayerModal" class="dash-card" style="position:fixed; top:50%; left:50%; transform:translate(-50%, -50%); width: 750px; max-width:95%; z-index:1001; box-shadow: 0 0 50px rgba(0,0,0,0.9); border: 2px solid var(--color-primary); display:flex; flex-direction:column; padding:0; overflow:hidden; max-height:90vh; background: #111;">
            <div style="padding: 20px 25px; border-bottom: 1px solid #333; background: rgba(211,47,47,0.1); display: flex; justify-content: space-between; align-items: center;">
                <h3 style="margin: 0; color: var(--color-primary); text-transform: uppercase;">Afegeix Nou Jugador</h3>
                <i class="fas fa-times" style="cursor: pointer; color: #888;" onclick="document.getElementById('editPlayerModalOverlay').remove()"></i>
            </div>
            
            <div style="padding: 25px; overflow-y: auto; flex: 1;">
                <div style="font-size:0.75rem; text-transform:uppercase; color:var(--color-primary); font-weight:bold; margin-bottom:12px; border-bottom:1px solid #333; padding-bottom:5px;">Dades Personals</div>
                <div class="form-grid" style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; margin-bottom:10px;">
                    <div class="form-group"><label>Nombre</label><input type="text" id="pFirstName" class="form-control"></div>
                    <div class="form-group"><label>1r Cognom</label><input type="text" id="pLastName1" class="form-control"></div>
                    <div class="form-group"><label>2n Cognom</label><input type="text" id="pLastName2" class="form-control"></div>
                </div>
                <div class="form-grid" style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; margin-bottom:25px;">
                    <div class="form-group"><label>Sexe</label>
                        <select id="pGender" class="form-control" onchange="window.updateNewPlayerConditionalFields()">
                            <option value="M">Mascul</option>
                            <option value="F">Femen</option>
                        </select>
                    </div>
                    <div class="form-group"><label>Naixement</label><input type="date" id="pBirth" class="form-control" onchange="window.updateNewPlayerConditionalFields()"></div>
                </div>

                <div style="font-size:0.75rem; text-transform:uppercase; color:var(--color-primary); font-weight:bold; margin-bottom:12px; border-bottom:1px solid #333; padding-bottom:5px;">Equips i Llicncies</div>
                <div class="form-grid" style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; margin-bottom:15px;">
                    <div class="form-group">
                        <label>Equips Provincials</label>
                        <select id="pTeam" class="form-control">
                            <option value="Sin Equipo">Sin Equipo</option>
                            <option value="Tercera Nacional Masculina">Tercera Nacional Masculina</option>
                            <option value="Preferente">Preferente</option>
                            <option value="Segunda B">Segunda B</option>
                            <option value="Tercera A">Tercera A</option>
                            <option value="Tercera B">Tercera B</option>
                            <option value='4a "A" (Grup 6)'>4a "A" (Grup 6)</option>
                            <option value='4a "B" (Grup 5)'>4a "B" (Grup 5)</option>
                        </select>
                    </div>
                    <div class="form-group" id="pFemaleGroup" style="display:none;">
                        <label>Equips Femenins</label>
                        <select id="pFemaleTeam" class="form-control">
                            <option value="">Cap</option>
                            <option value="Divisin Honor Femenina">Divisin Honor Femenina</option>
                            <option value="Primera Nacional Femenina">Primera Nacional Femenina</option>
                            <option value="Copa Catalana Femenina">Copa Catalana Femenina</option>
                        </select>
                    </div>
                    <div class="form-group" id="pVeteranGroup" style="display:none;">
                        <label>Equip Veter</label>
                        <select id="pVeteranTeam" class="form-control">
                            <option value="">Cap</option>
                            <option value="Veteranos 4a B">Veteranos 4a B</option>
                        </select>
                    </div>
                </div>
                <div class="form-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom:25px;">
                    <div class="form-group"><label>Llicncia CAT</label><input type="text" id="pLicCat" class="form-control"></div>
                    <div class="form-group"><label>Llicncia ESP</label><input type="text" id="pLicEsp" class="form-control"></div>
                </div>

                <div style="font-size:0.75rem; text-transform:uppercase; color:var(--color-primary); font-weight:bold; margin-bottom:12px; border-bottom:1px solid #333; padding-bottom:5px;">Material Tcnic</div>
                <div class="form-grid" style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; margin-bottom:25px;">
                    <div class="form-group"><label>Fusta</label><input type="text" id="pBlade" class="form-control"></div>
                    <div class="form-group"><label>Goma Dreta</label><input type="text" id="pRubberFH" class="form-control"></div>
                    <div class="form-group"><label>Goma Revs</label><input type="text" id="pRubberBH" class="form-control"></div>
                </div>

                <div style="font-size:0.75rem; text-transform:uppercase; color:var(--color-primary); font-weight:bold; margin-bottom:12px; border-bottom:1px solid #333; padding-bottom:5px;">Accs Segur</div>
                <div class="form-grid" style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px;">
                    <div class="form-group"><label>Usuari</label><input type="text" id="pUser" class="form-control"></div>
                    <div class="form-group"><label>Contrasenya</label><input type="password" id="pPass" class="form-control" placeholder=""></div>
                    <div class="form-group"><label>Repetir</label><input type="password" id="pPassConfirm" class="form-control" placeholder=""></div>
                </div>

                <div style="font-size:0.75rem; text-transform:uppercase; color:var(--color-primary); font-weight:bold; margin-top:25px; margin-bottom:12px; border-bottom:1px solid #333; padding-bottom:5px;">Vincular Estadstiques Rendiment</div>
                <div class="form-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom:10px;">
                    <div class="form-group">
                        <label>Competicin (Dataset)</label>
                        <select id="new-statsTeam" class="form-control" onchange="window.updateNewStatsRecordDropdown(this.value)">
                            <option value="">-- No vinculat --</option>
                            ${Object.keys(mockData.rankings).filter(k => k !== 'meta').map(team => `<option value="${team}">${team}</option>`).join(')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Registro Jugador</label>
                        <select id="new-statsRecord" class="form-control">
                            <option value="">-- Selecciona registre --</option>
                        </select>
                    </div>
                </div>
            </div>

            <div style="padding: 15px 25px; border-top: 1px solid #333; background: rgba(0,0,0,0.3); display: flex; gap: 12px; justify-content: flex-end;">
                <button class="btn btn-outline" onclick="document.getElementById('editPlayerModalOverlay').remove()">Cancelar</button>
                <button class="btn btn-primary" style="padding: 8px 30px; font-weight:bold;" onclick="window.saveNewPlayer()">Guardar Jugador</button>
            </div>
        </div>
    `;

    const overlay = document.createElement('div');
    overlay.id = 'editPlayerModalOverlay';
    overlay.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.85); z-index:1000; backdrop-filter: blur(8px); display:flex; align-items:center; justify-content:center;';
    overlay.innerHTML = modalHtml;
    document.body.appendChild(overlay);

    window.updateNewPlayerConditionalFields = () => {
        const pGender = document.getElementById('pGender');
        const pBirth = document.getElementById('pBirth');
        if (!pGender || !pBirth) return;

        const gender = pGender.value;
        const birth = pBirth.value;
        const age = calculateAge(birth);
        
        const fGroup = document.getElementById('pFemaleGroup');
        const vGroup = document.getElementById('pVeteranGroup');
        
        if(fGroup) fGroup.style.display = (gender === 'F') ? 'block' : 'none';
        if(vGroup) vGroup.style.display = (typeof age === 'number' && age > 39) ? 'block' : 'none';
    };

    // Initialize fields
    window.updateNewPlayerConditionalFields();

    window.updateNewStatsRecordDropdown = (teamName) => {
        const recordSelect = document.getElementById('new-statsRecord');
        if (!recordSelect) return;
        recordSelect.innerHTML = '<option value="">-- Selecciona registre --</option>';
        if (!teamName || !mockData.rankings[teamName]) return;
        const records = mockData.rankings[teamName];
        Object.keys(records).forEach(key => {
            const r = records[key];
            const name = r.name || key;
            const opt = document.createElement('option');
            opt.value = key;
            opt.textContent = `${name} (${r.pj}pj, ${r.winrate || r.pct})`;
            recordSelect.appendChild(opt);
        });
    };
};

window.saveNewPlayer = () => {
    const firstName = document.getElementById('pFirstName').value;
    const lastName1 = document.getElementById('pLastName1').value;
    const lastName2 = document.getElementById('pLastName2').value;
    const fullName = `${firstName} ${lastName1} ${lastName2}`.trim();
    const user = document.getElementById('pUser').value;
    const pass = document.getElementById('pPass').value;
    const passConfirm = document.getElementById('pPassConfirm').value;
    const team = document.getElementById('pTeam').value;
    const birth = document.getElementById('pBirth').value;
    const gender = document.getElementById('pGender').value;
    
    if(!firstName || !lastName1 || !user || !pass || !team || !birth) return alert('Completa los campos obligatorios (Nombre, Primer Apellido, Usuario, Contrasenya, Equipo, Fecha)');
    if(pass !== passConfirm) return alert('Las contraseas no coinciden. Por favor, verifcalas.');

    const newUser = {
        id: Date.now(),
        firstName, lastName1, lastName2,
        gender, birthday: birth,
        name: fullName, username: user, password: pass, team: team,
        secondary_team: document.getElementById('pFemaleTeam')?.value || ',
        veteran_team: document.getElementById('pVeteranTeam')?.value || ',
        n_ficha_cat: document.getElementById('pLicCat').value,
        n_ficha_esp: document.getElementById('pLicEsp').value,
        blade: document.getElementById('pBlade').value,
        rubberFH: document.getElementById('pRubberFH').value,
        rubberBH: document.getElementById('pRubberBH').value,
        linkedStatsTeam: document.getElementById('new-statsTeam').value,
        linkedStatsId: document.getElementById('new-statsRecord').value,
        role: 'player'
    };

    mockData.users.push(newUser);
    localStorage.setItem('mockUsers', JSON.stringify(mockData.users));
    
    // Sincronizar con Firebase si est disponible
    if (window.db) {
        window.db.collection("users").doc(String(newUser.id)).set(newUser)
            .then(() => {
                console.log("Usuario guardado en Firebase");
                mockData.users = JSON.parse(localStorage.getItem('mockUsers')) || defaultUsers;
                loadView(Auth.getCurrentUser().role, currentView);
            })
            .catch(e => {
                console.error("Error al guardar en Firebase:", e);
                loadView(Auth.getCurrentUser().role, currentView);
            });
    } else {
        mockData.users = JSON.parse(localStorage.getItem('mockUsers')) || defaultUsers;
        loadView(Auth.getCurrentUser().role, currentView);
    }

    // Close modal
    const modal = document.getElementById('editPlayerModalOverlay');
    if (modal) modal.remove();
    
    alert('Nou jugador creat correctament.');
};

window.deletePlayer = (id) => {
    if(!confirm('Seguro que quieres eliminar este usuario?')) return;
    mockData.users = mockData.users.filter(u => u.id != id);
    localStorage.setItem('mockUsers', JSON.stringify(mockData.users));
    
    let deletedUsers = JSON.parse(localStorage.getItem('deletedUserIds') || '[]');
    if (!deletedUsers.includes(String(id))) deletedUsers.push(String(id));
    localStorage.setItem('deletedUserIds', JSON.stringify(deletedUsers));
    
    // Sincronizar con Firebase si est disponible
    if (window.db) {
        window.db.collection("users").doc(String(id)).delete()
            .then(() => console.log("Usuario eliminado de Firebase"))
            .catch(e => console.error("Error al eliminar de Firebase:", e));
    }

    loadView(Auth.getCurrentUser().role, currentView);
};

window.editPlayer = (id) => {
    const player = mockData.users.find(u => u.id == id);
    if (!player) return;

    const modalHtml = `
        <div id="editPlayerModal" class="dash-card" style="position:fixed; top:50%; left:50%; transform:translate(-50%, -50%); width: 750px; max-width:95%; z-index:1001; box-shadow: 0 0 50px rgba(0,0,0,0.9); border: 1px solid var(--color-primary); display:flex; flex-direction:column; padding:0; overflow:hidden; max-height:90vh; background: #121212;">
            <!-- Header -->
            <div style="padding: 20px 25px; border-bottom: 1px solid #333; background: rgba(211,47,47,0.05); display: flex; justify-content: space-between; align-items: center;">
                <h3 style="margin: 0; color: var(--color-primary); text-transform: uppercase; letter-spacing: 1px;">${t('edit_profile') || 'Editar Ficha'}</h3>
                <i class="fas fa-times" style="cursor: pointer; color: #888;" onclick="document.getElementById('editPlayerModalOverlay').remove()"></i>
            </div>
            
            <!-- Body (Scrollable) -->
            <div style="padding: 25px; overflow-y: auto; flex: 1;">
                <div style="font-size:0.7rem; text-transform:uppercase; color:var(--color-primary); font-weight:bold; margin-bottom:10px; border-bottom:1px solid #333; padding-bottom:5px;">Informacin Personal</div>
                <div class="form-grid" style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; margin-bottom:10px;">
                    <div class="form-group"><label style="font-size:0.7rem; color:#888;">Nombre</label><input type="text" id="edit-firstName" class="form-control" value="${player.firstName || '}"></div>
                    <div class="form-group"><label style="font-size:0.7rem; color:#888;">Primer Apellido</label><input type="text" id="edit-lastName1" class="form-control" value="${player.lastName1 || '}"></div>
                    <div class="form-group"><label style="font-size:0.7rem; color:#888;">Segundo Apellido</label><input type="text" id="edit-lastName2" class="form-control" value="${player.lastName2 || '}"></div>
                </div>
                <div class="form-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom:25px;">
                     <div class="form-group"><label style="font-size:0.7rem; color:#888;">Sexe</label>
                        <select id="edit-gender" class="form-control" onchange="window.updateEditDropdowns()">
                            <option value="M" ${player.gender === 'M' ? 'selected' : '}>Mascul</option>
                            <option value="F" ${player.gender === 'F' ? 'selected' : '}>Femen</option>
                        </select>
                    </div>
                    <div class="form-group"><label style="font-size:0.7rem; color:#888;">Nacimiento</label><input type="date" id="edit-pBirth" class="form-control" value="${player.birthday}" onchange="window.updateEditDropdowns()"></div>
                </div>

                <div style="font-size:0.7rem; text-transform:uppercase; color:var(--color-primary); font-weight:bold; margin-bottom:10px; border-bottom:1px solid #333; padding-bottom:5px;">Equips</div>
                <div class="form-grid" style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; margin-bottom:25px;">
                    <div class="form-group">
                        <label style="font-size:0.7rem; color:#888;">Equipo Principal</label>
                        <select id="edit-pTeam" class="form-control">
                            <option value="Sin Equipo">Sin Equipo</option>
                            <option value="Divisin Honor Femenina">Divisin Honor Femenina</option>
                            <option value="Primera Nacional Femenina">Primera Nacional Femenina</option>
                            <option value="Copa Catalana Femenina">Copa Catalana Femenina</option>
                            <option value="Tercera Nacional Masculina">Tercera Nacional Masculina</option>
                            <option value="Preferente">Preferente</option>
                            <option value="Segunda B">Segunda B</option>
                            <option value="Tercera A">Tercera A</option>
                            <option value="Tercera B">Tercera B</option>
                            <option value='4a "A" (Grup 6)'>4a "A" (Grup 6)</option>
                            <option value='4a "B" (Grup 5)'>4a "B" (Grup 5)</option>
                            <option value="Veteranos 4a B">Veteranos 4a B</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label style="font-size:0.7rem; color:#888;">Equipo Secundario</label>
                        <select id="edit-pSecondaryTeam" class="form-control">
                             <option value="">Cap</option>
                             <option value="Divisin Honor Femenina">Divisin Honor Femenina</option>
                             <option value="Primera Nacional Femenina">Primera Nacional Femenina</option>
                             <option value="Copa Catalana Femenina">Copa Catalana Femenina</option>
                             <option value="Tercera Nacional Masculina">Tercera Nacional Masculina</option>
                             <option value="Preferente">Preferente</option>
                             <option value="Segunda B">Segunda B</option>
                             <option value="Tercera A">Tercera A</option>
                             <option value="Tercera B">Tercera B</option>
                             <option value='4a "A" (Grup 6)'>4a "A" (Grup 6)</option>
                             <option value='4a "B" (Grup 5)'>4a "B" (Grup 5)</option>
                             <option value="Veteranos 4a B">Veteranos 4a B</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label style="font-size:0.7rem; color:#888;">Equip Veter</label>
                        <select id="edit-pVeteranTeam" class="form-control">
                             <option value="">Cap</option>
                             <option value="Divisin Honor Femenina">Divisin Honor Femenina</option>
                             <option value="Primera Nacional Femenina">Primera Nacional Femenina</option>
                             <option value="Copa Catalana Femenina">Copa Catalana Femenina</option>
                             <option value="Tercera Nacional Masculina">Tercera Nacional Masculina</option>
                             <option value="Preferente">Preferente</option>
                             <option value="Segunda B">Segunda B</option>
                             <option value="Tercera A">Tercera A</option>
                             <option value="Tercera B">Tercera B</option>
                             <option value='4a "A" (Grup 6)'>4a "A" (Grup 6)</option>
                             <option value='4a "B" (Grup 5)'>4a "B" (Grup 5)</option>
                             <option value="Veteranos 4a B">Veteranos 4a B</option>
                        </select>
                    </div>
                </div>

                <div style="font-size:0.7rem; text-transform:uppercase; color:var(--color-primary); font-weight:bold; margin-bottom:10px; border-bottom:1px solid #333; padding-bottom:5px;">Credenciales y Licencias</div>
                <div class="form-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; margin-bottom:25px;">
                    <div class="form-group"><label style="font-size:0.7rem; color:#888;">Usuario</label><input type="text" id="edit-pUser" class="form-control" value="${player.username}"></div>
                    <div class="form-group"><label style="font-size:0.7rem; color:#888;">Contrasenya</label><input type="password" id="edit-pPass" class="form-control" value="${player.password}"></div>
                    <div class="form-group"><label style="font-size:0.7rem; color:#888;">Lic. CAT</label><input type="text" id="edit-pLicCat" class="form-control" value="${player.n_ficha_cat || '}"></div>
                    <div class="form-group"><label style="font-size:0.7rem; color:#888;">Lic. ESP</label><input type="text" id="edit-pLicEsp" class="form-control" value="${player.n_ficha_esp || '}"></div>
                </div>

                <div style="font-size:0.7rem; text-transform:uppercase; color:var(--color-primary); font-weight:bold; margin-bottom:10px; border-bottom:1px solid #333; padding-bottom:5px;">Material Tcnico</div>
                <div class="form-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin-bottom:25px;">
                    <div class="form-group"><label style="font-size:0.7rem; color:#888;">Madera</label><input type="text" id="edit-pBlade" class="form-control" value="${player.blade || '}"></div>
                    <div class="form-group"><label style="font-size:0.7rem; color:#888;">Derecha</label><input type="text" id="edit-pRubberFH" class="form-control" value="${player.rubberFH || '}"></div>
                    <div class="form-group"><label style="font-size:0.7rem; color:#888;">Revs</label><input type="text" id="edit-pRubberBH" class="form-control" value="${player.rubberBH || '}"></div>
                </div>

                <div style="font-size:0.7rem; text-transform:uppercase; color:var(--color-primary); font-weight:bold; margin-bottom:10px; border-bottom:1px solid #333; padding-bottom:5px;">Vincular Estadstiques (Manual)</div>
                <div class="form-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                    <div class="form-group">
                        <label style="font-size:0.7rem; color:#888;">Competicin / Equipo</label>
                        <select id="edit-statsTeam" class="form-control" onchange="window.updateStatsRecordDropdown(this.value)">
                            <option value="">-- No vinculat --</option>
                            ${Object.keys(mockData.rankings).filter(k => k !== 'meta').map(team => `<option value="${team}" ${player.linkedStatsTeam === team ? 'selected' : '}>${team}</option>`).join(')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label style="font-size:0.7rem; color:#888;">Registre del Rnquing</label>
                        <select id="edit-statsRecord" class="form-control">
                            <option value="">-- Selecciona registre --</option>
                        </select>
                    </div>
                </div>
            </div>

            <!-- Footer (Fixed) -->
            <div style="padding: 15px 25px; border-top: 1px solid #333; background: rgba(0,0,0,0.3); display: flex; gap: 12px; justify-content: flex-end;">
                <button class="btn btn-outline" style="padding: 8px 20px;" onclick="document.getElementById('editPlayerModalOverlay').remove()">Cancelar</button>
                <button class="btn btn-primary" style="padding: 8px 30px; font-weight: bold;" onclick="window.savePlayerEdit('${id}')">
                    <i class="fas fa-save" style="margin-right: 8px;"></i> Guardar Ficha
                </button>
            </div>
        </div>
    `;

    const overlay = document.createElement('div');
    overlay.id = 'editPlayerModalOverlay';
    overlay.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.85); z-index:1000; backdrop-filter: blur(5px);';
    overlay.innerHTML = modalHtml;
    document.body.appendChild(overlay);

    document.getElementById('edit-pTeam').value = player.team || 'Sin Equipo';
    document.getElementById('edit-pSecondaryTeam').value = player.secondary_team || ';
    if(document.getElementById('edit-pVeteranTeam')) {
        document.getElementById('edit-pVeteranTeam').value = player.veteran_team || ';
    }
    
    
    // Call immediately to assert initial state validation
    if (window.updateEditDropdowns) window.updateEditDropdowns();

    // Stats link population
    window.updateStatsRecordDropdown = (teamName) => {
        const recordSelect = document.getElementById('edit-statsRecord');
        if (!recordSelect) return;
        recordSelect.innerHTML = '<option value="">-- Selecciona registre --</option>';
        if (!teamName || !mockData.rankings[teamName]) return;
        
        const records = mockData.rankings[teamName];
        Object.keys(records).forEach(key => {
            const r = records[key];
            const name = r.name || key;
            const opt = document.createElement('option');
            opt.value = key;
            opt.textContent = `${name} (${r.pj}pj, ${r.winrate || r.pct})`;
            if (player.linkedStatsId == key) opt.selected = true;
            recordSelect.appendChild(opt);
        });
    };
    if (player.linkedStatsTeam) window.updateStatsRecordDropdown(player.linkedStatsTeam);
};

window.updateEditDropdowns = () => {
    const genderSelect = document.getElementById('edit-gender');
    const birthInput = document.getElementById('edit-pBirth');
    const isFemale = genderSelect && genderSelect.value === 'F';
    
    let age = 0;
    if (birthInput && birthInput.value) {
        const currentYear = new Date().getFullYear();
        age = currentYear - new Date(birthInput.value).getFullYear(); 
    }
    const isVeteran = age >= 40;

    const femaleTeams = ['Divisin Honor Femenina', 'Primera Nacional Femenina', 'Copa Catalana Femenina'];
    const veteranTeams = ['Veteranos 4a B'];

    const selects = ['edit-pTeam', 'edit-pSecondaryTeam', 'edit-pVeteranTeam'];

    selects.forEach(selId => {
        const sel = document.getElementById(selId);
        if(!sel) return;
        Array.from(sel.options).forEach(opt => {
            const team = opt.value;
            if (femaleTeams.includes(team)) {
                opt.disabled = !isFemale;
                if (!isFemale && opt.selected && team !== ') sel.value = (selId === 'edit-pTeam') ? 'Sin Equipo' : ';
            }
            if (veteranTeams.includes(team)) {
                opt.disabled = !isVeteran;
                if (!isVeteran && opt.selected && team !== ') sel.value = (selId === 'edit-pTeam') ? 'Sin Equipo' : ';
            }
        });
    });
};

window.savePlayerEdit = (id) => {
    const player = mockData.users.find(u => u.id == id);
    if (!player) return;

    player.firstName = document.getElementById('edit-firstName').value;
    player.lastName1 = document.getElementById('edit-lastName1').value;
    player.lastName2 = document.getElementById('edit-lastName2').value;
    player.name = `${player.firstName} ${player.lastName1} ${player.lastName2}`.trim();
    player.gender = document.getElementById('edit-gender').value;
    player.birthday = document.getElementById('edit-pBirth').value;
    player.team = document.getElementById('edit-pTeam').value;
    player.secondary_team = document.getElementById('edit-pSecondaryTeam').value;
    const vSelect = document.getElementById('edit-pVeteranTeam');
    if (vSelect) {
        player.veteran_team = vSelect.value;
    } else {
        player.veteran_team = '; // Clear if hidden or age < 40
    }
    player.n_ficha_cat = document.getElementById('edit-pLicCat').value;
    player.n_ficha_esp = document.getElementById('edit-pLicEsp').value;
    
    // Stats linking
    player.linkedStatsTeam = document.getElementById('edit-statsTeam').value;
    player.linkedStatsId = document.getElementById('edit-statsRecord').value;
    
    // Technical Equipment
    player.blade = document.getElementById('edit-pBlade').value;
    player.rubberFH = document.getElementById('edit-pRubberFH').value;
    player.rubberBH = document.getElementById('edit-pRubberBH').value;

    localStorage.setItem('mockUsers', JSON.stringify(mockData.users));
    
    // Sincronizar con Firebase si est disponible
    if (window.db) {
        window.db.collection("users").doc(String(player.id)).set(player)
            .then(() => {
                console.log("Informacin actualizada en Firebase");
                mockData.users = JSON.parse(localStorage.getItem('mockUsers')) || defaultUsers;
                loadView(Auth.getCurrentUser().role, currentView);
            })
            .catch(e => {
                console.error("Error al actualizar en Firebase:", e);
                loadView(Auth.getCurrentUser().role, currentView);
            });
    } else {
        mockData.users = JSON.parse(localStorage.getItem('mockUsers')) || defaultUsers;
        loadView(Auth.getCurrentUser().role, currentView);
    }
    
    const modal = document.getElementById('editPlayerModalOverlay');
    if (modal) modal.remove();
    alert('Informacin tcnica y personal actualizada.');
};

function renderCallupsSummary() {
    const content = document.getElementById('contentArea');
    const pageTitle = document.getElementById('pageTitle');
    pageTitle.textContent = t('nav_callups_summary');
    
    const callupData = JSON.parse(localStorage.getItem('teamCallups') || '{}');
    
    // Find Jornada for DHF
    const dhfMatch = mockData.calendar.find(m => m.team === 'Divisin Honor Femenina' && !m.played && new Date(m.date) >= new Date().setHours(0,0,0,0));
    const mainJornada = dhfMatch ? (dhfMatch.jornada.match(/\d+/) ? dhfMatch.jornada.match(/\d+/)[0] : 'XX') : 'XX';

    let summaryHtml = `<div id="pdf-export-container"><div id="callups-section" data-jornada="${mainJornada}">`;
    
    const summaryTeams = [
        'Divisin Honor Femenina', 'Primera Nacional Femenina', 'Copa Catalana Femenina',
        'Tercera Nacional Masculina', 'Preferente', 'Segunda B', 'Tercera A', 'Tercera B',
        '4a "A" (Grup 6)', '4a "B" (Grup 5)', 'Veteranos 4a B'
    ];
    
    summaryTeams.forEach(tn => {
        const nextMatch = mockData.calendar.filter(m => m.team === tn && !m.played)
                          .sort((a,b) => new Date(a.date) - new Date(b.date))
                          .find(m => new Date(m.date) >= new Date().setHours(0,0,0,0));
        
        if (!nextMatch) return;
        
        const call = callupData[nextMatch.id] || { selected: [], reserve: [] };
        const selectedIds = Array.isArray(call) ? call : (call.selected || []);
        const reserveIds = Array.isArray(call) ? [] : (call.reserve || []);

        const pNames = selectedIds.map(sid => mockData.users.find(u => u.id == sid)?.name || sid).join(', ');
        const rNames = reserveIds.map(rid => mockData.users.find(u => u.id == rid)?.name || rid).join(', ');

        summaryHtml += `
            <div class="summary-team-block" style="margin-bottom: 30px; border-left: 5px solid #d32f2f; padding-left: 15px; page-break-inside: avoid; background: rgba(255,255,255,0.03); padding: 15px; border-radius: 8px;">
                <h3 style="margin: 0 0 8px 0; color: #d32f2f; text-transform: uppercase; font-size: 1.2rem;">${tn}</h3>
                <p style="margin: 0 0 10px 0; font-weight: bold; font-size: 1rem; color:#fff;">
                    ${nextMatch.jornada ? `(${nextMatch.jornada}) ` : '}vs ${nextMatch.opponent}  ${nextMatch.date}  ${nextMatch.time}h (${nextMatch.venue || '-'})
                </p>
                <div style="background: rgba(0,0,0,0.2); padding: 12px; border-radius: 6px; border: 1px solid #333;">
                    <div style="margin-bottom: 5px;"><strong style="color:var(--color-primary);">Jugadors:</strong> <span style="color:#fff;">${pNames || '---'}</span></div>
                    ${rNames ? `<div><strong style="color:#888;">Reserves:</strong> <span style="color:#aaa; font-style:italic;">${rNames}</span></div>` : '}
                </div>
            </div>
        `;
    });
    
    summaryHtml += '</div></div>';
    
    content.innerHTML = `
        <div class="dash-card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px; border-bottom: 1px solid #333; padding-bottom: 15px;">
                <h3 style="margin: 0;">${t('nav_callups_summary')}</h3>
                <button class="btn btn-primary" onclick="window.exportCallupsPDF()" style="display: flex; align-items: center; gap: 8px;">
                    <i class="fas fa-file-pdf"></i> Exportar PDF Oficial
                </button>
            </div>
            <div style="padding: 10px; color: white;">
                ${summaryHtml}
            </div>
        </div>
    `;
}

// THE ROBUST PDF EXPORT (Built from scratch to avoid blank/theme issues)
window.exportCallupsPDF = async function() {
    const btn = document.querySelector('button[onclick*="exportCallupsPDF"]');
    const callupData = JSON.parse(localStorage.getItem('teamCallups') || '{}');
    const today = new Date().setHours(0,0,0,0);
    
    const teams = [
        'Divisin Honor Femenina', 'Primera Divisin Femenina', 'Copa Catalana Femenina',
        'Tercera Nacional Masculina', 'Preferente', 'Segunda B', 'Tercera A', 'Tercera B',
        '4a "A" (Grup 6)', '4a "B" (Grup 5)', 'Veteranos 4a B'
    ];

    // Find Jornada
    const dhf = mockData.calendar.find(m => m.team === 'Divisin Honor Femenina' && !m.played && new Date(m.date) >= today);
    const jNum = dhf ? (dhf.jornada.match(/\d+/) ? dhf.jornada.match(/\d+/)[0] : 'XX') : 'XX';

    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generant...';
    }

    try {
        const logo = await getBase64Image('images/Logo.jpg');
        
        let callupsListHtml = ';
        teams.forEach(tn => {
            const match = mockData.calendar.filter(m => m.team === tn && !m.played)
                          .sort((a,b) => new Date(a.date) - new Date(b.date))
                          .find(m => new Date(m.date) >= today);
            
            if (!match) return;
            
            const call = callupData[match.id] || { selected: [], reserve: [] };
            const sIds = Array.isArray(call) ? call : (call.selected || []);
            const rIds = Array.isArray(call) ? [] : (call.reserve || []);
            const pNames = sIds.map(sid => mockData.users.find(u => u.id == sid)?.name || sid).join(', ');
            const rNames = rIds.map(rid => mockData.users.find(u => u.id == rid)?.name || rid).join(', ');

            if (pNames || rNames) {
                callupsListHtml += `
                    <div style="margin-bottom: 25px; border-left: 5px solid #d32f2f; padding-left: 15px; page-break-inside: avoid;">
                        <h3 style="margin: 0 0 5px 0; color: #d32f2f; text-transform: uppercase; font-size: 16px;">${tn}</h3>
                        <p style="margin: 0 0 10px 0; font-weight: bold; font-size: 13px; color:#333;">
                            ${match.jornada ? `(${match.jornada}) ` : '}vs ${match.opponent}  ${match.date}  ${match.time}h (${match.venue || '-'})
                        </p>
                        <div style="background: #f9f9f9; padding: 10px; border-radius: 4px; border: 1px solid #ddd;">
                            <div style="margin-bottom: 4px; font-size: 12px;"><strong style="color:#d32f2f;">Jugadors:</strong> <span style="color:#000;">${pNames || '---'}</span></div>
                            ${rNames ? `<div style="font-size: 11px;"><strong style="color:#777;">Reserves:</strong> <span style="color:#555; font-style:italic;">${rNames}</span></div>` : '}
                        </div>
                    </div>
                `;
            }
        });

        if (!callupsListHtml) {
            alert("No hi ha dades seleccionades per exportar.");
            if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-file-pdf"></i> Exportar PDF Oficial'; }
            return;
        }

        const headerHtml = `
            <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:3px solid #d32f2f; padding-bottom:10px; margin-bottom:20px;">
                <img src="${logo}" style="height:70px;">
                <div style="text-align:right;">
                    <h2 style="margin:0; color:#d32f2f; font-size:18px; font-weight:800;">A.E. FALCONS SABADELL</h2>
                    <p style="margin:2px 0 0; font-size:11px; color:#666;">TEMPORADA 2024-2025</p>
                </div>
            </div>
        `;

        const fullHtml = `
            <div style="padding:40px; font-family: sans-serif; background:white; color:black;">
                ${headerHtml}
                <div style="text-align:center; margin-bottom:30px; background:#f4f4f4; padding:12px; border-radius:6px;">
                    <h1 style="margin:0; font-size:22px; text-transform:uppercase; color:#d32f2f;">JORNADA ${jNum} - CONVOCATRIA</h1>
                </div>
                ${callupsListHtml}

                <div style="page-break-after: always;"></div>

                ${headerHtml}
                <div style="background:#d32f2f; color:white; padding:10px; margin-bottom:20px; border-radius:6px; text-align:center;">
                    <h2 style="margin:0; font-size:18px; text-transform:uppercase;">INFORMACI IMPORTANT</h2>
                </div>
                <div style="font-size:14px; line-height:1.7; color:#333;">
                    <p><strong> Uniformitat:</strong> Xandall oficial del club obligatori.</p>
                    <p><strong> Puntualitat:</strong> Arribar 45 minuts abans del partit.</p>
                    <p><strong> Comproms:</strong> Avisar amb antelaci si no es pot asistir.</p>
                    <p><strong> Muntatge:</strong> Local collabora en la preparaci.</p>
                </div>

                <div style="page-break-after: always;"></div>

                ${headerHtml}
                <div style="background:#2d3748; color:white; padding:10px; margin-bottom:20px; border-radius:6px; text-align:center;">
                    <h2 style="margin:0; font-size:18px; text-transform:uppercase;">MONTAJE SALA CAN BALSACH</h2>
                </div>
                <div style="text-align:center; padding:40px; border:2px dashed #cbd5e0; border-radius:15px; background:#edf2f7;">
                    <p style="font-size:18px; color:#2d3748; margin-bottom:10px;">Dissabte 15:15h</p>
                    <p style="color:#d32f2f; font-weight:800; font-size:24px;">Obligatori DHF, TDM i TERCERA</p>
                </div>
            </div>
        `;

        const opt = {
            margin: 5,
            filename: `Convocatoria_Falcons_J${jNum}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff' },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        await html2pdf().from(fullHtml).set(opt).save();

    } catch (e) {
        console.error("PDF Error:", e);
        alert("S'ha produt un error al generar el PDF.");
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = '<i class="fas fa-file-pdf"></i> Exportar PDF Oficial';
        }
    }
};

async function getBase64Image(url) {
    try {
        const response = await fetch(url);
        const blob = await response.blob();
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.readAsDataURL(blob);
        });
    } catch (e) {
        return ';
    }
}

//  Team & Player Statistics Rendering 
function renderTeamStats() {
    const pageTitle = document.getElementById('pageTitle');
    const content = document.getElementById('contentArea');
    if (!pageTitle || !content) return;

    const registry = getStatsRegistry();
    const teamMeta = registry.teamMeta;
    const datasets = registry.datasets;

    let storedUsers = JSON.parse(localStorage.getItem('mockUsers') || '[]');
    let deletedUsers = JSON.parse(localStorage.getItem('deletedUserIds') || '[]');
    
    // Ensure missing default players (new database insertions) are brought into storage
    window.defaultUsers.forEach(defUser => {
        if (!storedUsers.some(u => u.id == defUser.id) && !deletedUsers.includes(String(defUser.id))) {
            storedUsers.push({...defUser});
        }
    });

    // Apply stats purely as informational data
    Object.keys(datasets).forEach(team => {
        mockData.rankings[team] = mockData.rankings[team] || {};
        Object.keys(datasets[team]).forEach(pid => {
            const data = datasets[team][pid];
            mockData.rankings[team][pid] = { pj: data.pj, pg: data.pg, pp: data.pp, winrate: data.winrate, name: data.name };
        });
    });

    // Forced Global Ranking & Metadata
    mockData.rankings.meta = { ...mockData.rankings.meta, ...teamMeta };
    storedUsers.forEach(u => { if (u.id == 2) u.name = 'Carlos Rodriguez'; }); // Coach fix

    // De-duplication
    const deDuplicated = storedUsers.filter(u => {
        if ((u.name.toLowerCase().includes('cambra') || u.name.toLowerCase().includes('jhon')) && u.id != 9 && u.id != 22) return false;
        if (u.name.toLowerCase().includes('guinovart') && u.id != 10) return false;
        return true;
    });

    localStorage.setItem('mockUsers', JSON.stringify(deDuplicated));
    mockData.users = deDuplicated;
    // ----------------------------------------------------------------------
    // -------------------------------------------------------------

    pageTitle.textContent = t('nav_stats');

    const allTeams = [
        'Divisin Honor Femenina', 'Primera Nacional Femenina', 'Copa Catalana Femenina',
        'Tercera Nacional Masculina', 'Preferente', 'Segunda B', 'Tercera A', 'Tercera B',
        '4a "A" (Grup 6)', '4a "B" (Grup 5)', 'Veteranos 4a B'
    ];

    let teamOptions = allTeams.map(team => {
        const safeValue = team.replace(/"/g, '&quot;');
        return `<option value="${safeValue}">${t(team)}</option>`;
    }).join(');

    content.innerHTML = `
        <div class="dash-card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px; flex-wrap: wrap; gap: 15px; border-bottom: 1px solid #222; padding-bottom: 20px;">
                <h3 class="font-heading" style="margin:0;">${t('nav_stats')} Individuales</h3>
                <div style="display: flex; gap: 10px; flex-wrap: wrap; align-items: center;">
                    <span class="text-gray" style="font-size: 0.8rem; text-transform: uppercase;">Filtrar por Equipo:</span>
                    <select id="teamSelector" class="form-control" style="width: auto; min-width: 250px;" onchange="updatePlayerStatTabs(this.value)">
                        <option value="">Seleccionar Equipo...</option>
                        ${teamOptions}
                    </select>
                </div>
            </div>
            
            <div id="playerSelectorContainer" style="display: none; margin-bottom: 30px; border-bottom: 1px solid #333; padding-bottom: 15px; overflow-x: auto; white-space: nowrap; -webkit-overflow-scrolling: touch;">
                <!-- Player buttons injected here -->
            </div>
 
            <div id="noPlayerSelected" style="padding: 100px 60px; text-align: center;">
                <i class="fas fa-users-cog" style="font-size: 3.5rem; color: #222; margin-bottom: 20px; display: block;"></i>
                <p class="text-gray" style="font-size: 1.1rem;">Selecciona un equipo para ver los jugadores disponibles.</p>
            </div>
        </div>

        <style>
            .player-tab-btn {
                background: rgba(255,255,255,0.03);
                border: 1px solid #333;
                color: #aaa;
                padding: 10px 20px;
                border-radius: 8px;
                cursor: pointer;
                transition: all 0.3s ease;
                font-size: 0.85rem;
                display: inline-block;
                margin-right: 10px;
            }
            .player-tab-btn:hover { background: rgba(211,47,47,0.1); border-color: var(--color-primary); color: #fff; }
            .player-tab-btn.active { background: var(--color-primary); border-color: var(--color-primary); color: #fff; box-shadow: 0 4px 15px rgba(211,47,47,0.4); }
            .stats-tab-btn {
                background: transparent; border: none; color: #666; padding: 12px 25px;
                cursor: pointer; font-family: var(--font-heading); text-transform: uppercase;
                letter-spacing: 1px; font-size: 0.85rem; border-bottom: 2px solid transparent;
                margin-bottom: -2px; transition: all 0.3s;
            }
            .stats-tab-btn:hover { color: var(--color-primary); }
            .stats-tab-btn.active { color: var(--color-primary); border-bottom: 2px solid var(--color-primary); }
            .p-tab { animation: fadeIn 0.4s ease; }
            @keyframes fadeIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
        </style>
    `;
}

window.updatePlayerStatTabs = function(teamName) {
    const container = document.getElementById('playerSelectorContainer');
 
    const noPlayer = document.getElementById('noPlayerSelected');
    
    if (!teamName) {
        container.style.display = 'none';
 
        noPlayer.style.display = 'block';
        return;
    }

    const teamStats = mockData.rankings[teamName];
    
    // --- Filter out players with 0 matches (PJ = 0 or no ranking) ---
    const activePlayers = teamStats ? Object.values(teamStats).filter(stats => stats.pj > 0) : [];

    if (activePlayers.length === 0) {
        container.innerHTML = `<p class="text-gray" style="padding: 10px;">No hay jugadores activos (con partidos) registrados en ${t(teamName)}</p>`;
 
        noPlayer.style.display = 'none';
    } else {
        // --- Get Meta Data ---
        const meta = (mockData.rankings.meta && mockData.rankings.meta[teamName]) || {};
        const teamTitle = meta.team_fullname || t(teamName);
        const lastJornadaInfo = meta.lastJornada ? `<div style="font-size: 0.75rem; color: #888; margin-top: 5px;">ltima Jornada Procesada: ${meta.lastJornada}  Temporada: ${meta.season || '2025-26'}</div>` : ';
        const categoryInfo = meta.category ? `<div style="font-size: 0.8rem; color: var(--color-primary); font-weight: bold;">${meta.category}</div>` : ';

        // --- Create a Summary Table for the Team ---
        let tableRows = activePlayers.map(stats => {
            return `
                <tr style="border-bottom: 1px solid #1a1a1a;">
                    <td style="padding: 12px; font-weight: bold; color: #fff;">${stats.name}</td>
                    <td style="padding: 12px; text-align: center;">${stats.pj}</td>
                    <td style="padding: 12px; text-align: center; color: #4caf50;">${stats.pg}</td>
                    <td style="padding: 12px; text-align: center; color: #f44336;">${stats.pp}</td>
                    <td style="padding: 12px; text-align:center;"><span style="background: var(--color-primary); padding: 4px 10px; border-radius: 4px; font-size: 0.8rem;">${stats.winrate}</span></td>
                </tr>
            `;
        }).join(');

        container.innerHTML = `
            <div style="margin-bottom: 25px;">
                <div style="margin-bottom: 15px;">
                    <h4 class="font-heading" style="color: #fff; margin-bottom: 2px; text-transform: uppercase;">${teamTitle}</h4>
                    ${categoryInfo}
                    ${lastJornadaInfo}
                </div>
                
                <div style="overflow-x: auto; background: rgba(0,0,0,0.2); border-radius: 12px; border: 1px solid #222;">
                    <table style="width: 100%; border-collapse: collapse; font-size: 0.9rem;">
                        <thead>
                            <tr style="background: #111; color: #666; text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">
                                <th style="padding: 12px; text-align: left;">Jugador</th>
                                <th style="padding: 12px;">PJ</th>
                                <th style="padding: 12px;">PG</th>
                                <th style="padding: 12px;">PP</th>
                                <th style="padding: 12px;">% Victoria</th>
                            </tr>
                        </thead>
                        <tbody>${tableRows}</tbody>
                    </table>
                </div>

                ${meta.note ? `<div style="margin-top: 10px; font-size: 0.7rem; color: #555; font-style: italic;">Nota: ${meta.note}</div>` : '}
            </div>
        `;
        noPlayer.style.display = 'none';
    }
    
    container.style.display = 'block';
};



function getStatsRegistry() {
    return {
        teamMeta: {
            'Tercera Nacional Masculina': {
                team_fullname: 'FALCONS SBD - SMATSA AGORA GRUP',
                category: 'Tercera Divisin Masculina - Grupo 3',
                season: '2025-2026', lastJornada: 17,
                note: 'Solo se contabilizan encuentros individuales. Excluidos partidos de dobles (Db).'
            },
            'Segunda B': {
                team_fullname: 'AE FALCONS - SEGUNDA B',
                category: 'Segunda B Masculina',
                season: '2025-2026', lastJornada: 17,
                note: 'Solo encuentros individuales.'
            },
            'Tercera A': {
                team_fullname: 'AE FALCONS - TERCERA A',
                category: 'Tercera Masculina " A\',
 season: '2025-2026', lastJornada: 17,
 note: 'Solo encuentros individuales.'
 },
 'Tercera B': {
 team_fullname: 'AE FALCONS - TERCERA B',
 category: 'Tercera Masculina \B\',
 season: '2025-2026', lastJornada: 17,
 note: 'Solo encuentros individuales.'
 },
 '4a \A\ (Grup 6)': {
 team_fullname: 'AE FALCONS - 4a A',
 category: '4a Provincial - Grup 6',
 season: '2025-2026', lastJornada: 17,
 note: 'Solo encuentros individuales.'
 },
 '4a \B\ (Grup 5)': {
 team_fullname: 'AE FALCONS - 4a B',
 category: '4a Provincial - Grup 5',
 season: '2025-2026', lastJornada: 17,
 note: 'Solo encuentros individuales.'
 },
 'Copa Catalana Femenina': {
 team_fullname: 'AE FALCONS - COPA CATALANA',
 category: 'Copa Catalana Femenina',
 season: '2025-2026', lastJornada: 6,
 note: 'Solo encuentros individuales.'
 },
 'Veteranos 4a B': {
 team_fullname: 'AE FALCONS - VETERANOS 4a B',
 category: 'Veteranos 4a Provincial',
 season: '2025-2026', lastJornada: 17,
 note: 'Solo encuentros individuales.'
 }
 },
 datasets: {
 'Tercera Nacional Masculina': {
 '9': { name: 'Jhonatan Alejandro Cambra Parra', pj: 26, pg: 17, pp: 9, winrate: '65.38%' },
 '10': { name: 'Ramon Campos Guinovart', pj: 30, pg: 15, pp: 15, winrate: '50.00%' },
 '11': { name: 'Xavier Zaragoza Olmo', pj: 28, pg: 14, pp: 14, winrate: '50.00%' },
 '12': { name: 'Jordi Ortuo Juarez', pj: 18, pg: 4, pp: 14, winrate: '22.22%' },
 '13': { name: 'Nuria Macia Domingo', pj: 2, pg: 1, pp: 1, winrate: '50.00%' }
 },
 'Preferente': {
 '14': { name: 'Rafael Ramirez', pj: 6, pg: 5, pp: 1, winrate: '83.33%' },
 '15': { name: 'Jordi Farell', pj: 28, pg: 20, pp: 8, winrate: '71.43%' },
 '16': { name: 'Marti Buisan', pj: 2, pg: 1, pp: 1, winrate: '50.00%' },
 '17': { name: 'Oriol Balmes', pj: 16, pg: 6, pp: 10, winrate: '37.50%' },
 '18': { name: 'Carlos Adalid', pj: 20, pg: 7, pp: 13, winrate: '35.00%' },
 '19': { name: 'Miquel Bosch', pj: 22, pg: 7, pp: 15, winrate: '31.82%' },
 '20': { name: 'Ainoa Caparros', pj: 2, pg: 0, pp: 2, winrate: '0.00%' },
 '21': { name: 'Marc Gibert', pj: 6, pg: 0, pp: 6, winrate: '0.00%' }
 },
 'Segunda B': {
 '16': { name: 'Marti Buisan', pj: 23, pg: 22, pp: 1, winrate: '95.65%' },
 '22': { name: 'Raul Alejandro Cambra', pj: 16, pg: 10, pp: 6, winrate: '62.50%' },
 '13': { name: 'Nuria Macia', pj: 10, pg: 10, pp: 0, winrate: '100.00%' },
 '7': { name: 'Agnes Llovet', pj: 10, pg: 8, pp: 2, winrate: '80.00%' },
 '4': { name: 'Aina Casanovas', pj: 6, pg: 6, pp: 0, winrate: '100.00%' },
 '23': { name: 'Oscar Ramirez', pj: 6, pg: 3, pp: 3, winrate: '50.00%' },
 '24': { name: 'Lucas Ponce', pj: 4, pg: 2, pp: 2, winrate: '50.00%' },
 '25': { name: 'Marcel Soler', pj: 6, pg: 4, pp: 2, winrate: '66.67%' },
 '26': { name: 'Laia Casanovas', pj: 2, pg: 2, pp: 0, winrate: '100.00%' },
 '20': { name: 'Ainoa Caparros', pj: 2, pg: 1, pp: 1, winrate: '50.00%' },
 '27': { name: 'Josep Olivares', pj: 2, pg: 1, pp: 1, winrate: '50.00%' },
 '28': { name: 'Lucia Vega', pj: 2, pg: 0, pp: 2, winrate: '0.00%' }
 },
 'Tercera A': {
 '29': { name: 'Jose Ernesto Ferrer', pj: 33, pg: 28, pp: 5, winrate: '85%' },
 '30': { name: 'Gael Fruit', pj: 34, pg: 25, pp: 9, winrate: '74%' },
 '31': { name: 'Santi Plaza', pj: 23, pg: 18, pp: 5, winrate: '78%' },
 '32': { name: 'Pere Bellsola', pj: 6, pg: 4, pp: 2, winrate: '67%' },
 '33': { name: 'Jordi Turu', pj: 2, pg: 2, pp: 0, winrate: '100%' },
 '20': { name: 'Ainoa Caparros', pj: 2, pg: 2, pp: 0, winrate: '100%' },
 '34': { name: 'Carles Borrell', pj: 2, pg: 1, pp: 1, winrate: '50%' }
 },
 'Tercera B': {
 '20': { name: 'Ainoa Caparros', pj: 6, pg: 5, pp: 1, winrate: '83%' },
 '34': { name: 'Carles Borrell', pj: 2, pg: 2, pp: 0, winrate: '100%' },
 '35': { name: 'Eduard Seor', pj: 26, pg: 19, pp: 7, winrate: '73%' },
 '27': { name: 'Josep Olivares', pj: 12, pg: 7, pp: 5, winrate: '58%' },
 '25': { name: 'Marcel Soler', pj: 18, pg: 14, pp: 4, winrate: '78%' },
 '23': { name: 'Oscar Ramirez', pj: 24, pg: 16, pp: 8, winrate: '67%' },
 '36': { name: 'Albert Soler', pj: 2, pg: 1, pp: 1, winrate: '50%' },
 '37': { name: 'Ricard Marti', pj: 2, pg: 1, pp: 1, winrate: '50%' },
 '38': { name: 'Ona Trallero', pj: 3, pg: 0, pp: 3, winrate: '0%' },
 '39': { name: 'Pau Argelaguet', pj: 2, pg: 0, pp: 2, winrate: '0%' }
 },
 '4a \A\ (Grup 6)': {
 '37': { name: 'Ricard Marti', pj: 16, pg: 16, pp: 0, winrate: '100%' },
 '36': { name: 'Albert Soler', pj: 7, pg: 7, pp: 0, winrate: '100%' },
 '40': { name: 'Alvaro Eduardo Prieto', pj: 1, pg: 1, pp: 0, winrate: '100%' },
 '39': { name: 'Pau Argelaguet', pj: 14, pg: 13, pp: 1, winrate: '93%' },
 '41': { name: 'Ivan Bella', pj: 9, pg: 8, pp: 1, winrate: '89%' },
 '42': { name: 'Ana Maria Hernandez', pj: 8, pg: 7, pp: 1, winrate: '88%' },
 '43': { name: 'Jordi Diaz', pj: 11, pg: 8, pp: 3, winrate: '73%' },
 '44': { name: 'Biel Ayno', pj: 12, pg: 6, pp: 6, winrate: '50%' },
 '45': { name: 'Pau D\'angelo', pj: 5, pg: 2, pp: 3, winrate: '40%' },
 '46': { name: 'Madelin Gomez', pj: 1, pg: 0, pp: 1, winrate: '0%' }
 },
 '4a \B\ (Grup 5)': {
 '47': { name: 'Aleix Serrano', pj: 2, pg: 2, pp: 0, winrate: '100%' },
 '48': { name: 'Miguel Roman', pj: 16, pg: 13, pp: 3, winrate: '81%' },
 '38': { name: 'Ona Trallero', pj: 12, pg: 8, pp: 4, winrate: '67%' },
 '49': { name: 'Bruno Del Moral', pj: 8, pg: 5, pp: 3, winrate: '63%' },
 '50': { name: 'Arnau Pages', pj: 4, pg: 2, pp: 2, winrate: '50%' },
 '51': { name: 'Chenxin Tang', pj: 2, pg: 1, pp: 1, winrate: '50%' },
 '52': { name: 'Joan Avalos', pj: 14, pg: 6, pp: 8, winrate: '43%' },
 '28': { name: 'Lucia Vega', pj: 6, pg: 2, pp: 4, winrate: '33%' },
 '53': { name: 'Carla Cayellas', pj: 2, pg: 0, pp: 2, winrate: '0%' },
 '54': { name: 'Xavi Cuyas', pj: 4, pg: 0, pp: 4, winrate: '0%' }
 },
 'Copa Catalana Femenina': {
 '38': { name: 'Ona Trallero Garcia', pj: 20, pg: 16, pp: 4, winrate: '80.00%' },
 '51': { name: 'Chenxin Tang Qiu', pj: 4, pg: 4, pp: 0, winrate: '100.00%' },
 '55': { name: 'Laia Capillas Nosas', pj: 12, pg: 7, pp: 5, winrate: '58.33%' },
 '53': { name: 'Carla Cayellas Bonillo', pj: 14, pg: 6, pp: 8, winrate: '42.86%' },
 '42': { name: 'Ana Maria Hernandez', pj: 2, pg: 1, pp: 1, winrate: '50.00%' }
 },
 'Veteranos 4a B': {
 '11': { name: 'Xavier Zaragoza', pj: 10, pg: 9, pp: 1, winrate: '90%' },
 '10': { name: 'Ramon Campos', pj: 16, pg: 16, pp: 0, winrate: '100%' },
 '56': { name: 'Joel Sarmiento', pj: 3, pg: 3, pp: 0, winrate: '100%' },
 '29': { name: 'Jose Ernesto Ferrer', pj: 14, pg: 10, pp: 4, winrate: '71%' },
 '30': { name: 'Gal Fruit', pj: 20, pg: 17, pp: 3, winrate: '85%' },
 '33': { name: 'Jordi Turu', pj: 18, pg: 13, pp: 5, winrate: '72%' },
 '12': { name: 'Jordi Ortuo', pj: 4, pg: 4, pp: 0, winrate: '100%' },
 '31': { name: 'Santi Plaza', pj: 8, pg: 8, pp: 0, winrate: '100%' },
 '34': { name: 'Carles Borrell', pj: 12, pg: 12, pp: 0, winrate: '100%' },
 '57': { name: 'Emmanuel Serrano', pj: 15, pg: 13, pp: 2, winrate: '87%' },
 '36': { name: 'Albert Soler', pj: 8, pg: 8, pp: 0, winrate: '100%' },
 '42': { name: 'Ana Maria Hernandez', pj: 4, pg: 2, pp: 2, winrate: '50%' }
 }
 }
 };
}
