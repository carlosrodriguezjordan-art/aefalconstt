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

    // --- GLOBAL MIGRATION ---
    const validTeams = new Set([
        'Primera Nacional Masculina', 'Tercera Nacional Masculina',
        'División de Honor Femenina', 'Primera Nacional Femenina',
        'Preferente', '2ª A "A"', '2ª A "B"', '2ª B',
        '3ª A "A"', '3ª A "B"', 'Primera Comarcal', 'Segunda Comarcal',
        '3ª B de Veteranos', '4ª C de Veteranos', 'Sin Equipo'
    ]);
    const normalizeTeam = (tn) => {
        if (!tn) return '';
        if (validTeams.has(tn)) return tn;
        if (tn.includes('Honor Femenina')) return 'División de Honor Femenina';
        if (tn === 'Primera Divisió Femenina' || tn === 'Primera Divisi Femenina' || tn === 'Primera Divisin Femenina' || tn === 'Primera División Femenina') return 'Primera Nacional Femenina';
        return 'Sin Equipo';
    };

    let migrated = false;
    mockData.users.forEach(u => {
        if (u.team) {
            const nextTeam = normalizeTeam(u.team);
            if (nextTeam !== u.team) { u.team = nextTeam; migrated = true; }
        }
        if (u.secondary_team) {
            const nextSec = normalizeTeam(u.secondary_team);
            const cleanedSec = nextSec === 'Sin Equipo' ? '' : nextSec;
            if (cleanedSec !== u.secondary_team) { u.secondary_team = cleanedSec; migrated = true; }
        }
        if (u.veteran_team) {
            const nextVet = normalizeTeam(u.veteran_team);
            const cleanedVet = nextVet === 'Sin Equipo' ? '' : nextVet;
            if (cleanedVet !== u.veteran_team) { u.veteran_team = cleanedVet; migrated = true; }
        }
        
        // Ensure players get their licenses
        const defaultPlayer = window.defaultUsers && window.defaultUsers.find(du => du.id === u.id);
        if (defaultPlayer && defaultPlayer.n_ficha_cat && u.n_ficha_cat !== defaultPlayer.n_ficha_cat) {
            u.n_ficha_cat = defaultPlayer.n_ficha_cat;
            migrated = true;
        }
    });

    mockData.calendar.forEach(m => {
        if (m.team) {
            const nextTeam = normalizeTeam(m.team);
            if (nextTeam !== m.team) { m.team = nextTeam; migrated = true; }
        }
    });

    if (migrated) {
        localStorage.setItem('mockUsers', JSON.stringify(mockData.users));
        localStorage.setItem('mockCalendar', JSON.stringify(mockData.calendar));
        // UPDATE CURRENT USER in Auth if it was modified
        const curr = JSON.parse(localStorage.getItem('currentUser') || '{}');
        const updatedCurr = mockData.users.find(u => u.id === curr.id);
        if (updatedCurr) {
            localStorage.setItem('currentUser', JSON.stringify(updatedCurr));
        }
    }
    // --- END MIGRATION ---

    // Auto-finalize any pending attendance drafts whose shift has ended
    if (window.finalizeAttendanceDrafts) {
        await window.finalizeAttendanceDrafts();
        setInterval(() => window.finalizeAttendanceDrafts(), 5 * 60 * 1000);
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


function getPlayerAllStats(player) {
    if (!mockData.rankings) return [];
    const results = [];

    const licCat = String(player.n_ficha_cat || '').trim();
    const licEsp = String(player.n_ficha_esp || '').trim();

    if (!licCat && !licEsp) return results;

    Object.keys(mockData.rankings).forEach(teamName => {
        if (teamName === 'meta') return;
        const teamStats = mockData.rankings[teamName];
        
        Object.keys(teamStats).forEach(key => {
            const stat = teamStats[key];
            const statFicha = String(stat.n_ficha || stat.ficha || stat.licencia || stat.n_ficha_cat || stat.n_ficha_esp || key).trim();
            
            if (statFicha && ((licCat && statFicha === licCat) || (licEsp && statFicha === licEsp))) {
                const s = formatPlayerStats(stat);
                if (s) {
                    results.push({ ...s, teamName: teamName });
                }
            }
        });
    });

    return results;
}

function getPlayerWinPercentage(player, teamName) {
    const all = getPlayerAllStats(player);
    return all.length > 0 ? all[0] : null;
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
        'Primera Nacional Masculina': 'primn',
        'Tercera Nacional Masculina': 'termn',
        'División de Honor Femenina': 'dhf',
        'Primera Nacional Femenina': 'primf',
        'Preferente': 'pref',
        '2ª A "A"': 'segaa',
        '2ª A "B"': 'segab',
        '2ª B': 'segb',
        '3ª A "A"': 'teraa',
        '3ª A "B"': 'terab',
        'Primera Comarcal': 'primc',
        'Segunda Comarcal': 'segc',
        '3ª B de Veteranos': 'vet3b',
        '4ª C de Veteranos': 'vet4c'
    };
    return mapping[teamName] || '';
}

function getTeamLink(teamName) {
    const hash = getTeamHash(teamName);
    return hash ? `teams.html?cat=${hash}` : 'teams.html';
}

function renderSidebar(role) {
    const nav = document.getElementById('sidebarNav');
    let links = '';

    if (role === 'board') {
        const trials = JSON.parse(localStorage.getItem('trialRequests') || '[]');
        const pending = trials.filter(t => t.status === 'pendiente').length;
        const badge = pending > 0 ? ` <span style="background:var(--color-primary);color:white;border-radius:10px;padding:1px 7px;font-size:0.75rem;margin-left:6px;">${pending}</span>` : '';
        links = `
            <ul>
                <li><a href="#" class="${currentView === 'home' ? 'active' : ''}" onclick="loadView('board', 'home', this)">${t('view_general')}</a></li>
                <li><a href="#" class="${currentView === 'users' ? 'active' : ''}" onclick="loadView('board', 'users', this)">${t('manage_users')}</a></li>
                <li><a href="#" class="${currentView === 'news' ? 'active' : ''}" onclick="loadView('board', 'news', this)">${t('nav_news')}</a></li>
                <li><a href="#" class="${currentView === 'attendance' ? 'active' : ''}" onclick="loadView('board', 'attendance', this)">${t('attendance_nav')}</a></li>
                <li><a href="#" class="${currentView === 'trials' ? 'active' : ''}" onclick="loadView('board', 'trials', this)">${t('nav_trials_dash')}${badge}</a></li>
                <li><a href="#" class="${currentView === 'callups_summary' ? 'active' : ''}" onclick="loadView('board', 'callups_summary', this)">${t('nav_callups_summary')}</a></li>
                <li><a href="#" class="${currentView === 'chat' ? 'active' : ''}" onclick="loadView('board', 'chat', this)">${t('global_chat')}</a></li>
            </ul>
        `;
    } else if (role === 'coach') {
        const trials = JSON.parse(localStorage.getItem('trialRequests') || '[]');
        const pending = trials.filter(t => t.status === 'pendiente').length;
        const badge = pending > 0 ? ` <span style="background:var(--color-primary);color:white;border-radius:10px;padding:1px 7px;font-size:0.75rem;margin-left:6px;">${pending}</span>` : '';
        links = `
            <ul>
                <li><a href="#" class="${currentView === 'home' ? 'active' : ''}" onclick="loadView('coach', 'home', this)">${t('nav_teams_dash')}</a></li>
                <li><a href="#" class="${currentView === 'players' ? 'active' : ''}" onclick="loadView('coach', 'players', this)">${t('nav_players_dash')}</a></li>
                <li><a href="#" class="${currentView === 'news' ? 'active' : ''}" onclick="loadView('coach', 'news', this)">${t('nav_news')}</a></li>
                <li><a href="#" class="${currentView === 'attendance' ? 'active' : ''}" onclick="loadView('coach', 'attendance', this)">${t('attendance_nav')}</a></li>
                <li><a href="#" class="${currentView === 'callups' ? 'active' : ''}" onclick="loadView('coach', 'callups', this)">${t('nav_callups_dash')}</a></li>
                <li><a href="#" class="${currentView === 'callups_summary' ? 'active' : ''}" onclick="loadView('coach', 'callups_summary', this)">${t('nav_callups_summary')}</a></li>
                <li><a href="#" class="${currentView === 'trials' ? 'active' : ''}" onclick="loadView('coach', 'trials', this)">${t('nav_trials_dash')}${badge}</a></li>
                <li><a href="#" class="${currentView === 'youth' ? 'active' : ''}" onclick="loadView('coach', 'youth', this)">categorías de Edades</a></li>
                <li><a href="#" class="${currentView === 'stats' ? 'active' : ''}" onclick="loadView('coach', 'stats', this)">${t('nav_stats')}</a></li>
                <li><a href="#" class="${currentView === 'chat' ? 'active' : ''}" onclick="loadView('coach', 'chat', this)">${t('global_chat')}</a></li>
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
                <li><a href="#" class="${currentView === 'home' ? 'active' : ''}" onclick="loadView('player', 'home', this)">${t('nav_profile')}</a></li>
                ${(isYouth || hasComps) ? `<li><a href="#" class="${currentView === 'competitions' ? 'active' : ''}" onclick="loadView('player', 'competitions', this)">${t('nav_u21_comps')}</a></li>` : ''}
                <li><a href="#" class="${currentView === 'calendar' ? 'active' : ''}" onclick="loadView('player', 'calendar', this)">${t('nav_calendar')}</a></li>
                <li><a href="#" class="${currentView === 'my_callup' ? 'active' : ''}" onclick="loadView('player', 'my_callup', this)">${t('nav_my_callup')}</a></li>
                <li><a href="#" class="${currentView === 'availability' ? 'active' : ''}" onclick="loadView('player', 'availability', this)">${t('nav_availability')}</a></li>
                <li><a href="#" class="${currentView === 'messages' ? 'active' : ''}" onclick="loadView('player', 'messages', this)">${t('global_chat')}</a></li>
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
            `).join('');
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
            window.renderBoardAttendance();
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
            if (u.team && u.team.includes('Honor Femenina') && u.team !== 'División de Honor Femenina') { u.team = 'División de Honor Femenina'; migrated = true; }
            if (u.secondary_team && u.secondary_team.includes('Honor Femenina') && u.secondary_team !== 'División de Honor Femenina') { u.secondary_team = 'División de Honor Femenina'; migrated = true; }
        });

        // Migrar Nombres de Equipos en Calendario
        mockData.calendar.forEach(m => {
            if (m.team === 'Primera Divisin Femenina' || m.team === 'Primera Divisi Femenina') { m.team = 'Primera Nacional Femenina'; migrated = true; }
            if (m.team && m.team.includes('Honor Femenina') && m.team !== 'División de Honor Femenina') { m.team = 'División de Honor Femenina'; migrated = true; }
        });

        // Sincronizar jugadores faltantes y actualizar campos clave (Todos los equipos)
        const deletedUserIds = JSON.parse(localStorage.getItem('deletedUserIds') || '[]');
        window.defaultUsers.forEach(dp => {
            // Skip users that were intentionally deleted by the coach
            if (deletedUserIds.includes(String(dp.id))) return;

            const index = mockData.users.findIndex(u => u.id == dp.id);
            if (index === -1) {
                // Auto-detectar género al añadir si el equipo es femenino
                if (!dp.gender && dp.team && dp.team.toLowerCase().includes('femenina')) dp.gender = 'F';
                mockData.users.push(dp);
                migrated = true;
            } else {
                // Solo auto-asignar género si el jugador no tiene uno guardado explícitamente
                if (!mockData.users[index].gender) {
                    const isFemaleTeam = (dp.team && dp.team.toLowerCase().includes('femenina')) ||
                                       (mockData.users[index].team && mockData.users[index].team.toLowerCase().includes('femenina'));
                    if (isFemaleTeam) { mockData.users[index].gender = 'F'; migrated = true; }
                    else if (dp.gender) { mockData.users[index].gender = dp.gender; migrated = true; }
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
                'Primera Nacional Masculina', 'Tercera Nacional Masculina',
                'División de Honor Femenina', 'Primera Nacional Femenina',
                'Preferente', '2ª A "A"', '2ª A "B"', '2ª B',
                '3ª A "A"', '3ª A "B"', 'Primera Comarcal', 'Segunda Comarcal',
                '3ª B de Veteranos', '4ª C de Veteranos', 'Sin Equipo'
            ];
            
            let teamCards = allTeams.map(teamName => {
                const teamPlayers = mockData.users.filter(u => u.role === 'player' && (u.team === teamName || u.secondary_team === teamName || u.veteran_team === teamName));
                if (teamPlayers.length === 0 && teamName !== 'Sin Equipo') return ''; 
                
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
                `}).join('');
                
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
                        ` : ''}

                        <div style="max-height: 250px; overflow-y: auto;">
                            ${playersList || `<p class="text-gray" style="font-size: 0.8rem;">${t('no_players')}</p>`}
                        </div>
                        <div style="margin-top: 15px; text-align: right;">
                             <a href="${getTeamLink(teamName)}" target="_blank" class="text-gray" style="font-size: 0.75rem; text-decoration: none;">${t('more_info')} </a>
                        </div>
                    </div>
                `;
            }).join('');

            content.innerHTML = `<div class="grid" style="grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));">${teamCards}</div>`;
            content.innerHTML += getCoachFormsHTML();
            
        } else if (view === 'players') {
            pageTitle.textContent = t('db_players');
                let players = mockData.users.filter(u => u.role === 'player')
                .sort((a, b) => (a.name || '').localeCompare(b.name || '', 'ca', { sensitivity: 'base' }))
                .map(p => {
                    return `
                <tr>
                    <td style="font-weight: 500;">${p.name}</td>
                    <td>${p.gender === 'F' ? t('girl') : p.gender === 'M' ? t('boy') : '-'}</td>
                    <td class="text-gray">${calculateAge(p.birthday)} ${t('age_header').toLowerCase()}</td>
                    <td style="color: var(--color-primary); font-weight: 600;">${calculateCategory(p.birthday)}</td>
                    <td>
                        <div>${p.team}</div>
                        ${p.secondary_team ? `<div style="font-size:0.75rem; color:var(--color-primary); margin-top:3px;">+ ${p.secondary_team}</div>` : ''}
                        ${p.veteran_team ? `<div style="font-size:0.75rem; color:#ff9800; margin-top:3px;">+ ${p.veteran_team}</div>` : ''}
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
            `}).join('');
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
            pageTitle.textContent = 'categorías de Edades';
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
                        <thead><tr><th>Jugador</th><th>Sub-categoría</th><th></th></tr></thead>
                        <tbody>
                            ${groupPlayersByGender.map(p => {
                                return `
                                <tr>
                                    <td style="font-weight: 500;">${p.name}</td>
                                    <td style="color: #aaa; font-size: 0.8rem;">${calculateCategory(p.birthday)}</td>
                                    <td><button class="btn btn-outline" style="padding: 4px 8px; font-size: 0.7rem; border-color: #555;" onclick="window.editPlayer('${p.id}')"><i class="fas fa-edit"></i></button></td>
                                </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                `;
            }

            let html = '';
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
             
            let summariesHtml = '';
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
                                    ${user.secondary_team ? `<br><small style="color:#aaa;">+ <a href="${getTeamLink(user.secondary_team)}" target="_blank" style="color:var(--color-primary); text-decoration:none;">${t(user.secondary_team)}</a></small>` : ''}
                                    ${user.veteran_team ? `<br><small style="color:#aaa;">+ <a href="${getTeamLink(user.veteran_team)}" target="_blank" style="color:var(--color-primary); text-decoration:none;">${t(user.veteran_team)}</a></small>` : ''}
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
                            <h3 style="font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px; color: var(--color-primary); margin-bottom: 20px; border-bottom: 1px solid #333; padding-bottom: 10px;">Material Tècnic</h3>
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
                            const allStats = getPlayerAllStats(user);
                            if (!allStats.length) return '';
                            return allStats.map(stats => `
                            <div style="flex: 1; min-width: 220px; background: rgba(211,47,47,0.05); padding: 18px; border-radius: 12px; border: 1px solid rgba(211,47,47,0.2); display: flex; flex-direction: column; justify-content: center;">
                                <div style="font-size: 0.6rem; text-transform: uppercase; color: #888; font-weight: bold; margin-bottom: 4px; letter-spacing: 0.5px;">${stats.teamName || ''}</div>
                                <h3 style="font-size: 0.7rem; text-transform: uppercase; color: var(--color-primary); margin: 0 0 12px 0; font-weight: 800;">Estadístiques de Rendiment</h3>
                                <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 12px;">
                                    <div style="font-size: 2.4rem; font-weight: 900; color: #fff; line-height: 1;">${stats.pct}</div>
                                    <div style="font-size: 0.75rem; color: #888; text-transform: uppercase; font-weight: bold;">Victries</div>
                                </div>
                                <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 12px;">
                                    <div style="text-align: center;">
                                        <div style="font-size: 0.6rem; color: #888; text-transform: uppercase;">Jugats</div>
                                        <div style="font-weight: 700; color: #fff; font-size: 1rem;">${stats.pj}</div>
                                    </div>
                                    <div style="text-align: center;">
                                        <div style="font-size: 0.6rem; color: #4caf50; text-transform: uppercase;">Guanyats</div>
                                        <div style="font-weight: 700; color: #4caf50; font-size: 1rem;">${stats.pg}</div>
                                    </div>
                                    <div style="text-align: center;">
                                        <div style="font-size: 0.6rem; color: #f44336; text-transform: uppercase;">Perduts</div>
                                        <div style="font-weight: 700; color: #f44336; font-size: 1rem;">${stats.pp}</div>
                                    </div>
                                </div>
                            </div>
                            `).join('');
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
            `).join('');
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
    `).join('');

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
        const newItem = { title, content: contentStr, date: new Date().toLocaleDateString(), timestamp: Date.now() };
        news.unshift(newItem);
        localStorage.setItem('clubNews', JSON.stringify(news));
        
        // Sincronizar con Firebase
        if (window.db) {
            window.db.collection("news").add(newItem)
                .then(() => console.log("Noticia guardada en Firebase"))
                .catch(e => console.error("Error en Firebase:", e));
        }
        
        window.logActivity('create_news', { title: title });
        renderNewsManagement();
    };

    window.deleteNews = (index) => {
        if (!confirm('Borrar noticia?')) return;
        const news = JSON.parse(localStorage.getItem('clubNews') || '[]');
        const deletedItem = news[index];
        news.splice(index, 1);
        localStorage.setItem('clubNews', JSON.stringify(news));
        
        window.logActivity('delete_news', { title: deletedItem ? deletedItem.title : 'unknown' });
        renderNewsManagement();
    };
}

function renderTrialsView(role) {
    const content = document.getElementById('contentArea');
    const trials = JSON.parse(localStorage.getItem('trialRequests') || '[]');
    
    let rows = trials.map((tData, index) => {
        const cat = tData.birthdate ? calculateCategory(tData.birthdate) : 'N/A';
        const name = tData.name || '';
        const surname = tData.surname || '';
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
                    <input type="checkbox" ${tData.contacted ? 'checked' : ''} onchange="window.updateTrialField(${index}, 'contacted', this.checked)" style="width:18px; height:18px; cursor:pointer;">
                </td>
                <td style="text-align:center;">
                    <input type="checkbox" ${tData.trial1 ? 'checked' : ''} onchange="window.updateTrialField(${index}, 'trial1', this.checked)" style="width:18px; height:18px; cursor:pointer;">
                </td>
                <td style="text-align:center;">
                    <input type="checkbox" ${tData.trial2 ? 'checked' : ''} onchange="window.updateTrialField(${index}, 'trial2', this.checked)" style="width:18px; height:18px; cursor:pointer;">
                </td>
                <td style="text-align:center;">
                    <input type="checkbox" ${tData.collectedForm ? 'checked' : ''} onchange="window.updateTrialField(${index}, 'collectedForm', this.checked)" style="width:18px; height:18px; cursor:pointer;">
                </td>
                <td style="text-align:center;">
                    <input type="checkbox" ${tData.returnedForm ? 'checked' : ''} onchange="window.updateTrialField(${index}, 'returnedForm', this.checked)" style="width:18px; height:18px; cursor:pointer;">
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
                        ` : ''}
                        <button class="btn btn-outline" style="padding: 4px 8px; font-size: 0.8rem; border-color: #444; color: #888;" onclick="window.deleteTrial(${index})" title="Eliminar"></button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');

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
            
            // Sincronizar con Firebase
            if (window.db) {
                window.db.collection("trialRequests").doc(String(index)).set(trials[index])
                    .catch(e => console.error("Error Firebase trials:", e));
            }
            
            window.logActivity('update_trial_field', { trialId: index, field: field, value: value });
        }
    };

    window.updateTrialStatus = (index, newStatus) => {
        const trials = JSON.parse(localStorage.getItem('trialRequests') || '[]');
        if (trials[index]) {
            trials[index].status = newStatus;
            localStorage.setItem('trialRequests', JSON.stringify(trials));
            
            // Sincronizar con Firebase
            if (window.db) {
                window.db.collection("trialRequests").doc(String(index)).set(trials[index])
                    .catch(e => console.error("Error Firebase trial status:", e));
            }
            
            window.logActivity('update_trial_status', { trialId: index, status: newStatus, name: trials[index].name });
            renderSidebar(role); 
            renderView(role, 'trials'); 
        }
    };

    window.deleteTrial = (index) => {
        if (!confirm(t('confirm_delete_trial') || 'Eliminar?')) return;
        const trials = JSON.parse(localStorage.getItem('trialRequests') || '[]');
        const deletedTrial = trials[index];
        trials.splice(index, 1);
        localStorage.setItem('trialRequests', JSON.stringify(trials));
        
        // Sincronizar con Firebase (En un sistema real usaríamos IDs únicos, aquí usamos el index para simplificar)
        if (window.db) {
            window.db.collection("trialRequests").doc(String(index)).delete()
                .catch(e => console.error("Error Firebase delete trial:", e));
        }
        
        window.logActivity('delete_trial', { name: deletedTrial ? deletedTrial.name : 'unknown' });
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
        }).join('');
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
        // Sincronizar con Firebase
        if (window.db) {
            window.db.collection("messages").add(newMessage)
                .catch(e => console.error("Error Firebase messages:", e));
        }
        
        window.logActivity('send_message', { text_preview: text.substring(0, 30) });
        
        input.value = '';
        updateChat();
    };

    // Listen for Enter key
    document.getElementById('chatInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') window.sendGlobalMessage();
    });
}

// Helper to manage attendance drafts
window.getAttendanceShiftStatus = (date, shift) => {
    const now = new Date();
    const endStr = shift.split(' - ')[1];
    // We assume the date is in YYYY-MM-DD format from the input
    const endDateTime = new Date(`${date}T${endStr}:00`);
    return now < endDateTime ? 'draft' : 'final';
};

window.finalizeAttendanceDrafts = async () => {
    const drafts = JSON.parse(localStorage.getItem('attendanceDrafts') || '{}');
    const now = new Date();
    let hasChanges = false;

    for (const key in drafts) {
        const draft = drafts[key];
        const endStr = draft.shift.split(' - ')[1];
        const endDateTime = new Date(`${draft.date}T${endStr}:00`);

        if (now >= endDateTime) {
            // Move to final logs
            let logs = JSON.parse(localStorage.getItem('attendanceLogs') || '[]');
            logs = logs.filter(l => !(l.date === draft.date && l.shift === draft.shift));
            logs.push(draft);
            localStorage.setItem('attendanceLogs', JSON.stringify(logs));

            if (window.db) {
                const logId = `${draft.date}_${draft.shift}`.replace(/\//g, '-').replace(/ /g, '');
                try {
                    await window.db.collection("attendanceLogs").doc(logId).set(draft);
                    await window.db.collection("attendanceDrafts").doc(logId).delete();
                } catch (e) { console.error("Error finalizing draft:", e); }
            }
            delete drafts[key];
            hasChanges = true;
        }
    }

    if (hasChanges) {
        localStorage.setItem('attendanceDrafts', JSON.stringify(drafts));
        const curr = Auth.getCurrentUser();
        if (curr && typeof currentView !== 'undefined' && currentView === 'attendance') {
            loadView(curr.role, currentView);
        }
    }
};

window.renderBoardAttendance = () => {
    const content = document.getElementById('contentArea');
    const pageTitle = document.getElementById('pageTitle');
    pageTitle.textContent = t('attendance_nav');
    
    content.innerHTML = `
        <div style="display: flex; gap: 15px; margin-bottom: 25px; border-bottom: 1px solid #333; padding-bottom: 15px;">
            <button class="btn btn-primary" id="viewMonthlyBtn" onclick="window.renderAttendanceMonthly()" style="padding: 8px 20px;">
                <i class="fas fa-chart-pie" style="margin-right: 8px;"></i> ${t('attendance_monthly_view')}
            </button>
            <button class="btn btn-outline" id="viewListBtn" onclick="window.renderAttendanceList()" style="padding: 8px 20px;">
                <i class="fas fa-list" style="margin-right: 8px;"></i> ${t('attendance_list_view')}
            </button>
        </div>
        <div id="attendanceViewContainer"></div>
    `;
    
    window.renderAttendanceMonthly();
};

window.renderAttendanceList = () => {
    const container = document.getElementById('attendanceViewContainer');
    const attendance = JSON.parse(localStorage.getItem('attendanceLogs') || '[]');
    
    document.getElementById('viewListBtn').className = 'btn btn-primary';
    document.getElementById('viewMonthlyBtn').className = 'btn btn-outline';
    
    let rows = attendance.sort((a, b) => {
        if (a.date !== b.date) return b.date.localeCompare(a.date);
        const shiftA = a.shift || '';
        const shiftB = b.shift || '';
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
                <td style="text-align: right;">
                    <button class="btn btn-outline" style="padding: 4px 8px; border-color: #444; color: #f44336; font-size: 0.75rem;" onclick="window.deleteAttendance('${log.date}', '${log.shift}')">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join('');

    container.innerHTML = `
        <div class="dash-card">
            <table class="data-table">
                <thead><tr><th>${t('date_label')}</th><th>${t('shift_header')}</th><th>${t('attendees_header')}</th><th>${t('saturation_header')}</th><th>${t('players_header')}</th><th style="text-align:right;">Accions</th></tr></thead>
                <tbody>${rows || `<tr><td colspan="6" class="text-gray" style="text-align:center;">${t('no_attendance_records')}</td></tr>`}</tbody>
            </table>
        </div>
    `;
};

window.deleteAttendance = (date, shift) => {
    if (!confirm(`${t('confirm_delete_attendance') || 'Segur que vols eliminar aquesta sessió?'}`)) return;
    
    let logs = JSON.parse(localStorage.getItem('attendanceLogs') || '[]');
    logs = logs.filter(l => !(l.date === date && l.shift === shift));
    localStorage.setItem('attendanceLogs', JSON.stringify(logs));
    
    if (window.db) {
        const logId = `${date}_${shift}`.replace(/\//g, '-').replace(/ /g, '');
        window.db.collection("attendanceLogs").doc(logId).delete()
            .then(() => console.log("Sessió eliminada de Firebase"))
            .catch(e => console.error("Error Firebase delete attendance:", e));
    }
    
    window.renderAttendanceList();
};

window.renderAttendanceMonthly = (month, year) => {
    const container = document.getElementById('attendanceViewContainer');
    if (!container) return;
    
    document.getElementById('viewListBtn').className = 'btn btn-outline';
    document.getElementById('viewMonthlyBtn').className = 'btn btn-primary';
    
    const logs = JSON.parse(localStorage.getItem('attendanceLogs') || '[]');
    const now = new Date();
    const m = (month !== undefined) ? month : now.getMonth();
    const y = (year !== undefined) ? year : now.getFullYear();
    
    const monthName = new Intl.DateTimeFormat('ca-ES', { month: 'long' }).format(new Date(y, m));
    
    const monthlyLogs = logs.filter(log => {
        const d = new Date(log.date);
        return d.getMonth() === m && d.getFullYear() === y;
    });
    
    const totalSessions = monthlyLogs.length;
    const frequency = {};
    monthlyLogs.forEach(log => {
        log.present.forEach(name => {
            frequency[name] = (frequency[name] || 0) + 1;
        });
    });
    
    const sortedPlayers = Object.entries(frequency).sort((a, b) => b[1] - a[1]);
    
    let rows = sortedPlayers.map(([name, count]) => {
        const pct = totalSessions > 0 ? Math.round((count / totalSessions) * 100) : 0;
        return `
            <tr>
                <td style="font-weight: 500;">${name}</td>
                <td style="text-align: center; font-weight: bold; color: var(--color-primary);">${count}</td>
                <td style="text-align: center;">
                    <div style="display: flex; align-items: center; gap: 15px;">
                        <div style="flex: 1; height: 10px; background: rgba(255,255,255,0.05); border-radius: 5px; overflow: hidden; border: 1px solid #222;">
                            <div style="width: ${pct}%; height: 100%; background: linear-gradient(90deg, var(--color-primary), #ff5252); border-radius: 5px;"></div>
                        </div>
                        <span style="font-size: 0.85rem; min-width: 80px; font-weight: bold; color: #fff;">${count} / ${totalSessions} <small style="font-size: 0.65rem; color: #888; font-weight: normal; margin-left: 2px;">sessions</small></span>
                    </div>
                </td>
            </tr>
        `;
    }).join('');

    container.innerHTML = `
        <div class="dash-card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px; flex-wrap: wrap; gap: 20px;">
                <div style="display: flex; align-items: center; gap: 15px; background: rgba(0,0,0,0.2); padding: 5px 15px; border-radius: 30px; border: 1px solid #333;">
                    <button class="btn btn-outline" style="padding: 5px 12px; border: none; background: transparent;" onclick="window.changeAttendanceMonth(${m-1}, ${y})"><i class="fas fa-chevron-left"></i></button>
                    <h3 style="margin: 0; text-transform: capitalize; min-width: 150px; text-align: center; font-size: 1.1rem; color: #fff;">${monthName} ${y}</h3>
                    <button class="btn btn-outline" style="padding: 5px 12px; border: none; background: transparent;" onclick="window.changeAttendanceMonth(${m+1}, ${y})"><i class="fas fa-chevron-right"></i></button>
                </div>
                <div style="background: rgba(var(--color-primary-rgb), 0.1); padding: 8px 18px; border-radius: 8px; border-left: 4px solid var(--color-primary);">
                    <div class="text-gray" style="font-size: 0.75rem; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 2px;">Total Sessions</div>
                    <div style="font-size: 1.3rem; font-weight: 800; color: #fff;">${totalSessions}</div>
                </div>
            </div>
            
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Jugador</th>
                        <th style="text-align: center;">Assistències</th>
                        <th>Frequència (sessions)</th>
                    </tr>
                </thead>
                <tbody>
                    ${rows || `<tr><td colspan="3" class="text-gray" style="text-align:center; padding: 40px;">No hi ha registres per aquest mes.</td></tr>`}
                </tbody>
            </table>
        </div>
    `;
};

window.changeAttendanceMonth = (m, y) => {
    let targetM = m;
    let targetY = y;
    if (targetM < 0) { targetM = 11; targetY--; }
    if (targetM > 11) { targetM = 0; targetY++; }
    window.renderAttendanceMonthly(targetM, targetY);
};

function renderMarkAttendance() {
    const content = document.getElementById('contentArea');
    const players = mockData.users.filter(u => u.role === 'player').sort((a,b) => a.name.localeCompare(b.name));
    
    let playersList = players.map(p => `
        <label class="player-attendance-item" data-player-name="${p.name}" style="display: flex; align-items: center; gap: 12px; padding: 12px; background: #1a1a1a; border-radius: 8px; cursor: pointer; transition: background 0.2s;">
            <input type="checkbox" class="attendance-check" value="${p.id}" data-name="${p.name}" style="width: 20px; height: 20px; accent-color: var(--color-primary);">
            <div style="flex: 1;">
                <div style="font-weight: 500;">${p.name}</div>
            </div>
        </label>
    `).join('');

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
                <div style="flex: 1; min-width: 200px; display: flex; flex-direction: column; gap: 5px; justify-content: flex-end;">
                    <button class="btn btn-primary" id="saveAttendanceBtn" onclick="window.saveAttendance()" style="height: 42px; width: 100%; display: flex; align-items: center; justify-content: center; gap: 8px; font-weight: 600; transition: all 0.3s ease;">
                        <i class="fas fa-save"></i> <span>${t('save_draft_btn')}</span>
                    </button>
                    <div id="attendanceStatusMsg" style="font-size: 0.65rem; text-align: center; font-weight: bold; min-height: 14px;"></div>
                </div>
            </div>
            
            <div style="margin-bottom: 20px; position: relative;">
                <input type="text" id="attendanceSearch" class="form-control" placeholder="${t('search_placeholder')}" data-i18n="search_placeholder" style="background: rgba(255,255,255,0.05); border-color: #333; padding-left: 40px;">
                <i class="fas fa-search" style="position: absolute; left: 15px; top: 50%; transform: translateY(-50%); color: #666;"></i>
            </div>

            <div style="margin-bottom: 15px; display: flex; justify-content: space-between; align-items: center;">
                <h4 style="margin: 0;">Lista de Jugadores</h4>
                <div style="font-size: 0.8rem; color: #888;"><span id="attendanceCount">0</span> seleccionados</div>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 10px; max-height: 500px; overflow-y: auto; padding-right: 10px;" id="attendanceListContainer">
                ${playersList}
            </div>
        </div>
    `;

    const loadSelectedAttendance = () => {
        const date = document.getElementById('attendanceDate').value;
        const shift = document.getElementById('attendanceShift').value;
        const key = `${date}_${shift}`;
        
        const logs = JSON.parse(localStorage.getItem('attendanceLogs') || '[]');
        const log = logs.find(l => l.date === date && l.shift === shift);
        
        const drafts = JSON.parse(localStorage.getItem('attendanceDrafts') || '{}');
        const draft = drafts[key];
        
        const data = log || draft;
        
        document.querySelectorAll('.attendance-check').forEach(cb => cb.checked = false);
        if (data && data.present) {
            data.present.forEach(name => {
                const cb = document.querySelector(`.attendance-check[data-name="${name}"]`);
                if (cb) cb.checked = true;
            });
        }
        
        document.getElementById('attendanceCount').textContent = data ? data.present.length : 0;
        
        const status = window.getAttendanceShiftStatus(date, shift);
        const saveBtn = document.getElementById('saveAttendanceBtn');
        const statusMsg = document.getElementById('attendanceStatusMsg');
        
        if (status === 'final') {
            saveBtn.innerHTML = `<i class="fas fa-lock"></i> <span>${t('attendance_finalized')}</span>`;
            saveBtn.classList.remove('btn-primary');
            saveBtn.classList.add('btn-outline');
            saveBtn.style.opacity = '0.5';
            saveBtn.disabled = true;
            statusMsg.textContent = t('attendance_closed_msg') || 'Sessió tancada';
            statusMsg.style.color = '#888';
            document.querySelectorAll('.attendance-check').forEach(cb => cb.disabled = true);
        } else {
            saveBtn.innerHTML = `<i class="fas fa-save"></i> <span>${t('save_draft_btn')}</span>`;
            saveBtn.classList.add('btn-primary');
            saveBtn.classList.remove('btn-outline');
            saveBtn.style.opacity = '1';
            saveBtn.disabled = false;
            statusMsg.textContent = `${t('editable_until') || 'Editable fins a les'} ${shift.split(' - ')[1]}`;
            statusMsg.style.color = 'var(--color-primary)';
            document.querySelectorAll('.attendance-check').forEach(cb => cb.disabled = false);
        }
    };

    document.getElementById('attendanceDate').addEventListener('change', loadSelectedAttendance);
    document.getElementById('attendanceShift').addEventListener('change', loadSelectedAttendance);
    loadSelectedAttendance();

    // Search functionality
    const searchInput = document.getElementById('attendanceSearch');
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        const items = document.querySelectorAll('.player-attendance-item');
        items.forEach(item => {
            const name = item.getAttribute('data-player-name').toLowerCase();
            if (name.includes(query)) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    });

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
        
        const presentNames = Array.from(selectedChecks).map(cb => cb.getAttribute('data-name'));
        const attendanceRecord = {
            date,
            shift,
            present: presentNames,
            timestamp: new Date().getTime(),
            isDraft: window.getAttendanceShiftStatus(date, shift) === 'draft'
        };
        
        if (attendanceRecord.isDraft) {
            const drafts = JSON.parse(localStorage.getItem('attendanceDrafts') || '{}');
            const key = `${date}_${shift}`;
            drafts[key] = attendanceRecord;
            localStorage.setItem('attendanceDrafts', JSON.stringify(drafts));
            
            if (window.db) {
                const logId = `${date}_${shift}`.replace(/\//g, '-').replace(/ /g, '');
                window.db.collection("attendanceDrafts").doc(logId).set(attendanceRecord)
                    .then(() => console.log("Borrador guardat a Firebase"))
                    .catch(e => console.error("Error Firebase draft:", e));
            }
            alert('Borrador guardat. S\'enviarà automàticament al finalitzar el torn.');
        } else {
            alert('Aquest torn ja ha finalitzat i no es pot modificar.');
        }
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
        'División de Honor Femenina', 'Primera Nacional Femenina'
    ];

    const maleTeams = [
        'Primera Nacional Masculina', 'Tercera Nacional Masculina',
        'Preferente', '2ª A "A"', '2ª A "B"', '2ª B',
        '3ª A "A"', '3ª A "B"', 'Primera Comarcal', 'Segunda Comarcal',
        '3ª B de Veteranos', '4ª C de Veteranos'
    ];

    const teamHierarchy = {
        // Hierarquia Femenina
        'División de Honor Femenina': ['Primera Nacional Femenina'],
        'Primera Nacional Femenina': [],

        // Hierarquia Masculina / Provincial
        'Primera Nacional Masculina': ['Tercera Nacional Masculina', 'Preferente', '2ª A "A"', '2ª A "B"', '2ª B', '3ª A "A"', '3ª A "B"', 'Primera Comarcal', 'Segunda Comarcal'],
        'Tercera Nacional Masculina': ['Preferente', '2ª A "A"', '2ª A "B"', '2ª B', '3ª A "A"', '3ª A "B"', 'Primera Comarcal', 'Segunda Comarcal'],
        'Preferente': ['2ª A "A"', '2ª A "B"', '2ª B', '3ª A "A"', '3ª A "B"', 'Primera Comarcal', 'Segunda Comarcal'],
        '2ª A "A"': ['2ª A "B"', '2ª B', '3ª A "A"', '3ª A "B"', 'Primera Comarcal', 'Segunda Comarcal'],
        '2ª A "B"': ['2ª B', '3ª A "A"', '3ª A "B"', 'Primera Comarcal', 'Segunda Comarcal'],
        '2ª B': ['3ª A "A"', '3ª A "B"', 'Primera Comarcal', 'Segunda Comarcal'],
        '3ª A "A"': ['3ª A "B"', 'Primera Comarcal', 'Segunda Comarcal'],
        '3ª A "B"': ['Primera Comarcal', 'Segunda Comarcal'],
        'Primera Comarcal': ['Segunda Comarcal'],
        'Segunda Comarcal': [],

        // Veteranos
        '3ª B de Veteranos': ['4ª C de Veteranos'],
        '4ª C de Veteranos': []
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

            if (nextMatches.length === 0) return '';
            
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
                    <td style="font-weight: 500; font-size: 0.9rem; padding: 12px 20px; border-bottom: 1px solid #222;">
                        <div style="display: flex; align-items: center; gap: 12px;">
                            ${isSpecial ? `<span style="cursor:pointer; color: #f44336; font-size: 1.4rem; font-weight: bold; line-height: 1;" onclick="window.removeSpecialCallup('${tn}', '${p.id}')">&times;</span>` : ''}
                            <div style="display: flex; flex-direction: column;">
                                <span style="font-weight: 600; color:#fff;">${p.name} <span class="text-gray" style="font-size: 0.75rem; font-weight: normal;">(${calculateCategory(p.birthday)})</span></span>
                                ${isLoan ? `<span style="font-size: 0.65rem; color: var(--color-primary); background: rgba(211,47,47,0.1); padding: 1px 6px; border-radius: 4px; display: inline-block; width: fit-content; margin-top:3px;">${p.team}</span>` : ''}
                            </div>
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

                    let availText = "Pte.";
                    let statusColor = '#555';
                    let bgStatus = 'rgba(255,255,255,0.01)';
                    if (playerAvail === 'yes') { statusColor = '#4caf50'; bgStatus = 'rgba(76, 175, 80, 0.05)'; availText = "DISPONIBLE"; }
                    if (playerAvail === 'no') { statusColor = '#f44336'; bgStatus = 'rgba(244, 67, 54, 0.05)'; availText = "NO DISPONIBLE"; }

                    cellsHtml += `
                        <td style="text-align: center; border-left: 1px solid #222; background: ${bgStatus}; padding: 12px 10px; border-bottom: 1px solid #222;">
                            <div style="font-size: 0.65rem; font-weight: bold; color: ${statusColor}; margin-bottom: 5px;">${availText}</div>
                            <div style="display: flex; justify-content: center; gap: 10px;">
                                <label style="cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:3px;">
                                    <input type="radio" name="callup-${match.id}-${p.id}" value="S" ${isSelected ? 'checked' : ''} style="accent-color: var(--color-primary);">
                                    <span style="font-size:0.6rem; color:${isSelected ? 'var(--color-primary)' : '#666'}; font-weight:bold;">TIT</span>
                                </label>
                                <label style="cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:3px;">
                                    <input type="radio" name="callup-${match.id}-${p.id}" value="R" ${isReserve ? 'checked' : ''} style="accent-color: #ff9800;">
                                    <span style="font-size:0.6rem; color:${isReserve ? '#ff9800' : '#666'}; font-weight:bold;">RES</span>
                                </label>
                                <label style="cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:3px;">
                                    <input type="radio" name="callup-${match.id}-${p.id}" value="N" ${(!isSelected && !isReserve) ? 'checked' : ''} style="accent-color: #333;">
                                    <span style="font-size:0.6rem; color:#444;">-</span>
                                </label>
                            </div>
                        </td>
                    `;
                });
                return `<tr>${cellsHtml}</tr>`;
            }).join('');

            // Special Callup Logic (Only for the NEXT matchday)
            const nextMatch = nextMatches[0];
            const isFemaleHierarchy = tn.toLowerCase().includes('femenina');
            
            const eligiblePlayers = mockData.users.filter(u => {
                const isPlayer = u.role === 'player' || (!u.role && u.password === '123' && u.username !== 'admin');
                const isNotAlreadyInList = !teamPlayers.some(tp => tp.id == u.id);
                // Si el equipo destino es femenino, solo permitir jugadoras (gender: F)
                const genderMatch = isFemaleHierarchy ? (u.gender === 'F') : true;
                
                // Permitir llamar a jugadores de todos los demás equipos
                const isOtherTeam = u.team !== tn && u.secondary_team !== tn && u.veteran_team !== tn;
                return isPlayer && isOtherTeam && isNotAlreadyInList && genderMatch;
            }).sort((a,b) => a.name.localeCompare(b.name));

            let specialCallupHtml = '';
            if (eligiblePlayers.length > 0 && nextMatch) {
                const selectId = `special-callup-${tn.replace(/[^a-zA-Z0-9]/g, '_')}`;
                specialCallupHtml = `
                    <div style="margin: 0 20px 15px; display: flex; align-items: center; gap: 15px; background: rgba(211,47,47,0.05); padding:10px 15px; border-radius: 6px; border: 1px dashed var(--color-primary);">
                        <div style="flex:1;">
                           <div style="font-size:0.65rem; color:var(--color-primary); font-weight:bold; margin-bottom:4px; text-transform:uppercase;">Refor Especial - Siguiente Jornada (${nextMatch.jornada})</div>
                            <select id="${selectId}" class="form-control" style="background:#111; color:#fff; border:1px solid #444; font-size:0.85rem; height:34px; padding:0 10px;">
                                <option value="">+ Selecciona jugadora a pujar categoria...</option>
                                ${eligiblePlayers.map(ep => `<option value="${ep.id}">${ep.name} (${ep.team})</option>`).join('')}
                            </select>
                        </div>
                        <button class="btn btn-outline" style="padding: 0 20px; height:34px; font-size:0.75rem; align-self:flex-end;" onclick="window.addSpecialCallup('${tn}', '${selectId}')">Afegir</button>
                    </div>
                `;
            }

            return `
                <div id="callup-${tn.replace(/\s+/g, '_')}" class="dash-card" style="padding: 0; overflow: hidden; margin-bottom: 40px; border: 1px solid #333;">
                    <div style="padding: 15px 20px; border-bottom: 1px solid #333; display: flex; justify-content: space-between; align-items: center; background: rgba(0,0,0,0.2);">
                        <div>
                            <h3 style="margin: 0; color: #fff; text-transform: uppercase; font-size: 1.1rem; letter-spacing: 0.5px;">${tn}</h3>
                        </div>
                        <button class="btn btn-primary" style="padding: 6px 20px; font-size: 0.85rem;" onclick="window.saveMultiCallup([${matchIdsArr}], '${tn}')">
                            <i class="fas fa-check" style="margin-right:8px;"></i> Guardar Convocatòria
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
        }).join('');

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
            window.logActivity('add_special_callup', { team: teamName, playerId: val });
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

        window.logActivity('remove_special_callup', { team: teamName, playerId: playerId });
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

        window.logActivity('save_callup', { team: teamName, matches: matchIds });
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

    let html = '';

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
                    ${m.location === 'Casa' && (isS || isR) ? `<p style="font-size: 0.9rem; color: #ff9800;"><i class="fas fa-hammer"></i> ${t('montaje_info')}</p>` : ''}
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
    
    const availData = JSON.parse(localStorage.getItem('playerAvailability') || '{}')[user.id] || {};
    
    // Find next matches grouped by Team
    let listHtml = '';
    let hasMatches = false;

    myTeams.forEach((teamName, index) => {
        let teamMatches = mockData.calendar.filter(m => m.team === teamName && !m.played && new Date(m.date) >= today)
                              .sort((a,b) => new Date(a.date) - new Date(b.date));

        if (teamMatches.length > 0) {
            hasMatches = true;
            listHtml += `
                <div style="margin-bottom: 30px;">
                    <h4 style="color: var(--color-primary); font-size: 1.1rem; text-transform: uppercase; margin-bottom: 15px; border-bottom: 2px solid var(--color-primary); padding-bottom: 5px; display: inline-block;">
                        ${index === 0 ? 'Equip Principal' : (index === myTeams.length - 1 && user.veteran_team === teamName && user.veteran_team !== user.secondary_team ? 'Veterans' : 'Equip Secundari')}: ${t(teamName)}
                    </h4>
                    
                    ${teamMatches.map(m => {
                        const currentVal = availData[m.id] || 'pending';
                        return `
                        <div class="dash-card" style="margin-bottom: 12px; padding: 15px; display: flex; justify-content: space-between; align-items: center; border-left: 4px solid ${currentVal === 'yes' ? '#4caf50' : currentVal === 'no' ? '#f44336' : '#555'};">
                            <div style="flex: 1;">
                                <div style="font-size: 0.7rem; color: #888; font-weight: bold; margin-bottom: 3px; text-transform: uppercase;">${m.jornada}</div>
                                <div style="font-weight: 600; font-size: 1.1rem;">vs ${m.opponent}</div>
                                <div class="text-gray" style="font-size: 0.85rem;">${m.date}  ${m.time} h</div>
                            </div>
                            <div style="display: flex; gap: 15px;">
                                <label style="display: flex; flex-direction: column; align-items: center; gap: 5px; cursor: pointer;">
                                    <input type="radio" name="avail-${m.id}" value="yes" ${currentVal === 'yes' ? 'checked' : ''} style="width: 20px; height: 20px; accent-color: #4caf50;">
                                    <span style="font-size: 0.7rem; font-weight: bold; color: ${currentVal === 'yes' ? '#4caf50' : '#888'};">SÍ</span>
                                </label>
                                <label style="display: flex; flex-direction: column; align-items: center; gap: 5px; cursor: pointer;">
                                    <input type="radio" name="avail-${m.id}" value="no" ${currentVal === 'no' ? 'checked' : ''} style="width: 20px; height: 20px; accent-color: #f44336;">
                                    <span style="font-size: 0.7rem; font-weight: bold; color: ${currentVal === 'no' ? '#f44336' : '#888'};">NO</span>
                                </label>
                            </div>
                        </div>
                        `;
                    }).join('')}
                </div>
            `;
        }
    });

    if (!hasMatches) {
        listHtml = `<div class="dash-card"><p class="text-gray text-center" style="padding: 20px;">No hay partidos próximos programados.</p></div>`;
    }

    let teamsString = `<strong style="color:var(--color-primary)">Principal:</strong> ${t(user.team) || user.team}`;
    if (user.secondary_team && user.secondary_team !== "Sin Equipo" && user.secondary_team !== user.team) {
        teamsString += ` &nbsp;|&nbsp; <strong style="color:var(--color-primary)">Secundari:</strong> ${t(user.secondary_team) || user.secondary_team}`;
    }
    if (user.veteran_team && user.veteran_team !== "Sin Equipo" && user.veteran_team !== user.team) {
        teamsString += ` &nbsp;|&nbsp; <strong style="color:var(--color-primary)">Veterans:</strong> ${t(user.veteran_team) || user.veteran_team}`;
    }

    content.innerHTML = `
        <div class="dash-card">
            <h3 style="margin-bottom: 10px;">${t('avail_p')}</h3>
            <div style="background: rgba(255,255,255,0.02); padding: 10px 15px; border-radius: 6px; border: 1px solid #333; margin-bottom: 15px; font-size: 0.85rem;">
                ${teamsString}
            </div>
            <p class="text-gray" style="margin-bottom: 25px; font-size: 0.9rem;">Indica tu disponibilidad para los próximos encuentros para que el entrenador pueda realizar la convocatoria.</p>
            ${listHtml}
            <div style="margin-top: 30px; text-align: center;">
                <button class="btn btn-primary" onclick="window.saveAvailability()" style="padding: 12px 40px; font-weight: bold;">Confirmar Disponibilidad</button>
            </div>
        </div>
    `;

    window.saveAvailability = () => {
        let allAvails = JSON.parse(localStorage.getItem('playerAvailability') || '{}');
        let myAvails = allAvails[user.id] || {};
        
        let allMyMatches = mockData.calendar.filter(m => myTeams.includes(m.team) && !m.played && new Date(m.date) >= today);
        
        allMyMatches.forEach(m => {
            const input = document.querySelector(`input[name="avail-${m.id}"]:checked`);
            if (input) myAvails[m.id] = input.value;
        });

        allAvails[user.id] = myAvails;
        localStorage.setItem('playerAvailability', JSON.stringify(allAvails));
        
        // Sincronizar con Firebase
        if (window.db) {
            window.db.collection("playerAvailability").doc(String(user.id)).set(myAvails)
                .catch(e => console.error("Error Firebase availability:", e));
        }
        
        window.logActivity('save_availability', { userId: user.id });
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
                <p>Aqu se mostrarn las convocatorias de concentraciones y torneos especficos para las categorías de formacin y veteranos.</p>
                ${user.competitions ? `<div style="margin-top:20px; color:var(--color-primary); font-weight:bold;">Tus Competiciones: ${user.competitions.join(', ')}</div>` : ''}
            </div>
        </div>
    `;
    content.innerHTML = html;
}

function getCoachFormsHTML() {
    return ''; // Forms are now modals
}

window.toggleNewPlayerForm = () => {
    const currentUser = Auth.getCurrentUser();
    const isBoard = currentUser && currentUser.role === 'board';

    const modalHtml = `
        <div id="newPlayerModal" class="dash-card" style="position:fixed; top:50%; left:50%; transform:translate(-50%, -50%); width: ${isBoard ? '500px' : '750px'}; max-width:95%; z-index:1001; box-shadow: 0 0 50px rgba(0,0,0,0.9); border: 2px solid var(--color-primary); display:flex; flex-direction:column; padding:0; overflow:hidden; max-height:90vh; background: #111;">
            <div style="padding: 20px 25px; border-bottom: 1px solid #333; background: rgba(211,47,47,0.1); display: flex; justify-content: space-between; align-items: center;">
                <h3 style="margin: 0; color: var(--color-primary); text-transform: uppercase;">${isBoard ? 'Nou Usuari (Junta/Entrenador)' : 'Afegeix Nou Jugador'}</h3>
                <i class="fas fa-times" style="cursor: pointer; color: #888;" onclick="document.getElementById('editPlayerModalOverlay').remove()"></i>
            </div>
            
            <div style="padding: 25px; overflow-y: auto; flex: 1;">
                <div style="font-size:0.75rem; text-transform:uppercase; color:var(--color-primary); font-weight:bold; margin-bottom:12px; border-bottom:1px solid #333; padding-bottom:5px;">Dades Personals</div>
                <div class="form-grid" style="display: grid; grid-template-columns: 1fr; gap: 12px; margin-bottom:10px;">
                    <div class="form-group"><label>Nombre</label><input type="text" id="pFirstName" class="form-control"></div>
                    <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
                        <div class="form-group"><label>1r Cognom</label><input type="text" id="pLastName1" class="form-control"></div>
                        <div class="form-group"><label>2n Cognom</label><input type="text" id="pLastName2" class="form-control"></div>
                    </div>
                </div>

                ${isBoard ? `
                <div class="form-group" style="margin-bottom:25px;">
                    <label>Rol d'Usuari</label>
                    <select id="pRole" class="form-control">
                        <option value="board">Junta Directiva</option>
                        <option value="coach">Entrenador</option>
                    </select>
                </div>
                ` : `
                <div class="form-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom:25px;">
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
                        <label>Equips Nacionals / Provincials</label>
                        <select id="pTeam" class="form-control">
                            <option value="Sin Equipo">Sin Equipo</option>
                            <optgroup label="Equipos Nacionales · Masculinos">
                                <option value="Primera Nacional Masculina">Primera Nacional Masculina</option>
                                <option value="Tercera Nacional Masculina">Tercera Nacional Masculina</option>
                            </optgroup>
                            <optgroup label="Categorías Provinciales">
                                <option value="Preferente">Preferente</option>
                                <option value='2ª A "A"'>2ª A "A"</option>
                                <option value='2ª A "B"'>2ª A "B"</option>
                                <option value="2ª B">2ª B</option>
                                <option value='3ª A "A"'>3ª A "A"</option>
                                <option value='3ª A "B"'>3ª A "B"</option>
                                <option value="Primera Comarcal">Primera Comarcal</option>
                                <option value="Segunda Comarcal">Segunda Comarcal</option>
                            </optgroup>
                        </select>
                    </div>
                    <div class="form-group" id="pFemaleGroup" style="display:none;">
                        <label>Equips Femenins</label>
                        <select id="pFemaleTeam" class="form-control">
                            <option value="">Cap</option>
                            <option value="División de Honor Femenina">División de Honor Femenina</option>
                            <option value="Primera Nacional Femenina">Primera Nacional Femenina</option>
                        </select>
                    </div>
                    <div class="form-group" id="pVeteranGroup" style="display:none;">
                        <label>Equip Veterà</label>
                        <select id="pVeteranTeam" class="form-control">
                            <option value="">Cap</option>
                            <option value="3ª B de Veteranos">3ª B de Veteranos</option>
                            <option value="4ª C de Veteranos">4ª C de Veteranos</option>
                        </select>
                    </div>
                </div>
                <div class="form-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom:25px;">
                    <div class="form-group"><label>Llicncia CAT</label><input type="text" id="pLicCat" class="form-control"></div>
                    <div class="form-group"><label>Llicncia ESP</label><input type="text" id="pLicEsp" class="form-control"></div>
                </div>

                <div style="font-size:0.75rem; text-transform:uppercase; color:var(--color-primary); font-weight:bold; margin-bottom:12px; border-bottom:1px solid #333; padding-bottom:5px;">Material Tècnic</div>
                <div class="form-grid" style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; margin-bottom:25px;">
                    <div class="form-group"><label>Fusta</label><input type="text" id="pBlade" class="form-control"></div>
                    <div class="form-group"><label>Goma Dreta</label><input type="text" id="pRubberFH" class="form-control"></div>
                    <div class="form-group"><label>Goma Revs</label><input type="text" id="pRubberBH" class="form-control"></div>
                </div>
                `}

                <div style="font-size:0.75rem; text-transform:uppercase; color:var(--color-primary); font-weight:bold; margin-bottom:12px; border-bottom:1px solid #333; padding-bottom:5px;">Accs Segur</div>
                <div class="form-grid" style="display: grid; grid-template-columns: 1fr; gap: 12px;">
                    <div class="form-group"><label>Usuari</label><input type="text" id="pUser" class="form-control"></div>
                    <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
                        <div class="form-group"><label>Contrasenya</label><input type="password" id="pPass" class="form-control" placeholder=""></div>
                        <div class="form-group"><label>Repetir</label><input type="password" id="pPassConfirm" class="form-control" placeholder=""></div>
                    </div>
                </div>

                ${!isBoard ? `
                <div style="font-size:0.75rem; text-transform:uppercase; color:var(--color-primary); font-weight:bold; margin-top:25px; margin-bottom:12px; border-bottom:1px solid #333; padding-bottom:5px;">Vincular Estadístiques Rendiment (màx. 3)</div>
                ${[1,2,3].map(i => `
                <div style="display:grid; grid-template-columns: auto 1fr 1fr; gap:10px; align-items:start; margin-bottom:10px; background:rgba(255,255,255,0.02); padding:10px; border-radius:6px; border:1px solid #222;">
                    <div style="padding-top:28px; font-size:0.75rem; color:var(--color-primary); font-weight:bold;">#${i}</div>
                    <div class="form-group">
                        <label style="font-size:0.7rem; color:#888;">Competició / Equip</label>
                        <select id="new-statsTeam-${i}" class="form-control" onchange="window.updateNewStatsRecordDropdown(this.value, ${i})">
                            <option value="">-- No vinculat --</option>
                            ${Object.keys(mockData.rankings).filter(k => k !== 'meta').map(team => `<option value="${team}">${team}</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label style="font-size:0.7rem; color:#888;">Registre Jugador</label>
                        <select id="new-statsRecord-${i}" class="form-control">
                            <option value="">-- Selecciona registre --</option>
                        </select>
                    </div>
                </div>
                `).join('')}
                ` : ''}
            </div>

            <div style="padding: 15px 25px; border-top: 1px solid #333; background: rgba(0,0,0,0.3); display: flex; gap: 12px; justify-content: flex-end;">
                <button class="btn btn-outline" onclick="document.getElementById('editPlayerModalOverlay').remove()">Cancelar</button>
                <button class="btn btn-primary" style="padding: 8px 30px; font-weight:bold;" onclick="window.saveNewPlayer()">Guardar ${isBoard ? 'Usuari' : 'Jugador'}</button>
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

    // Logic removed for statsRegistry
};

window.saveNewPlayer = () => {
    const firstName = document.getElementById('pFirstName').value;
    const lastName1 = document.getElementById('pLastName1').value;
    const lastName2 = document.getElementById('pLastName2').value;
    const fullName = `${firstName} ${lastName1} ${lastName2}`.trim();
    const user = document.getElementById('pUser').value;
    const pass = document.getElementById('pPass').value;
    const passConfirm = document.getElementById('pPassConfirm').value;
    
    // Check if we are in board simplified mode
    const roleSelect = document.getElementById('pRole');
    const isBoardSimplified = !!roleSelect;
    
    const team = !isBoardSimplified ? document.getElementById('pTeam').value : 'Sin Equipo';
    const birth = !isBoardSimplified ? document.getElementById('pBirth').value : '';
    const gender = !isBoardSimplified ? document.getElementById('pGender').value : 'M';
    const role = isBoardSimplified ? roleSelect.value : 'player';
    
    if(!firstName || !lastName1 || !user || !pass || (!isBoardSimplified && (!team || !birth))) {
        return alert('Completa los campos obligatorios (Nombre, Primer Apellido, Usuario, Contraseña' + (!isBoardSimplified ? ', Equipo, Fecha' : '') + ')');
    }
    if(pass !== passConfirm) return alert('Las contraseñas no coinciden. Por favor, verifícalas.');

    const newUser = {
        id: String(Date.now()),
        firstName, lastName1, lastName2,
        gender, birthday: birth,
        name: fullName, 
        username: user.trim(), 
        password: pass.trim(), 
        team: team,
        secondary_team: !isBoardSimplified ? (document.getElementById('pFemaleTeam')?.value || '') : '',
        veteran_team: !isBoardSimplified ? (document.getElementById('pVeteranTeam')?.value || '') : '',
        n_ficha_cat: !isBoardSimplified ? (document.getElementById('pLicCat')?.value || '') : '',
        n_ficha_esp: !isBoardSimplified ? (document.getElementById('pLicEsp')?.value || '') : '',
        blade: !isBoardSimplified ? (document.getElementById('pBlade')?.value || '') : '',
        rubberFH: !isBoardSimplified ? (document.getElementById('pRubberFH')?.value || '') : '',
        rubberBH: !isBoardSimplified ? (document.getElementById('pRubberBH')?.value || '') : '',
        role: role
    };

    mockData.users.push(newUser);
    localStorage.setItem('mockUsers', JSON.stringify(mockData.users));
    
    // Sincronizar con Firebase si est disponible
    if (window.db) {
        window.db.collection("users").doc(String(newUser.id)).set(newUser)
            .then(() => {
                console.log("Usuario guardado en Firebase");
                alert(isBoardSimplified ? 'Nou usuari creat correctament.' : 'Nou jugador creat correctament.');
                loadView(Auth.getCurrentUser().role, currentView);
            })
            .catch(e => {
                console.error("Error al guardar en Firebase:", e);
                alert("Error al guardar en el servidor, pero se ha guardado localmente.");
                loadView(Auth.getCurrentUser().role, currentView);
            });
    } else {
        mockData.users = JSON.parse(localStorage.getItem('mockUsers')) || defaultUsers;
        alert(isBoardSimplified ? 'Nou usuari creat correctament (Local).' : 'Nou jugador creat correctament (Local).');
        loadView(Auth.getCurrentUser().role, currentView);
    }

    window.logActivity(isBoardSimplified ? 'create_staff' : 'create_player', { name: fullName, role: role, team: team });

    // Close modal
    const modal = document.getElementById('editPlayerModalOverlay');
    if (modal) modal.remove();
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

    window.logActivity('delete_player', { playerId: id });
    loadView(Auth.getCurrentUser().role, currentView);
};

window.editPlayer = (id) => {
    const player = mockData.users.find(u => u.id == id);
    if (!player) return;

    const isStaff = player.role === 'board' || player.role === 'coach';

    const modalHtml = `
        <div id="editPlayerModal" class="dash-card" style="position:fixed; top:50%; left:50%; transform:translate(-50%, -50%); width: ${isStaff ? '500px' : '750px'}; max-width:95%; z-index:1001; box-shadow: 0 0 50px rgba(0,0,0,0.9); border: 1px solid var(--color-primary); display:flex; flex-direction:column; padding:0; overflow:hidden; max-height:90vh; background: #121212;">
            <!-- Header -->
            <div style="padding: 20px 25px; border-bottom: 1px solid #333; background: rgba(211,47,47,0.05); display: flex; justify-content: space-between; align-items: center;">
                <h3 style="margin: 0; color: var(--color-primary); text-transform: uppercase; letter-spacing: 1px;">${isStaff ? 'Editar Usuari Staff' : (t('edit_profile') || 'Editar Ficha')}</h3>
                <i class="fas fa-times" style="cursor: pointer; color: #888;" onclick="document.getElementById('editPlayerModalOverlay').remove()"></i>
            </div>
            
            <!-- Body (Scrollable) -->
            <div style="padding: 25px; overflow-y: auto; flex: 1;">
                <div style="font-size:0.7rem; text-transform:uppercase; color:var(--color-primary); font-weight:bold; margin-bottom:10px; border-bottom:1px solid #333; padding-bottom:5px;">Información Personal</div>
                <div class="form-grid" style="display: grid; grid-template-columns: 1fr; gap: 12px; margin-bottom:10px;">
                    <div class="form-group"><label style="font-size:0.7rem; color:#888;">Nombre</label><input type="text" id="edit-firstName" class="form-control" value="${player.firstName || ''}"></div>
                    <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
                        <div class="form-group"><label style="font-size:0.7rem; color:#888;">Primer Apellido</label><input type="text" id="edit-lastName1" class="form-control" value="${player.lastName1 || ''}"></div>
                        <div class="form-group"><label style="font-size:0.7rem; color:#888;">Segundo Apellido</label><input type="text" id="edit-lastName2" class="form-control" value="${player.lastName2 || ''}"></div>
                    </div>
                </div>

                ${!isStaff ? `
                <div class="form-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom:25px;">
                     <div class="form-group"><label style="font-size:0.7rem; color:#888;">Sexe</label>
                        <select id="edit-gender" class="form-control" onchange="window.updateEditDropdowns()">
                            <option value="M" ${player.gender === 'M' ? 'selected' : ''}>Mascul</option>
                            <option value="F" ${player.gender === 'F' ? 'selected' : ''}>Femen</option>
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
                            <optgroup label="Equipos Nacionales · Masculinos">
                                <option value="Primera Nacional Masculina">Primera Nacional Masculina</option>
                                <option value="Tercera Nacional Masculina">Tercera Nacional Masculina</option>
                            </optgroup>
                            <optgroup label="Equipos Nacionales · Femeninos">
                                <option value="División de Honor Femenina">División de Honor Femenina</option>
                                <option value="Primera Nacional Femenina">Primera Nacional Femenina</option>
                            </optgroup>
                            <optgroup label="Categorías Provinciales">
                                <option value="Preferente">Preferente</option>
                                <option value='2ª A "A"'>2ª A "A"</option>
                                <option value='2ª A "B"'>2ª A "B"</option>
                                <option value="2ª B">2ª B</option>
                                <option value='3ª A "A"'>3ª A "A"</option>
                                <option value='3ª A "B"'>3ª A "B"</option>
                                <option value="Primera Comarcal">Primera Comarcal</option>
                                <option value="Segunda Comarcal">Segunda Comarcal</option>
                            </optgroup>
                            <optgroup label="Equipos de Veteranos">
                                <option value="3ª B de Veteranos">3ª B de Veteranos</option>
                                <option value="4ª C de Veteranos">4ª C de Veteranos</option>
                            </optgroup>
                        </select>
                    </div>
                    <div class="form-group">
                        <label style="font-size:0.7rem; color:#888;">Equipo Secundario</label>
                        <select id="edit-pSecondaryTeam" class="form-control">
                             <option value="">Cap</option>
                             <optgroup label="Equipos Nacionales · Masculinos">
                                 <option value="Primera Nacional Masculina">Primera Nacional Masculina</option>
                                 <option value="Tercera Nacional Masculina">Tercera Nacional Masculina</option>
                             </optgroup>
                             <optgroup label="Equipos Nacionales · Femeninos">
                                 <option value="División de Honor Femenina">División de Honor Femenina</option>
                                 <option value="Primera Nacional Femenina">Primera Nacional Femenina</option>
                             </optgroup>
                             <optgroup label="Categorías Provinciales">
                                 <option value="Preferente">Preferente</option>
                                 <option value='2ª A "A"'>2ª A "A"</option>
                                 <option value='2ª A "B"'>2ª A "B"</option>
                                 <option value="2ª B">2ª B</option>
                                 <option value='3ª A "A"'>3ª A "A"</option>
                                 <option value='3ª A "B"'>3ª A "B"</option>
                                 <option value="Primera Comarcal">Primera Comarcal</option>
                                 <option value="Segunda Comarcal">Segunda Comarcal</option>
                             </optgroup>
                             <optgroup label="Equipos de Veteranos">
                                 <option value="3ª B de Veteranos">3ª B de Veteranos</option>
                                 <option value="4ª C de Veteranos">4ª C de Veteranos</option>
                             </optgroup>
                        </select>
                    </div>
                    <div class="form-group">
                        <label style="font-size:0.7rem; color:#888;">Equip Veterà</label>
                        <select id="edit-pVeteranTeam" class="form-control">
                             <option value="">Cap</option>
                             <option value="3ª B de Veteranos">3ª B de Veteranos</option>
                             <option value="4ª C de Veteranos">4ª C de Veteranos</option>
                        </select>
                    </div>
                </div>
                ` : `
                <div class="form-group" style="margin-bottom:25px;">
                    <label style="font-size:0.7rem; color:#888;">Rol d'Usuari</label>
                    <select id="edit-pRole" class="form-control">
                        <option value="board" ${player.role === 'board' ? 'selected' : ''}>Junta Directiva</option>
                        <option value="coach" ${player.role === 'coach' ? 'selected' : ''}>Entrenador</option>
                        <option value="player" ${player.role === 'player' ? 'selected' : ''}>Jugador</option>
                    </select>
                </div>
                `}

                <div style="font-size:0.7rem; text-transform:uppercase; color:var(--color-primary); font-weight:bold; margin-bottom:10px; border-bottom:1px solid #333; padding-bottom:5px;">Credenciales ${!isStaff ? 'y Licencias' : ''}</div>
                <div class="form-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; margin-bottom:25px;">
                    <div class="form-group"><label style="font-size:0.7rem; color:#888;">Usuario</label><input type="text" id="edit-pUser" class="form-control" value="${player.username}"></div>
                    <div class="form-group"><label style="font-size:0.7rem; color:#888;">Contrasenya</label><input type="password" id="edit-pPass" class="form-control" value="${player.password}"></div>
                    ${!isStaff ? `
                    <div class="form-group"><label style="font-size:0.7rem; color:#888;">Lic. CAT</label><input type="text" id="edit-pLicCat" class="form-control" value="${player.n_ficha_cat || ''}"></div>
                    <div class="form-group"><label style="font-size:0.7rem; color:#888;">Lic. ESP</label><input type="text" id="edit-pLicEsp" class="form-control" value="${player.n_ficha_esp || ''}"></div>
                    ` : ''}
                </div>

                ${!isStaff ? `
                <div style="font-size:0.7rem; text-transform:uppercase; color:var(--color-primary); font-weight:bold; margin-bottom:10px; border-bottom:1px solid #333; padding-bottom:5px;">Material Tècnico</div>
                <div class="form-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin-bottom:25px;">
                    <div class="form-group"><label style="font-size:0.7rem; color:#888;">Madera</label><input type="text" id="edit-pBlade" class="form-control" value="${player.blade || ''}"></div>
                    <div class="form-group"><label style="font-size:0.7rem; color:#888;">Derecha</label><input type="text" id="edit-pRubberFH" class="form-control" value="${player.rubberFH || ''}"></div>
                    <div class="form-group"><label style="font-size:0.7rem; color:#888;">Revs</label><input type="text" id="edit-pRubberBH" class="form-control" value="${player.rubberBH || ''}"></div>
                </div>
                ` : ''}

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

    const teamEl = document.getElementById('edit-pTeam');
    if (teamEl) teamEl.value = player.team || 'Sin Equipo';
    
    const secondaryTeamEl = document.getElementById('edit-pSecondaryTeam');
    if (secondaryTeamEl) secondaryTeamEl.value = player.secondary_team || '';
    
    const veteranTeamEl = document.getElementById('edit-pVeteranTeam');
    if (veteranTeamEl) veteranTeamEl.value = player.veteran_team || '';
    
    
    // Re-trigger dropdown logic to ensure default disabled states are properly verified
    if (window.updateEditDropdowns) window.updateEditDropdowns();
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

    const femaleTeams = ['División de Honor Femenina', 'Primera Nacional Femenina'];
    const veteranTeams = ['3ª B de Veteranos', '4ª C de Veteranos'];

    const selects = ['edit-pTeam', 'edit-pSecondaryTeam', 'edit-pVeteranTeam'];

    selects.forEach(selId => {
        const sel = document.getElementById(selId);
        if(!sel) return;
        Array.from(sel.options).forEach(opt => {
            const team = opt.value;
            if (femaleTeams.includes(team)) {
                opt.disabled = !isFemale;
                if (!isFemale && opt.selected && team !== '') sel.value = (selId === 'edit-pTeam') ? 'Sin Equipo' : '';
            }
            if (veteranTeams.includes(team)) {
                opt.disabled = !isVeteran;
                if (!isVeteran && opt.selected && team !== '') sel.value = (selId === 'edit-pTeam') ? 'Sin Equipo' : '';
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
    
    const roleSelect = document.getElementById('edit-pRole');
    if (roleSelect) player.role = roleSelect.value;
    
    const isStaff = player.role === 'board' || player.role === 'coach';

    if (!isStaff) {
        player.gender = document.getElementById('edit-gender').value;
        player.birthday = document.getElementById('edit-pBirth').value;
        player.team = document.getElementById('edit-pTeam').value;
        player.secondary_team = document.getElementById('edit-pSecondaryTeam').value;
        const vSelect = document.getElementById('edit-pVeteranTeam');
        player.veteran_team = vSelect ? vSelect.value : '';
        player.n_ficha_cat = document.getElementById('edit-pLicCat').value;
        player.n_ficha_esp = document.getElementById('edit-pLicEsp').value;
        player.blade = document.getElementById('edit-pBlade').value;
        player.rubberFH = document.getElementById('edit-pRubberFH').value;
        player.rubberBH = document.getElementById('edit-pRubberBH').value;
    }

    localStorage.setItem('mockUsers', JSON.stringify(mockData.users));
    
    // Sincronizar con Firebase si est disponible
    if (window.db) {
        window.db.collection("users").doc(String(player.id)).set(player)
            .then(() => {
                console.log("Información actualizada en Firebase");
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
    
    window.logActivity('edit_player', { name: player.name, id: player.id });
    
    const modal = document.getElementById('editPlayerModalOverlay');
    if (modal) modal.remove();
    alert('Información Tècnica y personal actualizada.');
};

function renderCallupsSummary() {
    const content = document.getElementById('contentArea');
    const pageTitle = document.getElementById('pageTitle');
    pageTitle.textContent = t('nav_callups_summary');
    
    const callupData = JSON.parse(localStorage.getItem('teamCallups') || '{}');
    
    // Find Jornada for DHF
    const dhfMatch = mockData.calendar.find(m => m.team === 'División de Honor Femenina' && !m.played && new Date(m.date) >= new Date().setHours(0,0,0,0));
    const mainJornada = dhfMatch ? (dhfMatch.jornada.match(/\d+/) ? dhfMatch.jornada.match(/\d+/)[0] : 'XX') : 'XX';

    let summaryHtml = `<div id="pdf-export-container"><div id="callups-section" data-jornada="${mainJornada}">`;
    
    const summaryTeams = [
        'Primera Nacional Masculina', 'Tercera Nacional Masculina',
        'División de Honor Femenina', 'Primera Nacional Femenina',
        'Preferente', '2ª A "A"', '2ª A "B"', '2ª B',
        '3ª A "A"', '3ª A "B"', 'Primera Comarcal', 'Segunda Comarcal',
        '3ª B de Veteranos', '4ª C de Veteranos'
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
                    ${nextMatch.jornada ? `(${nextMatch.jornada}) ` : ''}vs ${nextMatch.opponent}  ${nextMatch.date}  ${nextMatch.time}h (${nextMatch.venue || '-'})
                </p>
                <div style="background: rgba(0,0,0,0.2); padding: 12px; border-radius: 6px; border: 1px solid #333;">
                    <div style="margin-bottom: 5px;"><strong style="color:var(--color-primary);">Jugadors:</strong> <span style="color:#fff;">${pNames || '---'}</span></div>
                    ${rNames ? `<div><strong style="color:#888;">Reserves:</strong> <span style="color:#aaa; font-style:italic;">${rNames}</span></div>` : ''}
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
        'Primera Nacional Masculina', 'Tercera Nacional Masculina',
        'División de Honor Femenina', 'Primera Nacional Femenina',
        'Preferente', '2ª A "A"', '2ª A "B"', '2ª B',
        '3ª A "A"', '3ª A "B"', 'Primera Comarcal', 'Segunda Comarcal',
        '3ª B de Veteranos', '4ª C de Veteranos'
    ];

    // Find Jornada
    const dhf = mockData.calendar.find(m => m.team === 'División de Honor Femenina' && !m.played && new Date(m.date) >= today);
    const jNum = dhf ? (dhf.jornada.match(/\d+/) ? dhf.jornada.match(/\d+/)[0] : 'XX') : 'XX';

    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generant...';
    }

    try {
        const logo = await getBase64Image('images/Logo.jpg');
        
        let callupsListHtml = '';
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
                            ${match.jornada ? `(${match.jornada}) ` : ''}vs ${match.opponent}  ${match.date}  ${match.time}h (${match.venue || '-'})
                        </p>
                        <div style="background: #f9f9f9; padding: 10px; border-radius: 4px; border: 1px solid #ddd;">
                            <div style="margin-bottom: 4px; font-size: 12px;"><strong style="color:#d32f2f;">Jugadors:</strong> <span style="color:#000;">${pNames || '---'}</span></div>
                            ${rNames ? `<div style="font-size: 11px;"><strong style="color:#777;">Reserves:</strong> <span style="color:#555; font-style:italic;">${rNames}</span></div>` : ''}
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
                    <p style="margin:2px 0 0; font-size:11px; color:#666;">TEMPORADA 2026-2027</p>
                </div>
            </div>
        `;

        const fullHtml = `
            <div style="padding:40px; font-family: sans-serif; background:white; color:black;">
                ${headerHtml}
                <div style="text-align:center; margin-bottom:30px; background:#f4f4f4; padding:12px; border-radius:6px;">
                    <h1 style="margin:0; font-size:22px; text-transform:uppercase; color:#d32f2f;">JORNADA ${jNum} - Convocatòria</h1>
                </div>
                ${callupsListHtml}

                <div style="page-break-after: always;"></div>

                ${headerHtml}
                <div style="background:#d32f2f; color:white; padding:10px; margin-bottom:20px; border-radius:6px; text-align:center;">
                    <h2 style="margin:0; font-size:18px; text-transform:uppercase;">INFORMACIÓ IMPORTANT</h2>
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
        return '';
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
        'Primera Nacional Masculina', 'Tercera Nacional Masculina',
        'División de Honor Femenina', 'Primera Nacional Femenina',
        'Preferente', '2ª A "A"', '2ª A "B"', '2ª B',
        '3ª A "A"', '3ª A "B"', 'Primera Comarcal', 'Segunda Comarcal',
        '3ª B de Veteranos', '4ª C de Veteranos'
    ];

    let teamOptions = allTeams.map(team => {
        const safeValue = team.replace(/"/g, '&quot;');
        return `<option value="${safeValue}">${t(team)}</option>`;
    }).join('');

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
        const lastJornadaInfo = meta.lastJornada ? `<div style="font-size: 0.75rem; color: #888; margin-top: 5px;">Última Jornada Procesada: ${meta.lastJornada} · Temporada: ${meta.season || '2026-2027'}</div>` : '';
        const categoryInfo = meta.category ? `<div style="font-size: 0.8rem; color: var(--color-primary); font-weight: bold;">${meta.category}</div>` : '';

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
        }).join('');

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

                ${meta.note ? `<div style="margin-top: 10px; font-size: 0.7rem; color: #555; font-style: italic;">Nota: ${meta.note}</div>` : ''}
            </div>
        `;
        noPlayer.style.display = 'none';
    }
    
    container.style.display = 'block';
};



function getStatsRegistry() {
    const NATIONAL_NAME = 'FALCONS SABADELL - SMATSA AGORA GRUP';
    const LOCAL_NAME = 'FALCONS DE SABADELL';
    return {
        teamMeta: {
            'Primera Nacional Masculina': { team_fullname: NATIONAL_NAME, category: 'Primera Nacional Masculina', season: '2026-2027', lastJornada: 0, note: 'Solo encuentros individuales.' },
            'Tercera Nacional Masculina': { team_fullname: NATIONAL_NAME, category: 'Tercera Nacional Masculina', season: '2026-2027', lastJornada: 0, note: 'Solo encuentros individuales.' },
            'División de Honor Femenina': { team_fullname: NATIONAL_NAME, category: 'División de Honor Femenina', season: '2026-2027', lastJornada: 0, note: 'Solo encuentros individuales.' },
            'Primera Nacional Femenina': { team_fullname: NATIONAL_NAME, category: 'Primera Nacional Femenina', season: '2026-2027', lastJornada: 0, note: 'Solo encuentros individuales.' },
            'Preferente': { team_fullname: LOCAL_NAME, category: 'Preferente', season: '2026-2027', lastJornada: 0, note: 'Solo encuentros individuales.' },
            '2ª A "A"': { team_fullname: LOCAL_NAME, category: '2ª A "A"', season: '2026-2027', lastJornada: 0, note: 'Solo encuentros individuales.' },
            '2ª A "B"': { team_fullname: LOCAL_NAME, category: '2ª A "B"', season: '2026-2027', lastJornada: 0, note: 'Solo encuentros individuales.' },
            '2ª B': { team_fullname: LOCAL_NAME, category: '2ª B', season: '2026-2027', lastJornada: 0, note: 'Solo encuentros individuales.' },
            '3ª A "A"': { team_fullname: LOCAL_NAME, category: '3ª A "A"', season: '2026-2027', lastJornada: 0, note: 'Solo encuentros individuales.' },
            '3ª A "B"': { team_fullname: LOCAL_NAME, category: '3ª A "B"', season: '2026-2027', lastJornada: 0, note: 'Solo encuentros individuales.' },
            'Primera Comarcal': { team_fullname: LOCAL_NAME, category: 'Primera Comarcal', season: '2026-2027', lastJornada: 0, note: 'Solo encuentros individuales.' },
            'Segunda Comarcal': { team_fullname: LOCAL_NAME, category: 'Segunda Comarcal', season: '2026-2027', lastJornada: 0, note: 'Solo encuentros individuales.' },
            '3ª B de Veteranos': { team_fullname: LOCAL_NAME, category: '3ª B de Veteranos', season: '2026-2027', lastJornada: 0, note: 'Solo encuentros individuales.' },
            '4ª C de Veteranos': { team_fullname: LOCAL_NAME, category: '4ª C de Veteranos', season: '2026-2027', lastJornada: 0, note: 'Solo encuentros individuales.' }
        },
        datasets: {
            'Primera Nacional Masculina': {},
            'Tercera Nacional Masculina': {},
            'División de Honor Femenina': {},
            'Primera Nacional Femenina': {},
            'Preferente': {},
            '2ª A "A"': {},
            '2ª A "B"': {},
            '2ª B': {},
            '3ª A "A"': {},
            '3ª A "B"': {},
            'Primera Comarcal': {},
            'Segunda Comarcal': {},
            '3ª B de Veteranos': {},
            '4ª C de Veteranos': {}
        }
    };
}
