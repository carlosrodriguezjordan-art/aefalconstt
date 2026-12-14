// js/data.js
// Reinicio de datos cacheados al cambiar de temporada
const CURRENT_SEASON = '2026-2027';
const CALENDAR_VERSION = '2026-2027-auto-20261204';
if (localStorage.getItem('season') !== CURRENT_SEASON) {
    localStorage.removeItem('mockCalendar');
    try {
        const cached = JSON.parse(localStorage.getItem('mockUsers'));
        if (Array.isArray(cached)) {
            cached.forEach(u => { if (u.team !== undefined) u.team = 'Sin Equipo'; delete u.secondary_team; });
            localStorage.setItem('mockUsers', JSON.stringify(cached));
        }
    } catch (e) { localStorage.removeItem('mockUsers'); }
    localStorage.setItem('season', CURRENT_SEASON);
}
if (localStorage.getItem('calendarVersion') !== CALENDAR_VERSION) {
    localStorage.removeItem('mockCalendar');
    localStorage.setItem('calendarVersion', CALENDAR_VERSION);
}
const defaultUsers = [
    { id: 1, username: 'admin', password: '123', email: 'admin@falcons.com', role: 'board', name: 'Junta Directiva' },
    { id: 2, username: 'coach_1', password: '123', email: 'coach@falcons.com', role: 'coach', name: 'Carlos Rodriguez', team: 'Sin Equipo' },
    { id: 3, username: 'player_1', password: '123', email: 'player@falcons.com', role: 'player', name: 'Alex Rodríguez', team: 'Sin Equipo', category: 'Sub-18', birthday: '2008-03-12', madera: 'Viscaria', goma_derecha: 'Tenergy 05', goma_reves: 'Dignics 80', n_ficha_esp: '25501', n_ficha_cat: '9044' },
    { id: 4, username: 'aina', password: '123', email: 'aina@falcons.com', role: 'player', name: 'Aina Casanovas', gender: 'F', team: 'Sin Equipo', category: 'Sènior', birthday: '2009-07-21', madera: 'Timo Boll ALC', goma_derecha: 'Tenergy 05', goma_reves: 'Tenergy 64', n_ficha_esp: '32360', n_ficha_cat: '3104' },
    { id: 5, username: 'mireia', password: '123', email: 'mireia@falcons.com', role: 'player', name: 'Mireia Rodríguez Jordan', gender: 'F', team: 'Sin Equipo', category: 'Infantil 1', birthday: '2012-03-12', blade: '-', rubberFH: '-', rubberBH: '-', n_ficha_esp: '-', n_ficha_cat: '-' },
    { id: 6, username: 'lucia', password: '123', email: 'lucia@falcons.com', role: 'player', name: 'Lucía Martínez', gender: 'F', team: 'Sin Equipo', category: 'S21-1', birthday: '2005-04-12', blade: '-', rubberFH: '-', rubberBH: '-', n_ficha_esp: '45678', n_ficha_cat: '7890' },
    { id: 7, username: 'agnes', password: '123', email: 'agnes@falcons.com', role: 'player', name: 'Agnès', gender: 'F', team: 'Sin Equipo', category: 'Sub-15', birthday: '2011-03-12', blade: '-', rubberFH: '-', rubberBH: '-', n_ficha_esp: '37196', n_ficha_cat: '-' },
    { id: 8, username: 'ainoa', password: '123', email: 'ainoa@falcons.com', role: 'player', name: 'Ainoa', gender: 'F', team: 'Sin Equipo', category: 'Sub-18', birthday: '2008-03-12', blade: '-', rubberFH: '-', rubberBH: '-', n_ficha_esp: '39720', n_ficha_cat: '-' },
    { id: 9, username: 'jhonatan', password: '123', email: 'jhonatan@falcons.com', role: 'player', name: 'Jhonatan Alejandro Cambra Parra', gender: 'M', team: 'Sin Equipo', category: 'Sènior', birthday: '1995-05-20' },
    { id: 10, username: 'ramon', password: '123', email: 'ramon@falcons.com', role: 'player', name: 'Ramon Campos Guinovart', gender: 'M', team: 'Sin Equipo', category: 'Veterà', birthday: '1970-08-15' },
    { id: 11, username: 'xavier', password: '123', email: 'xavier@falcons.com', role: 'player', name: 'Xavier Zaragoza Olmo', gender: 'M', team: 'Sin Equipo', category: 'Sènior', birthday: '1992-03-10' },
    { id: 12, username: 'jordi', password: '123', email: 'jordi@falcons.com', role: 'player', name: 'Jordi Ortuño Juarez', gender: 'M', team: 'Sin Equipo', category: 'Veterà', birthday: '1975-11-05' },
    { id: 13, username: 'nuria', password: '123', email: 'nuria@falcons.com', role: 'player', name: 'Nuria Macia Domingo', gender: 'F', team: 'Sin Equipo', category: 'Sènior', birthday: '1998-01-25' },
    { id: 14, username: 'rafael', password: '123', email: 'rafael@falcons.com', role: 'player', name: 'Rafael Ramirez', gender: 'M', team: 'Sin Equipo', category: 'Sènior', n_ficha_cat: '14174' },
    { id: 15, username: 'jordif', password: '123', email: 'jordif@falcons.com', role: 'player', name: 'Jordi Farell', gender: 'M', team: 'Sin Equipo', category: 'Sènior', n_ficha_cat: '7713' },
    { id: 16, username: 'martib', password: '123', email: 'martib@falcons.com', role: 'player', name: 'Marti Buisan', gender: 'M', team: 'Sin Equipo', category: 'Sènior', n_ficha_cat: '11373' },
    { id: 17, username: 'oriol', password: '123', email: 'oriol@falcons.com', role: 'player', name: 'Oriol Balmes', gender: 'M', team: 'Sin Equipo', category: 'Sènior', n_ficha_cat: '7647' },
    { id: 18, username: 'carlos_a', password: '123', email: 'cadalid@falcons.com', role: 'player', name: 'Carlos Adalid', gender: 'M', team: 'Sin Equipo', category: 'Sènior', n_ficha_cat: '6394' },
    { id: 19, username: 'miquel', password: '123', email: 'miquel@falcons.com', role: 'player', name: 'Miquel Bosch', gender: 'M', team: 'Sin Equipo', category: 'Sènior', n_ficha_cat: '7971' },
    { id: 20, username: 'ainoa_c', password: '123', email: 'ainoa_c@falcons.com', role: 'player', name: 'Ainoa Caparros', gender: 'F', team: 'Sin Equipo', category: 'Sènior', n_ficha_cat: '15501' },
    { id: 21, username: 'marc_g', password: '123', email: 'marc_g@falcons.com', role: 'player', name: 'Marc Gibert', gender: 'M', team: 'Sin Equipo', category: 'Sènior', n_ficha_cat: '7970' },
    { id: 22, username: 'raul_a', password: '123', email: 'raul@falcons.com', role: 'player', name: 'Raul Alejandro Cambra', gender: 'M', team: 'Sin Equipo' },
    { id: 23, username: 'oscar_r', password: '123', email: 'oscar@falcons.com', role: 'player', name: 'Oscar Ramirez', gender: 'M', team: 'Sin Equipo' },
    { id: 24, username: 'lucas_p', password: '123', email: 'lucas@falcons.com', role: 'player', name: 'Lucas Ponce', gender: 'M', team: 'Sin Equipo' },
    { id: 25, username: 'marcel_s', password: '123', email: 'marcel@falcons.com', role: 'player', name: 'Marcel Soler', gender: 'M', team: 'Sin Equipo' },
    { id: 26, username: 'laia_c', password: '123', email: 'laia@falcons.com', role: 'player', name: 'Laia Casanovas', gender: 'F', team: 'Sin Equipo' },
    { id: 27, username: 'josep_o', password: '123', email: 'josep@falcons.com', role: 'player', name: 'Josep Olivares', gender: 'M', team: 'Sin Equipo' },
    { id: 28, username: 'lucia_v', password: '123', email: 'lucia_v@falcons.com', role: 'player', name: 'Lucia Vega', gender: 'F', team: 'Sin Equipo' },
    { id: 29, username: 'jose_e', password: '123', email: 'jose@falcons.com', role: 'player', name: 'Jose Ernesto Ferrer', gender: 'M', team: 'Sin Equipo' },
    { id: 30, username: 'gael', password: '123', email: 'gael@falcons.com', role: 'player', name: 'Gael Fruit', gender: 'M', team: 'Sin Equipo' },
    { id: 31, username: 'santi', password: '123', email: 'santi@falcons.com', role: 'player', name: 'Santi Plaza', gender: 'M', team: 'Sin Equipo' },
    { id: 32, username: 'pere_b', password: '123', email: 'pere@falcons.com', role: 'player', name: 'Pere Bellsola', gender: 'M', team: 'Sin Equipo' },
    { id: 33, username: 'jordi_t', password: '123', email: 'jordituru@falcons.com', role: 'player', name: 'Jordi Turu', gender: 'M', team: 'Sin Equipo' },
    { id: 34, username: 'carles_b', password: '123', email: 'carles@falcons.com', role: 'player', name: 'Carles Borrell', gender: 'M', team: 'Sin Equipo' },
    { id: 35, username: 'eduard', password: '123', email: 'eduard@falcons.com', role: 'player', name: 'Eduard Señor', gender: 'M', team: 'Sin Equipo' },
    { id: 36, username: 'albert_s', password: '123', email: 'albert@falcons.com', role: 'player', name: 'Albert Soler', gender: 'M', team: 'Sin Equipo' },
    { id: 37, username: 'ricard_m', password: '123', email: 'ricard@falcons.com', role: 'player', name: 'Ricard Marti', gender: 'M', team: 'Sin Equipo' },
    { id: 38, username: 'ona_t', password: '123', email: 'ona@falcons.com', role: 'player', name: 'Ona Trallero', gender: 'F', team: 'Sin Equipo' },
    { id: 39, username: 'pau_a', password: '123', email: 'pau@falcons.com', role: 'player', name: 'Pau Argelaguet', gender: 'M', team: 'Sin Equipo' },
    { id: 40, username: 'alvaro_p', password: '123', email: 'alvaro@falcons.com', role: 'player', name: 'Alvaro Eduardo Prieto', gender: 'M', team: 'Sin Equipo' },
    { id: 41, username: 'ivan_b', password: '123', email: 'ivan@falcons.com', role: 'player', name: 'Ivan Bella', gender: 'M', team: 'Sin Equipo' },
    { id: 42, username: 'ana_h', password: '123', email: 'ana@falcons.com', role: 'player', name: 'Ana Maria Hernandez', gender: 'F', team: 'Sin Equipo' },
    { id: 43, username: 'jordi_d', password: '123', email: 'jordidiaz@falcons.com', role: 'player', name: 'Jordi Diaz', gender: 'M', team: 'Sin Equipo' },
    { id: 44, username: 'biel_a', password: '123', email: 'biel@falcons.com', role: 'player', name: 'Biel Ayno', gender: 'M', team: 'Sin Equipo' },
    { id: 45, username: 'paud', password: '123', email: 'paud@falcons.com', role: 'player', name: 'Pau D\'angelo', gender: 'M', team: 'Sin Equipo' },
    { id: 46, username: 'madelin', password: '123', email: 'madelin@falcons.com', role: 'player', name: 'Madelin Gomez', gender: 'F', team: 'Sin Equipo' },
    { id: 47, username: 'aleix_s', password: '123', email: 'aleix@falcons.com', role: 'player', name: 'Aleix Serrano', gender: 'M', team: 'Sin Equipo' },
    { id: 48, username: 'miguel_r', password: '123', email: 'miguel@falcons.com', role: 'player', name: 'Miguel Roman', gender: 'M', team: 'Sin Equipo' },
    { id: 49, username: 'bruno_d', password: '123', email: 'bruno@falcons.com', role: 'player', name: 'Bruno Del Moral', gender: 'M', team: 'Sin Equipo' },
    { id: 50, username: 'arnau_p', password: '123', email: 'arnau@falcons.com', role: 'player', name: 'Arnau Pages', gender: 'M', team: 'Sin Equipo' },
    { id: 51, username: 'chenxin', password: '123', email: 'chenxin@falcons.com', role: 'player', name: 'Chenxin Tang', gender: 'M', team: 'Sin Equipo' },
    { id: 52, username: 'joan_a', password: '123', email: 'joan@falcons.com', role: 'player', name: 'Joan Avalos', gender: 'M', team: 'Sin Equipo' },
    { id: 53, username: 'carla_c', password: '123', email: 'carla@falcons.com', role: 'player', name: 'Carla Cayellas', gender: 'F', team: 'Sin Equipo' },
    { id: 54, username: 'xavi_c', password: '123', email: 'xavi@falcons.com', role: 'player', name: 'Xavi Cuyas', gender: 'M', team: 'Sin Equipo' },
    { id: 55, username: 'laia_capillas', password: '123', email: 'lcapillas@falcons.com', role: 'player', name: 'Laia Capillas Nosas', gender: 'F', team: 'Sin Equipo' },
    { id: 56, username: 'joel_s', password: '123', email: 'joel@falcons.com', role: 'player', name: 'Joel Sarmiento', gender: 'M', team: 'Sin Equipo' },
    { id: 57, username: 'emmanuel_s', password: '123', email: 'emmanuel@falcons.com', role: 'player', name: 'Emmanuel Serrano', gender: 'M', team: 'Sin Equipo' }
];

const defaultMessages = [
    { id: 1, from: 'Junta Directiva', to: 'all', text: 'Reunión anual el próximo viernes a las 19:00. Asistencia obligatoria para capitanes.', date: '2026-03-20' },
    { id: 2, from: 'Carlos Rodriguez', to: 'player_1', text: 'Alex, revisa el vídeo de técnica de saque que he subido.', date: '2026-03-21' }
];

const defaultCalendar = [
    // Temporada 2026-2027 — Actualizado automáticamente vía GitHub Actions
    // ── Primera Nacional Masculina (Grupo 4) ──
    { id: 101, jornada: 'Jornada 1', date: '2026-09-26', time: '16:00', opponent: 'LES BORGES GENERAL D\'OLIS', team: 'Primera Nacional Masculina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: true, status: 'Finalizado', result: '3-4', acta: {
            categoria: 'Primera Nacional Masculina - Grupo 4',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            jornada: 1,
            fecha: '2026-09-26',
            hora: '16:00',
            pabellon: 'SALA TENNIS TAULA CAN BALSACH - Sabadell (Barcelona)',
            condicion: 'Local',
            local: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            visitante: "LES BORGES GENERAL D'OLIS",
            marcador_global: '3 - 4',
            arbitro: 'DAVID RUESCAS ACEDO',
            alineacion_falcons: [
                { letra: 'X', licencia: '41944', nombre: 'BALOGUN, RASHEED OLAMILEKAN' },
                { letra: 'Y', licencia: '25304', nombre: 'RODRIGUEZ JORDAN, CARLOS' },
                { letra: 'Z', licencia: '37193', nombre: 'PRIETO CAMPDEPADROS, ARNAU' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '25014', nombre: 'TANG QIU, RUIXIANG' },
                { letra: 'B', licencia: '34232', nombre: 'SERRET PERELLO, JOAN' },
                { letra: 'C', licencia: '39800', nombre: 'JIMÉNEZ BENÍTEZ, JAIR' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'RODRIGUEZ JORDAN, CARLOS (Y)', jugador_rival: 'TANG QIU, RUIXIANG (A)', parciales: ['11-4', '11-9', '11-8'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 0' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'BALOGUN, RASHEED OLAMILEKAN (X)', jugador_rival: 'SERRET PERELLO, JOAN (B)', parciales: ['8-11', '13-11', '11-4', '7-11', '11-8'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '2 - 0' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'PRIETO CAMPDEPADROS, ARNAU (Z)', jugador_rival: 'JIMÉNEZ BENÍTEZ, JAIR (C)', parciales: ['8-11', '8-11', '7-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '2 - 1' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'BALOGUN, RASHEED OLAMILEKAN (X)', jugador_rival: 'TANG QIU, RUIXIANG (A)', parciales: ['11-2', '11-7', '11-7'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '3 - 1' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'RODRIGUEZ JORDAN, CARLOS (Y)', jugador_rival: 'JIMÉNEZ BENÍTEZ, JAIR (C)', parciales: ['3-11', '6-11', '6-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '3 - 2' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'PRIETO CAMPDEPADROS, ARNAU (Z)', jugador_rival: 'SERRET PERELLO, JOAN (B)', parciales: ['6-11', '7-11', '11-6', '9-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '3 - 3' },
                { orden: 7, tipo: 'Dobles', jugador_falcons: 'BALOGUN / RODRIGUEZ JORDAN (D)', jugador_rival: 'SERRET PERELLO / JIMÉNEZ BENÍTEZ (D)', parciales: ['10-12', '8-11', '10-12'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '3 - 4' }
            ],
            totales: { juegos: '10 / 14', puntos: '215 / 222' }
        } },
    { id: 102, jornada: 'Jornada 2', date: '2026-10-03', time: '16:00', opponent: 'CLUB NATACIÓ SABADELL', team: 'Primera Nacional Masculina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: true, status: 'Finalizado', result: '2-4', acta: {
            categoria: 'Primera Nacional Masculina - Grupo 4',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            jornada: 2,
            fecha: '2026-10-03',
            hora: '16:00',
            pabellon: 'SALA TENNIS TAULA CAN BALSACH - Sabadell (Barcelona)',
            condicion: 'Local',
            local: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            visitante: 'CLUB NATACIÓ SABADELL',
            marcador_global: '2 - 4',
            arbitro: 'DAVID SANTOS CUENCA',
            alineacion_falcons: [
                { letra: 'X', licencia: '41944', nombre: 'BALOGUN, RASHEED OLAMILEKAN' },
                { letra: 'Y', licencia: '49080', nombre: 'RAMIREZ OLIVEROS, OSCAR' },
                { letra: 'Z', licencia: '37193', nombre: 'PRIETO CAMPDEPADROS, ARNAU' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '19000', nombre: 'BOCANEGRA GALVAN, SERGI' },
                { letra: 'B', licencia: '25808', nombre: 'FONT MONTLLO, ANIOL' },
                { letra: 'C', licencia: '39913', nombre: 'SILVESTRE CASTILLO, ALEX' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'RAMIREZ OLIVEROS, OSCAR (Y)', jugador_rival: 'BOCANEGRA GALVAN, SERGI (A)', parciales: ['7-11', '4-11', '6-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'BALOGUN, RASHEED OLAMILEKAN (X)', jugador_rival: 'FONT MONTLLO, ANIOL (B)', parciales: ['11-6', '11-4', '11-8'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'PRIETO CAMPDEPADROS, ARNAU (Z)', jugador_rival: 'SILVESTRE CASTILLO, ALEX (C)', parciales: ['7-11', '11-6', '3-11', '12-10', '9-11'], sets_falcons: 2, sets_rival: 3, marcador_acumulado: '1 - 2' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'BALOGUN, RASHEED OLAMILEKAN (X)', jugador_rival: 'BOCANEGRA GALVAN, SERGI (A)', parciales: ['11-8', '8-11', '11-4', '11-8'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '2 - 2' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'RAMIREZ OLIVEROS, OSCAR (Y)', jugador_rival: 'SILVESTRE CASTILLO, ALEX (C)', parciales: ['6-11', '8-11', '7-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '2 - 3' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'PRIETO CAMPDEPADROS, ARNAU (Z)', jugador_rival: 'FONT MONTLLO, ANIOL (B)', parciales: ['12-10', '8-11', '7-11', '9-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '2 - 4' }
            ],
            totales: { juegos: '9 / 13', puntos: '190 / 207' }
        } },
    { id: 103, jornada: 'Jornada 3', date: '2026-10-17', time: '16:30', opponent: 'CTT TONA PADRÓS CHEESE', team: 'Primera Nacional Masculina', location: 'Visitante', venue: 'INSTITUT DE TONA - C/TORRES I BAGES,32, 08551 Tona (Barcelona)', played: true, status: 'Finalizado', result: '2-4', acta: {
            categoria: 'Primera Nacional Masculina - Grupo 4',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            jornada: 3,
            fecha: '2026-10-17',
            hora: '16:30',
            pabellon: 'INSTITUT DE TONA - Tona',
            condicion: 'Visitante',
            local: 'CTT TONA PADRÓS CHEESE',
            visitante: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            marcador_global: '4 - 2',
            arbitro: 'JORDI ARAGALL MUSACH',
            alineacion_falcons: [
                { letra: 'X', licencia: '41944', nombre: 'BALOGUN, RASHEED OLAMILEKAN' },
                { letra: 'Y', licencia: '37193', nombre: 'PRIETO CAMPDEPADROS, ARNAU' },
                { letra: 'Z', licencia: '25304', nombre: 'RODRIGUEZ JORDAN, CARLOS' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '32974', nombre: 'FERRER BETRAN, JOFRE' },
                { letra: 'B', licencia: '9449', nombre: 'CARCELLER VALLS, JORDI' },
                { letra: 'C', licencia: '2155', nombre: 'PIELLA SERRA, JORDI' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'PRIETO CAMPDEPADROS, ARNAU (Y)', jugador_rival: 'FERRER BETRAN, JOFRE (A)', parciales: ['5-11', '8-11', '2-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '1 - 0' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'BALOGUN, RASHEED OLAMILEKAN (X)', jugador_rival: 'CARCELLER VALLS, JORDI (B)', parciales: ['9-11', '12-14', '11-3', '12-10', '11-4'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'RODRIGUEZ JORDAN, CARLOS (Z)', jugador_rival: 'PIELLA SERRA, JORDI (C)', parciales: ['4-11', '4-11', '11-4', '11-9', '7-11'], sets_falcons: 2, sets_rival: 3, marcador_acumulado: '2 - 1' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'BALOGUN, RASHEED OLAMILEKAN (X)', jugador_rival: 'FERRER BETRAN, JOFRE (A)', parciales: ['11-6', '11-8', '11-7'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 2' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'PRIETO CAMPDEPADROS, ARNAU (Y)', jugador_rival: 'PIELLA SERRA, JORDI (C)', parciales: ['5-11', '16-18', '5-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '3 - 2' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'RODRIGUEZ JORDAN, CARLOS (Z)', jugador_rival: 'CARCELLER VALLS, JORDI (B)', parciales: ['7-11', '14-12', '5-11', '8-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '4 - 2' }
            ],
            totales: { juegos: '9 / 14', puntos: '200 / 227' }
        } },
    { id: 104, jornada: 'Jornada 4', date: '2026-10-24', time: '16:00', opponent: 'UNIÓ ESPORTIVA SANT CUGAT', team: 'Primera Nacional Masculina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: true, status: 'Finalizado', result: '4-2', acta: {
            categoria: 'Primera Nacional Masculina - Grupo 4',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            jornada: 4,
            fecha: '2026-10-24',
            hora: '16:00',
            pabellon: 'SALA TENNIS TAULA CAN BALSACH - Sabadell (Barcelona)',
            condicion: 'Local',
            local: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            visitante: 'UNIÓ ESPORTIVA SANT CUGAT',
            marcador_global: '4 - 2',
            arbitro: 'AGUSTI MARTIN CUCURELLA',
            alineacion_falcons: [
                { letra: 'X', licencia: '37193', nombre: 'PRIETO CAMPDEPADROS, ARNAU' },
                { letra: 'Y', licencia: '41944', nombre: 'BALOGUN, RASHEED OLAMILEKAN' },
                { letra: 'Z', licencia: '16349', nombre: 'SANCHEZ SANCHEZ, CARLOS' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '25891', nombre: 'OLIVERAS AGUADE, GABRIEL' },
                { letra: 'B', licencia: '36704', nombre: 'MARTÍNEZ FIGUERAS, ROGER' },
                { letra: 'C', licencia: '28219', nombre: 'PACAREU DE ARCAYNE, ALEIX' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'BALOGUN, RASHEED OLAMILEKAN (Y)', jugador_rival: 'OLIVERAS AGUADE, GABRIEL (A)', parciales: ['11-5', '11-7', '10-12', '12-10'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '1 - 0' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'PRIETO CAMPDEPADROS, ARNAU (X)', jugador_rival: 'MARTÍNEZ FIGUERAS, ROGER (B)', parciales: ['1-11', '11-9', '5-11', '11-5', '11-8'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '2 - 0' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'SANCHEZ SANCHEZ, CARLOS (Z)', jugador_rival: 'PACAREU DE ARCAYNE, ALEIX (C)', parciales: ['11-3', '11-8', '11-7'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '3 - 0' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'PRIETO CAMPDEPADROS, ARNAU (X)', jugador_rival: 'OLIVERAS AGUADE, GABRIEL (A)', parciales: ['1-11', '12-10', '11-7', '7-11', '9-11'], sets_falcons: 2, sets_rival: 3, marcador_acumulado: '3 - 1' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'BALOGUN, RASHEED OLAMILEKAN (Y)', jugador_rival: 'PACAREU DE ARCAYNE, ALEIX (C)', parciales: ['11-7', '11-9', '11-4'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '4 - 1' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'SANCHEZ SANCHEZ, CARLOS (Z)', jugador_rival: 'MARTÍNEZ FIGUERAS, ROGER (B)', parciales: ['11-13', '7-11', '11-5', '11-9', '9-11'], sets_falcons: 2, sets_rival: 3, marcador_acumulado: '4 - 2' }
            ],
            totales: { juegos: '16 / 9', puntos: '238 / 215' }
        } },
    { id: 105, jornada: 'Jornada 5', date: '2026-11-01', time: '11:30', opponent: 'CTT ATENEU 1882', team: 'Primera Nacional Masculina', location: 'Visitante', venue: 'GIMNASIO DEL COLEGIO ATENEU INSTRUCTIU (FRENTE AL CAMPO DE FUTBOL) - C/ FRANCESC MACIA, 57, 08970 Sant Joan Despí (Barcelona)', played: true, status: 'Finalizado', result: '4-2', acta: {
            categoria: 'Primera Nacional Masculina - Grupo 4',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            jornada: 5,
            fecha: '2026-11-01',
            hora: '11:30',
            pabellon: 'GIMNASIO DEL COLEGIO ATENEU INSTRUCTIU (FRENTE AL CAMPO DE FUTBOL) - Sant Joan Despí (Barcelona)',
            condicion: 'Visitante',
            local: 'CTT ATENEU 1882',
            visitante: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            marcador_global: '2 - 4',
            arbitro: 'J. DAMIà CRISPI BUSTAMANTE',
            alineacion_falcons: [
                { letra: 'X', licencia: '37193', nombre: 'PRIETO CAMPDEPADROS, ARNAU' },
                { letra: 'Y', licencia: '44541', nombre: 'CAMBRA PARRA, JHONNATAN ALEJANDRO' },
                { letra: 'Z', licencia: '41944', nombre: 'BALOGUN, RASHEED OLAMILEKAN' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '31380', nombre: 'FERNANDEZ MARTINEZ, CRISTIAN' },
                { letra: 'B', licencia: '32238', nombre: 'ESCOBAR FERNANDEZ, DAVID' },
                { letra: 'C', licencia: '25654', nombre: 'COMAS PEREZ, POL' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'CAMBRA PARRA, JHONNATAN ALEJANDRO (Y)', jugador_rival: 'FERNANDEZ MARTINEZ, CRISTIAN (A)', parciales: ['11-6', '7-11', '5-11', '14-12', '4-11'], sets_falcons: 2, sets_rival: 3, marcador_acumulado: '1 - 0' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'PRIETO CAMPDEPADROS, ARNAU (X)', jugador_rival: 'ESCOBAR FERNANDEZ, DAVID (B)', parciales: ['11-8', '8-11', '5-11', '11-5', '11-8'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'BALOGUN, RASHEED OLAMILEKAN (Z)', jugador_rival: 'COMAS PEREZ, POL (C)', parciales: ['11-7', '11-5', '11-7'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 2' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'PRIETO CAMPDEPADROS, ARNAU (X)', jugador_rival: 'FERNANDEZ MARTINEZ, CRISTIAN (A)', parciales: ['11-7', '11-9', '11-6'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 3' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'CAMBRA PARRA, JHONNATAN ALEJANDRO (Y)', jugador_rival: 'COMAS PEREZ, POL (C)', parciales: ['5-11', '15-17', '8-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '2 - 3' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'BALOGUN, RASHEED OLAMILEKAN (Z)', jugador_rival: 'ESCOBAR FERNANDEZ, DAVID (B)', parciales: ['11-4', '11-8', '11-8'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 4' }
            ],
            totales: { juegos: '14 / 8', puntos: '214 / 194' }
        } },
    { id: 106, jornada: 'Jornada 6', date: '2026-11-07', time: '16:00', opponent: 'IMPACT STORE CALELLA', team: 'Primera Nacional Masculina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: true, status: 'Finalizado', result: '4-2', acta: {
            categoria: 'Primera Nacional Masculina - Grupo 4',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            jornada: 6,
            fecha: '2026-11-07',
            hora: '16:00',
            pabellon: 'SALA TENNIS TAULA CAN BALSACH - Sabadell (Barcelona)',
            condicion: 'Local',
            local: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            visitante: 'IMPACT STORE CALELLA',
            marcador_global: '4 - 2',
            arbitro: 'ANTONI FIGUERAS TRICAS',
            alineacion_falcons: [
                { letra: 'X', licencia: '37193', nombre: 'PRIETO CAMPDEPADROS, ARNAU' },
                { letra: 'Y', licencia: '25360', nombre: 'CAMPOS GUINOVART, RAMON' },
                { letra: 'Z', licencia: '41944', nombre: 'BALOGUN, RASHEED OLAMILEKAN' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '9799', nombre: 'MARTINEZ ALEJANDRES, ABEL' },
                { letra: 'B', licencia: '31514', nombre: 'RUSCALLEDA MA, ANTONI' },
                { letra: 'C', licencia: '16039', nombre: 'MALLORQUÍ CAMPÀ, ADRIÁ' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'CAMPOS GUINOVART, RAMON (Y)', jugador_rival: 'MARTINEZ ALEJANDRES, ABEL (A)', parciales: ['6-11', '10-12', '5-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'PRIETO CAMPDEPADROS, ARNAU (X)', jugador_rival: 'RUSCALLEDA MA, ANTONI (B)', parciales: ['11-8', '10-12', '11-8', '11-7'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'BALOGUN, RASHEED OLAMILEKAN (Z)', jugador_rival: 'MALLORQUÍ CAMPÀ, ADRIÁ (C)', parciales: ['11-5', '11-8', '11-7'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 1' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'PRIETO CAMPDEPADROS, ARNAU (X)', jugador_rival: 'MARTINEZ ALEJANDRES, ABEL (A)', parciales: ['11-9', '10-12', '11-6', '11-5'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '3 - 1' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'CAMPOS GUINOVART, RAMON (Y)', jugador_rival: 'MALLORQUÍ CAMPÀ, ADRIÁ (C)', parciales: ['3-11', '5-11', '8-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '3 - 2' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'BALOGUN, RASHEED OLAMILEKAN (Z)', jugador_rival: 'RUSCALLEDA MA, ANTONI (B)', parciales: ['11-7', '11-7', '11-5'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '4 - 2' }
            ],
            totales: { juegos: '12 / 8', puntos: '189 / 173' }
        } },
    { id: 107, jornada: 'Jornada 7', date: '2026-11-14', time: '17:00', opponent: 'MAUSA TT CASSÀ', team: 'Primera Nacional Masculina', location: 'Visitante', venue: 'Pavelló del Foment - C. Piscina, 6, 17244 Cassà de la Selva (Girona)', played: true, status: 'Finalizado', result: '4-2', acta: {
            categoria: 'Primera Nacional Masculina - Grupo 4',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            jornada: 7,
            fecha: '2026-11-14',
            hora: '17:00',
            pabellon: 'Pavelló del Foment - Cassà de la Selva (Girona)',
            condicion: 'Visitante',
            local: 'MAUSA TT CASSÀ',
            visitante: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            marcador_global: '2 - 4',
            arbitro: 'JORDI FONT EXPOSITO',
            alineacion_falcons: [
                { letra: 'A', licencia: '42445', nombre: 'SOLER RACAMONDE, MARCEL' },
                { letra: 'B', licencia: '41944', nombre: 'BALOGUN, RASHEED OLAMILEKAN' },
                { letra: 'C', licencia: '37193', nombre: 'PRIETO CAMPDEPADROS, ARNAU' }
            ],
            alineacion_rival: [
                { letra: 'X', licencia: '25058', nombre: 'BERNEDA GIBERT, ROBERT' },
                { letra: 'Y', licencia: '25099', nombre: 'FIGAROLA ALMIRALL, BIEL' },
                { letra: 'Z', licencia: '20398', nombre: 'PUIGMOLE JIMENEZ, ANDREU' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'SOLER RACAMONDE, MARCEL (A)', jugador_rival: 'FIGAROLA ALMIRALL, BIEL (Y)', parciales: ['7-11', '3-11', '1-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'BALOGUN, RASHEED OLAMILEKAN (B)', jugador_rival: 'BERNEDA GIBERT, ROBERT (X)', parciales: ['16-14', '12-10', '11-8'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'PRIETO CAMPDEPADROS, ARNAU (C)', jugador_rival: 'PUIGMOLE JIMENEZ, ANDREU (Z)', parciales: ['11-6', '11-13', '11-5', '11-5'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '2 - 1' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'SOLER RACAMONDE, MARCEL (A)', jugador_rival: 'BERNEDA GIBERT, ROBERT (X)', parciales: ['6-11', '2-11', '4-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '2 - 2' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'PRIETO CAMPDEPADROS, ARNAU (C)', jugador_rival: 'FIGAROLA ALMIRALL, BIEL (Y)', parciales: ['8-11', '11-9', '12-10', '12-10'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '3 - 2' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'BALOGUN, RASHEED OLAMILEKAN (B)', jugador_rival: 'PUIGMOLE JIMENEZ, ANDREU (Z)', parciales: ['11-3', '11-9', '11-6'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '4 - 2' }
            ],
            totales: { juegos: '12 / 8', puntos: '182 / 185' }
        } },
    { id: 108, jornada: 'Jornada 8', date: '2026-11-21', time: '16:00', opponent: 'CLUB TENNIS TAULA TRAMUNTANA FIGUERES', team: 'Primera Nacional Masculina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: true, status: 'Finalizado', result: '4-2', acta: {
            categoria: 'Primera Nacional Masculina - Grupo 4',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            jornada: 8,
            fecha: '2026-11-21',
            hora: '16:00',
            pabellon: 'SALA TENNIS TAULA CAN BALSACH - Sabadell (Barcelona)',
            condicion: 'Local',
            local: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            visitante: 'CLUB TENNIS TAULA TRAMUNTANA FIGUERES',
            marcador_global: '4 - 2',
            arbitro: 'J. DAMIà CRISPI BUSTAMANTE',
            alineacion_falcons: [
                { letra: 'X', licencia: '41944', nombre: 'BALOGUN, RASHEED OLAMILEKAN' },
                { letra: 'Y', licencia: '41711', nombre: 'ORTUÑO JUAREZ, JORDI' },
                { letra: 'Z', licencia: '37193', nombre: 'PRIETO CAMPDEPADROS, ARNAU' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '26390', nombre: 'BOYE JUANOLA, ARTUR' },
                { letra: 'B', licencia: '22628', nombre: 'MUNTADA MASO, BERNAT' },
                { letra: 'C', licencia: '25110', nombre: 'PORTELL ARQUILLO, ALEX' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'ORTUÑO JUAREZ, JORDI (Y)', jugador_rival: 'BOYE JUANOLA, ARTUR (A)', parciales: ['3-11', '5-11', '9-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'BALOGUN, RASHEED OLAMILEKAN (X)', jugador_rival: 'MUNTADA MASO, BERNAT (B)', parciales: ['13-11', '11-7', '11-6'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'PRIETO CAMPDEPADROS, ARNAU (Z)', jugador_rival: 'PORTELL ARQUILLO, ALEX (C)', parciales: ['11-5', '13-11', '11-9'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 1' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'BALOGUN, RASHEED OLAMILEKAN (X)', jugador_rival: 'BOYE JUANOLA, ARTUR (A)', parciales: ['11-4', '12-10', '11-7'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '3 - 1' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'ORTUÑO JUAREZ, JORDI (Y)', jugador_rival: 'PORTELL ARQUILLO, ALEX (C)', parciales: ['5-11', '1-11', '5-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '3 - 2' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'PRIETO CAMPDEPADROS, ARNAU (Z)', jugador_rival: 'MUNTADA MASO, BERNAT (B)', parciales: ['7-11', '11-7', '4-11', '11-6', '11-8'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '4 - 2' }
            ],
            totales: { juegos: '12 / 8', puntos: '176 / 179' }
        } },
    { id: 109, jornada: 'Jornada 9', date: '2026-11-29', time: '11:00', opponent: 'CLUB TENNIS TAULA LA BISBAL', team: 'Primera Nacional Masculina', location: 'Visitante', venue: 'PABELLÓN MUNICIPAL DE DEPORTES - AVENIDA MAS CLARA S/N, 17100 Bisbal d\'Empordà (La) (Girona)', played: true, status: 'Finalizado', result: '2-4', acta: {
            categoria: 'Primera Nacional Masculina - Grupo 4',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            jornada: 9,
            fecha: '2026-11-29',
            hora: '11:00',
            pabellon: "PABELLÓN MUNICIPAL DE DEPORTES - Bisbal d'Empordà (La) (Girona)",
            condicion: 'Visitante',
            local: 'CLUB TENNIS TAULA LA BISBAL',
            visitante: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            marcador_global: '4 - 2',
            arbitro: 'BIEL SUBIRANA VARGAS',
            alineacion_falcons: [
                { letra: 'X', licencia: '41944', nombre: 'BALOGUN, RASHEED OLAMILEKAN' },
                { letra: 'Y', licencia: '37193', nombre: 'PRIETO CAMPDEPADROS, ARNAU' },
                { letra: 'Z', licencia: '16349', nombre: 'SANCHEZ SANCHEZ, CARLOS' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '31137', nombre: 'ESCODA LOPEZ, JOFRE' },
                { letra: 'B', licencia: '8913', nombre: 'ARTACHO FONTANET, SERGI' },
                { letra: 'C', licencia: '3772', nombre: 'BRUGADA BELLSOLÀ, FERRAN' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'PRIETO CAMPDEPADROS, ARNAU (Y)', jugador_rival: 'ESCODA LOPEZ, JOFRE (A)', parciales: ['7-11', '10-12', '9-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '1 - 0' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'BALOGUN, RASHEED OLAMILEKAN (X)', jugador_rival: 'ARTACHO FONTANET, SERGI (B)', parciales: ['11-7', '12-10', '11-7'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'SANCHEZ SANCHEZ, CARLOS (Z)', jugador_rival: 'BRUGADA BELLSOLÀ, FERRAN (C)', parciales: ['9-11', '6-11', '2-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '2 - 1' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'BALOGUN, RASHEED OLAMILEKAN (X)', jugador_rival: 'ESCODA LOPEZ, JOFRE (A)', parciales: ['12-10', '11-5', '11-7'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 2' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'PRIETO CAMPDEPADROS, ARNAU (Y)', jugador_rival: 'BRUGADA BELLSOLÀ, FERRAN (C)', parciales: ['10-12', '5-11', '11-8', '8-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '3 - 2' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'SANCHEZ SANCHEZ, CARLOS (Z)', jugador_rival: 'ARTACHO FONTANET, SERGI (B)', parciales: ['3-11', '9-11', '10-12'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '4 - 2' }
            ],
            totales: { juegos: '7 / 12', puntos: '167 / 189' }
        } },
    { id: 110, jornada: 'Jornada 10', date: '2026-12-12', time: '16:00', opponent: 'C.T.T. OLOT - EIO', team: 'Primera Nacional Masculina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 111, jornada: 'Jornada 11', date: '2027-01-09', time: '16:30', opponent: 'CTT MOLLERUSSA PREFABRICATS PUJOL', team: 'Primera Nacional Masculina', location: 'Visitante', venue: 'GIMNÀS DE L\'ESCOLA POMPEU FABRA - ENTRADA PER C/ DR. JOSEP LLUCH, 25230 Mollerussa (Lleida)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 112, jornada: 'Jornada 12', date: '2027-01-16', time: '16:00', opponent: 'LES BORGES GENERAL D\'OLIS', team: 'Primera Nacional Masculina', location: 'Visitante', venue: 'CENTRE DE TECNIFICACIÓ ENRIC VALL - C/ MESTRA MARIA CODINA, 1, 25400 Borges Blanques (Les) (Lleida)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 113, jornada: 'Jornada 13', date: '2027-01-23', time: '16:30', opponent: 'CLUB NATACIÓ SABADELL', team: 'Primera Nacional Masculina', location: 'Visitante', venue: 'CN SABADELL (CENTRE DE CAN LLONG) - CALLE BUDAPEST, 1, 08206 Sabadell (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 114, jornada: 'Jornada 14', date: '2027-01-30', time: '16:00', opponent: 'CTT TONA PADRÓS CHEESE', team: 'Primera Nacional Masculina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 115, jornada: 'Jornada 15', date: '2027-02-21', time: '11:00', opponent: 'UNIÓ ESPORTIVA SANT CUGAT', team: 'Primera Nacional Masculina', location: 'Visitante', venue: 'PAVELLÓ MUNICIPAL NÚMERO 1 - RAMBLA DEL CELLER - RAMBLA JAUME SABAT S/N, 08172 Sant Cugat del Vallès (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 116, jornada: 'Jornada 16', date: '2027-03-06', time: '16:00', opponent: 'CTT ATENEU 1882', team: 'Primera Nacional Masculina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 117, jornada: 'Jornada 17', date: '2027-03-14', time: '11:00', opponent: 'IMPACT STORE CALELLA', team: 'Primera Nacional Masculina', location: 'Visitante', venue: 'FABRICA LLOBET - C/ SANT JAUME Nº 321, PRIMER PISO DE CALELLA (N-II), 08370 Calella (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 118, jornada: 'Jornada 18', date: '2027-04-03', time: '16:00', opponent: 'MAUSA TT CASSÀ', team: 'Primera Nacional Masculina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 119, jornada: 'Jornada 19', date: '2027-04-10', time: '16:00', opponent: 'CLUB TENNIS TAULA TRAMUNTANA FIGUERES', team: 'Primera Nacional Masculina', location: 'Visitante', venue: 'GIMNASIO INSTITUTO OLIVAR GRAN - AVENIDA MARIA ANGELS ANGLADA, 11, 17600 Figueres (Girona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 120, jornada: 'Jornada 20', date: '2027-04-24', time: '16:00', opponent: 'CLUB TENNIS TAULA LA BISBAL', team: 'Primera Nacional Masculina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 121, jornada: 'Jornada 21', date: '2027-05-01', time: '16:30', opponent: 'C.T.T. OLOT - EIO', team: 'Primera Nacional Masculina', location: 'Visitante', venue: 'PABELLON MUNICIPAL DE DEPORTES. PABELLON PLA DE LLACS - AVDA. REPUBLICA ARGENTINA, NUM 7, 17800 Olot (Girona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 122, jornada: 'Jornada 22', date: '2027-05-08', time: '16:00', opponent: 'CTT MOLLERUSSA PREFABRICATS PUJOL', team: 'Primera Nacional Masculina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    // ── Tercera Nacional Masculina (Grupo 1) ──
    { id: 151, jornada: 'Jornada 1', date: '2026-09-26', time: '17:00', opponent: 'CTT ELS AMICS TERRASSA', team: 'Tercera Nacional Masculina', location: 'Visitante', venue: 'CTT ELS AMICS TERRASSA. CTRA. MATADEPERA , 323, 08225 TERRASSA', played: true, status: 'Finalizado', result: '4-2', acta: {
            categoria: 'Tercera Nacional Masculina - Grupo 1',
            temporada: '2026-2027',
            equipo: 'FALCONS SBD - SMATSA',
            jornada: 1,
            fecha: '2026-09-26',
            hora: '17:00',
            pabellon: 'CTT ELS AMICS TERRASSA. CTRA. MATADEPERA, 323, 08225 TERRASSA',
            condicion: 'Visitante',
            local: 'CTT ELS AMICS TERRASSA',
            visitante: 'FALCONS SBD - SMATSA',
            marcador_global: '2 - 4',
            arbitro: 'CARLOS GARCIA MOMBLONA',
            alineacion_falcons: [
                { letra: 'A', licencia: '3912', nombre: 'SÀNCHEZ SÀNCHEZ, CARLOS' },
                { letra: 'B', licencia: '17614', nombre: 'CAMBRA PARRA, JHONNATAN ALEJANDRO' },
                { letra: 'C', licencia: '1067', nombre: 'ZARAGOZA OLMO, XAVIER' }
            ],
            alineacion_rival: [
                { letra: 'Y', licencia: '6780', nombre: 'MITATS VALLVE, ROGER' },
                { letra: 'X', licencia: '17128', nombre: 'AGUIRRE EGIDO, BIEL' },
                { letra: 'Z', licencia: '4911', nombre: 'CATALAN FERNANDEZ, ORIOL' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'SÀNCHEZ SÀNCHEZ, CARLOS (A)', jugador_rival: 'MITATS VALLVE, ROGER (Y)', parciales: ['11-13', '11-4', '10-12', '9-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '1 - 0' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'CAMBRA PARRA, JHONNATAN ALEJANDRO (B)', jugador_rival: 'AGUIRRE EGIDO, BIEL (X)', parciales: ['9-11', '11-9', '11-4', '13-11'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'ZARAGOZA OLMO, XAVIER (C)', jugador_rival: 'CATALAN FERNANDEZ, ORIOL (Z)', parciales: ['11-13', '11-5', '11-6', '11-7'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '1 - 2' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'SÀNCHEZ SÀNCHEZ, CARLOS (A)', jugador_rival: 'AGUIRRE EGIDO, BIEL (X)', parciales: ['10-12', '11-9', '12-10', '11-9'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '1 - 3' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'ZARAGOZA OLMO, XAVIER (C)', jugador_rival: 'MITATS VALLVE, ROGER (Y)', parciales: ['3-11', '11-8', '8-11', '10-12'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '2 - 3' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'CAMBRA PARRA, JHONNATAN ALEJANDRO (B)', jugador_rival: 'CATALAN FERNANDEZ, ORIOL (Z)', parciales: ['11-3', '11-8', '11-6'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 4' }
            ],
            totales: { juegos: '14 / 9', puntos: '238 / 205' }
        } },
    { id: 152, jornada: 'Jornada 2', date: '2026-10-17', time: '10:30', opponent: 'SOSMATIC BADALONA', team: 'Tercera Nacional Masculina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH. C/MARIA DE BELL-LLOC Nº35, 08208 SABADELL', played: true, status: 'Finalizado', result: '4-2', acta: {
            categoria: 'Tercera Nacional Masculina - Grupo 1',
            temporada: '2026-2027',
            equipo: 'FALCONS SBD - SMATSA',
            jornada: 2,
            fecha: '2026-10-17',
            hora: '10:30',
            pabellon: 'SALA TENNIS TAULA CAN BALSACH. C/MARIA DE BELL-LLOC Nº35, 08208 SABADELL',
            condicion: 'Local',
            local: 'FALCONS SBD - SMATSA',
            visitante: 'SOSMATIC BADALONA',
            marcador_global: '4 - 2',
            arbitro: 'VICTOR LLORENS RAMOS',
            alineacion_falcons: [
                { letra: 'Y', licencia: '3912', nombre: 'SÀNCHEZ SÀNCHEZ, CARLOS' },
                { letra: 'X', licencia: '7959', nombre: 'RODRIGUEZ JORDAN, CARLOS' },
                { letra: 'Z', licencia: '1067', nombre: 'ZARAGOZA OLMO, XAVIER' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '14223', nombre: 'GRANADOS GRÍFOL, JOAN' },
                { letra: 'B', licencia: '11283', nombre: 'RAVENTÓS MONTSERRAT, ARNAU' },
                { letra: 'C', licencia: '14077', nombre: 'NÚÑEZ PROVENCIO, POL' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'SÀNCHEZ SÀNCHEZ, CARLOS (Y)', jugador_rival: 'GRANADOS GRÍFOL, JOAN (A)', parciales: ['11-5', '11-7', '11-5'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 0' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'RODRIGUEZ JORDAN, CARLOS (X)', jugador_rival: 'RAVENTÓS MONTSERRAT, ARNAU (B)', parciales: ['11-5', '14-12', '11-5'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 0' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'ZARAGOZA OLMO, XAVIER (Z)', jugador_rival: 'NÚÑEZ PROVENCIO, POL (C)', parciales: ['7-11', '4-11', '11-3', '9-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '2 - 1' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'RODRIGUEZ JORDAN, CARLOS (X)', jugador_rival: 'GRANADOS GRÍFOL, JOAN (A)', parciales: ['8-11', '9-11', '11-5', '11-3', '11-4'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '3 - 1' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'SÀNCHEZ SÀNCHEZ, CARLOS (Y)', jugador_rival: 'NÚÑEZ PROVENCIO, POL (C)', parciales: ['11-4', '11-8', '14-12'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '4 - 1' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'ZARAGOZA OLMO, XAVIER (Z)', jugador_rival: 'RAVENTÓS MONTSERRAT, ARNAU (B)', parciales: ['12-14', '5-11', '9-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '4 - 2' }
            ],
            totales: { juegos: '13 / 8', puntos: '212 / 169' }
        } },
    { id: 153, jornada: 'Jornada 3', date: '2026-10-18', time: '10:30', opponent: 'CTT TORTOSA', team: 'Tercera Nacional Masculina', location: 'Visitante', venue: 'ESCOLA CINTA CURTO. C/JUAN SEBASTIAN ELCANO, 23-29. ENTRADA Nº23, PORTA PATI POLIESPORTIU, 43500 TORTOSA', played: true, status: 'Finalizado', result: '5-1', acta: {
            categoria: 'Tercera Nacional Masculina - Grupo 1',
            temporada: '2026-2027',
            equipo: 'FALCONS SBD - SMATSA',
            jornada: 3,
            fecha: '2026-10-18',
            hora: '10:30',
            pabellon: 'ESCOLA CINTA CURTO. C/JUAN SEBASTIAN ELCANO, 23-29, 43500 TORTOSA',
            condicion: 'Visitante',
            local: 'CTT TORTOSA',
            visitante: 'FALCONS SBD - SMATSA',
            marcador_global: '1 - 5',
            arbitro: 'ROBERTO BUENO LUJAN',
            alineacion_falcons: [
                { letra: 'Y', licencia: '1067', nombre: 'ZARAGOZA OLMO, XAVIER' },
                { letra: 'X', licencia: '3912', nombre: 'SÀNCHEZ SÀNCHEZ, CARLOS' },
                { letra: 'Z', licencia: '7026', nombre: 'CAMPOS GUINOVART, RAMON' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '6794', nombre: 'CAMPOS MATA, SERGI' },
                { letra: 'B', licencia: '5578', nombre: 'QUEROL COLL, JAUME' },
                { letra: 'C', licencia: '11332', nombre: 'DOMINGO CHAVARRIA, DAVID' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'ZARAGOZA OLMO, XAVIER (Y)', jugador_rival: 'CAMPOS MATA, SERGI (A)', parciales: ['11-9', '11-9', '8-11', '11-7'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'SÀNCHEZ SÀNCHEZ, CARLOS (X)', jugador_rival: 'QUEROL COLL, JAUME (B)', parciales: ['3-11', '11-7', '11-7', '11-4'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '0 - 2' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'CAMPOS GUINOVART, RAMON (Z)', jugador_rival: 'DOMINGO CHAVARRIA, DAVID (C)', parciales: ['11-9', '11-6', '11-6'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '0 - 3' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'SÀNCHEZ SÀNCHEZ, CARLOS (X)', jugador_rival: 'CAMPOS MATA, SERGI (A)', parciales: ['11-6', '12-10', '11-8'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '0 - 4' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'ZARAGOZA OLMO, XAVIER (Y)', jugador_rival: 'DOMINGO CHAVARRIA, DAVID (C)', parciales: ['11-5', '11-6', '7-11', '17-15'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '0 - 5' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'CAMPOS GUINOVART, RAMON (Z)', jugador_rival: 'QUEROL COLL, JAUME (B)', parciales: ['5-11', '6-11', '6-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '1 - 5' }
            ],
            totales: { juegos: '15 / 6', puntos: '207 / 180' }
        } },
    { id: 154, jornada: 'Jornada 4', date: '2026-10-25', time: '10:30', opponent: 'CTT VALL DE LLORS - AEC', team: 'Tercera Nacional Masculina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH. C/MARIA DE BELL-LLOC Nº35, 08208 SABADELL', played: true, status: 'Finalizado', result: '6-0', acta: {
            categoria: 'Tercera Nacional Masculina - Grupo 1',
            temporada: '2026-2027',
            equipo: 'FALCONS SBD - SMATSA',
            jornada: 4,
            fecha: '2026-10-25',
            hora: '10:30',
            pabellon: 'SALA TENNIS TAULA CAN BALSACH. C/MARIA DE BELL-LLOC Nº35, 08208 SABADELL',
            condicion: 'Local',
            local: 'FALCONS SBD - SMATSA',
            visitante: 'CTT VALL DE LLORS - AEC',
            marcador_global: '6 - 0',
            arbitro: 'VICTOR LLORENS RAMOS',
            alineacion_falcons: [
                { letra: 'A', licencia: '1067', nombre: 'ZARAGOZA OLMO, XAVIER' },
                { letra: 'B', licencia: '7026', nombre: 'CAMPOS GUINOVART, RAMON' },
                { letra: 'C', licencia: '11373', nombre: 'BUISAN ANDREU, MARTI' }
            ],
            alineacion_rival: [
                { letra: 'Y', licencia: '11345', nombre: 'FERRATÉ AGUILAR, JORDI' },
                { letra: 'X', licencia: '10644', nombre: 'VIZCARRI BRULL, PERE' },
                { letra: 'Z', licencia: '1862', nombre: 'ALTARRIBA BARRAU, VICTOR' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'ZARAGOZA OLMO, XAVIER (A)', jugador_rival: 'FERRATÉ AGUILAR, JORDI (Y)', parciales: ['10-12', '11-6', '11-5', '11-3'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '1 - 0' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'CAMPOS GUINOVART, RAMON (B)', jugador_rival: 'VIZCARRI BRULL, PERE (X)', parciales: ['11-3', '11-5', '13-11'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 0' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'BUISAN ANDREU, MARTI (C)', jugador_rival: 'ALTARRIBA BARRAU, VICTOR (Z)', parciales: ['11-8', '10-12', '11-8', '11-4'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '3 - 0' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'ZARAGOZA OLMO, XAVIER (A)', jugador_rival: 'VIZCARRI BRULL, PERE (X)', parciales: ['11-7', '11-7', '11-4'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '4 - 0' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'BUISAN ANDREU, MARTI (C)', jugador_rival: 'FERRATÉ AGUILAR, JORDI (Y)', parciales: ['11-5', '11-6', '7-11', '8-11', '14-12'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '5 - 0' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'CAMPOS GUINOVART, RAMON (B)', jugador_rival: 'ALTARRIBA BARRAU, VICTOR (Z)', parciales: ['12-10', '11-6', '7-11', '11-3'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '6 - 0' }
            ],
            totales: { juegos: '18 / 5', puntos: '246 / 170' }
        } },
    { id: 155, jornada: 'Jornada 5', date: '2026-10-31', time: '16:00', opponent: 'NÀSTIC DE TARRAGONA "A"', team: 'Tercera Nacional Masculina', location: 'Visitante', venue: 'PAVELLÓ DEL CLUB GIMNÀSTIC DE TARRAGONA. PARTIDA BUDALLERA S/N, 43007 TARRAGONA', played: true, status: 'Finalizado', result: '3-4', acta: {
            categoria: 'Tercera Nacional Masculina - Grupo 1',
            temporada: '2026-2027',
            equipo: 'FALCONS SBD - SMATSA',
            jornada: 5,
            fecha: '2026-10-31',
            hora: '16:00',
            pabellon: 'PAVELLÓ DEL CLUB GIMNÀSTIC DE TARRAGONA. PARTIDA BUDALLERA S/N, 43007 TARRAGONA',
            condicion: 'Visitante',
            local: 'NÀSTIC DE TARRAGONA "A"',
            visitante: 'FALCONS SBD - SMATSA',
            marcador_global: '4 - 3',
            arbitro: 'ENRIC CASADO PAGES',
            alineacion_falcons: [
                { letra: 'Y', licencia: '3912', nombre: 'SÀNCHEZ SÀNCHEZ, CARLOS' },
                { letra: 'X', licencia: '19311', nombre: 'RAMIREZ OLIVEROS, OSCAR' },
                { letra: 'Z', licencia: '7026', nombre: 'CAMPOS GUINOVART, RAMON' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '6755', nombre: 'ORCERA FERNANDEZ, GABRIEL' },
                { letra: 'B', licencia: '7442', nombre: 'HERRERO RABASO, IVAN' },
                { letra: 'C', licencia: '2309', nombre: 'DE BLAS FOIX, XAVIER' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'SÀNCHEZ SÀNCHEZ, CARLOS (Y)', jugador_rival: 'ORCERA FERNANDEZ, GABRIEL (A)', parciales: ['15-13', '11-3', '11-8'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'RAMIREZ OLIVEROS, OSCAR (X)', jugador_rival: 'HERRERO RABASO, IVAN (B)', parciales: ['3-11', '11-5', '4-11', '11-7', '11-13'], sets_falcons: 2, sets_rival: 3, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'CAMPOS GUINOVART, RAMON (Z)', jugador_rival: 'DE BLAS FOIX, XAVIER (C)', parciales: ['9-11', '9-11', '11-8', '12-10', '11-7'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '1 - 2' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'RAMIREZ OLIVEROS, OSCAR (X)', jugador_rival: 'ORCERA FERNANDEZ, GABRIEL (A)', parciales: ['11-6', '10-12', '9-11', '5-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '2 - 2' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'SÀNCHEZ SÀNCHEZ, CARLOS (Y)', jugador_rival: 'DE BLAS FOIX, XAVIER (C)', parciales: ['15-13', '11-9', '4-11', '11-6'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '2 - 3' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'CAMPOS GUINOVART, RAMON (Z)', jugador_rival: 'HERRERO RABASO, IVAN (B)', parciales: ['11-7', '11-9', '10-12', '7-11', '5-11'], sets_falcons: 2, sets_rival: 3, marcador_acumulado: '3 - 3' },
                { orden: 7, tipo: 'Dobles', jugador_falcons: 'RAMIREZ OLIVEROS, OSCAR / SÀNCHEZ SÀNCHEZ, CARLOS (D)', jugador_rival: 'ORCERA FERNANDEZ, GABRIEL / HERRERO RABASO, IVAN (D)', parciales: ['11-6', '11-7', '4-11', '11-13', '7-11'], sets_falcons: 2, sets_rival: 3, marcador_acumulado: '4 - 3' }
            ],
            totales: { juegos: '16 / 15', puntos: '293 / 295' }
        } },
    { id: 156, jornada: 'Jornada 6', date: '2026-11-08', time: '10:30', opponent: 'CTT L\'HOSPITALET - B', team: 'Tercera Nacional Masculina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH. C/MARIA DE BELL-LLOC Nº35, 08208 SABADELL', played: true, status: 'Finalizado', result: '4-2', acta: {
            categoria: 'Tercera Nacional Masculina - Grupo 1',
            temporada: '2026-2027',
            equipo: 'FALCONS SBD - SMATSA',
            jornada: 6,
            fecha: '2026-11-08',
            hora: '10:30',
            pabellon: 'SALA TENNIS TAULA CAN BALSACH. C/MARIA DE BELL-LLOC Nº35, 08208 SABADELL',
            condicion: 'Local',
            local: 'FALCONS SBD - SMATSA',
            visitante: "CTT L'HOSPITALET - B",
            marcador_global: '4 - 2',
            arbitro: 'MARC FERRUZ SERRANO',
            alineacion_falcons: [
                { letra: 'Y', licencia: '17614', nombre: 'CAMBRA PARRA, JHONNATAN ALEJANDRO' },
                { letra: 'X', licencia: '1067', nombre: 'ZARAGOZA OLMO, XAVIER' },
                { letra: 'Z', licencia: '3912', nombre: 'SÀNCHEZ SÀNCHEZ, CARLOS' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '2452', nombre: 'ESPERT CIVICO, NIL' },
                { letra: 'B', licencia: '13092', nombre: 'GUTIÉRREZ MOLINA, RAMIRO FRANCISCO' },
                { letra: 'C', licencia: '8843', nombre: 'COSTA SALGUEIRO, TOMAS' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'CAMBRA PARRA, JHONNATAN ALEJANDRO (Y)', jugador_rival: 'ESPERT CIVICO, NIL (A)', parciales: ['11-5', '11-8', '5-11', '9-11', '11-7'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '1 - 0' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'ZARAGOZA OLMO, XAVIER (X)', jugador_rival: 'GUTIÉRREZ MOLINA, RAMIRO FRANCISCO (B)', parciales: ['11-7', '11-6', '2-11', '12-10'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '2 - 0' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'SÀNCHEZ SÀNCHEZ, CARLOS (Z)', jugador_rival: 'COSTA SALGUEIRO, TOMAS (C)', parciales: ['3-11', '9-11', '11-6', '11-7', '5-11'], sets_falcons: 2, sets_rival: 3, marcador_acumulado: '2 - 1' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'ZARAGOZA OLMO, XAVIER (X)', jugador_rival: 'ESPERT CIVICO, NIL (A)', parciales: ['9-11', '11-4', '4-11', '6-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '2 - 2' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'CAMBRA PARRA, JHONNATAN ALEJANDRO (Y)', jugador_rival: 'COSTA SALGUEIRO, TOMAS (C)', parciales: ['11-7', '11-7', '11-8'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '3 - 2' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'SÀNCHEZ SÀNCHEZ, CARLOS (Z)', jugador_rival: 'GUTIÉRREZ MOLINA, RAMIRO FRANCISCO (B)', parciales: ['13-11', '11-8', '11-7'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '4 - 2' }
            ],
            totales: { juegos: '15 / 9', puntos: '220 / 207' }
        } },
    { id: 157, jornada: 'Jornada 7', date: '2026-11-15', time: '11:00', opponent: 'MASQUEFA TTC', team: 'Tercera Nacional Masculina', location: 'Visitante', venue: 'MASQUEFA TENNIS TAULA CLUB. CARRER SANTA CLARA, 16, 08783 MASQUEFA', played: true, status: 'Finalizado', result: '6-0', acta: {
            categoria: 'Tercera Nacional Masculina - Grupo 1',
            temporada: '2026-2027',
            equipo: 'FALCONS SBD - SMATSA',
            jornada: 7,
            fecha: '2026-11-15',
            hora: '11:00',
            pabellon: 'MASQUEFA TENNIS TAULA CLUB. CARRER SANTA CLARA, 16, 08783 MASQUEFA',
            condicion: 'Visitante',
            local: 'MASQUEFA TTC',
            visitante: 'FALCONS SBD - SMATSA',
            marcador_global: '0 - 6',
            arbitro: 'CARLOS GARCIA MOMBLONA',
            alineacion_falcons: [
                { letra: 'A', licencia: '3912', nombre: 'SÀNCHEZ SÀNCHEZ, CARLOS' },
                { letra: 'B', licencia: '17614', nombre: 'CAMBRA PARRA, JHONNATAN ALEJANDRO' },
                { letra: 'C', licencia: '7026', nombre: 'CAMPOS GUINOVART, RAMON' }
            ],
            alineacion_rival: [
                { letra: 'Y', licencia: '19172', nombre: 'MURILLO ALVAREZ, JUAN EMMANUEL' },
                { letra: 'X', licencia: '6204', nombre: 'FLORES TOMAS, MARC' },
                { letra: 'Z', licencia: '10114', nombre: 'MAYEUX, FREDERIC' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'SÀNCHEZ SÀNCHEZ, CARLOS (A)', jugador_rival: 'MURILLO ALVAREZ, JUAN EMMANUEL (Y)', parciales: ['11-6', '10-12', '5-11', '11-6', '11-6'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'CAMBRA PARRA, JHONNATAN ALEJANDRO (B)', jugador_rival: 'FLORES TOMAS, MARC (X)', parciales: ['11-8', '11-8', '11-9'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '0 - 2' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'CAMPOS GUINOVART, RAMON (C)', jugador_rival: 'MAYEUX, FREDERIC (Z)', parciales: ['11-6', '6-11', '11-8', '7-11', '11-5'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '0 - 3' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'SÀNCHEZ SÀNCHEZ, CARLOS (A)', jugador_rival: 'FLORES TOMAS, MARC (X)', parciales: ['11-5', '5-11', '11-6', '11-8'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '0 - 4' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'CAMPOS GUINOVART, RAMON (C)', jugador_rival: 'MURILLO ALVAREZ, JUAN EMMANUEL (Y)', parciales: ['11-7', '12-10', '11-4'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '0 - 5' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'CAMBRA PARRA, JHONNATAN ALEJANDRO (B)', jugador_rival: 'MAYEUX, FREDERIC (Z)', parciales: ['11-4', '11-7', '6-11', '11-4'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '0 - 6' }
            ],
            totales: { juegos: '18 / 6', puntos: '238 / 184' }
        } },
    { id: 158, jornada: 'Jornada 8', date: '2026-11-22', time: '10:30', opponent: 'CLUB TENNIS TAULA OLESA', team: 'Tercera Nacional Masculina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH. C/MARIA DE BELL-LLOC Nº35, 08208 SABADELL', played: true, status: 'Finalizado', result: '4-2', acta: {
            categoria: 'Tercera Nacional Masculina - Grupo 1',
            temporada: '2026-2027',
            equipo: 'FALCONS SBD - SMATSA',
            jornada: 8,
            fecha: '2026-11-22',
            hora: '10:30',
            pabellon: 'SALA TENNIS TAULA CAN BALSACH. C/MARIA DE BELL-LLOC Nº35, 08208 SABADELL',
            condicion: 'Local',
            local: 'FALCONS SBD - SMATSA',
            visitante: 'CLUB TENNIS TAULA OLESA',
            marcador_global: '4 - 2',
            arbitro: 'CARLOS ZAPATA PAEZ',
            alineacion_falcons: [
                { letra: 'Y', licencia: '7026', nombre: 'CAMPOS GUINOVART, RAMON' },
                { letra: 'X', licencia: '1067', nombre: 'ZARAGOZA OLMO, XAVIER' },
                { letra: 'Z', licencia: '3912', nombre: 'SÀNCHEZ SÀNCHEZ, CARLOS' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '6041', nombre: 'AGUILA CIFUENTES, IAGO' },
                { letra: 'B', licencia: '10320', nombre: 'FERNANDEZ QUESADA, FRANCISCO' },
                { letra: 'C', licencia: '645', nombre: 'SUÑE ANDRES, MANEL' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'CAMPOS GUINOVART, RAMON (Y)', jugador_rival: 'AGUILA CIFUENTES, IAGO (A)', parciales: ['11-9', '11-9', '4-11', '7-11', '11-6'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '1 - 0' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'ZARAGOZA OLMO, XAVIER (X)', jugador_rival: 'FERNANDEZ QUESADA, FRANCISCO (B)', parciales: ['11-7', '5-11', '7-11', '11-4', '7-11'], sets_falcons: 2, sets_rival: 3, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'SÀNCHEZ SÀNCHEZ, CARLOS (Z)', jugador_rival: 'SUÑE ANDRES, MANEL (C)', parciales: ['11-3', '13-11', '14-12'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 1' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'ZARAGOZA OLMO, XAVIER (X)', jugador_rival: 'AGUILA CIFUENTES, IAGO (A)', parciales: ['11-9', '5-11', '11-6', '6-11', '11-9'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '3 - 1' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'CAMPOS GUINOVART, RAMON (Y)', jugador_rival: 'SUÑE ANDRES, MANEL (C)', parciales: ['6-11', '13-11', '8-11', '3-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '3 - 2' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'SÀNCHEZ SÀNCHEZ, CARLOS (Z)', jugador_rival: 'FERNANDEZ QUESADA, FRANCISCO (B)', parciales: ['8-11', '11-5', '9-11', '11-4', '11-0'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '4 - 2' }
            ],
            totales: { juegos: '15 / 12', puntos: '247 / 237' }
        } },
    { id: 159, jornada: 'Jornada 9', date: '2026-11-28', time: '17:00', opponent: 'CTT BAUHAUS CASTELLDEFELS', team: 'Tercera Nacional Masculina', location: 'Visitante', venue: 'SALA POLIVALENT CEM PITORT. PASSEIG DEL PITORT 198, 08860 CASTELLDEFELS', played: true, status: 'Finalizado', result: '4-2', acta: {
            categoria: 'Tercera Nacional Masculina - Grupo 1',
            temporada: '2026-2027',
            equipo: 'FALCONS SBD - SMATSA',
            jornada: 9,
            fecha: '2026-11-28',
            hora: '17:00',
            pabellon: 'SALA POLIVALENT CEM PITORT. PASSEIG DEL PITORT 198, 08860 CASTELLDEFELS',
            condicion: 'Visitante',
            local: 'CTT BAUHAUS CASTELLDEFELS',
            visitante: 'FALCONS SBD - SMATSA',
            marcador_global: '2 - 4',
            arbitro: 'CARLOS GARCIA MOMBLONA',
            alineacion_falcons: [
                { letra: 'Y', licencia: '1067', nombre: 'ZARAGOZA OLMO, XAVIER' },
                { letra: 'X', licencia: '7026', nombre: 'CAMPOS GUINOVART, RAMON' },
                { letra: 'Z', licencia: '17614', nombre: 'CAMBRA PARRA, JHONNATAN ALEJANDRO' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '6272', nombre: 'MATA MORENO, JAVIER' },
                { letra: 'B', licencia: '13637', nombre: 'MARTÍ AGUADO, VICTOR' },
                { letra: 'C', licencia: '1130', nombre: 'SANTIAGO GASCÓ, CRISTIAN' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'ZARAGOZA OLMO, XAVIER (Y)', jugador_rival: 'MATA MORENO, JAVIER (A)', parciales: ['11-8', '11-5', '11-8'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'CAMPOS GUINOVART, RAMON (X)', jugador_rival: 'MARTÍ AGUADO, VICTOR (B)', parciales: ['8-11', '9-11', '5-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'CAMBRA PARRA, JHONNATAN ALEJANDRO (Z)', jugador_rival: 'SANTIAGO GASCÓ, CRISTIAN (C)', parciales: ['11-7', '5-11', '11-9', '11-5'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '1 - 2' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'CAMPOS GUINOVART, RAMON (X)', jugador_rival: 'MATA MORENO, JAVIER (A)', parciales: ['11-6', '9-11', '11-9', '11-8'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '1 - 3' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'ZARAGOZA OLMO, XAVIER (Y)', jugador_rival: 'SANTIAGO GASCÓ, CRISTIAN (C)', parciales: ['13-11', '8-11', '9-11', '4-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '2 - 3' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'CAMBRA PARRA, JHONNATAN ALEJANDRO (Z)', jugador_rival: 'MARTÍ AGUADO, VICTOR (B)', parciales: ['11-4', '11-7', '13-11'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 4' }
            ],
            totales: { juegos: '13 / 8', puntos: '204 / 186' }
        } },
    { id: 160, jornada: 'Jornada 10', date: '2026-12-12', time: '17:30', opponent: 'CTT ATL. MOLINS DE REI', team: 'Tercera Nacional Masculina', location: 'Visitante', venue: 'GIMNÀS ESPAI COLLSEROLA. PASSATGE DEL MAS RUBI, S/N, 08750 MOLINS DE REI', played: false, status: 'Pendiente por jugar', result: null },
    { id: 161, jornada: 'Jornada 11', date: '2027-01-10', time: '10:30', opponent: 'CLINICA DENTAL VG. PILAR RIPOLLET', team: 'Tercera Nacional Masculina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH. C/MARIA DE BELL-LLOC Nº35, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 162, jornada: 'Jornada 12', date: '2027-01-17', time: '10:30', opponent: 'CTT ELS AMICS TERRASSA', team: 'Tercera Nacional Masculina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH. C/MARIA DE BELL-LLOC Nº35, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 163, jornada: 'Jornada 13', date: '2027-01-23', time: '17:30', opponent: 'SOSMATIC BADALONA', team: 'Tercera Nacional Masculina', location: 'Visitante', venue: 'LA BADALONENSE. C. SANT ANASTASI, 14, 08911 BADALONA', played: false, status: 'Pendiente por jugar', result: null },
    { id: 164, jornada: 'Jornada 14', date: '2027-01-31', time: '10:30', opponent: 'CTT TORTOSA', team: 'Tercera Nacional Masculina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH. C/MARIA DE BELL-LLOC Nº35, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 165, jornada: 'Jornada 15', date: '2027-02-20', time: '17:00', opponent: 'CTT VALL DE LLORS - AEC', team: 'Tercera Nacional Masculina', location: 'Visitante', venue: 'CASALS DEL PUBILL. CARRER MAJOR 63, 43891 MASRIUDOMS', played: false, status: 'Pendiente por jugar', result: null },
    { id: 166, jornada: 'Jornada 16', date: '2027-03-07', time: '10:30', opponent: 'NÀSTIC DE TARRAGONA "A"', team: 'Tercera Nacional Masculina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH. C/MARIA DE BELL-LLOC Nº35, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 167, jornada: 'Jornada 17', date: '2027-03-13', time: '17:00', opponent: 'CTT L\'HOSPITALET - B', team: 'Tercera Nacional Masculina', location: 'Visitante', venue: 'INSTITUT BISBE BERENGUER. APRESTADORA, 49, 08901 L\'HOSPITALET DEL LLOBREGAT', played: false, status: 'Pendiente por jugar', result: null },
    { id: 168, jornada: 'Jornada 18', date: '2027-04-04', time: '10:30', opponent: 'MASQUEFA TTC', team: 'Tercera Nacional Masculina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH. C/MARIA DE BELL-LLOC Nº35, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 169, jornada: 'Jornada 19', date: '2027-04-10', time: '17:00', opponent: 'CLUB TENNIS TAULA OLESA', team: 'Tercera Nacional Masculina', location: 'Visitante', venue: 'ESCOLA MARE DÉU DE MONTSERRAT (GIMNÀS). C/ FERROCARRILS CATALANS CANTONADA C/ COLON, 08640 OLESA DE MONTSERRAT', played: false, status: 'Pendiente por jugar', result: null },
    { id: 170, jornada: 'Jornada 20', date: '2027-04-25', time: '10:30', opponent: 'CTT BAUHAUS CASTELLDEFELS', team: 'Tercera Nacional Masculina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH. C/MARIA DE BELL-LLOC Nº35, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 171, jornada: 'Jornada 21', date: '2027-05-02', time: '10:30', opponent: 'CTT ATL. MOLINS DE REI', team: 'Tercera Nacional Masculina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH. C/MARIA DE BELL-LLOC Nº35, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 172, jornada: 'Jornada 22', date: '2027-05-08', time: '16:00', opponent: 'CLINICA DENTAL VG. PILAR RIPOLLET', team: 'Tercera Nacional Masculina', location: 'Visitante', venue: 'POLISPORTIU MUNICIPAL RIPOLLET. C/ MAGALLANES, 22-24, 08291 RIPOLLET', played: false, status: 'Pendiente por jugar', result: null },
    // ── División de Honor Femenina (Grupo 2) ──
    { id: 201, jornada: 'Jornada 1', date: '2026-09-26', time: '16:00', opponent: 'CLUB TENNIS TAULA TRAMUNTANA FIGUERES', team: 'División de Honor Femenina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: true, status: 'Finalizado', result: '1-5', acta: {
            categoria: 'División de Honor Femenina - Grupo 2',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            jornada: 1,
            fecha: '2026-09-26',
            hora: '16:00',
            pabellon: 'SALA TENNIS TAULA CAN BALSACH - Sabadell (Barcelona)',
            condicion: 'Local',
            local: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            visitante: 'CLUB TENNIS TAULA TRAMUNTANA FIGUERES',
            marcador_global: '1 - 5',
            arbitro: 'CARMONA RODRIGUEZ, MANUEL (Lic: 536)',
            alineacion_falcons: [
                { letra: 'X', licencia: '34450', nombre: 'HERNAN GONZALEZ DE LENA, ZOE' },
                { letra: 'Y', licencia: '22767', nombre: 'MACIÀ DOMINGO, NÚRIA' },
                { letra: 'Z', licencia: '32360', nombre: 'CASANOVAS ORIOL, AINA' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '34552', nombre: 'RODRIGUEZ GALVAN, ALBA' },
                { letra: 'B', licencia: '6576', nombre: 'BALANZO JUANDO, MARIA' },
                { letra: 'C', licencia: '16388', nombre: 'RIERA MOLONS, JANA' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'MACIÀ DOMINGO, NÚRIA (Y)', jugador_rival: 'RODRIGUEZ GALVAN, ALBA (A)', parciales: ['9-11', '9-11', '7-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'HERNAN GONZALEZ DE LENA, ZOE (X)', jugador_rival: 'BALANZO JUANDO, MARIA (B)', parciales: ['13-11', '8-11', '8-11', '11-5', '6-11'], sets_falcons: 2, sets_rival: 3, marcador_acumulado: '0 - 2' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'CASANOVAS ORIOL, AINA (Z)', jugador_rival: 'RIERA MOLONS, JANA (C)', parciales: ['8-11', '8-11', '5-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '0 - 3' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'HERNAN GONZALEZ DE LENA, ZOE (X)', jugador_rival: 'RODRIGUEZ GALVAN, ALBA (A)', parciales: ['8-11', '9-11', '4-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '0 - 4' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'MACIÀ DOMINGO, NÚRIA (Y)', jugador_rival: 'RIERA MOLONS, JANA (C)', parciales: ['2-11', '4-11', '3-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '0 - 5' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'CASANOVAS ORIOL, AINA (Z)', jugador_rival: 'BALANZO JUANDO, MARIA (B)', parciales: ['11-6', '6-11', '11-7', '11-8'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '1 - 5' }
            ],
            totales: { juegos: '5 / 16', puntos: '161 / 213' }
        } },
    { id: 202, jornada: 'Jornada 3', date: '2026-10-17', time: '17:00', opponent: 'CTT ELS AMICS TERRASSA', team: 'División de Honor Femenina', location: 'Visitante', venue: 'LOCAL CTT ELS AMICS TERRASSA - CTRA. MATADEPERA, 323, 08225 Terrassa (Barcelona)', played: true, status: 'Finalizado', result: '4-2', acta: {
            categoria: 'División de Honor Femenina - Grupo 2',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            jornada: 3,
            fecha: '2026-10-17',
            hora: '17:00',
            pabellon: 'LOCAL CTT ELS AMICS TERRASSA - Terrassa (Barcelona)',
            condicion: 'Visitante',
            local: 'CTT ELS AMICS TERRASSA',
            visitante: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            marcador_global: '2 - 4',
            arbitro: 'MARTIN CUCURELLA, AGUSTI (Lic: 1768)',
            alineacion_falcons: [
                { letra: 'X', licencia: '21176', nombre: 'SÁNCHEZ ALBA, YANIRA' },
                { letra: 'Y', licencia: '34450', nombre: 'HERNAN GONZALEZ DE LENA, ZOE' },
                { letra: 'Z', licencia: '32360', nombre: 'CASANOVAS ORIOL, AINA' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '27322', nombre: 'MIGUELES GARCIA, MARIA' },
                { letra: 'B', licencia: '33065', nombre: 'PAGÈS MARIN, ANNA' },
                { letra: 'C', licencia: '29385', nombre: 'BARRAU ESTEVEZ, ANNA' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'HERNAN GONZALEZ DE LENA, ZOE (Y)', jugador_rival: 'MIGUELES GARCIA, MARIA (A)', parciales: ['10-12', '5-11', '8-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '1 - 0' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'SÁNCHEZ ALBA, YANIRA (X)', jugador_rival: 'PAGÈS MARIN, ANNA (B)', parciales: ['11-4', '11-7', '11-7'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'CASANOVAS ORIOL, AINA (Z)', jugador_rival: 'BARRAU ESTEVEZ, ANNA (C)', parciales: ['11-9', '11-1', '11-8'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 2' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'SÁNCHEZ ALBA, YANIRA (X)', jugador_rival: 'MIGUELES GARCIA, MARIA (A)', parciales: ['11-2', '11-6', '11-5'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 3' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'HERNAN GONZALEZ DE LENA, ZOE (Y)', jugador_rival: 'BARRAU ESTEVEZ, ANNA (C)', parciales: ['11-7', '11-6', '11-7'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 4' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'CASANOVAS ORIOL, AINA (Z)', jugador_rival: 'PAGÈS MARIN, ANNA (B)', parciales: ['7-11', '11-8', '9-11', '10-12'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '2 - 4' }
            ],
            totales: { juegos: '13 / 6', puntos: '192 / 145' }
        } },
    { id: 203, jornada: 'Jornada 4', date: '2026-11-22', time: '11:30', opponent: 'CTT JL PASCUAL XABIA', team: 'División de Honor Femenina', location: 'Visitante', venue: 'PABELLÓN MIGUEL BUIGUES ANDRÉS - AVDA. FURS, 14, 03730 Jávea/Xàbia (Alicante)', played: true, status: 'Finalizado', result: '5-1', acta: {
            categoria: 'División de Honor Femenina - Grupo 2',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            jornada: 4,
            fecha: '2026-11-22',
            hora: '11:30',
            pabellon: 'PABELLÓN MIGUEL BUIGUES ANDRÉS - Jávea/Xàbia (Alicante)',
            condicion: 'Visitante',
            local: 'CTT JL PASCUAL XABIA',
            visitante: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            marcador_global: '1 - 5',
            arbitro: 'GOMEZ ALCANTARILLA, JOSE ALBERTO (Lic: 691)',
            alineacion_falcons: [
                { letra: 'X', licencia: '32360', nombre: 'CASANOVAS ORIOL, AINA' },
                { letra: 'Y', licencia: '43950', nombre: 'RÍOS SALAZAR, VALENTINA ALEJANDRA' },
                { letra: 'Z', licencia: '21176', nombre: 'SÁNCHEZ ALBA, YANIRA' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '49303', nombre: 'GONZALEZ RICO, GLORIA PATRICIA' },
                { letra: 'B', licencia: '39031', nombre: 'NAVARRO ESPADA, IRENE' },
                { letra: 'C', licencia: '38411', nombre: 'BAS PALENCIA, IRENE' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'RÍOS SALAZAR, VALENTINA ALEJANDRA (Y)', jugador_rival: 'GONZALEZ RICO, GLORIA PATRICIA (A)', parciales: ['11-6', '11-5', '11-6'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'CASANOVAS ORIOL, AINA (X)', jugador_rival: 'NAVARRO ESPADA, IRENE (B)', parciales: ['5-11', '11-6', '11-5', '11-9'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '0 - 2' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'SÁNCHEZ ALBA, YANIRA (Z)', jugador_rival: 'BAS PALENCIA, IRENE (C)', parciales: ['11-6', '11-4', '11-6'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '0 - 3' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'CASANOVAS ORIOL, AINA (X)', jugador_rival: 'GONZALEZ RICO, GLORIA PATRICIA (A)', parciales: ['3-11', '5-11', '12-10', '7-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '1 - 3' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'RÍOS SALAZAR, VALENTINA ALEJANDRA (Y)', jugador_rival: 'BAS PALENCIA, IRENE (C)', parciales: ['11-4', '11-4', '11-6'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 4' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'SÁNCHEZ ALBA, YANIRA (Z)', jugador_rival: 'NAVARRO ESPADA, IRENE (B)', parciales: ['11-7', '11-3', '11-6'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 5' }
            ],
            totales: { juegos: '16 / 4', puntos: '197 / 137' }
        } },
    { id: 204, jornada: 'Jornada 5', date: '2026-10-31', time: '17:30', opponent: 'SOSMATIC BADALONA', team: 'División de Honor Femenina', location: 'Visitante', venue: 'LA BADALONENSE - C. SANT ANASTASI, 14, 08911 Badalona (Barcelona)', played: true, status: 'Finalizado', result: '4-2', acta: {
            categoria: 'División de Honor Femenina - Grupo 2',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            jornada: 5,
            fecha: '2026-10-31',
            hora: '17:30',
            pabellon: 'LA BADALONENSE - Badalona (Barcelona)',
            condicion: 'Visitante',
            local: 'SOSMATIC BADALONA',
            visitante: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            marcador_global: '2 - 4',
            arbitro: 'CRISPI BUSTAMANTE, J. DAMIà (Lic: 38851)',
            alineacion_falcons: [
                { letra: 'A', licencia: '32360', nombre: 'CASANOVAS ORIOL, AINA' },
                { letra: 'B', licencia: '21176', nombre: 'SÁNCHEZ ALBA, YANIRA' },
                { letra: 'C', licencia: '43950', nombre: 'RÍOS SALAZAR, VALENTINA ALEJANDRA' }
            ],
            alineacion_rival: [
                { letra: 'X', licencia: '21713', nombre: 'BUENO MARIN, MARINA' },
                { letra: 'Y', licencia: '33347', nombre: 'SHYPSHA SIDOROVA, RENATA' },
                { letra: 'Z', licencia: '43231', nombre: 'PLENIDINA, EVGENIIA' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'CASANOVAS ORIOL, AINA (A)', jugador_rival: 'SHYPSHA SIDOROVA, RENATA (Y)', parciales: ['7-11', '8-11', '5-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '1 - 0' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'SÁNCHEZ ALBA, YANIRA (B)', jugador_rival: 'BUENO MARIN, MARINA (X)', parciales: ['11-8', '11-5', '11-5'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'RÍOS SALAZAR, VALENTINA ALEJANDRA (C)', jugador_rival: 'PLENIDINA, EVGENIIA (Z)', parciales: ['11-4', '13-11', '7-11', '11-7'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '1 - 2' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'CASANOVAS ORIOL, AINA (A)', jugador_rival: 'BUENO MARIN, MARINA (X)', parciales: ['5-11', '4-11', '5-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '2 - 2' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'RÍOS SALAZAR, VALENTINA ALEJANDRA (C)', jugador_rival: 'SHYPSHA SIDOROVA, RENATA (Y)', parciales: ['12-10', '11-6', '11-6'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 3' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'SÁNCHEZ ALBA, YANIRA (B)', jugador_rival: 'PLENIDINA, EVGENIIA (Z)', parciales: ['8-11', '11-4', '11-5', '11-3'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '2 - 4' }
            ],
            totales: { juegos: '12 / 8', puntos: '184 / 162' }
        } },
    { id: 205, jornada: 'Jornada 6', date: '2026-11-07', time: '16:00', opponent: 'CTT L\'HOSPITALET', team: 'División de Honor Femenina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: true, status: 'Finalizado', result: '2-4', acta: {
            categoria: 'División de Honor Femenina - Grupo 2',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            jornada: 6,
            fecha: '2026-11-07',
            hora: '16:00',
            pabellon: 'SALA TENNIS TAULA CAN BALSACH - Sabadell (Barcelona)',
            condicion: 'Local',
            local: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            visitante: "CTT L'HOSPITALET",
            marcador_global: '2 - 4',
            arbitro: 'FERREIRO LOPEZ, ELOY JOSE (Lic: 1436)',
            alineacion_falcons: [
                { letra: 'X', licencia: '21176', nombre: 'SÁNCHEZ ALBA, YANIRA' },
                { letra: 'Y', licencia: '32360', nombre: 'CASANOVAS ORIOL, AINA' },
                { letra: 'Z', licencia: '34450', nombre: 'HERNAN GONZALEZ DE LENA, ZOE' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '49220', nombre: 'VYDRUCHENKO, ALINA' },
                { letra: 'B', licencia: '32102', nombre: 'MASDEU MIR, ABRIL' },
                { letra: 'C', licencia: '35301', nombre: 'CARAGEA, CLAUDIA STEFANIA' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'CASANOVAS ORIOL, AINA (Y)', jugador_rival: 'VYDRUCHENKO, ALINA (A)', parciales: ['3-11', '9-11', '7-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'SÁNCHEZ ALBA, YANIRA (X)', jugador_rival: 'MASDEU MIR, ABRIL (B)', parciales: ['11-5', '7-11', '11-6', '13-11'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'HERNAN GONZALEZ DE LENA, ZOE (Z)', jugador_rival: 'CARAGEA, CLAUDIA STEFANIA (C)', parciales: ['10-12', '16-14', '9-11', '5-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '1 - 2' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'SÁNCHEZ ALBA, YANIRA (X)', jugador_rival: 'VYDRUCHENKO, ALINA (A)', parciales: ['15-13', '8-11', '11-5', '11-8'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '2 - 2' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'CASANOVAS ORIOL, AINA (Y)', jugador_rival: 'CARAGEA, CLAUDIA STEFANIA (C)', parciales: ['11-9', '3-11', '3-11', '6-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '2 - 3' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'HERNAN GONZALEZ DE LENA, ZOE (Z)', jugador_rival: 'MASDEU MIR, ABRIL (B)', parciales: ['5-11', '5-11', '7-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '2 - 4' }
            ],
            totales: { juegos: '8 / 14', puntos: '186 / 226' }
        } },
    { id: 206, jornada: 'Jornada 7', date: '2026-11-15', time: '10:00', opponent: 'COVICSA-CTT SANTA EULARIA', team: 'División de Honor Femenina', location: 'Visitante', venue: 'POLIESPORTIU MUNICIPAL SANTA EULARIA (SALA ANEXA TENNIS TAULA) - C/ RAFAEL SAINZ DE LA CUESTA S/N, 07840 Santa Eulalia del Río (Illes Balears)', played: true, status: 'Finalizado', result: '2-4', acta: {
            categoria: 'División de Honor Femenina - Grupo 2',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            jornada: 7,
            fecha: '2026-11-15',
            hora: '10:00',
            pabellon: 'POLIESPORTIU MUNICIPAL SANTA EULARIA - Santa Eulalia del Río (Illes Balears)',
            condicion: 'Visitante',
            local: 'COVICSA-CTT SANTA EULARIA',
            visitante: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            marcador_global: '4 - 2',
            arbitro: 'PANIELLO AROLAS, JOAQUIN (Lic: 5304)',
            alineacion_falcons: [
                { letra: 'X', licencia: '34450', nombre: 'HERNAN GONZALEZ DE LENA, ZOE' },
                { letra: 'Y', licencia: '43950', nombre: 'RÍOS SALAZAR, VALENTINA ALEJANDRA' },
                { letra: 'Z', licencia: '32360', nombre: 'CASANOVAS ORIOL, AINA' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '41923', nombre: 'RONCALLO, VALENTINA' },
                { letra: 'B', licencia: '17582', nombre: 'FERNANDEZ MARTINEZ, ALBA' },
                { letra: 'C', licencia: '38747', nombre: 'PARAU MARTI, MIREIA' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'RÍOS SALAZAR, VALENTINA ALEJANDRA (Y)', jugador_rival: 'RONCALLO, VALENTINA (A)', parciales: ['11-5', '11-8', '11-13', '9-11', '11-4'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'HERNAN GONZALEZ DE LENA, ZOE (X)', jugador_rival: 'FERNANDEZ MARTINEZ, ALBA (B)', parciales: ['4-11', '7-11', '3-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'CASANOVAS ORIOL, AINA (Z)', jugador_rival: 'PARAU MARTI, MIREIA (C)', parciales: ['11-13', '3-11', '7-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '2 - 1' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'HERNAN GONZALEZ DE LENA, ZOE (X)', jugador_rival: 'RONCALLO, VALENTINA (A)', parciales: ['5-11', '4-11', '0-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '3 - 1' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'RÍOS SALAZAR, VALENTINA ALEJANDRA (Y)', jugador_rival: 'PARAU MARTI, MIREIA (C)', parciales: ['11-7', '11-9', '10-12', '3-11', '14-12'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '3 - 2' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'CASANOVAS ORIOL, AINA (Z)', jugador_rival: 'FERNANDEZ MARTINEZ, ALBA (B)', parciales: ['5-11', '10-12', '6-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '4 - 2' }
            ],
            totales: { juegos: '6 / 16', puntos: '167 / 227' }
        } },
    { id: 207, jornada: 'Jornada 8', date: '2026-11-21', time: '16:00', opponent: 'MIRÓ GANXETS', team: 'División de Honor Femenina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: true, status: 'Finalizado', result: '5-1', acta: {
            categoria: 'División de Honor Femenina - Grupo 2',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            jornada: 8,
            fecha: '2026-11-21',
            hora: '16:00',
            pabellon: 'SALA TENNIS TAULA CAN BALSACH - Sabadell (Barcelona)',
            condicion: 'Local',
            local: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            visitante: 'MIRÓ GANXETS',
            marcador_global: '5 - 1',
            arbitro: 'ZAPATA PAEZ, CARLOS (Lic: 1467)',
            alineacion_falcons: [
                { letra: 'X', licencia: '43950', nombre: 'RÍOS SALAZAR, VALENTINA ALEJANDRA' },
                { letra: 'Y', licencia: '34450', nombre: 'HERNAN GONZALEZ DE LENA, ZOE' },
                { letra: 'Z', licencia: '21176', nombre: 'SÁNCHEZ ALBA, YANIRA' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '47274', nombre: 'DIAZ VIVAS, MARIANGEL PAOLA' },
                { letra: 'B', licencia: '26120', nombre: 'SKOBKINA SKOBKINA, SVETLANA' },
                { letra: 'C', licencia: '36870', nombre: 'MANRESA, JANA' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'HERNAN GONZALEZ DE LENA, ZOE (Y)', jugador_rival: 'DIAZ VIVAS, MARIANGEL PAOLA (A)', parciales: ['11-6', '6-11', '5-11', '4-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'RÍOS SALAZAR, VALENTINA ALEJANDRA (X)', jugador_rival: 'SKOBKINA SKOBKINA, SVETLANA (B)', parciales: ['11-6', '11-0', '11-5'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'SÁNCHEZ ALBA, YANIRA (Z)', jugador_rival: 'MANRESA, JANA (C)', parciales: ['11-6', '11-5', '11-6'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 1' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'RÍOS SALAZAR, VALENTINA ALEJANDRA (X)', jugador_rival: 'DIAZ VIVAS, MARIANGEL PAOLA (A)', parciales: ['11-3', '11-8', '7-11', '4-11', '11-5'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '3 - 1' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'HERNAN GONZALEZ DE LENA, ZOE (Y)', jugador_rival: 'MANRESA, JANA (C)', parciales: ['6-11', '11-5', '12-14', '11-7', '11-8'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '4 - 1' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'SÁNCHEZ ALBA, YANIRA (Z)', jugador_rival: 'SKOBKINA SKOBKINA, SVETLANA (B)', parciales: ['11-7', '11-1', '11-6'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '5 - 1' }
            ],
            totales: { juegos: '16 / 7', puntos: '220 / 164' }
        } },
    { id: 208, jornada: 'Jornada 9', date: '2026-11-28', time: '16:00', opponent: 'UNIÓ ESPORTIVA SANT CUGAT', team: 'División de Honor Femenina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: true, status: 'Finalizado', result: '4-3', acta: {
            categoria: 'División de Honor Femenina - Grupo 2',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            jornada: 9,
            fecha: '2026-11-28',
            hora: '16:00',
            pabellon: 'SALA TENNIS TAULA CAN BALSACH - Sabadell (Barcelona)',
            condicion: 'Local',
            local: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            visitante: 'UNIÓ ESPORTIVA SANT CUGAT',
            marcador_global: '4 - 3',
            arbitro: 'MARTIN CUCURELLA, AGUSTI (Lic: 1768)',
            alineacion_falcons: [
                { letra: 'X', licencia: '43950', nombre: 'RÍOS SALAZAR, VALENTINA ALEJANDRA' },
                { letra: 'Y', licencia: '32360', nombre: 'CASANOVAS ORIOL, AINA' },
                { letra: 'Z', licencia: '21176', nombre: 'SÁNCHEZ ALBA, YANIRA' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '32850', nombre: 'ESTIVILL FACI, CRISTINA' },
                { letra: 'B', licencia: '42580', nombre: 'MALDONADO VIZCARRA, MARIA FERNANDA' },
                { letra: 'C', licencia: '6401', nombre: 'PROSVIRNINA PROSVIRNINA, NATALYA' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'CASANOVAS ORIOL, AINA (Y)', jugador_rival: 'ESTIVILL FACI, CRISTINA (A)', parciales: ['7-11', '11-8', '6-11', '7-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'RÍOS SALAZAR, VALENTINA ALEJANDRA (X)', jugador_rival: 'MALDONADO VIZCARRA, MARIA FERNANDA (B)', parciales: ['11-6', '11-7', '11-5'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'SÁNCHEZ ALBA, YANIRA (Z)', jugador_rival: 'PROSVIRNINA PROSVIRNINA, NATALYA (C)', parciales: ['5-11', '6-11', '7-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '1 - 2' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'RÍOS SALAZAR, VALENTINA ALEJANDRA (X)', jugador_rival: 'ESTIVILL FACI, CRISTINA (A)', parciales: ['11-4', '11-8', '12-10'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 2' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'CASANOVAS ORIOL, AINA (Y)', jugador_rival: 'PROSVIRNINA PROSVIRNINA, NATALYA (C)', parciales: ['2-11', '4-11', '3-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '2 - 3' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'SÁNCHEZ ALBA, YANIRA (Z)', jugador_rival: 'MALDONADO VIZCARRA, MARIA FERNANDA (B)', parciales: ['11-3', '11-7', '12-10'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '3 - 3' },
                { orden: 7, tipo: 'Dobles', jugador_falcons: 'RÍOS SALAZAR, VALENTINA ALEJANDRA / SÁNCHEZ ALBA, YANIRA (D)', jugador_rival: 'ESTIVILL FACI, CRISTINA / PROSVIRNINA PROSVIRNINA, NATALYA (D)', parciales: ['11-5', '16-14', '11-6'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '4 - 3' }
            ],
            totales: { juegos: '13 / 9', puntos: '197 / 192' }
        } },
    { id: 209, jornada: 'Jornada 10', date: '2026-12-12', time: '16:00', opponent: 'AUTOESCOLA TATCHEPOL RIPOLLET', team: 'División de Honor Femenina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 210, jornada: 'Jornada 12', date: '2027-01-16', time: '10:30', opponent: 'CTT JL PASCUAL XABIA', team: 'División de Honor Femenina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 211, jornada: 'Jornada 14', date: '2027-01-30', time: '16:00', opponent: 'CTT ELS AMICS TERRASSA', team: 'División de Honor Femenina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 212, jornada: 'Jornada 15', date: '2027-02-20', time: '17:00', opponent: 'UNIÓ ESPORTIVA SANT CUGAT', team: 'División de Honor Femenina', location: 'Visitante', venue: 'PAVELLÓ MUNICIPAL NÚMERO 1 - RAMBLA DEL CELLER - RAMBLA JAUME SABAT S/N, 08173 Sant Cugat del Vallès (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 213, jornada: 'Jornada 16', date: '2027-03-06', time: '16:00', opponent: 'COVICSA-CTT SANTA EULARIA', team: 'División de Honor Femenina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 214, jornada: 'Jornada 17', date: '2027-03-13', time: '16:00', opponent: 'CLUB TENNIS TAULA TRAMUNTANA FIGUERES', team: 'División de Honor Femenina', location: 'Visitante', venue: 'GIMNASIO INSTITUTO OLIVAR GRAN - AVENIDA MARIA ANGELS ANGLADA, 11, 17600 Figueres (Girona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 215, jornada: 'Jornada 18', date: '2027-04-03', time: '16:00', opponent: 'SOSMATIC BADALONA', team: 'División de Honor Femenina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 216, jornada: 'Jornada 19', date: '2027-04-10', time: '17:00', opponent: 'MIRÓ GANXETS', team: 'División de Honor Femenina', location: 'Visitante', venue: 'CLUB TENNIS TAULA GANXETS REUS - CARRER D\'EVARIST FÀBREGAS Nº 9, 43205 Reus (Tarragona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 217, jornada: 'Jornada 20', date: '2027-04-24', time: '16:00', opponent: 'AUTOESCOLA TATCHEPOL RIPOLLET', team: 'División de Honor Femenina', location: 'Visitante', venue: 'POLIESPORTIU MUNICIPAL DE RIPOLLET - C/ MAGALLANES, 22-24, 08291 Ripollet (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 218, jornada: 'Jornada 22', date: '2027-05-09', time: '11:00', opponent: 'CTT L\'HOSPITALET', team: 'División de Honor Femenina', location: 'Visitante', venue: 'INSTITUT BISBE BERENGUER - CALLE APRESTADORA, 49, 08902 Hospitalet de Llobregat (L\') (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    // ── Primera Nacional Femenina (Grupo 3) ──
    { id: 251, jornada: 'Jornada 1', date: '2026-10-17', time: '11:00', opponent: 'CLUB TENIS TAULA CASTELLGALI', team: 'Primera Nacional Femenina', location: 'Visitante', venue: 'Sede por confirmar', played: true, status: 'Finalizado', result: '1-5', acta: {"categoria": "Primera Nacional Femenina - Grupo 3", "temporada": "2026-2027", "equipo": "FALCONS SABADELL - SMATSA AGORA GRUP", "jornada": 1, "fecha": "2026-10-17", "hora": "11:00", "pabellon": "", "condicion": "Visitante", "local": "CLUB TENIS TAULA CASTELLGALI", "visitante": "FALCONS SABADELL - SMATSA AGORA GRUP", "marcador_global": "5 - 1", "arbitro": "RAMON ALTARRIBA CUNILL", "alineacion_falcons": [{"letra": "Y", "licencia": "39942", "nombre": "TRALLERO GARCIA, ONA"}, {"letra": "X", "licencia": "22767", "nombre": "MACIÀ DOMINGO, NÚRIA"}, {"letra": "Z", "licencia": "37196", "nombre": "LLOVET ORTEGA, AGNèS"}, {"letra": "Z", "licencia": "39941", "nombre": "CAYELLAS BONILLO, CARLA"}], "alineacion_rival": [{"letra": "A", "licencia": "2122", "nombre": "HERNANDEZ LOPEZ, CRISTINA"}, {"letra": "B", "licencia": "22002", "nombre": "WEISZ ROMERO, MONTSERRAT"}, {"letra": "C", "licencia": "1758", "nombre": "VILA VAQUE, ROSER"}], "encuentros": [{"orden": 1, "tipo": "Individual", "jugador_falcons": "TRALLERO GARCIA, ONA (Y)", "jugador_rival": "HERNANDEZ LOPEZ, CRISTINA (A)", "parciales": ["4-11", "12-10", "4-11", "11-9", "3-11"], "sets_falcons": 2, "sets_rival": 3, "marcador_acumulado": "1 - 0"}, {"orden": 2, "tipo": "Individual", "jugador_falcons": "MACIÀ DOMINGO, NÚRIA (X)", "jugador_rival": "WEISZ ROMERO, MONTSERRAT (B)", "parciales": ["11-7", "11-3", "5-11", "15-17", "7-11"], "sets_falcons": 2, "sets_rival": 3, "marcador_acumulado": "2 - 0"}, {"orden": 3, "tipo": "Individual", "jugador_falcons": "LLOVET ORTEGA, AGNèS (Z)", "jugador_rival": "VILA VAQUE, ROSER (C)", "parciales": ["7-11", "12-10", "6-11", "11-8", "10-12"], "sets_falcons": 2, "sets_rival": 3, "marcador_acumulado": "3 - 0"}, {"orden": 4, "tipo": "Individual", "jugador_falcons": "MACIÀ DOMINGO, NÚRIA (X)", "jugador_rival": "HERNANDEZ LOPEZ, CRISTINA (A)", "parciales": ["11-5", "11-9", "6-11", "12-10"], "sets_falcons": 3, "sets_rival": 1, "marcador_acumulado": "3 - 1"}, {"orden": 5, "tipo": "Individual", "jugador_falcons": "TRALLERO GARCIA, ONA (Y)", "jugador_rival": "VILA VAQUE, ROSER (C)", "parciales": ["6-11", "8-11", "7-11"], "sets_falcons": 0, "sets_rival": 3, "marcador_acumulado": "4 - 1"}, {"orden": 6, "tipo": "Individual", "jugador_falcons": "CAYELLAS BONILLO, CARLA (Z)", "jugador_rival": "WEISZ ROMERO, MONTSERRAT (B)", "parciales": ["11-7", "8-11", "11-4", "7-11", "2-11"], "sets_falcons": 2, "sets_rival": 3, "marcador_acumulado": "5 - 1"}], "totales": {"juegos": "11 / 16", "puntos": "229 / 265"}} },
    { id: 252, jornada: 'Jornada 1', date: '2026-10-17', time: '16:30', opponent: 'CLUB NATACIO SABADELL', team: 'Primera Nacional Femenina', location: 'Visitante', venue: 'CTT CASTELLGALI - CALLE DELS AFORES, 11, 08297 Castellgalí (Barcelona)', played: true, status: 'Finalizado', result: '4-2', acta: {
            categoria: 'Primera Nacional Femenina - Grupo 3',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            jornada: 1,
            fecha: '2026-10-17',
            hora: '16:30',
            pabellon: 'CTT CASTELLGALI - Calle dels Afores, 11, Castellgalí (Barcelona)',
            condicion: 'Visitante',
            local: 'CLUB NATACIO SABADELL',
            visitante: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            marcador_global: '2 - 4',
            arbitro: 'ALTARRIBA CUNILL, RAMON (Lic: 725)',
            alineacion_falcons: [
                { letra: 'A', licencia: '39942', nombre: 'TRALLERO GARCIA, ONA' },
                { letra: 'B', licencia: '22767', nombre: 'MACIÀ DOMINGO, NÚRIA' },
                { letra: 'C', licencia: '39941', nombre: 'CAYELLAS BONILLO, CARLA' }
            ],
            alineacion_rival: [
                { letra: 'X', licencia: '38956', nombre: 'LLIBRE SILVA, ALICIA' },
                { letra: 'Y', licencia: '47285', nombre: 'JURADO HERRERO, LAIA' },
                { letra: 'Z', licencia: '32670', nombre: 'AGUILERA GONZALEZ, MARTA' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'TRALLERO GARCIA, ONA (A)', jugador_rival: 'JURADO HERRERO, LAIA (Y)', parciales: ['14-12', '11-7', '11-7'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'MACIÀ DOMINGO, NÚRIA (B)', jugador_rival: 'LLIBRE SILVA, ALICIA (X)', parciales: ['11-4', '11-8', '11-8'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '0 - 2' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'CAYELLAS BONILLO, CARLA (C)', jugador_rival: 'AGUILERA GONZALEZ, MARTA (Z)', parciales: ['12-14', '7-11', '4-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '1 - 2' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'TRALLERO GARCIA, ONA (A)', jugador_rival: 'LLIBRE SILVA, ALICIA (X)', parciales: ['11-8', '11-9', '11-9'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 3' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'CAYELLAS BONILLO, CARLA (C)', jugador_rival: 'JURADO HERRERO, LAIA (Y)', parciales: ['5-11', '10-12', '11-9', '11-9', '3-11'], sets_falcons: 2, sets_rival: 3, marcador_acumulado: '2 - 3' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'MACIÀ DOMINGO, NÚRIA (B)', jugador_rival: 'AGUILERA GONZALEZ, MARTA (Z)', parciales: ['11-7', '11-5', '11-6'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 4' }
            ],
            totales: { juegos: '14 / 6', puntos: '198 / 178' }
        } },
    { id: 253, jornada: 'Jornada 1', date: '2026-10-17', time: '19:00', opponent: 'CLUB TENNIS DE TAULA L\'HOSPITALET', team: 'Primera Nacional Femenina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: true, status: 'Finalizado', result: '4-3', acta: {
            categoria: 'Primera Nacional Femenina - Grupo 3',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            jornada: 1,
            fecha: '2026-10-17',
            hora: '19:00',
            pabellon: 'CTT CASTELLGALI - Calle dels Afores, 11, Castellgalí (Barcelona)',
            condicion: 'Local',
            local: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            visitante: "CLUB TENNIS DE TAULA L'HOSPITALET",
            marcador_global: '4 - 3',
            arbitro: 'FIGUERAS TRICAS, ANTONI (Lic: 390)',
            alineacion_falcons: [
                { letra: 'X', licencia: '22767', nombre: 'MACIÀ DOMINGO, NÚRIA' },
                { letra: 'Y', licencia: '37196', nombre: 'LLOVET ORTEGA, AGNÈS' },
                { letra: 'Z', licencia: '39942', nombre: 'TRALLERO GARCIA, ONA' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '2502', nombre: 'QUIÑONERO CASAS, MONTSERRAT' },
                { letra: 'B', licencia: '2582', nombre: 'MARTINEZ ALMORIL, ANNA' },
                { letra: 'C', licencia: '34570', nombre: 'QUINTERO, BETHANY LYN' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'LLOVET ORTEGA, AGNÈS (Y)', jugador_rival: 'QUIÑONERO CASAS, MONTSERRAT (A)', parciales: ['8-11', '6-11', '6-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'MACIÀ DOMINGO, NÚRIA (X)', jugador_rival: 'MARTINEZ ALMORIL, ANNA (B)', parciales: ['11-3', '11-8', '11-2'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'TRALLERO GARCIA, ONA (Z)', jugador_rival: 'QUINTERO, BETHANY LYN (C)', parciales: ['11-8', '9-11', '4-11', '11-9', '10-12'], sets_falcons: 2, sets_rival: 3, marcador_acumulado: '1 - 2' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'MACIÀ DOMINGO, NÚRIA (X)', jugador_rival: 'QUIÑONERO CASAS, MONTSERRAT (A)', parciales: ['11-7', '8-11', '6-11', '8-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '1 - 3' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'LLOVET ORTEGA, AGNÈS (Y)', jugador_rival: 'QUINTERO, BETHANY LYN (C)', parciales: ['9-11', '13-15', '11-4', '11-7', '11-9'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '2 - 3' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'TRALLERO GARCIA, ONA (Z)', jugador_rival: 'MARTINEZ ALMORIL, ANNA (B)', parciales: ['11-8', '11-8', '11-2'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '3 - 3' },
                { orden: 7, tipo: 'Dobles', jugador_falcons: 'MACIÀ DOMINGO, NÚRIA / LLOVET ORTEGA, AGNÈS (D)', jugador_rival: 'QUIÑONERO CASAS, MONTSERRAT / QUINTERO, BETHANY LYN (D)', parciales: ['11-7', '13-11', '11-8'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '4 - 3' }
            ],
            totales: { juegos: '15 / 11', puntos: '254 / 227' }
        } },
    { id: 254, jornada: 'Jornada 2', date: '2026-11-14', time: '16:30', opponent: 'TENNIS TAULA CASSA', team: 'Primera Nacional Femenina', location: 'Visitante', venue: 'FABRICA LLOBET - C/ SANT JAUME Nº 321, PRIMER PISO DE CALELLA (N-II), 08370 Calella (Barcelona)', played: true, status: 'Finalizado', result: '4-3', acta: {
            categoria: 'Primera Nacional Femenina - Grupo 3',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            jornada: 2,
            fecha: '2026-11-14',
            hora: '16:30',
            pabellon: 'FABRICA LLOBET - C/ Sant Jaume Nº 321, Calella (Barcelona)',
            condicion: 'Visitante',
            local: 'TENNIS TAULA CASSA',
            visitante: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            marcador_global: '3 - 4',
            arbitro: 'PUIG POZUELO, TANIA (Lic: 1602)',
            alineacion_falcons: [
                { letra: 'X', licencia: '37196', nombre: 'LLOVET ORTEGA, AGNÈS' },
                { letra: 'Y', licencia: '39942', nombre: 'TRALLERO GARCIA, ONA' },
                { letra: 'Z', licencia: '22767', nombre: 'MACIÀ DOMINGO, NÚRIA' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '38995', nombre: 'PUIGMULÉ MISSIAS, THAÍS' },
                { letra: 'B', licencia: '37647', nombre: 'SERRET MASSÓ, EMMA' },
                { letra: 'C', licencia: '48450', nombre: 'YXART FÀBREGAS, SÍLVIA' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'TRALLERO GARCIA, ONA (Y)', jugador_rival: 'PUIGMULÉ MISSIAS, THAÍS (A)', parciales: ['7-11', '6-11', '7-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '1 - 0' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'LLOVET ORTEGA, AGNÈS (X)', jugador_rival: 'SERRET MASSÓ, EMMA (B)', parciales: ['3-11', '11-7', '11-4', '11-8'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'MACIÀ DOMINGO, NÚRIA (Z)', jugador_rival: 'YXART FÀBREGAS, SÍLVIA (C)', parciales: ['11-6', '7-11', '7-11', '6-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '2 - 1' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'LLOVET ORTEGA, AGNÈS (X)', jugador_rival: 'PUIGMULÉ MISSIAS, THAÍS (A)', parciales: ['5-11', '12-14', '4-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '3 - 1' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'TRALLERO GARCIA, ONA (Y)', jugador_rival: 'YXART FÀBREGAS, SÍLVIA (C)', parciales: ['6-11', '11-5', '11-7', '11-7'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '3 - 2' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'MACIÀ DOMINGO, NÚRIA (Z)', jugador_rival: 'SERRET MASSÓ, EMMA (B)', parciales: ['11-6', '11-4', '12-14', '12-10'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '3 - 3' },
                { orden: 7, tipo: 'Dobles', jugador_falcons: 'MACIÀ DOMINGO, NÚRIA / LLOVET ORTEGA, AGNÈS (D)', jugador_rival: 'PUIGMULÉ MISSIAS, THAÍS / SERRET MASSÓ, EMMA (D)', parciales: ['7-11', '12-10', '11-8', '11-5'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '3 - 4' }
            ],
            totales: { juegos: '13 / 13', puntos: '234 / 236' }
        } },
    { id: 255, jornada: 'Jornada 2', date: '2026-11-14', time: '19:00', opponent: 'C.T.T. VILABLAREIX SFY', team: 'Primera Nacional Femenina', location: 'Visitante', venue: 'FABRICA LLOBET - C/ SANT JAUME Nº 321, PRIMER PISO DE CALELLA (N-II), 08370 Calella (Barcelona)', played: true, status: 'Finalizado', result: '1-5', acta: {
            categoria: 'Primera Nacional Femenina - Grupo 3',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            jornada: 2,
            fecha: '2026-11-14',
            hora: '19:00',
            pabellon: 'FABRICA LLOBET - C/ Sant Jaume Nº 321, Calella (Barcelona)',
            condicion: 'Visitante',
            local: 'C.T.T. VILABLAREIX SFY',
            visitante: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            marcador_global: '5 - 1',
            arbitro: 'PUIG POZUELO, TANIA (Lic: 1602)',
            alineacion_falcons: [
                { letra: 'X', licencia: '22767', nombre: 'MACIÀ DOMINGO, NÚRIA' },
                { letra: 'Y', licencia: '37196', nombre: 'LLOVET ORTEGA, AGNÈS' },
                { letra: 'Z', licencia: '39942', nombre: 'TRALLERO GARCIA, ONA' },
                { letra: 'Z (Res)', licencia: '39941', nombre: 'CAYELLAS BONILLO, CARLA' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '6578', nombre: 'COLINAS CASTELLA, HELENA' },
                { letra: 'B', licencia: '43363', nombre: 'ABEL FIGUERAS, TXELL' },
                { letra: 'C', licencia: '42090', nombre: 'PEÑA BUSTOS, CAROLINA' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'LLOVET ORTEGA, AGNÈS (Y)', jugador_rival: 'COLINAS CASTELLA, HELENA (A)', parciales: ['10-12', '11-9', '9-11', '11-9', '8-11'], sets_falcons: 2, sets_rival: 3, marcador_acumulado: '1 - 0' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'MACIÀ DOMINGO, NÚRIA (X)', jugador_rival: 'ABEL FIGUERAS, TXELL (B)', parciales: ['8-11', '14-16', '11-7', '15-13', '6-11'], sets_falcons: 2, sets_rival: 3, marcador_acumulado: '2 - 0' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'TRALLERO GARCIA, ONA (Z)', jugador_rival: 'PEÑA BUSTOS, CAROLINA (C)', parciales: ['5-11', '4-11', '11-5', '6-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '3 - 0' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'MACIÀ DOMINGO, NÚRIA (X)', jugador_rival: 'COLINAS CASTELLA, HELENA (A)', parciales: ['7-11', '12-10', '6-11', '11-6', '11-5'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '3 - 1' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'LLOVET ORTEGA, AGNÈS (Y)', jugador_rival: 'PEÑA BUSTOS, CAROLINA (C)', parciales: ['9-11', '11-8', '9-11', '5-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '4 - 1' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'CAYELLAS BONILLO, CARLA (Z)', jugador_rival: 'ABEL FIGUERAS, TXELL (B)', parciales: ['6-11', '4-11', '5-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '5 - 1' }
            ],
            totales: { juegos: '9 / 17', puntos: '225 / 265' }
        } },
    { id: 256, jornada: 'Jornada 2', date: '2026-11-15', time: '10:00', opponent: 'SURIS CALELLA', team: 'Primera Nacional Femenina', location: 'Visitante', venue: 'FABRICA LLOBET - C/ SANT JAUME Nº 321, PRIMER PISO DE CALELLA (N-II), 08370 Calella (Barcelona)', played: true, status: 'Finalizado', result: '2-4', acta: {
            categoria: 'Primera Nacional Femenina - Grupo 3',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            jornada: 2,
            fecha: '2026-11-15',
            hora: '10:00',
            pabellon: 'FABRICA LLOBET - C/ Sant Jaume Nº 321, Calella (Barcelona)',
            condicion: 'Visitante',
            local: 'SURIS CALELLA',
            visitante: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            marcador_global: '4 - 2',
            arbitro: 'JOFRE BOTEY, JAUME (Lic: 730)',
            alineacion_falcons: [
                { letra: 'X', licencia: '22767', nombre: 'MACIÀ DOMINGO, NÚRIA' },
                { letra: 'Y', licencia: '37196', nombre: 'LLOVET ORTEGA, AGNÈS' },
                { letra: 'Z', licencia: '39942', nombre: 'TRALLERO GARCIA, ONA' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '24366', nombre: 'FONT PUIG, LAIA' },
                { letra: 'B', licencia: '28314', nombre: 'DIEZ ARROYO, LLUNA' },
                { letra: 'C', licencia: '49793', nombre: 'GONZÁLEZ BRETONES, LUCÍA' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'LLOVET ORTEGA, AGNÈS (Y)', jugador_rival: 'FONT PUIG, LAIA (A)', parciales: ['5-11', '7-11', '7-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '1 - 0' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'MACIÀ DOMINGO, NÚRIA (X)', jugador_rival: 'DIEZ ARROYO, LLUNA (B)', parciales: ['10-12', '6-11', '11-7', '11-6', '4-11'], sets_falcons: 2, sets_rival: 3, marcador_acumulado: '2 - 0' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'TRALLERO GARCIA, ONA (Z)', jugador_rival: 'GONZÁLEZ BRETONES, LUCÍA (C)', parciales: ['11-7', '11-2', '11-8'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 1' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'MACIÀ DOMINGO, NÚRIA (X)', jugador_rival: 'FONT PUIG, LAIA (A)', parciales: ['6-11', '11-9', '7-11', '8-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '3 - 1' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'LLOVET ORTEGA, AGNÈS (Y)', jugador_rival: 'GONZÁLEZ BRETONES, LUCÍA (C)', parciales: ['11-6', '11-6', '11-7'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '3 - 2' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'TRALLERO GARCIA, ONA (Z)', jugador_rival: 'DIEZ ARROYO, LLUNA (B)', parciales: ['7-11', '5-11', '7-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '4 - 2' }
            ],
            totales: { juegos: '9 / 12', puntos: '178 / 191' }
        } },
    { id: 257, jornada: 'Jornada 2', date: '2026-11-15', time: '12:30', opponent: 'CLUB TENNIS TAULA TRAMUNTANA FIGUERES', team: 'Primera Nacional Femenina', location: 'Visitante', venue: 'FABRICA LLOBET - C/ SANT JAUME Nº 321, PRIMER PISO DE CALELLA (N-II), 08370 Calella (Barcelona)', played: true, status: 'Finalizado', result: '5-1', acta: {
            categoria: 'Primera Nacional Femenina - Grupo 3',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            jornada: 2,
            fecha: '2026-11-15',
            hora: '12:30',
            pabellon: 'FABRICA LLOBET - C/ Sant Jaume Nº 321, Calella (Barcelona)',
            condicion: 'Visitante',
            local: 'CLUB TENNIS TAULA TRAMUNTANA FIGUERES',
            visitante: 'FALCONS SABADELL - SMATSA AGORA GRUP',
            marcador_global: '1 - 5',
            arbitro: 'PUIG POZUELO, TANIA (Lic: 1602)',
            alineacion_falcons: [
                { letra: 'A', licencia: '39942', nombre: 'TRALLERO GARCIA, ONA' },
                { letra: 'B', licencia: '39941', nombre: 'CAYELLAS BONILLO, CARLA' },
                { letra: 'C', licencia: '37196', nombre: 'LLOVET ORTEGA, AGNÈS' }
            ],
            alineacion_rival: [
                { letra: 'X', licencia: '43360', nombre: 'PINEDA OLIVA, CLARA' },
                { letra: 'Y', licencia: '46345', nombre: 'ARMANGUÉ PEREIRA, JUDIT' },
                { letra: 'Z', licencia: '49969', nombre: 'SAENZ RIVAS, ABRIL' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'TRALLERO GARCIA, ONA (A)', jugador_rival: 'ARMANGUÉ PEREIRA, JUDIT (Y)', parciales: ['11-4', '12-10', '10-12', '11-9'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'CAYELLAS BONILLO, CARLA (B)', jugador_rival: 'PINEDA OLIVA, CLARA (X)', parciales: ['11-9', '11-9', '11-7'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '0 - 2' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'LLOVET ORTEGA, AGNÈS (C)', jugador_rival: 'SAENZ RIVAS, ABRIL (Z)', parciales: ['11-2', '11-3', '11-2'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '0 - 3' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'TRALLERO GARCIA, ONA (A)', jugador_rival: 'PINEDA OLIVA, CLARA (X)', parciales: ['11-7', '11-13', '9-11', '11-9', '7-11'], sets_falcons: 2, sets_rival: 3, marcador_acumulado: '1 - 3' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'LLOVET ORTEGA, AGNÈS (C)', jugador_rival: 'ARMANGUÉ PEREIRA, JUDIT (Y)', parciales: ['4-11', '11-6', '13-11', '11-6'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '1 - 4' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'CAYELLAS BONILLO, CARLA (B)', jugador_rival: 'SAENZ RIVAS, ABRIL (Z)', parciales: ['11-6', '11-6', '11-5'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 5' }
            ],
            totales: { juegos: '17 / 5', puntos: '231 / 169' }
        } },
    { id: 258, jornada: 'Jornada 3', date: '2026-12-12', time: '16:30', opponent: 'SON CLADERA TTC', team: 'Primera Nacional Femenina', location: 'Visitante', venue: 'LOCAL CTT ELS AMICS TERRASSA - CTRA. DE MATADEPERA, 323, 08225 Terrassa (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 259, jornada: 'Jornada 3', date: '2026-12-12', time: '19:00', opponent: 'EIVISSA-PATRIMONI DE LA HUMANITAT', team: 'Primera Nacional Femenina', location: 'Visitante', venue: 'LOCAL CTT ELS AMICS TERRASSA - CTRA. DE MATADEPERA, 323, 08225 Terrassa (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 260, jornada: 'Jornada 3', date: '2026-12-13', time: '10:00', opponent: 'CLUB TENNIS TAULA ELS AMICS TERRASSA', team: 'Primera Nacional Femenina', location: 'Visitante', venue: 'LOCAL CTT ELS AMICS TERRASSA - CTRA. DE MATADEPERA, 323, 08225 Terrassa (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 261, jornada: 'Jornada 3', date: '2026-12-13', time: '12:30', opponent: 'LLUISOS DE GRACIA', team: 'Primera Nacional Femenina', location: 'Visitante', venue: 'LOCAL CTT ELS AMICS TERRASSA - CTRA. DE MATADEPERA, 323, 08225 Terrassa (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 262, jornada: 'Jornada 4', date: '2027-01-16', time: '11:00', opponent: 'CLUB TENIS TAULA CASTELLGALI', team: 'Primera Nacional Femenina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 263, jornada: 'Jornada 4', date: '2027-01-16', time: '16:30', opponent: 'CLUB NATACIO SABADELL', team: 'Primera Nacional Femenina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 264, jornada: 'Jornada 4', date: '2027-01-16', time: '19:00', opponent: 'CLUB TENNIS DE TAULA L\'HOSPITALET', team: 'Primera Nacional Femenina', location: 'Visitante', venue: 'CN SABADELL (CENTRE DE CAN LLONG) - CARRER DE BUDAPEST 1, 08206 Sabadell (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 265, jornada: 'Jornada 5', date: '2027-03-06', time: '16:30', opponent: 'TENNIS TAULA CASSA', team: 'Primera Nacional Femenina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 266, jornada: 'Jornada 5', date: '2027-03-06', time: '19:00', opponent: 'C.T.T. VILABLAREIX SFY', team: 'Primera Nacional Femenina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 267, jornada: 'Jornada 5', date: '2027-03-07', time: '10:00', opponent: 'SURIS CALELLA', team: 'Primera Nacional Femenina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 268, jornada: 'Jornada 5', date: '2027-03-07', time: '12:30', opponent: 'CLUB TENNIS TAULA TRAMUNTANA FIGUERES', team: 'Primera Nacional Femenina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 269, jornada: 'Jornada 6', date: '2027-05-08', time: '10:00', opponent: 'SON CLADERA TTC', team: 'Primera Nacional Femenina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 270, jornada: 'Jornada 6', date: '2027-05-08', time: '12:30', opponent: 'EIVISSA-PATRIMONI DE LA HUMANITAT', team: 'Primera Nacional Femenina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 271, jornada: 'Jornada 6', date: '2027-05-08', time: '16:00', opponent: 'CLUB TENNIS TAULA ELS AMICS TERRASSA', team: 'Primera Nacional Femenina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    { id: 272, jornada: 'Jornada 6', date: '2027-05-08', time: '19:00', opponent: 'LLUISOS DE GRACIA', team: 'Primera Nacional Femenina', location: 'Local', venue: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)', played: false, status: 'Pendiente por jugar', result: null },
    // ── Preferente (Grupo 3) ──
    { id: 301, jornada: 'Jornada 1', date: '2026-09-27', time: '10:30', opponent: 'CTT CASTELLGALÍ', team: 'Preferente', location: 'Local', venue: '*JUGA A: LA MASIA SANT OLEGUER º/OSAKA, 10 08203 SABADELL, 08203 SABADELL', played: true, status: 'Finalizado', result: '3-4', acta: {
            categoria: 'Preferente - Grupo 3',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL A.E.',
            jornada: 1,
            fecha: '2026-09-27',
            hora: '10:30',
            pabellon: 'LA MASIA SANT OLEGUER - C/ OSAKA, 10, 08203 SABADELL',
            condicion: 'Local',
            local: 'FALCONS SABADELL A.E.',
            visitante: 'CTT CASTELLGALÍ',
            marcador_global: '3 - 4',
            arbitro: '',
            alineacion_falcons: [
                { letra: 'Y', licencia: '6394', nombre: 'ADALID TOMEY, CARLOS' },
                { letra: 'X', licencia: '7026', nombre: 'CAMPOS GUINOVART, RAMON' },
                { letra: 'Z', licencia: '7713', nombre: 'FARELL CORET, JORDI' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '6313', nombre: 'MONTANER GASULLA, JOSEP' },
                { letra: 'B', licencia: '16335', nombre: 'CALVET XAVER, MARTÍ' },
                { letra: 'C', licencia: '11191', nombre: 'HERNANDEZ SANS, JORDI' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'ADALID TOMEY, CARLOS (Y)', jugador_rival: 'MONTANER GASULLA, JOSEP (A)', parciales: ['4-11', '11-8', '8-11', '11-13'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'CAMPOS GUINOVART, RAMON (X)', jugador_rival: 'CALVET XAVER, MARTÍ (B)', parciales: ['11-6', '9-11', '11-13', '12-10', '11-9'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'FARELL CORET, JORDI (Z)', jugador_rival: 'HERNANDEZ SANS, JORDI (C)', parciales: ['11-7', '11-4', '11-7'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 1' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'CAMPOS GUINOVART, RAMON (X)', jugador_rival: 'MONTANER GASULLA, JOSEP (A)', parciales: ['8-11', '6-11', '5-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '2 - 2' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'ADALID TOMEY, CARLOS (Y)', jugador_rival: 'HERNANDEZ SANS, JORDI (C)', parciales: ['11-9', '10-12', '4-11', '5-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '2 - 3' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'FARELL CORET, JORDI (Z)', jugador_rival: 'CALVET XAVER, MARTÍ (B)', parciales: ['9-11', '11-3', '11-9', '11-6'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '3 - 3' },
                { orden: 7, tipo: 'Dobles', jugador_falcons: 'CAMPOS GUINOVART, RAMON / FARELL CORET, JORDI (D)', jugador_rival: 'MONTANER GASULLA, JOSEP / HERNANDEZ SANS, JORDI (D)', parciales: ['11-7', '8-11', '9-11', '5-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '3 - 4' }
            ],
            totales: { juegos: '12 / 15', puntos: '245 / 255' }
        } },
    { id: 302, jornada: 'Jornada 2', date: '2026-10-03', time: '17:00', opponent: 'CTT OLESA', team: 'Preferente', location: 'Visitante', venue: 'C/FERROCARRILS CATALANS S/N (CANTONADA C/COLOM), 08640 OLESA DE MONTSERRAT', played: true, status: 'Finalizado', result: '4-2', acta: {
            categoria: 'Preferente - Grupo 3',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL A.E.',
            jornada: 2,
            fecha: '2026-10-03',
            hora: '17:00',
            pabellon: 'C/ FERROCARRILS CATALANS S/N (CANTONADA C/ COLOM), 08640 OLESA DE MONTSERRAT',
            condicion: 'Visitante',
            local: 'CTT OLESA',
            visitante: 'FALCONS SABADELL A.E.',
            marcador_global: '2 - 4',
            arbitro: '',
            alineacion_falcons: [
                { letra: 'Y', licencia: '7026', nombre: 'CAMPOS GUINOVART, RAMON' },
                { letra: 'X', licencia: '7647', nombre: 'BALMES DOMINGO, ORIOL' },
                { letra: 'Z', licencia: '7713', nombre: 'FARELL CORET, JORDI' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '308', nombre: 'GARCIA MINGUEZ, BENITO' },
                { letra: 'B', licencia: '15615', nombre: 'BRANDARIZ CHICA, VICTOR' },
                { letra: 'C', licencia: '2409', nombre: 'BUXEDA CALZADO, JOAN' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'CAMPOS GUINOVART, RAMON (Y)', jugador_rival: 'GARCIA MINGUEZ, BENITO (A)', parciales: ['11-9', '11-6', '11-8'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'BALMES DOMINGO, ORIOL (X)', jugador_rival: 'BRANDARIZ CHICA, VICTOR (B)', parciales: ['5-11', '7-11', '10-12'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'FARELL CORET, JORDI (Z)', jugador_rival: 'BUXEDA CALZADO, JOAN (C)', parciales: ['11-7', '8-11', '5-11', '11-4', '11-3'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '1 - 2' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'BALMES DOMINGO, ORIOL (X)', jugador_rival: 'GARCIA MINGUEZ, BENITO (A)', parciales: ['3-11', '4-11', '3-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '2 - 2' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'CAMPOS GUINOVART, RAMON (Y)', jugador_rival: 'BUXEDA CALZADO, JOAN (C)', parciales: ['11-1', '13-11', '11-6'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 3' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'FARELL CORET, JORDI (Z)', jugador_rival: 'BRANDARIZ CHICA, VICTOR (B)', parciales: ['11-8', '11-6', '11-9'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 4' }
            ],
            totales: { juegos: '12 / 8', puntos: '179 / 167' }
        } },
    { id: 303, jornada: 'Jornada 3', date: '2026-10-18', time: '10:30', opponent: 'CTT SALLENT', team: 'Preferente', location: 'Local', venue: '*JUGA A: LA MASIA SANT OLEGUER º/OSAKA, 10 08203 SABADELL, 08203 SABADELL', played: true, status: 'Finalizado', result: '3-4', acta: {
            categoria: 'Preferente - Grupo 3',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL A.E.',
            jornada: 3,
            fecha: '2026-10-18',
            hora: '10:30',
            pabellon: 'LA MASIA SANT OLEGUER - C/ OSAKA, 10, 08203 SABADELL',
            condicion: 'Local',
            local: 'FALCONS SABADELL A.E.',
            visitante: 'CTT SALLENT',
            marcador_global: '3 - 4',
            arbitro: '',
            alineacion_falcons: [
                { letra: 'Y', licencia: '7971', nombre: 'BOSCH GIBERT, MIQUEL' },
                { letra: 'X', licencia: '7647', nombre: 'BALMES DOMINGO, ORIOL' },
                { letra: 'Z', licencia: '7713', nombre: 'FARELL CORET, JORDI' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '13893', nombre: 'ROVIRA GIRABAL, ALBERT' },
                { letra: 'B', licencia: '527', nombre: 'VILA BIOSCA, JOAN' },
                { letra: 'C', licencia: '671', nombre: 'BARLAM ASPACHS, VALENTI' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'BOSCH GIBERT, MIQUEL (Y)', jugador_rival: 'ROVIRA GIRABAL, ALBERT (A)', parciales: ['10-12', '2-11', '10-12'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'BALMES DOMINGO, ORIOL (X)', jugador_rival: 'VILA BIOSCA, JOAN (B)', parciales: ['11-8', '11-6', '8-11', '1-11', '11-9'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'FARELL CORET, JORDI (Z)', jugador_rival: 'BARLAM ASPACHS, VALENTI (C)', parciales: ['14-12', '11-4', '12-10'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 1' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'BALMES DOMINGO, ORIOL (X)', jugador_rival: 'ROVIRA GIRABAL, ALBERT (A)', parciales: ['2-11', '7-11', '3-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '2 - 2' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'BOSCH GIBERT, MIQUEL (Y)', jugador_rival: 'BARLAM ASPACHS, VALENTI (C)', parciales: ['9-11', '10-12', '11-8', '6-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '2 - 3' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'FARELL CORET, JORDI (Z)', jugador_rival: 'VILA BIOSCA, JOAN (B)', parciales: ['6-11', '11-7', '11-9', '11-7'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '3 - 3' },
                { orden: 7, tipo: 'Dobles', jugador_falcons: 'BOSCH GIBERT, MIQUEL / FARELL CORET, JORDI (D)', jugador_rival: 'VILA BIOSCA, JOAN / ROVIRA GIRABAL, ALBERT (D)', parciales: ['5-11', '8-11', '2-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '3 - 4' }
            ],
            totales: { juegos: '10 / 15', puntos: '203 / 248' }
        } },
    { id: 304, jornada: 'Jornada 4', date: '2026-10-25', time: '10:00', opponent: 'TT PRAT', team: 'Preferente', location: 'Visitante', venue: 'POLIESPORTIU ESTRUCH C/PARE ANDREU DE PALMA S/N, 08820 PRAT DE LLOBREGAT', played: true, status: 'Finalizado', result: '2-4', acta: {
            categoria: 'Preferente - Grupo 3',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL A.E.',
            jornada: 4,
            fecha: '2026-10-25',
            hora: '10:00',
            pabellon: 'POLIESPORTIU ESTRUCH - C/ PARE ANDREU DE PALMA S/N, 08820 PRAT DE LLOBREGAT',
            condicion: 'Visitante',
            local: 'TT PRAT',
            visitante: 'FALCONS SABADELL A.E.',
            marcador_global: '4 - 2',
            arbitro: '',
            alineacion_falcons: [
                { letra: 'A', licencia: '7647', nombre: 'BALMES DOMINGO, ORIOL' },
                { letra: 'B', licencia: '7971', nombre: 'BOSCH GIBERT, MIQUEL' },
                { letra: 'C', licencia: '7713', nombre: 'FARELL CORET, JORDI' }
            ],
            alineacion_rival: [
                { letra: 'Y', licencia: '842', nombre: 'RUIZ VAREA, AMADOR' },
                { letra: 'X', licencia: '1209', nombre: 'MONTERO ROCAMORA, DAVID' },
                { letra: 'Z', licencia: '744', nombre: 'ARDILA MARQUEZ, JUAN CARLOS' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'BALMES DOMINGO, ORIOL (A)', jugador_rival: 'RUIZ VAREA, AMADOR (Y)', parciales: ['9-11', '3-11', '8-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '1 - 0' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'BOSCH GIBERT, MIQUEL (B)', jugador_rival: 'MONTERO ROCAMORA, DAVID (X)', parciales: ['9-11', '12-10', '10-12', '10-12'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '2 - 0' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'FARELL CORET, JORDI (C)', jugador_rival: 'ARDILA MARQUEZ, JUAN CARLOS (Z)', parciales: ['11-7', '11-2', '11-4'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 1' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'BALMES DOMINGO, ORIOL (A)', jugador_rival: 'MONTERO ROCAMORA, DAVID (X)', parciales: ['11-4', '4-11', '10-12', '11-8', '14-12'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '2 - 2' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'FARELL CORET, JORDI (C)', jugador_rival: 'RUIZ VAREA, AMADOR (Y)', parciales: ['2-11', '4-11', '11-4', '7-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '3 - 2' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'BOSCH GIBERT, MIQUEL (B)', jugador_rival: 'ARDILA MARQUEZ, JUAN CARLOS (Z)', parciales: ['6-11', '1-11', '8-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '4 - 2' }
            ],
            totales: { juegos: '8 / 14', puntos: '183 / 208' }
        } },
    { id: 305, jornada: 'Jornada 5', date: '2026-11-01', time: '10:30', opponent: 'CTT BARCELONA \'B\'', team: 'Preferente', location: 'Local', venue: '*JUGA A: LA MASIA SANT OLEGUER º/OSAKA, 10 08203 SABADELL, 08203 SABADELL', played: true, status: 'Finalizado', result: '1-5', acta: {
            categoria: 'Preferente - Grupo 3',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL A.E.',
            jornada: 5,
            fecha: '2026-11-01',
            hora: '10:30',
            pabellon: 'LA MASIA SANT OLEGUER - C/ OSAKA, 10, 08203 SABADELL',
            condicion: 'Local',
            local: 'FALCONS SABADELL A.E.',
            visitante: "CTT BARCELONA 'B'",
            marcador_global: '1 - 5',
            arbitro: '',
            alineacion_falcons: [
                { letra: 'A', licencia: '7647', nombre: 'BALMES DOMINGO, ORIOL' },
                { letra: 'B', licencia: '7713', nombre: 'FARELL CORET, JORDI' },
                { letra: 'C', licencia: '6394', nombre: 'ADALID TOMEY, CARLOS' }
            ],
            alineacion_rival: [
                { letra: 'Y', licencia: '6779', nombre: 'LIN CHEN, HONGXIANG' },
                { letra: 'X', licencia: '17576', nombre: 'MASSANAS JARQUE, TOMAS' },
                { letra: 'Z', licencia: '2925', nombre: 'SOLANO BRUSCA, ANTONIO' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'BALMES DOMINGO, ORIOL (A)', jugador_rival: 'LIN CHEN, HONGXIANG (Y)', parciales: ['11-9', '9-11', '8-11', '8-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'FARELL CORET, JORDI (B)', jugador_rival: 'MASSANAS JARQUE, TOMAS (X)', parciales: ['7-11', '4-11', '1-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '0 - 2' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'ADALID TOMEY, CARLOS (C)', jugador_rival: 'SOLANO BRUSCA, ANTONIO (Z)', parciales: ['11-5', '9-11', '11-9', '12-10'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '1 - 2' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'BALMES DOMINGO, ORIOL (A)', jugador_rival: 'MASSANAS JARQUE, TOMAS (X)', parciales: ['7-11', '11-8', '1-11', '5-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '1 - 3' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'ADALID TOMEY, CARLOS (C)', jugador_rival: 'LIN CHEN, HONGXIANG (Y)', parciales: ['11-9', '6-11', '9-11', '5-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '1 - 4' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'FARELL CORET, JORDI (B)', jugador_rival: 'SOLANO BRUSCA, ANTONIO (Z)', parciales: ['11-7', '9-11', '10-12', '11-8', '6-11'], sets_falcons: 2, sets_rival: 3, marcador_acumulado: '1 - 5' }
            ],
            totales: { juegos: '8 / 16', puntos: '193 / 242' }
        } },
    { id: 306, jornada: 'Jornada 6', date: '2026-11-08', time: '10:30', opponent: 'CTT DELS HORTS 2000', team: 'Preferente', location: 'Local', venue: '*JUGA A: LA MASIA SANT OLEGUER º/OSAKA, 10 08203 SABADELL, 08203 SABADELL', played: true, status: 'Finalizado', result: '2-4', acta: {
            categoria: 'Preferente - Grupo 3',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL A.E.',
            jornada: 6,
            fecha: '2026-11-08',
            hora: '10:30',
            pabellon: 'LA MASIA SANT OLEGUER - C/ OSAKA, 10, 08203 SABADELL',
            condicion: 'Local',
            local: 'FALCONS SABADELL A.E.',
            visitante: 'CTT DELS HORTS 2000',
            marcador_global: '2 - 4',
            arbitro: '',
            alineacion_falcons: [
                { letra: 'A', licencia: '7971', nombre: 'BOSCH GIBERT, MIQUEL' },
                { letra: 'B', licencia: '7713', nombre: 'FARELL CORET, JORDI' },
                { letra: 'C', licencia: '6394', nombre: 'ADALID TOMEY, CARLOS' }
            ],
            alineacion_rival: [
                { letra: 'Y', licencia: '13144', nombre: 'NANA BOSOMPEM, ISAAC' },
                { letra: 'X', licencia: '4016', nombre: 'OLAYA BIGARA, JOAQUIN' },
                { letra: 'Z', licencia: '11795', nombre: 'BLANCA ALCANTARA, JUAN' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'BOSCH GIBERT, MIQUEL (A)', jugador_rival: 'NANA BOSOMPEM, ISAAC (Y)', parciales: ['9-11', '5-11', '6-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'FARELL CORET, JORDI (B)', jugador_rival: 'OLAYA BIGARA, JOAQUIN (X)', parciales: ['11-8', '11-9', '6-11', '11-8'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'ADALID TOMEY, CARLOS (C)', jugador_rival: 'BLANCA ALCANTARA, JUAN (Z)', parciales: ['3-11', '11-9', '11-4', '11-4'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '2 - 1' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'BOSCH GIBERT, MIQUEL (A)', jugador_rival: 'OLAYA BIGARA, JOAQUIN (X)', parciales: ['8-11', '11-13', '9-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '2 - 2' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'ADALID TOMEY, CARLOS (C)', jugador_rival: 'NANA BOSOMPEM, ISAAC (Y)', parciales: ['2-11', '3-11', '9-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '2 - 3' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'FARELL CORET, JORDI (B)', jugador_rival: 'BLANCA ALCANTARA, JUAN (Z)', parciales: ['11-6', '12-14', '5-11', '11-7', '8-11'], sets_falcons: 2, sets_rival: 3, marcador_acumulado: '2 - 4' }
            ],
            totales: { juegos: '8 / 14', puntos: '184 / 214' }
        } },
    { id: 307, jornada: 'Jornada 7', date: '2026-11-15', time: '10:00', opponent: 'ATT PREMIÀ DE MAR', team: 'Preferente', location: 'Visitante', venue: 'C/D\'ANTONI GAUDÍ, 30, 08330 PREMIA DE MAR', played: true, status: 'Finalizado', result: '4-2', acta: {
            categoria: 'Preferente - Grupo 3',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL A.E.',
            jornada: 7,
            fecha: '2026-11-15',
            hora: '10:00',
            pabellon: "C/ D'ANTONI GAUDÍ, 30, 08330 PREMIÀ DE MAR",
            condicion: 'Visitante',
            local: 'ATT PREMIÀ DE MAR',
            visitante: 'FALCONS SABADELL A.E.',
            marcador_global: '2 - 4',
            arbitro: '',
            alineacion_falcons: [
                { letra: 'Y', licencia: '19311', nombre: 'RAMIREZ OLIVEROS, OSCAR' },
                { letra: 'X', licencia: '7713', nombre: 'FARELL CORET, JORDI' },
                { letra: 'Z', licencia: '7647', nombre: 'BALMES DOMINGO, ORIOL' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '571', nombre: 'JODAR ZAFRA, MARIANO' },
                { letra: 'B', licencia: '394', nombre: 'SERRA PALLÉS, JOSEP' },
                { letra: 'C', licencia: '2159', nombre: 'GARCIA JANE, DANIEL' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'RAMIREZ OLIVEROS, OSCAR (Y)', jugador_rival: 'JODAR ZAFRA, MARIANO (A)', parciales: ['11-3', '11-8', '11-7'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'FARELL CORET, JORDI (X)', jugador_rival: 'SERRA PALLÉS, JOSEP (B)', parciales: ['11-4', '11-8', '11-3'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '0 - 2' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'BALMES DOMINGO, ORIOL (Z)', jugador_rival: 'GARCIA JANE, DANIEL (C)', parciales: ['10-12', '11-8', '7-11', '8-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '1 - 2' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'FARELL CORET, JORDI (X)', jugador_rival: 'JODAR ZAFRA, MARIANO (A)', parciales: ['11-6', '11-9', '11-6'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 3' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'RAMIREZ OLIVEROS, OSCAR (Y)', jugador_rival: 'GARCIA JANE, DANIEL (C)', parciales: ['12-10', '8-11', '11-6', '8-11', '11-8'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '1 - 4' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'BALMES DOMINGO, ORIOL (Z)', jugador_rival: 'SERRA PALLÉS, JOSEP (B)', parciales: ['11-13', '12-10', '9-11', '10-12'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '2 - 4' }
            ],
            totales: { juegos: '14 / 8', puntos: '227 / 188' }
        } },
    { id: 308, jornada: 'Jornada 8', date: '2026-11-22', time: '10:30', opponent: 'TT L\'HOSPITALET', team: 'Preferente', location: 'Local', venue: '*JUGA A: LA MASIA SANT OLEGUER º/OSAKA, 10 08203 SABADELL, 08203 SABADELL', played: true, status: 'Finalizado', result: '2-4', acta: {
            categoria: 'Preferente - Grupo 3',
            temporada: '2026-2027',
            equipo: 'FALCONS SABADELL A.E.',
            jornada: 8,
            fecha: '2026-11-22',
            hora: '10:30',
            pabellon: 'LA MASIA SANT OLEGUER - C/ OSAKA, 10, 08203 SABADELL',
            condicion: 'Local',
            local: 'FALCONS SABADELL A.E.',
            visitante: "TT L'HOSPITALET",
            marcador_global: '2 - 4',
            arbitro: '',
            alineacion_falcons: [
                { letra: 'Y', licencia: '7647', nombre: 'BALMES DOMINGO, ORIOL' },
                { letra: 'X', licencia: '7971', nombre: 'BOSCH GIBERT, MIQUEL' },
                { letra: 'Z', licencia: '6394', nombre: 'ADALID TOMEY, CARLOS' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '11592', nombre: 'SANCHÍS CAMA, MARC' },
                { letra: 'B', licencia: '14501', nombre: 'LORENZO TSAI, CHRISTIAN' },
                { letra: 'C', licencia: '18138', nombre: 'ALBERT CORIA, MARCEL' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'BALMES DOMINGO, ORIOL (Y)', jugador_rival: 'SANCHÍS CAMA, MARC (A)', parciales: ['8-11', '7-11', '10-12'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'BOSCH GIBERT, MIQUEL (X)', jugador_rival: 'LORENZO TSAI, CHRISTIAN (B)', parciales: ['7-11', '4-11', '3-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '0 - 2' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'ADALID TOMEY, CARLOS (Z)', jugador_rival: 'ALBERT CORIA, MARCEL (C)', parciales: ['7-11', '11-4', '8-11', '9-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '0 - 3' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'BOSCH GIBERT, MIQUEL (X)', jugador_rival: 'SANCHÍS CAMA, MARC (A)', parciales: ['11-7', '9-11', '12-10', '11-7'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '1 - 3' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'BALMES DOMINGO, ORIOL (Y)', jugador_rival: 'ALBERT CORIA, MARCEL (C)', parciales: ['11-6', '3-11', '11-5', '5-11', '11-9'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '2 - 3' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'ADALID TOMEY, CARLOS (Z)', jugador_rival: 'LORENZO TSAI, CHRISTIAN (B)', parciales: ['11-8', '7-11', '4-11', '3-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '2 - 4' }
            ],
            totales: { juegos: '8 / 15', puntos: '183 / 222' }
        } },
    { id: 309, jornada: 'Jornada 9', date: '2026-11-29', time: '10:00', opponent: 'JUMA RIPOLLET \'B\'', team: 'Preferente', location: 'Visitante', venue: 'C/ MAGALLANES, 22-24 (POLIESPORTIU MUNICIPAL), 08291 RIPOLLET', played: true, status: 'Finalizado', result: '1-5', acta: {"categoria": "Preferente - Grupo 3", "temporada": "2026-2027", "equipo": "FALCONS SABADELL A.E.", "jornada": 9, "fecha": "2026-11-29", "hora": "10:00", "pabellon": "C/ MAGALLANES, 22-24 (POLIESPORTIU MUNICIPAL), 08291 RIPOLLET", "condicion": "Visitante", "local": "JUMA RIPOLLET 'B'", "visitante": "FALCONS SABADELL A.E.", "marcador_global": "5 - 1", "arbitro": "", "alineacion_falcons": [{"letra": "A", "licencia": "7647", "nombre": "BALMES DOMINGO, ORIOL"}, {"letra": "B", "licencia": "7713", "nombre": "FARELL CORET, JORDI"}, {"letra": "C", "licencia": "7971", "nombre": "BOSCH GIBERT, MIQUEL"}], "alineacion_rival": [{"letra": "Y", "licencia": "15441", "nombre": "PIMENTEL MAGUIÑA, LUIS GUILLERMO"}, {"letra": "X", "licencia": "15429", "nombre": "MUJICA RUIZ, SERGIO"}, {"letra": "Z", "licencia": "16513", "nombre": "JANÉ RENOM, OT"}], "encuentros": [{"orden": 1, "tipo": "Individual", "jugador_falcons": "BALMES DOMINGO, ORIOL (A)", "jugador_rival": "PIMENTEL MAGUIÑA, LUIS GUILLERMO (Y)", "parciales": ["7-11", "10-12", "11-13"], "sets_falcons": 0, "sets_rival": 3, "marcador_acumulado": "1 - 0"}, {"orden": 2, "tipo": "Individual", "jugador_falcons": "FARELL CORET, JORDI (B)", "jugador_rival": "MUJICA RUIZ, SERGIO (X)", "parciales": ["5-11", "14-12", "4-11", "11-8", "11-1"], "sets_falcons": 3, "sets_rival": 2, "marcador_acumulado": "1 - 1"}, {"orden": 3, "tipo": "Individual", "jugador_falcons": "BOSCH GIBERT, MIQUEL (C)", "jugador_rival": "JANÉ RENOM, OT (Z)", "parciales": ["9-11", "7-11", "11-6", "5-11"], "sets_falcons": 1, "sets_rival": 3, "marcador_acumulado": "2 - 1"}, {"orden": 4, "tipo": "Individual", "jugador_falcons": "BALMES DOMINGO, ORIOL (A)", "jugador_rival": "MUJICA RUIZ, SERGIO (X)", "parciales": ["0-11", "0-11", "0-11"], "sets_falcons": 0, "sets_rival": 3, "marcador_acumulado": "3 - 1"}, {"orden": 5, "tipo": "Individual", "jugador_falcons": "BOSCH GIBERT, MIQUEL (C)", "jugador_rival": "PIMENTEL MAGUIÑA, LUIS GUILLERMO (Y)", "parciales": ["0-11", "0-11", "0-11"], "sets_falcons": 0, "sets_rival": 3, "marcador_acumulado": "4 - 1"}, {"orden": 6, "tipo": "Individual", "jugador_falcons": "FARELL CORET, JORDI (B)", "jugador_rival": "JANÉ RENOM, OT (Z)", "parciales": ["0-11", "0-11", "0-11"], "sets_falcons": 0, "sets_rival": 3, "marcador_acumulado": "5 - 1"}], "totales": {"juegos": "4 / 17", "puntos": "105 / 217"}} },
    { id: 310, jornada: 'Jornada 10', date: '2026-12-13', time: '10:00', opponent: 'CTT CASTELLGALÍ', team: 'Preferente', location: 'Visitante', venue: 'C/ AFORES, 11 "BARRI LA FÀBRICA"(AL COSTAT FÀBRICA RÈTRO), 08297 CASTELLGALÍ', played: false, status: 'Pendiente por jugar', result: null },
    { id: 311, jornada: 'Jornada 11', date: '2027-01-10', time: '10:30', opponent: 'CTT OLESA', team: 'Preferente', location: 'Local', venue: '*JUGA A: LA MASIA SANT OLEGUER º/OSAKA, 10 08203 SABADELL, 08203 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 312, jornada: 'Jornada 12', date: '2027-01-16', time: '17:00', opponent: 'CTT SALLENT', team: 'Preferente', location: 'Visitante', venue: 'PAVELLO MUNICIPAL DE SALLENT, C.VERGE DEL PILAR S/N, 08650 SALLENT', played: false, status: 'Pendiente por jugar', result: null },
    { id: 313, jornada: 'Jornada 13', date: '2027-01-24', time: '10:30', opponent: 'TT PRAT', team: 'Preferente', location: 'Local', venue: '*JUGA A: LA MASIA SANT OLEGUER º/OSAKA, 10 08203 SABADELL, 08203 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 314, jornada: 'Jornada 14', date: '2027-01-31', time: '10:00', opponent: 'CTT BARCELONA \'B\'', team: 'Preferente', location: 'Visitante', venue: 'AV. JOSEP V. FOIX, 85, 08034 BARCELONA', played: false, status: 'Pendiente por jugar', result: null },
    { id: 315, jornada: 'Jornada 15', date: '2027-02-21', time: '10:00', opponent: 'CTT DELS HORTS 2000', team: 'Preferente', location: 'Visitante', venue: 'C/RAFAEL DE CASANOVA & PTGE PAU VILA (PONT VIA A LA DRETA), 08620 ST VICENÇ DELS HORTS', played: false, status: 'Pendiente por jugar', result: null },
    { id: 316, jornada: 'Jornada 16', date: '2027-03-07', time: '10:30', opponent: 'ATT PREMIÀ DE MAR', team: 'Preferente', location: 'Local', venue: '*JUGA A: LA MASIA SANT OLEGUER º/OSAKA, 10 08203 SABADELL, 08203 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 317, jornada: 'Jornada 17', date: '2027-03-13', time: '17:00', opponent: 'TT L\'HOSPITALET', team: 'Preferente', location: 'Visitante', venue: '* JUGA A:INSTITUT BISBE BERENGUER - CARRER DE L\'APRESTADORA, 49, 08902 L\'HOSPITALET DE LLOBREGAT, BARCELONA, 08902 HOSPITALET', played: false, status: 'Pendiente por jugar', result: null },
    { id: 318, jornada: 'Jornada 18', date: '2027-04-04', time: '10:30', opponent: 'JUMA RIPOLLET \'B\'', team: 'Preferente', location: 'Local', venue: '*JUGA A: LA MASIA SANT OLEGUER º/OSAKA, 10 08203 SABADELL, 08203 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    // ── 2ª A "A" (Grupo 2) ──
    { id: 401, jornada: 'Jornada 1', date: '2026-09-26', time: '19:00', opponent: 'ASS.E. DE PING PONG VIA TRAJANA', team: '2ª A "A"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '2-4', acta: {
            categoria: '2ª A "A" - Grupo 2',
            temporada: '2026-2027',
            equipo: "FALCONS SABADELL A.E. 'A'",
            jornada: 1,
            fecha: '2026-09-26',
            hora: '19:00',
            pabellon: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL',
            condicion: 'Local',
            local: "FALCONS SABADELL A.E. 'A'",
            visitante: 'ASS.E. DE PING PONG VIA TRAJANA',
            marcador_global: '2 - 4',
            arbitro: '',
            alineacion_falcons: [
                { letra: 'Y', licencia: '18268', nombre: 'CAMBRA PARRA, RAUL ALEJANDRO' },
                { letra: 'X', licencia: '16664', nombre: 'SOLER RACAMONDE, MARCEL' },
                { letra: 'Z', licencia: '11373', nombre: 'BUISAN ANDREU, MARTI' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '16452', nombre: 'PÉREZ BLÁNQUEZ, MANUEL' },
                { letra: 'B', licencia: '16446', nombre: 'GONZÁLEZ PELAYO, FRANCISCO' },
                { letra: 'C', licencia: '17625', nombre: 'GONZALEZ BOLAÑO, JOSÉ RAMON' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'CAMBRA PARRA, RAUL ALEJANDRO (Y)', jugador_rival: 'PÉREZ BLÁNQUEZ, MANUEL (A)', parciales: ['13-15', '9-11', '6-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'SOLER RACAMONDE, MARCEL (X)', jugador_rival: 'GONZÁLEZ PELAYO, FRANCISCO (B)', parciales: ['1-11', '11-5', '11-8', '9-11', '5-11'], sets_falcons: 2, sets_rival: 3, marcador_acumulado: '0 - 2' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'BUISAN ANDREU, MARTI (Z)', jugador_rival: 'GONZALEZ BOLAÑO, JOSÉ RAMON (C)', parciales: ['11-5', '11-6', '11-3'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 2' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'SOLER RACAMONDE, MARCEL (X)', jugador_rival: 'PÉREZ BLÁNQUEZ, MANUEL (A)', parciales: ['7-11', '5-11', '6-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '1 - 3' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'CAMBRA PARRA, RAUL ALEJANDRO (Y)', jugador_rival: 'GONZALEZ BOLAÑO, JOSÉ RAMON (C)', parciales: ['5-11', '11-8', '10-12', '11-6', '6-11'], sets_falcons: 2, sets_rival: 3, marcador_acumulado: '1 - 4' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'BUISAN ANDREU, MARTI (Z)', jugador_rival: 'GONZÁLEZ PELAYO, FRANCISCO (B)', parciales: ['11-6', '11-5', '11-8'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 4' }
            ],
            totales: { juegos: '10 / 12', puntos: '192 / 197' }
        } },
    { id: 402, jornada: 'Jornada 2', date: '2026-10-11', time: '11:00', opponent: 'TT PRAT', team: '2ª A "A"', location: 'Visitante', venue: 'POLIESPORTIU ESTRUCH C/PARE ANDREU DE PALMA S/N, 08820 PRAT DE LLOBREGAT', played: true, status: 'Finalizado', result: '4-2', acta: {
            categoria: '2ª A "A" - Grupo 2',
            temporada: '2026-2027',
            equipo: "FALCONS SABADELL A.E. 'A'",
            jornada: 2,
            fecha: '2026-10-11',
            hora: '11:00',
            pabellon: 'POLIESPORTIU ESTRUCH - C/ PARE ANDREU DE PALMA S/N, 08820 PRAT DE LLOBREGAT',
            condicion: 'Visitante',
            local: 'TT PRAT',
            visitante: "FALCONS SABADELL A.E. 'A'",
            marcador_global: '2 - 4',
            arbitro: '',
            alineacion_falcons: [
                { letra: 'Y', licencia: '12685', nombre: 'CASANOVAS ORIOL, AINA' },
                { letra: 'X', licencia: '7304', nombre: 'MACIÀ DOMINGO, NÚRIA' },
                { letra: 'Z', licencia: '14307', nombre: 'TRALLERO GARCIA, ONA' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '18011', nombre: 'AGANESOV, ARTEM' },
                { letra: 'B', licencia: '6118', nombre: 'CAÑETE LASALA, ANTONIO JOSE' },
                { letra: 'C', licencia: '17836', nombre: 'FAZAKAS, ION LIVIU' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'CASANOVAS ORIOL, AINA (Y)', jugador_rival: 'AGANESOV, ARTEM (A)', parciales: ['11-9', '11-9', '13-11'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'MACIÀ DOMINGO, NÚRIA (X)', jugador_rival: 'CAÑETE LASALA, ANTONIO JOSE (B)', parciales: ['11-9', '11-5', '11-8'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '0 - 2' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'TRALLERO GARCIA, ONA (Z)', jugador_rival: 'FAZAKAS, ION LIVIU (C)', parciales: ['14-12', '8-11', '9-11', '6-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '1 - 2' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'MACIÀ DOMINGO, NÚRIA (X)', jugador_rival: 'AGANESOV, ARTEM (A)', parciales: ['11-9', '11-9', '11-5'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 3' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'CASANOVAS ORIOL, AINA (Y)', jugador_rival: 'FAZAKAS, ION LIVIU (C)', parciales: ['11-7', '11-5', '15-13'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 4' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'TRALLERO GARCIA, ONA (Z)', jugador_rival: 'CAÑETE LASALA, ANTONIO JOSE (B)', parciales: ['9-11', '5-11', '11-9', '11-8', '12-14'], sets_falcons: 2, sets_rival: 3, marcador_acumulado: '2 - 4' }
            ],
            totales: { juegos: '15 / 6', puntos: '223 / 197' }
        } },
    { id: 403, jornada: 'Jornada 3', date: '2026-10-17', time: '17:00', opponent: 'CTT MOIANES', team: '2ª A "A"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '3-4', acta: {
            categoria: '2ª A "A" - Grupo 2',
            temporada: '2026-2027',
            equipo: "FALCONS SABADELL A.E. 'A'",
            jornada: 3,
            fecha: '2026-10-17',
            hora: '17:00',
            pabellon: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL',
            condicion: 'Local',
            local: "FALCONS SABADELL A.E. 'A'",
            visitante: 'CTT MOIANES',
            marcador_global: '3 - 4',
            arbitro: '',
            alineacion_falcons: [
                { letra: 'A', licencia: '11373', nombre: 'BUISAN ANDREU, MARTI' },
                { letra: 'B', licencia: '19311', nombre: 'RAMIREZ OLIVEROS, OSCAR' },
                { letra: 'C', licencia: '18268', nombre: 'CAMBRA PARRA, RAUL ALEJANDRO' }
            ],
            alineacion_rival: [
                { letra: 'Y', licencia: '14158', nombre: 'MARTIN MONROS, IZAN' },
                { letra: 'X', licencia: '13918', nombre: 'ALDEA BATISTA, POL' },
                { letra: 'Z', licencia: '13323', nombre: 'ADEOSUN, DAVID OLAKUNLE' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'BUISAN ANDREU, MARTI (A)', jugador_rival: 'MARTIN MONROS, IZAN (Y)', parciales: ['11-7', '11-8', '7-11', '11-5'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '1 - 0' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'RAMIREZ OLIVEROS, OSCAR (B)', jugador_rival: 'ALDEA BATISTA, POL (X)', parciales: ['11-9', '11-6', '12-10'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 0' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'CAMBRA PARRA, RAUL ALEJANDRO (C)', jugador_rival: 'ADEOSUN, DAVID OLAKUNLE (Z)', parciales: ['2-11', '3-11', '4-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '2 - 1' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'BUISAN ANDREU, MARTI (A)', jugador_rival: 'ALDEA BATISTA, POL (X)', parciales: ['9-11', '11-6', '11-6', '9-11', '11-13'], sets_falcons: 2, sets_rival: 3, marcador_acumulado: '2 - 2' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'CAMBRA PARRA, RAUL ALEJANDRO (C)', jugador_rival: 'MARTIN MONROS, IZAN (Y)', parciales: ['12-10', '11-7', '11-4'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '3 - 2' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'RAMIREZ OLIVEROS, OSCAR (B)', jugador_rival: 'ADEOSUN, DAVID OLAKUNLE (Z)', parciales: ['5-11', '5-11', '6-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '3 - 3' },
                { orden: 7, tipo: 'Dobles', jugador_falcons: 'BUISAN ANDREU, MARTI / RAMIREZ OLIVEROS, OSCAR (D)', jugador_rival: 'ALDEA BATISTA, POL / ADEOSUN, DAVID OLAKUNLE (D)', parciales: ['13-15', '11-4', '6-11', '6-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '3 - 4' }
            ],
            totales: { juegos: '12 / 13', puntos: '220 / 231' }
        } },
    { id: 404, jornada: 'Jornada 4', date: '2026-10-24', time: '17:00', opponent: 'CTT BAUHAUS Castelldefels \'A\'', team: '2ª A "A"', location: 'Visitante', venue: 'PASSEIG DEL PITORT 198-200 (CANTONADA AV.DEL CANAL), 08860 CASTELLDEFELS', played: true, status: 'Finalizado', result: '4-2', acta: {
            categoria: '2ª A "A" - Grupo 2',
            temporada: '2026-2027',
            equipo: "FALCONS SABADELL A.E. 'A'",
            jornada: 4,
            fecha: '2026-10-24',
            hora: '17:00',
            pabellon: 'PASSEIG DEL PITORT 198-200 (CANTONADA AV. DEL CANAL), 08860 CASTELLDEFELS',
            condicion: 'Visitante',
            local: "CTT BAUHAUS CASTELLDEFELS 'A'",
            visitante: "FALCONS SABADELL A.E. 'A'",
            marcador_global: '2 - 4',
            arbitro: '',
            alineacion_falcons: [
                { letra: 'Y', licencia: '19311', nombre: 'RAMIREZ OLIVEROS, OSCAR' },
                { letra: 'X', licencia: '16664', nombre: 'SOLER RACAMONDE, MARCEL' },
                { letra: 'Z', licencia: '14174', nombre: 'RAMÍREZ BERMÚDEZ, RAFAEL' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '3970', nombre: 'GUTIERREZ ROMERO, SERGIO' },
                { letra: 'B', licencia: '8558', nombre: 'MORILLA UCLES, DANIEL' },
                { letra: 'C', licencia: '5639', nombre: 'SANCHEZ MUÑOZ, OSCAR' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'RAMIREZ OLIVEROS, OSCAR (Y)', jugador_rival: 'GUTIERREZ ROMERO, SERGIO (A)', parciales: ['11-8', '11-8', '11-6'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'SOLER RACAMONDE, MARCEL (X)', jugador_rival: 'MORILLA UCLES, DANIEL (B)', parciales: ['11-6', '10-12', '5-11', '9-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'RAMÍREZ BERMÚDEZ, RAFAEL (Z)', jugador_rival: 'SANCHEZ MUÑOZ, OSCAR (C)', parciales: ['9-11', '6-11', '11-8', '8-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '2 - 1' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'SOLER RACAMONDE, MARCEL (X)', jugador_rival: 'GUTIERREZ ROMERO, SERGIO (A)', parciales: ['11-4', '3-11', '11-7', '7-11', '11-8'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '2 - 2' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'RAMIREZ OLIVEROS, OSCAR (Y)', jugador_rival: 'SANCHEZ MUÑOZ, OSCAR (C)', parciales: ['11-7', '11-5', '12-10'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 3' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'RAMÍREZ BERMÚDEZ, RAFAEL (Z)', jugador_rival: 'MORILLA UCLES, DANIEL (B)', parciales: ['11-7', '11-7', '9-11', '11-3'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '2 - 4' }
            ],
            totales: { juegos: '14 / 9', puntos: '221 / 194' }
        } },
    { id: 405, jornada: 'Jornada 5', date: '2026-10-31', time: '17:00', opponent: 'CTT BARCELONA', team: '2ª A "A"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '4-2', acta: {
            categoria: '2ª A "A" - Grupo 2',
            temporada: '2026-2027',
            equipo: "FALCONS SABADELL A.E. 'A'",
            jornada: 5,
            fecha: '2026-10-31',
            hora: '17:00',
            pabellon: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL',
            condicion: 'Local',
            local: "FALCONS SABADELL A.E. 'A'",
            visitante: 'CTT BARCELONA',
            marcador_global: '4 - 2',
            arbitro: '',
            alineacion_falcons: [
                { letra: 'Y', licencia: '16664', nombre: 'SOLER RACAMONDE, MARCEL' },
                { letra: 'X', licencia: '12875', nombre: 'ORTUÑO JUÁREZ, JORDI' },
                { letra: 'Z', licencia: '11373', nombre: 'BUISAN ANDREU, MARTI' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '11984', nombre: 'GAVIRA DA SILVA, RAPHAEL NOAH' },
                { letra: 'B', licencia: '15250', nombre: 'RULL MOYA, BLAI' },
                { letra: 'C', licencia: '14828', nombre: 'CUENCA KATTE, NICHOLAS MANUEL' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'SOLER RACAMONDE, MARCEL (Y)', jugador_rival: 'GAVIRA DA SILVA, RAPHAEL NOAH (A)', parciales: ['11-5', '8-11', '11-9', '4-11', '13-15'], sets_falcons: 2, sets_rival: 3, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'ORTUÑO JUÁREZ, JORDI (X)', jugador_rival: 'RULL MOYA, BLAI (B)', parciales: ['7-11', '11-8', '15-13', '12-14', '4-11'], sets_falcons: 2, sets_rival: 3, marcador_acumulado: '0 - 2' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'BUISAN ANDREU, MARTI (Z)', jugador_rival: 'CUENCA KATTE, NICHOLAS MANUEL (C)', parciales: ['11-6', '11-8', '11-6'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 2' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'ORTUÑO JUÁREZ, JORDI (X)', jugador_rival: 'GAVIRA DA SILVA, RAPHAEL NOAH (A)', parciales: ['11-2', '11-7', '11-6'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 2' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'SOLER RACAMONDE, MARCEL (Y)', jugador_rival: 'CUENCA KATTE, NICHOLAS MANUEL (C)', parciales: ['11-6', '11-7', '11-3'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '3 - 2' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'BUISAN ANDREU, MARTI (Z)', jugador_rival: 'RULL MOYA, BLAI (B)', parciales: ['11-6', '11-9', '11-8'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '4 - 2' }
            ],
            totales: { juegos: '16 / 6', puntos: '228 / 182' }
        } },
    { id: 406, jornada: 'Jornada 6', date: '2026-11-08', time: '11:00', opponent: 'LLUÏSOS DE GRÀCIA', team: '2ª A "A"', location: 'Visitante', venue: 'PLAÇA DEL NORD, 7-10, 08024 BARCELONA', played: true, status: 'Finalizado', result: '4-2', acta: {
            categoria: '2ª A "A" - Grupo 2',
            temporada: '2026-2027',
            equipo: "FALCONS SABADELL A.E. 'A'",
            jornada: 6,
            fecha: '2026-11-08',
            hora: '11:00',
            pabellon: 'PLAÇA DEL NORD, 7-10, 08024 BARCELONA',
            condicion: 'Visitante',
            local: 'LLUÏSOS DE GRÀCIA',
            visitante: "FALCONS SABADELL A.E. 'A'",
            marcador_global: '2 - 4',
            arbitro: '',
            alineacion_falcons: [
                { letra: 'Y', licencia: '18268', nombre: 'CAMBRA PARRA, RAUL ALEJANDRO' },
                { letra: 'X', licencia: '11373', nombre: 'BUISAN ANDREU, MARTI' },
                { letra: 'Z', licencia: '7304', nombre: 'MACIÀ DOMINGO, NÚRIA' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '19507', nombre: 'CLEAVES, DANIEL' },
                { letra: 'B', licencia: '20860', nombre: 'MARTINEZ BLANCO, XAVIER' },
                { letra: 'C', licencia: '21171', nombre: 'VICENTE BAUTISTA, PABLO' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'CAMBRA PARRA, RAUL ALEJANDRO (Y)', jugador_rival: 'CLEAVES, DANIEL (A)', parciales: ['10-12', '10-12', '11-6', '17-19'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '1 - 0' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'BUISAN ANDREU, MARTI (X)', jugador_rival: 'MARTINEZ BLANCO, XAVIER (B)', parciales: ['11-6', '11-4', '11-3'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'MACIÀ DOMINGO, NÚRIA (Z)', jugador_rival: 'VICENTE BAUTISTA, PABLO (C)', parciales: ['17-15', '11-5', '11-4'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 2' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'BUISAN ANDREU, MARTI (X)', jugador_rival: 'CLEAVES, DANIEL (A)', parciales: ['11-6', '11-9', '11-7'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 3' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'CAMBRA PARRA, RAUL ALEJANDRO (Y)', jugador_rival: 'VICENTE BAUTISTA, PABLO (C)', parciales: ['8-11', '6-11', '9-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '2 - 3' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'MACIÀ DOMINGO, NÚRIA (Z)', jugador_rival: 'MARTINEZ BLANCO, XAVIER (B)', parciales: ['12-10', '11-9', '11-6'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 4' }
            ],
            totales: { juegos: '13 / 6', puntos: '210 / 166' }
        } },
    { id: 407, jornada: 'Jornada 7', date: '2026-11-14', time: '17:00', opponent: 'CETT ESPARREGUERA', team: '2ª A "A"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '5-1', acta: {
            categoria: '2ª A "A" - Grupo 2',
            temporada: '2026-2027',
            equipo: "FALCONS SABADELL A.E. 'A'",
            jornada: 7,
            fecha: '2026-11-14',
            hora: '17:00',
            pabellon: 'SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL',
            condicion: 'Local',
            local: "FALCONS SABADELL A.E. 'A'",
            visitante: 'CETT ESPARREGUERA',
            marcador_global: '5 - 1',
            arbitro: '',
            alineacion_falcons: [
                { letra: 'A', licencia: '21266', nombre: 'BALART ROS, ERIC' },
                { letra: 'B', licencia: '14174', nombre: 'RAMÍREZ BERMÚDEZ, RAFAEL' },
                { letra: 'C', licencia: '8197', nombre: 'OLIVARES CENDRA, JOSEP' }
            ],
            alineacion_rival: [
                { letra: 'Y', licencia: '8619', nombre: 'SANZ RAMIREZ, AITOR' },
                { letra: 'X', licencia: '21526', nombre: 'SILES CIBOTARU, MARC ADRIÀ' },
                { letra: 'Z', licencia: '20749', nombre: 'TARNOVIANU, RARES STEFAN' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'BALART ROS, ERIC (A)', jugador_rival: 'SANZ RAMIREZ, AITOR (Y)', parciales: ['17-15', '6-11', '4-11', '8-11'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '0 - 1' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'RAMÍREZ BERMÚDEZ, RAFAEL (B)', jugador_rival: 'SILES CIBOTARU, MARC ADRIÀ (X)', parciales: ['11-4', '11-2', '11-2'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'OLIVARES CENDRA, JOSEP (C)', jugador_rival: 'TARNOVIANU, RARES STEFAN (Z)', parciales: ['11-2', '11-8', '11-2'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 1' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'BALART ROS, ERIC (A)', jugador_rival: 'SILES CIBOTARU, MARC ADRIÀ (X)', parciales: ['10-12', '13-11', '11-6', '11-6'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '3 - 1' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'OLIVARES CENDRA, JOSEP (C)', jugador_rival: 'SANZ RAMIREZ, AITOR (Y)', parciales: ['11-4', '11-9', '7-11', '7-11', '11-8'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '4 - 1' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'RAMÍREZ BERMÚDEZ, RAFAEL (B)', jugador_rival: 'TARNOVIANU, RARES STEFAN (Z)', parciales: ['11-1', '11-4', '11-5'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '5 - 1' }
            ],
            totales: { juegos: '16 / 6', puntos: '226 / 156' }
        } },
    { id: 408, jornada: 'Jornada 8', date: '2026-11-22', time: '10:00', opponent: 'CTT ELS AMICS TERRASSA \'A\'', team: '2ª A "A"', location: 'Visitante', venue: 'CTRA. DE MATADEPERA, 323, 08225 TERRASSA', played: true, status: 'Finalizado', result: '4-2', acta: {
            categoria: '2ª A "A" - Grupo 2',
            temporada: '2026-2027',
            equipo: "FALCONS SABADELL A.E. 'A'",
            jornada: 8,
            fecha: '2026-11-22',
            hora: '10:00',
            pabellon: 'CTRA. DE MATADEPERA, 323, 08225 TERRASSA',
            condicion: 'Visitante',
            local: "CTT ELS AMICS TERRASSA 'A'",
            visitante: "FALCONS SABADELL A.E. 'A'",
            marcador_global: '2 - 4',
            arbitro: '',
            alineacion_falcons: [
                { letra: 'Y', licencia: '11373', nombre: 'BUISAN ANDREU, MARTI' },
                { letra: 'X', licencia: '19311', nombre: 'RAMIREZ OLIVEROS, OSCAR' },
                { letra: 'Z', licencia: '7304', nombre: 'MACIÀ DOMINGO, NÚRIA' }
            ],
            alineacion_rival: [
                { letra: 'A', licencia: '8316', nombre: 'JENSEN GABARRÚS, GERARD' },
                { letra: 'B', licencia: '8459', nombre: 'ROGER FERRER, JORDI' },
                { letra: 'C', licencia: '8841', nombre: 'PEREZ MOTA, RAUL' }
            ],
            encuentros: [
                { orden: 1, tipo: 'Individual', jugador_falcons: 'BUISAN ANDREU, MARTI (Y)', jugador_rival: 'JENSEN GABARRÚS, GERARD (A)', parciales: ['10-12', '4-11', '11-7', '10-12'], sets_falcons: 1, sets_rival: 3, marcador_acumulado: '1 - 0' },
                { orden: 2, tipo: 'Individual', jugador_falcons: 'RAMIREZ OLIVEROS, OSCAR (X)', jugador_rival: 'ROGER FERRER, JORDI (B)', parciales: ['14-12', '9-11', '11-4', '11-7'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '1 - 1' },
                { orden: 3, tipo: 'Individual', jugador_falcons: 'MACIÀ DOMINGO, NÚRIA (Z)', jugador_rival: 'PEREZ MOTA, RAUL (C)', parciales: ['11-8', '9-11', '11-5', '11-7'], sets_falcons: 3, sets_rival: 1, marcador_acumulado: '1 - 2' },
                { orden: 4, tipo: 'Individual', jugador_falcons: 'RAMIREZ OLIVEROS, OSCAR (X)', jugador_rival: 'JENSEN GABARRÚS, GERARD (A)', parciales: ['5-11', '8-11', '14-12', '11-4', '11-6'], sets_falcons: 3, sets_rival: 2, marcador_acumulado: '1 - 3' },
                { orden: 5, tipo: 'Individual', jugador_falcons: 'BUISAN ANDREU, MARTI (Y)', jugador_rival: 'PEREZ MOTA, RAUL (C)', parciales: ['7-11', '8-11', '5-11'], sets_falcons: 0, sets_rival: 3, marcador_acumulado: '2 - 3' },
                { orden: 6, tipo: 'Individual', jugador_falcons: 'MACIÀ DOMINGO, NÚRIA (Z)', jugador_rival: 'ROGER FERRER, JORDI (B)', parciales: ['11-9', '11-2', '11-7'], sets_falcons: 3, sets_rival: 0, marcador_acumulado: '2 - 4' }
            ],
            totales: { juegos: '13 / 10', puntos: '224 / 202' }
        } },
    { id: 409, jornada: 'Jornada 9', date: '2026-11-28', time: '19:00', opponent: 'TT L\'HOSPITALET \'B\'', team: '2ª A "A"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '4-2', acta: {"categoria":"2ª A \"A\" - Grupo 2","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027A\u0027","jornada":9,"fecha":"2026-11-28","hora":"19:00","pabellon":"C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC,08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E. \u0027A\u0027","visitante":"TT L\u0027HOSPITALET \u0027B\u0027","marcador_global":"4 - 2","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"19311","nombre":"RAMIREZ OLIVEROS, OSCAR"},{"letra":"B","licencia":"11373","nombre":"BUISAN ANDREU, MARTI"},{"letra":"C","licencia":"7304","nombre":"MACIÀ DOMINGO, NÚRIA"}],"alineacion_rival":[{"letra":"Y","licencia":"18140","nombre":"IGLESIAS GMYREK, MANUEL"},{"letra":"X","licencia":"16757","nombre":"PAGES ROJO, ERIC"},{"letra":"Z","licencia":"5008","nombre":"FERNANDEZ CAÑIZARES, SERGIO"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"RAMIREZ OLIVEROS, OSCAR (A)","jugador_rival":"IGLESIAS GMYREK, MANUEL (Y)","parciales":["8-11","11-9","9-11","11-3","9-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"BUISAN ANDREU, MARTI (B)","jugador_rival":"PAGES ROJO, ERIC (X)","parciales":["11-13","11-8","7-11","11-4","12-10"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"MACIÀ DOMINGO, NÚRIA (C)","jugador_rival":"FERNANDEZ CAÑIZARES, SERGIO (Z)","parciales":["11-5","11-5","8-11","11-5"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"2 - 1"},{"orden":4,"tipo":"Individual","jugador_falcons":"RAMIREZ OLIVEROS, OSCAR (A)","jugador_rival":"PAGES ROJO, ERIC (X)","parciales":["11-5","11-9","11-9"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"3 - 1"},{"orden":5,"tipo":"Individual","jugador_falcons":"MACIÀ DOMINGO, NÚRIA (C)","jugador_rival":"IGLESIAS GMYREK, MANUEL (Y)","parciales":["6-11","9-11","7-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"3 - 2"},{"orden":6,"tipo":"Individual","jugador_falcons":"BUISAN ANDREU, MARTI (B)","jugador_rival":"FERNANDEZ CAÑIZARES, SERGIO (Z)","parciales":["11-3","11-5","11-3"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"4 - 2"}],"totales":{"juegos":"14 / 9","puntos":"229 / 184"}} },
    { id: 410, jornada: 'Jornada 10', date: '2026-12-12', time: '11:00', opponent: 'ASS.E. DE PING PONG VIA TRAJANA', team: '2ª A "A"', location: 'Visitante', venue: 'PG. VERNEDA, 111, 08020 BARCELONA', played: false, status: 'Pendiente por jugar', result: null },
    { id: 411, jornada: 'Jornada 11', date: '2027-01-09', time: '17:00', opponent: 'TT PRAT', team: '2ª A "A"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 412, jornada: 'Jornada 12', date: '2027-01-17', time: '11:00', opponent: 'CTT MOIANES', team: '2ª A "A"', location: 'Visitante', venue: 'FABRICA CAN COMADRAN CARRER FELIU COMADRAN 9-13, 08180 MOIA', played: false, status: 'Pendiente por jugar', result: null },
    { id: 413, jornada: 'Jornada 13', date: '2027-01-23', time: '17:00', opponent: 'CTT BAUHAUS Castelldefels \'A\'', team: '2ª A "A"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 414, jornada: 'Jornada 14', date: '2027-01-30', time: '17:00', opponent: 'CTT BARCELONA', team: '2ª A "A"', location: 'Visitante', venue: 'AV. JOSEP V. FOIX, 85, 08034 BARCELONA', played: false, status: 'Pendiente por jugar', result: null },
    { id: 415, jornada: 'Jornada 15', date: '2027-02-20', time: '17:00', opponent: 'LLUÏSOS DE GRÀCIA', team: '2ª A "A"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 416, jornada: 'Jornada 16', date: '2027-03-07', time: '11:00', opponent: 'CETT ESPARREGUERA', team: '2ª A "A"', location: 'Visitante', venue: 'C/MESTRE TOMAS CABEZA, 13-15, 08292 ESPARREGUERA', played: false, status: 'Pendiente por jugar', result: null },
    { id: 417, jornada: 'Jornada 17', date: '2027-03-13', time: '17:00', opponent: 'CTT ELS AMICS TERRASSA \'A\'', team: '2ª A "A"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 418, jornada: 'Jornada 18', date: '2027-04-03', time: '17:00', opponent: 'TT L\'HOSPITALET \'B\'', team: '2ª A "A"', location: 'Visitante', venue: 'C/APRESTADORA 25 BAIXOS LOCAL 9-10, 08902 HOSPITALET', played: false, status: 'Pendiente por jugar', result: null },
    // ── 2ª A "B" (Grupo 3) ──
    { id: 501, jornada: 'Jornada 1', date: '2026-09-26', time: '16:00', opponent: 'TT ELS 8 LA GARRIGA', team: '2ª A "B"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '4-2', acta: {"categoria":"2ª A \"B\" - Grupo 3","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027B\u0027","jornada":1,"fecha":"2026-09-26","hora":"16:00","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E. \u0027B\u0027","visitante":"TT ELS 8 LA GARRIGA","marcador_global":"4 - 2","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"19454","nombre":"FRUIT, GAËL"},{"letra":"X","licencia":"4569","nombre":"FERRER OTERO, JOSE ERNESTO"},{"letra":"Z","licencia":"10148","nombre":"PLAZA ZAMORA, SANTI"}],"alineacion_rival":[{"letra":"A","licencia":"10672","nombre":"CASTELLS KOZHUKHOVA, IRIS"},{"letra":"B","licencia":"17229","nombre":"GARCÍA BARBETA, XAVIER"},{"letra":"C","licencia":"15517","nombre":"LIAO MARTÍNEZ, ARNAU"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (Y)","jugador_rival":"CASTELLS KOZHUKHOVA, IRIS (A)","parciales":["11-8","8-11","8-11","12-14"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"FERRER OTERO, JOSE ERNESTO (X)","jugador_rival":"GARCÍA BARBETA, XAVIER (B)","parciales":["11-3","11-4","8-11","12-10"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"PLAZA ZAMORA, SANTI (Z)","jugador_rival":"LIAO MARTÍNEZ, ARNAU (C)","parciales":["10-12","5-11","13-11","4-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"1 - 2"},{"orden":4,"tipo":"Individual","jugador_falcons":"FERRER OTERO, JOSE ERNESTO (X)","jugador_rival":"CASTELLS KOZHUKHOVA, IRIS (A)","parciales":["12-10","13-11","9-11","11-8"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"2 - 2"},{"orden":5,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (Y)","jugador_rival":"LIAO MARTÍNEZ, ARNAU (C)","parciales":["11-6","11-3","12-10"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"3 - 2"},{"orden":6,"tipo":"Individual","jugador_falcons":"PLAZA ZAMORA, SANTI (Z)","jugador_rival":"GARCÍA BARBETA, XAVIER (B)","parciales":["11-7","11-7","11-7"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"4 - 2"}],"totales":{"juegos":"14 / 8","puntos":"225 / 197"}} },
    { id: 502, jornada: 'Jornada 2', date: '2026-10-10', time: '17:00', opponent: 'TOT MOTOR RIPOLLET', team: '2ª A "B"', location: 'Visitante', venue: 'C/ MAGALLANES, 22-24 (POLIESPORTIU MUNICIPAL), 08291 RIPOLLET', played: true, status: 'Finalizado', result: '1-5', acta: {"categoria":"2ª A \"B\" - Grupo 3","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027B\u0027","jornada":2,"fecha":"2026-10-10","hora":"17:00","pabellon":"C/ MAGALLANES, 22-24 (POLIESPORTIU MUNICIPAL), 08291 RIPOLLET","condicion":"Visitante","local":"TOT MOTOR RIPOLLET","visitante":"FALCONS SABADELL A.E. \u0027B\u0027","marcador_global":"5 - 1","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"10148","nombre":"PLAZA ZAMORA, SANTI"},{"letra":"X","licencia":"19454","nombre":"FRUIT, GAËL"},{"letra":"Z","licencia":"11143","nombre":"BORRELL SERRACANT, CARLES"}],"alineacion_rival":[{"letra":"A","licencia":"9031","nombre":"PEÑARANDO BAREA, MARTA"},{"letra":"B","licencia":"16516","nombre":"CODOLÀ MIQUEL, PEP"},{"letra":"C","licencia":"11059","nombre":"BLESA PUIG, PAU"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"PLAZA ZAMORA, SANTI (Y)","jugador_rival":"PEÑARANDO BAREA, MARTA (A)","parciales":["13-11","9-11","7-11","5-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (X)","jugador_rival":"CODOLÀ MIQUEL, PEP (B)","parciales":["8-11","6-11","11-5","11-8","11-7"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"BORRELL SERRACANT, CARLES (Z)","jugador_rival":"BLESA PUIG, PAU (C)","parciales":["7-11","8-11","5-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"2 - 1"},{"orden":4,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (X)","jugador_rival":"PEÑARANDO BAREA, MARTA (A)","parciales":["5-11","4-11","7-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"3 - 1"},{"orden":5,"tipo":"Individual","jugador_falcons":"PLAZA ZAMORA, SANTI (Y)","jugador_rival":"BLESA PUIG, PAU (C)","parciales":["6-11","11-6","12-14","11-7","3-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"4 - 1"},{"orden":6,"tipo":"Individual","jugador_falcons":"BORRELL SERRACANT, CARLES (Z)","jugador_rival":"CODOLÀ MIQUEL, PEP (B)","parciales":["11-5","7-11","9-11","9-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"5 - 1"}],"totales":{"juegos":"7 / 17","puntos":"196 / 239"}} },
    { id: 503, jornada: 'Jornada 3', date: '2026-10-17', time: '17:00', opponent: 'TT TORELLÓ', team: '2ª A "B"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '5-1', acta: {"categoria":"2ª A \"B\" - Grupo 3","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027B\u0027","jornada":3,"fecha":"2026-10-17","hora":"17:00","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E. \u0027B\u0027","visitante":"TT TORELLÓ","marcador_global":"5 - 1","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"4569","nombre":"FERRER OTERO, JOSE ERNESTO"},{"letra":"X","licencia":"1040","nombre":"BELLSOLÀ BORDA, PERE"},{"letra":"Z","licencia":"19454","nombre":"FRUIT, GAËL"}],"alineacion_rival":[{"letra":"A","licencia":"5870","nombre":"BAU RIERA, ADRIÀ"},{"letra":"B","licencia":"8046","nombre":"BERENGUERAS SENTMARTI, GENIS"},{"letra":"C","licencia":"6277","nombre":"OLIVA CASTANY, SANTIAGO"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"FERRER OTERO, JOSE ERNESTO (Y)","jugador_rival":"BAU RIERA, ADRIÀ (A)","parciales":["9-11","11-13","9-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"BELLSOLÀ BORDA, PERE (X)","jugador_rival":"BERENGUERAS SENTMARTI, GENIS (B)","parciales":["4-11","11-6","11-6","11-4"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (Z)","jugador_rival":"OLIVA CASTANY, SANTIAGO (C)","parciales":["11-8","11-7","11-7"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"2 - 1"},{"orden":4,"tipo":"Individual","jugador_falcons":"BELLSOLÀ BORDA, PERE (X)","jugador_rival":"BAU RIERA, ADRIÀ (A)","parciales":["11-5","12-14","11-5","11-3"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"3 - 1"},{"orden":5,"tipo":"Individual","jugador_falcons":"FERRER OTERO, JOSE ERNESTO (Y)","jugador_rival":"OLIVA CASTANY, SANTIAGO (C)","parciales":["7-11","11-7","11-5","11-9"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"4 - 1"},{"orden":6,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (Z)","jugador_rival":"BERENGUERAS SENTMARTI, GENIS (B)","parciales":["11-9","11-6","11-6"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"5 - 1"}],"totales":{"juegos":"15 / 6","puntos":"217 / 164"}} },
    { id: 504, jornada: 'Jornada 4', date: '2026-10-25', time: '11:00', opponent: 'CTT BAUHAUS Castelldefels \'B\'', team: '2ª A "B"', location: 'Visitante', venue: 'PASSEIG DEL PITORT 198-200 (CANTONADA AV.DEL CANAL), 08860 CASTELLDEFELS', played: true, status: 'Finalizado', result: '5-1', acta: {"categoria":"2ª A \"B\" - Grupo 3","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027B\u0027","jornada":4,"fecha":"2026-10-25","hora":"11:00","pabellon":"PASSEIG DEL PITORT 198-200 (CANTONADA AV. DEL CANAL), 08860 CASTELLDEFELS","condicion":"Visitante","local":"CTT BAUHAUS Castelldefels \u0027B\u0027","visitante":"FALCONS SABADELL A.E. \u0027B\u0027","marcador_global":"1 - 5","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"1040","nombre":"BELLSOLÀ BORDA, PERE"},{"letra":"X","licencia":"19454","nombre":"FRUIT, GAËL"},{"letra":"Z","licencia":"10148","nombre":"PLAZA ZAMORA, SANTI"}],"alineacion_rival":[{"letra":"A","licencia":"16292","nombre":"RECASENS GÜELL, JORDI"},{"letra":"B","licencia":"16157","nombre":"GONZALEZ TORRES, SONIA"},{"letra":"C","licencia":"13123","nombre":"ROSELLÓ TORRES, LLUÍS"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"BELLSOLÀ BORDA, PERE (Y)","jugador_rival":"RECASENS GÜELL, JORDI (A)","parciales":["3-11","11-9","11-5","11-6"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (X)","jugador_rival":"GONZALEZ TORRES, SONIA (B)","parciales":["10-12","5-11","9-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"PLAZA ZAMORA, SANTI (Z)","jugador_rival":"ROSELLÓ TORRES, LLUÍS (C)","parciales":["14-12","11-9","11-5"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 2"},{"orden":4,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (X)","jugador_rival":"RECASENS GÜELL, JORDI (A)","parciales":["11-7","11-6","11-7"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 3"},{"orden":5,"tipo":"Individual","jugador_falcons":"BELLSOLÀ BORDA, PERE (Y)","jugador_rival":"ROSELLÓ TORRES, LLUÍS (C)","parciales":["11-7","11-5","11-3"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 4"},{"orden":6,"tipo":"Individual","jugador_falcons":"PLAZA ZAMORA, SANTI (Z)","jugador_rival":"GONZALEZ TORRES, SONIA (B)","parciales":["11-7","11-13","11-7","11-7"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"1 - 5"}],"totales":{"juegos":"15 / 5","puntos":"206 / 160"}} },
    { id: 505, jornada: 'Jornada 5', date: '2026-10-31', time: '17:00', opponent: 'TT SANT ANDREU', team: '2ª A "B"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '4-2', acta: {"categoria":"2ª A \"B\" - Grupo 3","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027B\u0027","jornada":5,"fecha":"2026-10-31","hora":"17:00","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E. \u0027B\u0027","visitante":"TT SANT ANDREU","marcador_global":"4 - 2","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"17412","nombre":"TURU OBRADORS, JORDI"},{"letra":"X","licencia":"1040","nombre":"BELLSOLÀ BORDA, PERE"},{"letra":"Z","licencia":"19454","nombre":"FRUIT, GAËL"}],"alineacion_rival":[{"letra":"A","licencia":"13119","nombre":"CARO NÚÑEZ, PABLO"},{"letra":"B","licencia":"14967","nombre":"PASTOR SÁNCHEZ, ABEL"},{"letra":"C","licencia":"17730","nombre":"HERNÁNDEZ MELIÀ, LUIS"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"TURU OBRADORS, JORDI (Y)","jugador_rival":"CARO NÚÑEZ, PABLO (A)","parciales":["11-3","11-7","11-8"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"BELLSOLÀ BORDA, PERE (X)","jugador_rival":"PASTOR SÁNCHEZ, ABEL (B)","parciales":["11-3","9-11","11-9","11-5"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"2 - 0"},{"orden":3,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (Z)","jugador_rival":"HERNÁNDEZ MELIÀ, LUIS (C)","parciales":["6-11","7-11","11-8","11-7","8-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"2 - 1"},{"orden":4,"tipo":"Individual","jugador_falcons":"BELLSOLÀ BORDA, PERE (X)","jugador_rival":"CARO NÚÑEZ, PABLO (A)","parciales":["11-5","11-5","11-4"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"3 - 1"},{"orden":5,"tipo":"Individual","jugador_falcons":"TURU OBRADORS, JORDI (Y)","jugador_rival":"HERNÁNDEZ MELIÀ, LUIS (C)","parciales":["5-11","7-11","9-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"3 - 2"},{"orden":6,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (Z)","jugador_rival":"PASTOR SÁNCHEZ, ABEL (B)","parciales":["11-6","11-4","11-9"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"4 - 2"}],"totales":{"juegos":"14 / 7","puntos":"205 / 160"}} },
    { id: 506, jornada: 'Jornada 6', date: '2026-11-08', time: '11:00', opponent: 'CTT ATC MOLINS DE REI', team: '2ª A "B"', location: 'Visitante', venue: 'PASSATGE DEL MAS RUBI, S/N. GIMNÀS EDIFICI ESPAI COLLSEROLA, 08750 MOLINS DE REI', played: true, status: 'Finalizado', result: '6-0', acta: {"categoria":"2ª A \"B\" - Grupo 3","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027B\u0027","jornada":6,"fecha":"2026-11-08","hora":"11:00","pabellon":"PASSATGE DEL MAS RUBI, S/N. GIMNÀS EDIFICI ESPAI COLLSEROLA, 08750 MOLINS DE REI","condicion":"Visitante","local":"CTT ATC MOLINS DE REI","visitante":"FALCONS SABADELL A.E. \u0027B\u0027","marcador_global":"0 - 6","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"1040","nombre":"BELLSOLÀ BORDA, PERE"},{"letra":"X","licencia":"19454","nombre":"FRUIT, GAËL"},{"letra":"Z","licencia":"10148","nombre":"PLAZA ZAMORA, SANTI"}],"alineacion_rival":[{"letra":"A","licencia":"19228","nombre":"FORTUNY PARDOS, GERARD"},{"letra":"B","licencia":"11278","nombre":"GUASCH TORRADES, JOSEP"},{"letra":"C","licencia":"283","nombre":"NICOLAS SANCHEZ, FRANCISCO"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"BELLSOLÀ BORDA, PERE (Y)","jugador_rival":"FORTUNY PARDOS, GERARD (A)","parciales":["11-9","11-6","5-11","11-7"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (X)","jugador_rival":"GUASCH TORRADES, JOSEP (B)","parciales":["11-3","11-4","11-8"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 2"},{"orden":3,"tipo":"Individual","jugador_falcons":"PLAZA ZAMORA, SANTI (Z)","jugador_rival":"NICOLAS SANCHEZ, FRANCISCO (C)","parciales":["9-11","8-11","11-7","12-10","11-7"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"0 - 3"},{"orden":4,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (X)","jugador_rival":"FORTUNY PARDOS, GERARD (A)","parciales":["11-8","12-10","11-9"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 4"},{"orden":5,"tipo":"Individual","jugador_falcons":"BELLSOLÀ BORDA, PERE (Y)","jugador_rival":"NICOLAS SANCHEZ, FRANCISCO (C)","parciales":["13-11","11-5","2-11","11-7"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"0 - 5"},{"orden":6,"tipo":"Individual","jugador_falcons":"PLAZA ZAMORA, SANTI (Z)","jugador_rival":"GUASCH TORRADES, JOSEP (B)","parciales":["11-6","6-11","11-6","10-12","14-12"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"0 - 6"}],"totales":{"juegos":"18 / 6","puntos":"245 / 202"}} },
    { id: 507, jornada: 'Jornada 7', date: '2026-11-14', time: '17:00', opponent: 'CLUB NATACIO SABADELL', team: '2ª A "B"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '6-0', acta: {"categoria":"2ª A \"B\" - Grupo 3","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027B\u0027","jornada":7,"fecha":"2026-11-14","hora":"17:00","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E. \u0027B\u0027","visitante":"CLUB NATACIO SABADELL","marcador_global":"6 - 0","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"4569","nombre":"FERRER OTERO, JOSE ERNESTO"},{"letra":"X","licencia":"19454","nombre":"FRUIT, GAËL"},{"letra":"Z","licencia":"11143","nombre":"BORRELL SERRACANT, CARLES"}],"alineacion_rival":[{"letra":"A","licencia":"12904","nombre":"JIMENEZ FERNANDEZ, MARTI"},{"letra":"B","licencia":"13382","nombre":"AGUILERA GONZALEZ, ALEJANDRO"},{"letra":"C","licencia":"19588","nombre":"ALGABA OJEDA, MARC"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"FERRER OTERO, JOSE ERNESTO (Y)","jugador_rival":"JIMENEZ FERNANDEZ, MARTI (A)","parciales":["11-8","11-5","12-10"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (X)","jugador_rival":"AGUILERA GONZALEZ, ALEJANDRO (B)","parciales":["11-9","11-7","11-4"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"2 - 0"},{"orden":3,"tipo":"Individual","jugador_falcons":"BORRELL SERRACANT, CARLES (Z)","jugador_rival":"ALGABA OJEDA, MARC (C)","parciales":["11-7","11-7","12-10"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"3 - 0"},{"orden":4,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (X)","jugador_rival":"JIMENEZ FERNANDEZ, MARTI (A)","parciales":["11-6","11-4","11-8"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"4 - 0"},{"orden":5,"tipo":"Individual","jugador_falcons":"FERRER OTERO, JOSE ERNESTO (Y)","jugador_rival":"ALGABA OJEDA, MARC (C)","parciales":["11-2","11-7","11-8"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"5 - 0"},{"orden":6,"tipo":"Individual","jugador_falcons":"BORRELL SERRACANT, CARLES (Z)","jugador_rival":"AGUILERA GONZALEZ, ALEJANDRO (B)","parciales":["11-9","13-11","12-10"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"6 - 0"}],"totales":{"juegos":"18 / 0","puntos":"203 / 132"}} },
    { id: 508, jornada: 'Jornada 8', date: '2026-11-21', time: '16:00', opponent: 'EL CIERVO', team: '2ª A "B"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '2-4', acta: {"categoria":"2ª A \"B\" - Grupo 3","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027B\u0027","jornada":8,"fecha":"2026-11-21","hora":"16:00","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E. \u0027B\u0027","visitante":"EL CIERVO","marcador_global":"2 - 4","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"1040","nombre":"BELLSOLÀ BORDA, PERE"},{"letra":"X","licencia":"19454","nombre":"FRUIT, GAËL"},{"letra":"Z","licencia":"4569","nombre":"FERRER OTERO, JOSE ERNESTO"}],"alineacion_rival":[{"letra":"A","licencia":"440","nombre":"SAPES ROYES, NURIA"},{"letra":"B","licencia":"6269","nombre":"RAMOS RUIZ, ANTONI"},{"letra":"C","licencia":"16275","nombre":"ALDEA GARCIA, MANEL"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"BELLSOLÀ BORDA, PERE (Y)","jugador_rival":"SAPES ROYES, NURIA (A)","parciales":["11-8","11-9","11-6"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (X)","jugador_rival":"RAMOS RUIZ, ANTONI (B)","parciales":["9-11","11-5","11-13","8-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"FERRER OTERO, JOSE ERNESTO (Z)","jugador_rival":"ALDEA GARCIA, MANEL (C)","parciales":["11-6","7-11","8-11","3-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"1 - 2"},{"orden":4,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (X)","jugador_rival":"SAPES ROYES, NURIA (A)","parciales":["11-9","1-11","2-11","9-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"1 - 3"},{"orden":5,"tipo":"Individual","jugador_falcons":"BELLSOLÀ BORDA, PERE (Y)","jugador_rival":"ALDEA GARCIA, MANEL (C)","parciales":["11-7","7-11","11-8","9-11","8-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"1 - 4"},{"orden":6,"tipo":"Individual","jugador_falcons":"FERRER OTERO, JOSE ERNESTO (Z)","jugador_rival":"RAMOS RUIZ, ANTONI (B)","parciales":["13-11","11-9","11-4"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"2 - 4"}],"totales":{"juegos":"11 / 12","puntos":"205 / 216"}} },
    { id: 509, jornada: 'Jornada 9', date: '2026-11-28', time: '17:00', opponent: 'CTT SANTA P FECOSAUTO', team: '2ª A "B"', location: 'Visitante', venue: 'C/ PUIG I CADAFALCH, 50 DAVANT ESCOLA SAGRADA FAMILIA, 08130 SANTA PERPETUA', played: true, status: 'Finalizado', result: '3-4', acta: {"categoria":"2ª A \"B\" - Grupo 3","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027B\u0027","jornada":9,"fecha":"2026-11-28","hora":"17:00","pabellon":"C/ PUIG I CADAFALCH, 50 DAVANT ESCOLA SAGRADA FAMILIA, 08130 SANTA PERPÈTUA","condicion":"Visitante","local":"CTT SANTA P FECOSAUTO","visitante":"FALCONS SABADELL A.E. \u0027B\u0027","marcador_global":"4 - 3","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"1040","nombre":"BELLSOLÀ BORDA, PERE"},{"letra":"B","licencia":"19454","nombre":"FRUIT, GAËL"},{"letra":"C","licencia":"4569","nombre":"FERRER OTERO, JOSE ERNESTO"}],"alineacion_rival":[{"letra":"Y","licencia":"14565","nombre":"MATTSSON, TONY MICHAEL"},{"letra":"X","licencia":"530","nombre":"ORTEGA FERNANDEZ, JUAN ANTONIO"},{"letra":"Z","licencia":"328","nombre":"BOIX LAMAÑA, ANGEL ANTONIO"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"BELLSOLÀ BORDA, PERE (A)","jugador_rival":"MATTSSON, TONY MICHAEL (Y)","parciales":["7-11","11-9","7-11","11-3","12-10"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (B)","jugador_rival":"ORTEGA FERNANDEZ, JUAN ANTONIO (X)","parciales":["8-11","8-11","5-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"FERRER OTERO, JOSE ERNESTO (C)","jugador_rival":"BOIX LAMAÑA, ANGEL ANTONIO (Z)","parciales":["4-11","1-11","8-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"2 - 1"},{"orden":4,"tipo":"Individual","jugador_falcons":"BELLSOLÀ BORDA, PERE (A)","jugador_rival":"ORTEGA FERNANDEZ, JUAN ANTONIO (X)","parciales":["8-11","9-11","11-7","11-9","11-8"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"2 - 2"},{"orden":5,"tipo":"Individual","jugador_falcons":"FERRER OTERO, JOSE ERNESTO (C)","jugador_rival":"MATTSSON, TONY MICHAEL (Y)","parciales":["7-11","12-10","11-7","11-7"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"2 - 3"},{"orden":6,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (B)","jugador_rival":"BOIX LAMAÑA, ANGEL ANTONIO (Z)","parciales":["10-12","11-9","3-11","6-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"3 - 3"},{"orden":7,"tipo":"Dobles","jugador_falcons":"FERRER OTERO, JOSE ERNESTO / BELLSOLÀ BORDA, PERE (D)","jugador_rival":"MATTSSON, TONY MICHAEL / ORTEGA FERNANDEZ, JUAN ANTONIO (D)","parciales":["2-11","7-11","11-9","15-13","12-14"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"4 - 3"}],"totales":{"juegos":"12 / 17","puntos":"250 / 292"}} },
    { id: 510, jornada: 'Jornada 10', date: '2026-12-13', time: '10:30', opponent: 'TT ELS 8 LA GARRIGA', team: '2ª A "B"', location: 'Visitante', venue: 'C/BASSAL S/N (AV. AVI MUSQUERA) LES PISCINES MUNICIPALS, 08530 LA GARRIGA', played: false, status: 'Pendiente por jugar', result: null },
    { id: 511, jornada: 'Jornada 11', date: '2027-01-09', time: '17:00', opponent: 'TOT MOTOR RIPOLLET', team: '2ª A "B"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 512, jornada: 'Jornada 12', date: '2027-01-17', time: '11:00', opponent: 'TT TORELLÓ', team: '2ª A "B"', location: 'Visitante', venue: 'C/ARTESANS, 5 (ANTIG COL·LEGI FP), 08570 TORELLO', played: false, status: 'Pendiente por jugar', result: null },
    { id: 513, jornada: 'Jornada 13', date: '2027-01-23', time: '17:00', opponent: 'CTT BAUHAUS Castelldefels \'B\'', team: '2ª A "B"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 514, jornada: 'Jornada 14', date: '2027-01-30', time: '11:00', opponent: 'TT SANT ANDREU', team: '2ª A "B"', location: 'Visitante', venue: 'C/ COROLEU, 15, 2N, 08030 BARCELONA', played: false, status: 'Pendiente por jugar', result: null },
    { id: 515, jornada: 'Jornada 15', date: '2027-02-20', time: '17:00', opponent: 'CTT ATC MOLINS DE REI', team: '2ª A "B"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 516, jornada: 'Jornada 16', date: '2027-03-07', time: '10:30', opponent: 'CLUB NATACIO SABADELL', team: '2ª A "B"', location: 'Visitante', venue: 'CENTRE CAN LLONG-PISCINES CARLES IBARS, C/BUDAPEST, 1, 08206 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 517, jornada: 'Jornada 17', date: '2027-03-14', time: '11:00', opponent: 'EL CIERVO', team: '2ª A "B"', location: 'Visitante', venue: 'VILADOMAT, 30, 08205 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 518, jornada: 'Jornada 18', date: '2027-04-03', time: '16:00', opponent: 'CTT SANTA P FECOSAUTO', team: '2ª A "B"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    // ── 2ª B (Grupo 1) ──
    { id: 601, jornada: 'Jornada 1', date: '2026-09-27', time: '10:00', opponent: 'CTT SENTMENAT - ACTIVIJOC', team: '2ª B', location: 'Visitante', venue: 'CENTRE ESPORTIU TEXTIL BESOS 1A PLANTA (C/POCA FARINA S/N), 08181 SENTMENAT', played: true, status: 'Finalizado', result: '4-2', acta: {"categoria":"2ª B - Grupo 1","temporada":"2026-2027","equipo":"FALCONS DE SABADELL A.E.","jornada":1,"fecha":"2026-09-27","hora":"10:00","pabellon":"CENTRE ESPORTIU TÈXTIL BESÒS 1A PLANTA (C/ POCA FARINA S/N), 08181 SENTMENAT","condicion":"Visitante","local":"CTT SENTMENAT - ACTIVIJOC","visitante":"FALCONS DE SABADELL A.E.","marcador_global":"2 - 4","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"19311","nombre":"RAMIREZ OLIVEROS, OSCAR"},{"letra":"B","licencia":"17981","nombre":"PASCUAL PARELLADA, LEANDRE"},{"letra":"C","licencia":"8197","nombre":"OLIVARES CENDRA, JOSEP"}],"alineacion_rival":[{"letra":"Y","licencia":"14422","nombre":"TORROJA FONTANET, JORDI"},{"letra":"X","licencia":"12159","nombre":"BAULENAS FERNANDEZ, LLUIS"},{"letra":"Z","licencia":"21164","nombre":"GIRALT ROBLES, MARC"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"RAMIREZ OLIVEROS, OSCAR (A)","jugador_rival":"TORROJA FONTANET, JORDI (Y)","parciales":["11-8","11-7","6-11","11-9"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"PASCUAL PARELLADA, LEANDRE (B)","jugador_rival":"BAULENAS FERNANDEZ, LLUIS (X)","parciales":["7-11","8-11","11-8","11-5","11-8"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"0 - 2"},{"orden":3,"tipo":"Individual","jugador_falcons":"OLIVARES CENDRA, JOSEP (C)","jugador_rival":"GIRALT ROBLES, MARC (Z)","parciales":["11-5","11-7","7-11","5-11","11-8"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"0 - 3"},{"orden":4,"tipo":"Individual","jugador_falcons":"RAMIREZ OLIVEROS, OSCAR (A)","jugador_rival":"BAULENAS FERNANDEZ, LLUIS (X)","parciales":["11-8","11-8","11-6"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 4"},{"orden":5,"tipo":"Individual","jugador_falcons":"OLIVARES CENDRA, JOSEP (C)","jugador_rival":"TORROJA FONTANET, JORDI (Y)","parciales":["6-11","7-11","5-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"1 - 4"},{"orden":6,"tipo":"Individual","jugador_falcons":"PASCUAL PARELLADA, LEANDRE (B)","jugador_rival":"GIRALT ROBLES, MARC (Z)","parciales":["11-7","11-9","6-11","8-11","5-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"2 - 4"}],"totales":{"juegos":"14 / 11","puntos":"224 / 224"}} },
    { id: 602, jornada: 'Jornada 2', date: '2026-10-11', time: '11:00', opponent: 'CTT VILANOVA DEL CAMI', team: '2ª B', location: 'Visitante', venue: 'GIMNÀS CEIP JOAN MARAGALL C/CRISTÓBAL COLÓN, 38, 08788 VILANOVA DEL CAMI', played: true, status: 'Finalizado', result: '4-2', acta: {"categoria":"2ª B - Grupo 1","temporada":"2026-2027","equipo":"FALCONS DE SABADELL A.E.","jornada":2,"fecha":"2026-10-11","hora":"11:00","pabellon":"GIMNÀS CEIP JOAN MARAGALL - C/ CRISTÓBAL COLÓN, 38, 08788 VILANOVA DEL CAMÍ","condicion":"Visitante","local":"CTT VILANOVA DEL CAMI","visitante":"FALCONS DE SABADELL A.E.","marcador_global":"2 - 4","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"16664","nombre":"SOLER RACAMONDE, MARCEL"},{"letra":"B","licencia":"17981","nombre":"PASCUAL PARELLADA, LEANDRE"},{"letra":"C","licencia":"8197","nombre":"OLIVARES CENDRA, JOSEP"}],"alineacion_rival":[{"letra":"Y","licencia":"19008","nombre":"ORTIZ GALLARDO, ANDY"},{"letra":"X","licencia":"297","nombre":"SUERO MOJONERO, MANOLO"},{"letra":"Z","licencia":"1848","nombre":"BALADA GALLEGO, LLUIS"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"SOLER RACAMONDE, MARCEL (A)","jugador_rival":"ORTIZ GALLARDO, ANDY (Y)","parciales":["13-11","6-11","8-11","11-6","11-4"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"PASCUAL PARELLADA, LEANDRE (B)","jugador_rival":"SUERO MOJONERO, MANOLO (X)","parciales":["11-8","11-6","11-6"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 2"},{"orden":3,"tipo":"Individual","jugador_falcons":"OLIVARES CENDRA, JOSEP (C)","jugador_rival":"BALADA GALLEGO, LLUIS (Z)","parciales":["12-14","8-11","11-8","7-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"1 - 2"},{"orden":4,"tipo":"Individual","jugador_falcons":"SOLER RACAMONDE, MARCEL (A)","jugador_rival":"SUERO MOJONERO, MANOLO (X)","parciales":["11-2","11-7","11-6"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 3"},{"orden":5,"tipo":"Individual","jugador_falcons":"OLIVARES CENDRA, JOSEP (C)","jugador_rival":"ORTIZ GALLARDO, ANDY (Y)","parciales":["11-9","11-7","8-11","11-5"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"1 - 4"},{"orden":6,"tipo":"Individual","jugador_falcons":"PASCUAL PARELLADA, LEANDRE (B)","jugador_rival":"BALADA GALLEGO, LLUIS (Z)","parciales":["11-7","10-12","7-11","7-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"2 - 4"}],"totales":{"juegos":"14 / 9","puntos":"229 / 195"}} },
    { id: 603, jornada: 'Jornada 3', date: '2026-10-17', time: '17:00', opponent: 'TT C. JEMA', team: '2ª B', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '4-2', acta: {"categoria":"2ª B - Grupo 1","temporada":"2026-2027","equipo":"FALCONS DE SABADELL A.E.","jornada":3,"fecha":"2026-10-17","hora":"17:00","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS DE SABADELL A.E.","visitante":"TT C. JEMA","marcador_global":"4 - 2","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"7970","nombre":"GIBERT BOSCH, MARC"},{"letra":"X","licencia":"8197","nombre":"OLIVARES CENDRA, JOSEP"},{"letra":"Z","licencia":"17507","nombre":"SOLER CROSAS, ALBERT"}],"alineacion_rival":[{"letra":"A","licencia":"10095","nombre":"MILIA DIAZ, GASPAR"},{"letra":"B","licencia":"11259","nombre":"BAREA MIRALLES, JORDI"},{"letra":"C","licencia":"6001","nombre":"NAVARRETE ORIVE, CRISTÓBAL"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"GIBERT BOSCH, MARC (Y)","jugador_rival":"MILIA DIAZ, GASPAR (A)","parciales":["3-11","5-11","8-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"OLIVARES CENDRA, JOSEP (X)","jugador_rival":"BAREA MIRALLES, JORDI (B)","parciales":["11-9","11-6","11-8"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"SOLER CROSAS, ALBERT (Z)","jugador_rival":"NAVARRETE ORIVE, CRISTÓBAL (C)","parciales":["11-8","3-11","11-4","9-11","11-7"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"2 - 1"},{"orden":4,"tipo":"Individual","jugador_falcons":"OLIVARES CENDRA, JOSEP (X)","jugador_rival":"MILIA DIAZ, GASPAR (A)","parciales":["11-9","12-10","11-3"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"3 - 1"},{"orden":5,"tipo":"Individual","jugador_falcons":"GIBERT BOSCH, MARC (Y)","jugador_rival":"NAVARRETE ORIVE, CRISTÓBAL (C)","parciales":["11-9","11-3","11-13","5-11","11-4"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"4 - 1"},{"orden":6,"tipo":"Individual","jugador_falcons":"SOLER CROSAS, ALBERT (Z)","jugador_rival":"BAREA MIRALLES, JORDI (B)","parciales":["14-12","6-11","5-11","7-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"4 - 2"}],"totales":{"juegos":"13 / 10","puntos":"209 / 204"}} },
    { id: 604, jornada: 'Jornada 4', date: '2026-10-24', time: '16:00', opponent: 'TT LLORENÇÀ', team: '2ª B', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '3-4', acta: {"categoria":"2ª B - Grupo 1","temporada":"2026-2027","equipo":"FALCONS DE SABADELL A.E.","jornada":4,"fecha":"2026-10-24","hora":"16:00","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS DE SABADELL A.E.","visitante":"TT LLORENÇÀ","marcador_global":"3 - 4","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"21266","nombre":"BALART ROS, ERIC"},{"letra":"X","licencia":"17981","nombre":"PASCUAL PARELLADA, LEANDRE"},{"letra":"Z","licencia":"11143","nombre":"BORRELL SERRACANT, CARLES"}],"alineacion_rival":[{"letra":"A","licencia":"13125","nombre":"MAÑAS LÓPEZ, ENRIQUE"},{"letra":"B","licencia":"12056","nombre":"ALFONSO CAZORLA, MARC"},{"letra":"C","licencia":"12057","nombre":"MONTALBAN JIMÉNEZ, XAVI"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"BALART ROS, ERIC (Y)","jugador_rival":"MAÑAS LÓPEZ, ENRIQUE (A)","parciales":["11-2","9-11","11-7","11-4"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"PASCUAL PARELLADA, LEANDRE (X)","jugador_rival":"ALFONSO CAZORLA, MARC (B)","parciales":["9-11","7-11","2-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"BORRELL SERRACANT, CARLES (Z)","jugador_rival":"MONTALBAN JIMÉNEZ, XAVI (C)","parciales":["8-11","8-11","11-8","8-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"1 - 2"},{"orden":4,"tipo":"Individual","jugador_falcons":"PASCUAL PARELLADA, LEANDRE (X)","jugador_rival":"MAÑAS LÓPEZ, ENRIQUE (A)","parciales":["11-6","11-2","11-2"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"2 - 2"},{"orden":5,"tipo":"Individual","jugador_falcons":"BALART ROS, ERIC (Y)","jugador_rival":"MONTALBAN JIMÉNEZ, XAVI (C)","parciales":["6-11","3-11","12-14"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"2 - 3"},{"orden":6,"tipo":"Individual","jugador_falcons":"BORRELL SERRACANT, CARLES (Z)","jugador_rival":"ALFONSO CAZORLA, MARC (B)","parciales":["11-3","11-5","11-5"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"3 - 3"},{"orden":7,"tipo":"Dobles","jugador_falcons":"PASCUAL PARELLADA, LEANDRE / BORRELL SERRACANT, CARLES (D)","jugador_rival":"ALFONSO CAZORLA, MARC / MONTALBAN JIMÉNEZ, XAVI (D)","parciales":["11-7","7-11","11-5","7-11","8-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"3 - 4"}],"totales":{"juegos":"12 / 13","puntos":"226 / 202"}} },
    { id: 605, jornada: 'Jornada 5', date: '2026-10-31', time: '17:00', opponent: 'SOSMATIC BADALONA', team: '2ª B', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '1-5', acta: {"categoria":"2ª B - Grupo 1","temporada":"2026-2027","equipo":"FALCONS DE SABADELL A.E.","jornada":5,"fecha":"2026-10-31","hora":"17:00","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS DE SABADELL A.E.","visitante":"SOSMATIC BADALONA","marcador_global":"1 - 5","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"7970","nombre":"GIBERT BOSCH, MARC"},{"letra":"X","licencia":"17981","nombre":"PASCUAL PARELLADA, LEANDRE"},{"letra":"Z","licencia":"11143","nombre":"BORRELL SERRACANT, CARLES"}],"alineacion_rival":[{"letra":"A","licencia":"16270","nombre":"SÁNCHEZ DAVISON, POL"},{"letra":"B","licencia":"22557","nombre":"PÉREZ SANJINEZ, GIANCARLOS"},{"letra":"C","licencia":"13064","nombre":"REQUENA MARTÍNEZ, ÓSCAR"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"GIBERT BOSCH, MARC (Y)","jugador_rival":"SÁNCHEZ DAVISON, POL (A)","parciales":["2-11","6-11","8-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"PASCUAL PARELLADA, LEANDRE (X)","jugador_rival":"PÉREZ SANJINEZ, GIANCARLOS (B)","parciales":["12-10","8-11","9-11","9-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"0 - 2"},{"orden":3,"tipo":"Individual","jugador_falcons":"BORRELL SERRACANT, CARLES (Z)","jugador_rival":"REQUENA MARTÍNEZ, ÓSCAR (C)","parciales":["10-12","7-11","3-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 3"},{"orden":4,"tipo":"Individual","jugador_falcons":"PASCUAL PARELLADA, LEANDRE (X)","jugador_rival":"SÁNCHEZ DAVISON, POL (A)","parciales":["13-11","8-11","11-9","11-7"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"1 - 3"},{"orden":5,"tipo":"Individual","jugador_falcons":"GIBERT BOSCH, MARC (Y)","jugador_rival":"REQUENA MARTÍNEZ, ÓSCAR (C)","parciales":["3-11","10-12","1-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"1 - 4"},{"orden":6,"tipo":"Individual","jugador_falcons":"BORRELL SERRACANT, CARLES (Z)","jugador_rival":"PÉREZ SANJINEZ, GIANCARLOS (B)","parciales":["11-7","8-11","10-12","11-9","6-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"1 - 5"}],"totales":{"juegos":"6 / 16","puntos":"177 / 232"}} },
    { id: 606, jornada: 'Jornada 6', date: '2026-11-08', time: '10:00', opponent: 'CTT VILASSAR', team: '2ª B', location: 'Visitante', venue: 'INSTITUT JAUME ALMERA CARRER TORRENT GALBANYA, S/N (DAVANT N.5), 08339 VILASSAR DE DALT', played: true, status: 'Finalizado', result: '2-4', acta: {"categoria":"2ª B - Grupo 1","temporada":"2026-2027","equipo":"FALCONS DE SABADELL A.E.","jornada":6,"fecha":"2026-11-08","hora":"10:00","pabellon":"INSTITUT JAUME ALMERA - CARRER TORRENT GALBANYA, S/N, 08339 VILASSAR DE DALT","condicion":"Visitante","local":"CTT VILASSAR","visitante":"FALCONS DE SABADELL A.E.","marcador_global":"4 - 2","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"16664","nombre":"SOLER RACAMONDE, MARCEL"},{"letra":"B","licencia":"8197","nombre":"OLIVARES CENDRA, JOSEP"},{"letra":"C","licencia":"17981","nombre":"PASCUAL PARELLADA, LEANDRE"}],"alineacion_rival":[{"letra":"Y","licencia":"11942","nombre":"CUMPLIDO CHACON, GUADALUPE"},{"letra":"X","licencia":"6309","nombre":"PEREZ GARCIA, MIGUEL"},{"letra":"Z","licencia":"612","nombre":"BALLESTA PONS DE VALL, LLUIS CARLES"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"SOLER RACAMONDE, MARCEL (A)","jugador_rival":"CUMPLIDO CHACON, GUADALUPE (Y)","parciales":["3-11","6-11","11-4","7-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"OLIVARES CENDRA, JOSEP (B)","jugador_rival":"PEREZ GARCIA, MIGUEL (X)","parciales":["12-10","7-11","11-8","12-10"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"PASCUAL PARELLADA, LEANDRE (C)","jugador_rival":"BALLESTA PONS DE VALL, LLUIS CARLES (Z)","parciales":["5-11","5-11","8-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"2 - 1"},{"orden":4,"tipo":"Individual","jugador_falcons":"SOLER RACAMONDE, MARCEL (A)","jugador_rival":"PEREZ GARCIA, MIGUEL (X)","parciales":["8-11","11-5","10-12","11-5","19-17"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"2 - 2"},{"orden":5,"tipo":"Individual","jugador_falcons":"PASCUAL PARELLADA, LEANDRE (C)","jugador_rival":"CUMPLIDO CHACON, GUADALUPE (Y)","parciales":["13-15","5-11","6-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"3 - 2"},{"orden":6,"tipo":"Individual","jugador_falcons":"OLIVARES CENDRA, JOSEP (B)","jugador_rival":"BALLESTA PONS DE VALL, LLUIS CARLES (Z)","parciales":["15-13","11-13","11-13","5-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"4 - 2"}],"totales":{"juegos":"8 / 15","puntos":"212 / 246"}} },
    { id: 607, jornada: 'Jornada 7', date: '2026-11-14', time: '17:00', opponent: 'MASQUEFA TTC', team: '2ª B', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '4-3', acta: {"categoria":"2ª B - Grupo 1","temporada":"2026-2027","equipo":"FALCONS DE SABADELL A.E.","jornada":7,"fecha":"2026-11-14","hora":"17:00","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS DE SABADELL A.E.","visitante":"MASQUEFA TTC","marcador_global":"4 - 3","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"16665","nombre":"DEL MORAL RIPOLLES, BRUNO"},{"letra":"X","licencia":"16865","nombre":"D\u0027ANGELO MARTI, PAU"},{"letra":"Z","licencia":"16136","nombre":"PAGES IGNACIO, ARNAU"}],"alineacion_rival":[{"letra":"A","licencia":"17152","nombre":"PONS MESMAN, ANTONI"},{"letra":"B","licencia":"14192","nombre":"LÓPEZ RECHI, LEIRE"},{"letra":"C","licencia":"20296","nombre":"RAMOS AMORES, ÁLVARO MANUEL"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"DEL MORAL RIPOLLES, BRUNO (Y)","jugador_rival":"PONS MESMAN, ANTONI (A)","parciales":["12-10","8-11","11-9","6-11","18-16"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"D\u0027ANGELO MARTI, PAU (X)","jugador_rival":"LÓPEZ RECHI, LEIRE (B)","parciales":["5-11","2-11","3-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"PAGES IGNACIO, ARNAU (Z)","jugador_rival":"RAMOS AMORES, ÁLVARO MANUEL (C)","parciales":["11-6","13-11","7-11","2-11","15-13"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"2 - 1"},{"orden":4,"tipo":"Individual","jugador_falcons":"D\u0027ANGELO MARTI, PAU (X)","jugador_rival":"PONS MESMAN, ANTONI (A)","parciales":["5-11","3-11","10-12"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"2 - 2"},{"orden":5,"tipo":"Individual","jugador_falcons":"DEL MORAL RIPOLLES, BRUNO (Y)","jugador_rival":"RAMOS AMORES, ÁLVARO MANUEL (C)","parciales":["11-4","7-11","11-5","11-6"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"3 - 2"},{"orden":6,"tipo":"Individual","jugador_falcons":"PAGES IGNACIO, ARNAU (Z)","jugador_rival":"LÓPEZ RECHI, LEIRE (B)","parciales":["10-12","11-7","6-11","11-4","9-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"3 - 3"},{"orden":7,"tipo":"Dobles","jugador_falcons":"PAGES IGNACIO, ARNAU / DEL MORAL RIPOLLES, BRUNO (D)","jugador_rival":"PONS MESMAN, ANTONI / LÓPEZ RECHI, LEIRE (D)","parciales":["11-9","10-12","11-7","11-8"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"4 - 3"}],"totales":{"juegos":"14 / 15","puntos":"261 / 283"}} },
    { id: 608, jornada: 'Jornada 8', date: '2026-11-22', time: '10:00', opponent: 'CTT CASTELLGALÍ', team: '2ª B', location: 'Visitante', venue: 'C/ AFORES, 11 "BARRI LA FÀBRICA"(AL COSTAT FÀBRICA RÈTRO), 08297 CASTELLGALÍ', played: true, status: 'Finalizado', result: '2-4', acta: {"categoria":"2ª B - Grupo 1","temporada":"2026-2027","equipo":"FALCONS DE SABADELL A.E.","jornada":8,"fecha":"2026-11-22","hora":"10:00","pabellon":"C/ AFORES, 11 BARRI LA FÀBRICA, 08297 CASTELLGALÍ","condicion":"Visitante","local":"CTT CASTELLGALÍ","visitante":"FALCONS DE SABADELL A.E.","marcador_global":"4 - 2","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"8197","nombre":"OLIVARES CENDRA, JOSEP"},{"letra":"X","licencia":"17981","nombre":"PASCUAL PARELLADA, LEANDRE"},{"letra":"Z","licencia":"14384","nombre":"CAYELLAS BONILLO, CARLA"}],"alineacion_rival":[{"letra":"A","licencia":"11076","nombre":"SERRA OLIVA, CARLES"},{"letra":"B","licencia":"12231","nombre":"BARLEAN, PAUL ADRIAN"},{"letra":"C","licencia":"11251","nombre":"GARCIA GALINDO, RAFAEL"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"OLIVARES CENDRA, JOSEP (Y)","jugador_rival":"SERRA OLIVA, CARLES (A)","parciales":["11-3","11-1","11-3"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"PASCUAL PARELLADA, LEANDRE (X)","jugador_rival":"BARLEAN, PAUL ADRIAN (B)","parciales":["11-13","3-11","7-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"CAYELLAS BONILLO, CARLA (Z)","jugador_rival":"GARCIA GALINDO, RAFAEL (C)","parciales":["8-11","5-11","4-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"2 - 1"},{"orden":4,"tipo":"Individual","jugador_falcons":"PASCUAL PARELLADA, LEANDRE (X)","jugador_rival":"SERRA OLIVA, CARLES (A)","parciales":["8-11","11-4","7-11","7-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"3 - 1"},{"orden":5,"tipo":"Individual","jugador_falcons":"OLIVARES CENDRA, JOSEP (Y)","jugador_rival":"GARCIA GALINDO, RAFAEL (C)","parciales":["13-15","2-11","14-12","12-10","15-13"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"3 - 2"},{"orden":6,"tipo":"Individual","jugador_falcons":"CAYELLAS BONILLO, CARLA (Z)","jugador_rival":"BARLEAN, PAUL ADRIAN (B)","parciales":["5-11","3-11","4-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"4 - 2"}],"totales":{"juegos":"7 / 14","puntos":"172 / 206"}} },
    { id: 609, jornada: 'Jornada 9', date: '2026-11-28', time: '19:00', opponent: 'GIRBAU VIC TT', team: '2ª B', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '2-4', acta: {"categoria":"2ª B - Grupo 1","temporada":"2026-2027","equipo":"FALCONS DE SABADELL A.E.","jornada":9,"fecha":"2026-11-28","hora":"19:00","pabellon":"C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC,08208 SABADELL","condicion":"Local","local":"FALCONS DE SABADELL A.E.","visitante":"GIRBAU VIC TT","marcador_global":"2 - 4","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"21266","nombre":"BALART ROS, ERIC"},{"letra":"B","licencia":"8197","nombre":"OLIVARES CENDRA, JOSEP"},{"letra":"C","licencia":"16664","nombre":"SOLER RACAMONDE, MARCEL"}],"alineacion_rival":[{"letra":"Y","licencia":"11949","nombre":"DACHS ESCOBAR, GIL"},{"letra":"X","licencia":"15850","nombre":"VIDAL MORA, FERRAN"},{"letra":"Z","licencia":"17337","nombre":"TOR PALOMA, ORIOL"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"BALART ROS, ERIC (A)","jugador_rival":"DACHS ESCOBAR, GIL (Y)","parciales":["6-11","6-11","8-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"OLIVARES CENDRA, JOSEP (B)","jugador_rival":"VIDAL MORA, FERRAN (X)","parciales":["11-6","6-11","11-4","11-4"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"SOLER RACAMONDE, MARCEL (C)","jugador_rival":"TOR PALOMA, ORIOL (Z)","parciales":["6-11","8-11","12-10","8-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"1 - 2"},{"orden":4,"tipo":"Individual","jugador_falcons":"BALART ROS, ERIC (A)","jugador_rival":"VIDAL MORA, FERRAN (X)","parciales":["12-10","11-8","7-11","7-11","11-5"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"2 - 2"},{"orden":5,"tipo":"Individual","jugador_falcons":"SOLER RACAMONDE, MARCEL (C)","jugador_rival":"DACHS ESCOBAR, GIL (Y)","parciales":["14-16","13-11","6-11","3-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"2 - 3"},{"orden":6,"tipo":"Individual","jugador_falcons":"OLIVARES CENDRA, JOSEP (B)","jugador_rival":"TOR PALOMA, ORIOL (Z)","parciales":["10-12","10-12","8-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"2 - 4"}],"totales":{"juegos":"8 / 15","puntos":"205 / 230"}} },
    { id: 610, jornada: 'Jornada 10', date: '2026-12-12', time: '16:00', opponent: 'CTT SENTMENAT - ACTIVIJOC', team: '2ª B', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 611, jornada: 'Jornada 11', date: '2027-01-09', time: '17:00', opponent: 'CTT VILANOVA DEL CAMI', team: '2ª B', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 612, jornada: 'Jornada 12', date: '2027-01-17', time: '11:00', opponent: 'TT C. JEMA', team: '2ª B', location: 'Visitante', venue: 'C/PRIMAVERA, 16/24, 08918 BADALONA', played: false, status: 'Pendiente por jugar', result: null },
    { id: 613, jornada: 'Jornada 13', date: '2027-01-24', time: '11:00', opponent: 'TT LLORENÇÀ', team: '2ª B', location: 'Visitante', venue: 'CARRETERA MONISTROL, SENSE NÚMERO (PAVELLÓ MUNICIPAL DE PONSFERRER), 08212 SANT LLORENÇ SAVALL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 614, jornada: 'Jornada 14', date: '2027-01-31', time: '11:00', opponent: 'SOSMATIC BADALONA', team: '2ª B', location: 'Visitante', venue: 'C/SANT ANASTASI, 14, 08911 BADALONA', played: false, status: 'Pendiente por jugar', result: null },
    { id: 615, jornada: 'Jornada 15', date: '2027-02-20', time: '17:00', opponent: 'CTT VILASSAR', team: '2ª B', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 616, jornada: 'Jornada 16', date: '2027-03-07', time: '11:00', opponent: 'MASQUEFA TTC', team: '2ª B', location: 'Visitante', venue: 'C/ SANTA CLARA 16- NAU B (RECINTE ROGELIO ROJO), 08783 MASQUEFA', played: false, status: 'Pendiente por jugar', result: null },
    { id: 617, jornada: 'Jornada 17', date: '2027-03-13', time: '17:00', opponent: 'CTT CASTELLGALÍ', team: '2ª B', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 618, jornada: 'Jornada 18', date: '2027-04-03', time: '16:00', opponent: 'GIRBAU VIC TT', team: '2ª B', location: 'Visitante', venue: 'PAVELLÓ MUN.ESP. "CASTELL D\'EN PLANES" CTRA. DE GURB, 1, 08500 VIC', played: false, status: 'Pendiente por jugar', result: null },
    // ── 3ª A "A" (Grupo 3) ──
    { id: 701, jornada: 'Jornada 1', date: '2026-09-27', time: '10:30', opponent: 'CLUB ARIEL \'A\'', team: '3ª A "A"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '4-2', acta: {"categoria":"3ª A \"A\" - Grupo 3","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027A\u0027","jornada":1,"fecha":"2026-09-27","hora":"10:30","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E. \u0027A\u0027","visitante":"CLUB ARIEL \u0027A\u0027","marcador_global":"4 - 2","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"15071","nombre":"LLOVET ORTEGA, AGNÈS"},{"letra":"B","licencia":"14307","nombre":"TRALLERO GARCIA, ONA"},{"letra":"C","licencia":"4670","nombre":"ARGELAGUET FRANQUELO, PAU"}],"alineacion_rival":[{"letra":"Y","licencia":"14984","nombre":"GONZALEZ DE GISPERT, FRANCISCO"},{"letra":"X","licencia":"21261","nombre":"BEIZ ZEINA, HAIDAR"},{"letra":"Z","licencia":"607","nombre":"CASTILLO BENÍTEZ, CARLOS JESÚS"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"LLOVET ORTEGA, AGNÈS (A)","jugador_rival":"GONZALEZ DE GISPERT, FRANCISCO (Y)","parciales":["12-10","11-9","11-8"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"TRALLERO GARCIA, ONA (B)","jugador_rival":"BEIZ ZEINA, HAIDAR (X)","parciales":["10-12","5-11","8-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"ARGELAGUET FRANQUELO, PAU (C)","jugador_rival":"CASTILLO BENÍTEZ, CARLOS JESÚS (Z)","parciales":["15-13","5-11","11-7","5-11","11-7"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"2 - 1"},{"orden":4,"tipo":"Individual","jugador_falcons":"LLOVET ORTEGA, AGNÈS (A)","jugador_rival":"BEIZ ZEINA, HAIDAR (X)","parciales":["6-11","2-11","14-16"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"2 - 2"},{"orden":5,"tipo":"Individual","jugador_falcons":"ARGELAGUET FRANQUELO, PAU (C)","jugador_rival":"GONZALEZ DE GISPERT, FRANCISCO (Y)","parciales":["8-11","11-8","13-11","13-11"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"3 - 2"},{"orden":6,"tipo":"Individual","jugador_falcons":"TRALLERO GARCIA, ONA (B)","jugador_rival":"CASTILLO BENÍTEZ, CARLOS JESÚS (Z)","parciales":["11-6","11-8","11-9"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"4 - 2"}],"totales":{"juegos":"12 / 9","puntos":"204 / 212"}} },
    { id: 702, jornada: 'Jornada 2', date: '2026-10-09', time: '19:00', opponent: 'CTT VILANOVA I LA GELTRU', team: '3ª A "A"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '2-4', acta: {"categoria":"3ª A \"A\" - Grupo 3","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027A\u0027","jornada":2,"fecha":"2026-10-09","hora":"19:00","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E. \u0027A\u0027","visitante":"CTT VILANOVA I LA GELTRU","marcador_global":"2 - 4","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"10192","nombre":"SERRANO FERRON, EMMANUEL"},{"letra":"X","licencia":"15071","nombre":"LLOVET ORTEGA, AGNÈS"},{"letra":"Z","licencia":"4670","nombre":"ARGELAGUET FRANQUELO, PAU"}],"alineacion_rival":[{"letra":"A","licencia":"467","nombre":"COBO HUESO, JOSE ANTONIO"},{"letra":"B","licencia":"15001","nombre":"MALVAR RAMIREZ, JUAN ANDRES"},{"letra":"C","licencia":"17643","nombre":"DEL RIO FERNANDEZ, JOAQUIN"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"SERRANO FERRON, EMMANUEL (Y)","jugador_rival":"COBO HUESO, JOSE ANTONIO (A)","parciales":["4-11","6-11","11-1","7-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"LLOVET ORTEGA, AGNÈS (X)","jugador_rival":"MALVAR RAMIREZ, JUAN ANDRES (B)","parciales":["10-12","6-11","7-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 2"},{"orden":3,"tipo":"Individual","jugador_falcons":"ARGELAGUET FRANQUELO, PAU (Z)","jugador_rival":"DEL RIO FERNANDEZ, JOAQUIN (C)","parciales":["12-10","16-14","5-11","11-13","6-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"0 - 3"},{"orden":4,"tipo":"Individual","jugador_falcons":"LLOVET ORTEGA, AGNÈS (X)","jugador_rival":"COBO HUESO, JOSE ANTONIO (A)","parciales":["13-11","11-6","11-4"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 3"},{"orden":5,"tipo":"Individual","jugador_falcons":"SERRANO FERRON, EMMANUEL (Y)","jugador_rival":"DEL RIO FERNANDEZ, JOAQUIN (C)","parciales":["9-11","11-6","11-2","13-11"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"2 - 3"},{"orden":6,"tipo":"Individual","jugador_falcons":"ARGELAGUET FRANQUELO, PAU (Z)","jugador_rival":"MALVAR RAMIREZ, JUAN ANDRES (B)","parciales":["11-7","5-11","8-11","5-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"2 - 4"}],"totales":{"juegos":"10 / 13","puntos":"209 / 218"}} },
    { id: 703, jornada: 'Jornada 3', date: '2026-10-18', time: '10:00', opponent: 'CTT VILASSAR \'B\'', team: '3ª A "A"', location: 'Visitante', venue: 'CARRER LLUIS JOVER, 22 BIS 1a PLANTA, 08340 VILASSAR DE MAR', played: true, status: 'Finalizado', result: '4-2', acta: {"categoria":"3ª A \"A\" - Grupo 3","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027A\u0027","jornada":3,"fecha":"2026-10-18","hora":"10:00","pabellon":"CARRER LLUIS JOVER, 22 BIS 1a PLANTA, 08340 VILASSAR DE MAR","condicion":"Visitante","local":"CTT VILASSAR \u0027B\u0027","visitante":"FALCONS SABADELL A.E. \u0027A\u0027","marcador_global":"2 - 4","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"17981","nombre":"PASCUAL PARELLADA, LEANDRE"},{"letra":"X","licencia":"10192","nombre":"SERRANO FERRON, EMMANUEL"},{"letra":"Z","licencia":"4670","nombre":"ARGELAGUET FRANQUELO, PAU"}],"alineacion_rival":[{"letra":"A","licencia":"18598","nombre":"SARABIA LOZANO, AITOR"},{"letra":"B","licencia":"11248","nombre":"GARCIA CERRILLO, VICTOR"},{"letra":"C","licencia":"18558","nombre":"BALLESTA ALBA, MARIA"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"PASCUAL PARELLADA, LEANDRE (Y)","jugador_rival":"SARABIA LOZANO, AITOR (A)","parciales":["8-11","10-12","11-6","10-12"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"SERRANO FERRON, EMMANUEL (X)","jugador_rival":"GARCIA CERRILLO, VICTOR (B)","parciales":["11-8","11-7","12-14","11-2"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"ARGELAGUET FRANQUELO, PAU (Z)","jugador_rival":"BALLESTA ALBA, MARIA (C)","parciales":["11-6","11-5","11-5"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 2"},{"orden":4,"tipo":"Individual","jugador_falcons":"SERRANO FERRON, EMMANUEL (X)","jugador_rival":"SARABIA LOZANO, AITOR (A)","parciales":["11-5","9-11","5-11","4-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"2 - 2"},{"orden":5,"tipo":"Individual","jugador_falcons":"PASCUAL PARELLADA, LEANDRE (Y)","jugador_rival":"BALLESTA ALBA, MARIA (C)","parciales":["8-11","11-4","11-5","11-4"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"2 - 3"},{"orden":6,"tipo":"Individual","jugador_falcons":"ARGELAGUET FRANQUELO, PAU (Z)","jugador_rival":"GARCIA CERRILLO, VICTOR (B)","parciales":["11-8","11-8","11-2"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"2 - 4"}],"totales":{"juegos":"14 / 8","puntos":"220 / 168"}} },
    { id: 704, jornada: 'Jornada 4', date: '2026-10-25', time: '10:30', opponent: 'CC SANTS', team: '3ª A "A"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '3-4', acta: {"categoria":"3ª A \"A\" - Grupo 3","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027A\u0027","jornada":4,"fecha":"2026-10-25","hora":"10:30","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E. \u0027A\u0027","visitante":"CC SANTS","marcador_global":"3 - 4","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"4670","nombre":"ARGELAGUET FRANQUELO, PAU"},{"letra":"B","licencia":"14307","nombre":"TRALLERO GARCIA, ONA"},{"letra":"C","licencia":"14384","nombre":"CAYELLAS BONILLO, CARLA"}],"alineacion_rival":[{"letra":"Y","licencia":"21545","nombre":"SALDAÑA VARGAS, MARVIN MICHEL"},{"letra":"X","licencia":"22838","nombre":"YANG XIA, YANLOX"},{"letra":"Z","licencia":"17005","nombre":"SANZ LORENTE, JOSE MARIA"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"ARGELAGUET FRANQUELO, PAU (A)","jugador_rival":"SALDAÑA VARGAS, MARVIN MICHEL (Y)","parciales":["11-4","11-7","12-10"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"TRALLERO GARCIA, ONA (B)","jugador_rival":"YANG XIA, YANLOX (X)","parciales":["11-9","9-11","14-12","9-11","7-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"CAYELLAS BONILLO, CARLA (C)","jugador_rival":"SANZ LORENTE, JOSE MARIA (Z)","parciales":["11-7","4-11","3-11","10-12"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"1 - 2"},{"orden":4,"tipo":"Individual","jugador_falcons":"ARGELAGUET FRANQUELO, PAU (A)","jugador_rival":"YANG XIA, YANLOX (X)","parciales":["11-8","8-11","11-8","11-4"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"2 - 2"},{"orden":5,"tipo":"Individual","jugador_falcons":"CAYELLAS BONILLO, CARLA (C)","jugador_rival":"SALDAÑA VARGAS, MARVIN MICHEL (Y)","parciales":["7-11","5-11","7-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"2 - 3"},{"orden":6,"tipo":"Individual","jugador_falcons":"TRALLERO GARCIA, ONA (B)","jugador_rival":"SANZ LORENTE, JOSE MARIA (Z)","parciales":["11-5","6-11","11-4","11-4"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"3 - 3"},{"orden":7,"tipo":"Dobles","jugador_falcons":"ARGELAGUET FRANQUELO, PAU / TRALLERO GARCIA, ONA (D)","jugador_rival":"YANG XIA, YANLOX / SALDAÑA VARGAS, MARVIN MICHEL (D)","parciales":["11-6","11-8","11-13","7-11","7-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"3 - 4"}],"totales":{"juegos":"14 / 14","puntos":"258 / 253"}} },
    { id: 705, jornada: 'Jornada 5', date: '2026-11-01', time: '12:00', opponent: 'CLUB ESPORTIU BONASPORT', team: '3ª A "A"', location: 'Visitante', venue: 'CARRER DE VISTABELLA, 11, 08022 BARCELONA', played: true, status: 'Finalizado', result: '4-2', acta: {"categoria":"3ª A \"A\" - Grupo 3","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027A\u0027","jornada":5,"fecha":"2026-11-01","hora":"12:00","pabellon":"CARRER DE VISTABELLA, 11, 08022 BARCELONA","condicion":"Visitante","local":"CLUB ESPORTIU BONASPORT","visitante":"FALCONS SABADELL A.E. \u0027A\u0027","marcador_global":"2 - 4","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"14307","nombre":"TRALLERO GARCIA, ONA"},{"letra":"X","licencia":"15071","nombre":"LLOVET ORTEGA, AGNÈS"},{"letra":"Z","licencia":"4670","nombre":"ARGELAGUET FRANQUELO, PAU"}],"alineacion_rival":[{"letra":"A","licencia":"19737","nombre":"GORINA TARRE, MAX"},{"letra":"B","licencia":"7837","nombre":"VAN BERGEN DIAZ, PATRIK JOAN"},{"letra":"C","licencia":"20851","nombre":"SAGALES BOIXEDA, ANTONIO"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"TRALLERO GARCIA, ONA (Y)","jugador_rival":"GORINA TARRE, MAX (A)","parciales":["11-7","12-14","11-7","9-11","11-6"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"LLOVET ORTEGA, AGNÈS (X)","jugador_rival":"VAN BERGEN DIAZ, PATRIK JOAN (B)","parciales":["11-7","11-9","9-11","8-11","9-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"ARGELAGUET FRANQUELO, PAU (Z)","jugador_rival":"SAGALES BOIXEDA, ANTONIO (C)","parciales":["11-1","11-3","11-1"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 2"},{"orden":4,"tipo":"Individual","jugador_falcons":"LLOVET ORTEGA, AGNÈS (X)","jugador_rival":"GORINA TARRE, MAX (A)","parciales":["7-11","15-13","11-3","11-5"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"1 - 3"},{"orden":5,"tipo":"Individual","jugador_falcons":"TRALLERO GARCIA, ONA (Y)","jugador_rival":"SAGALES BOIXEDA, ANTONIO (C)","parciales":["11-1","11-1","11-3"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 4"},{"orden":6,"tipo":"Individual","jugador_falcons":"ARGELAGUET FRANQUELO, PAU (Z)","jugador_rival":"VAN BERGEN DIAZ, PATRIK JOAN (B)","parciales":["10-12","10-12","11-6","5-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"2 - 4"}],"totales":{"juegos":"15 / 9","puntos":"248 / 177"}} },
    { id: 706, jornada: 'Jornada 6', date: '2026-11-08', time: '10:30', opponent: 'CTT BAUHAUS Castelldefels', team: '3ª A "A"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '2-4', acta: {"categoria":"3ª A \"A\" - Grupo 3","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027A\u0027","jornada":6,"fecha":"2026-11-08","hora":"10:30","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E. \u0027A\u0027","visitante":"CTT BAUHAUS Castelldefels","marcador_global":"2 - 4","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"6567","nombre":"CHAVARRIA GARCIA, ISAAC"},{"letra":"B","licencia":"14307","nombre":"TRALLERO GARCIA, ONA"},{"letra":"C","licencia":"10192","nombre":"SERRANO FERRON, EMMANUEL"}],"alineacion_rival":[{"letra":"Y","licencia":"18577","nombre":"MIRANDA PÉREZ, FRANCISCO"},{"letra":"X","licencia":"21396","nombre":"PARDILLO LOZANO, FRANCISCO"},{"letra":"Z","licencia":"20785","nombre":"ADRIÁN BERRIO, POL"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"CHAVARRIA GARCIA, ISAAC (A)","jugador_rival":"MIRANDA PÉREZ, FRANCISCO (Y)","parciales":["2-11","7-11","9-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"TRALLERO GARCIA, ONA (B)","jugador_rival":"PARDILLO LOZANO, FRANCISCO (X)","parciales":["11-2","11-7","11-6"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"SERRANO FERRON, EMMANUEL (C)","jugador_rival":"ADRIÁN BERRIO, POL (Z)","parciales":["5-11","11-8","7-11","10-12"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"1 - 2"},{"orden":4,"tipo":"Individual","jugador_falcons":"CHAVARRIA GARCIA, ISAAC (A)","jugador_rival":"PARDILLO LOZANO, FRANCISCO (X)","parciales":["9-11","9-11","7-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"1 - 3"},{"orden":5,"tipo":"Individual","jugador_falcons":"SERRANO FERRON, EMMANUEL (C)","jugador_rival":"MIRANDA PÉREZ, FRANCISCO (Y)","parciales":["14-12","11-4","11-6"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"2 - 3"},{"orden":6,"tipo":"Individual","jugador_falcons":"TRALLERO GARCIA, ONA (B)","jugador_rival":"ADRIÁN BERRIO, POL (Z)","parciales":["11-9","6-11","8-11","11-7","4-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"2 - 4"}],"totales":{"juegos":"9 / 12","puntos":"185 / 194"}} },
    { id: 707, jornada: 'Jornada 7', date: '2026-11-15', time: '10:30', opponent: 'TT ELS 8 LA GARRIGA', team: '3ª A "A"', location: 'Visitante', venue: 'C/BASSAL S/N (AV. AVI MUSQUERA) LES PISCINES MUNICIPALS, 08530 LA GARRIGA', played: true, status: 'Finalizado', result: '2-4', acta: {"categoria":"3ª A \"A\" - Grupo 3","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027A\u0027","jornada":7,"fecha":"2026-11-15","hora":"10:30","pabellon":"C/ BASSAL S/N (AV. AVI MUSQUERA) LES PISCINES MUNICIPALS, 08530 LA GARRIGA","condicion":"Visitante","local":"TT ELS 8 LA GARRIGA","visitante":"FALCONS SABADELL A.E. \u0027A\u0027","marcador_global":"4 - 2","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"17412","nombre":"TURU OBRADORS, JORDI"},{"letra":"B","licencia":"17981","nombre":"PASCUAL PARELLADA, LEANDRE"},{"letra":"C","licencia":"4670","nombre":"ARGELAGUET FRANQUELO, PAU"}],"alineacion_rival":[{"letra":"Y","licencia":"18082","nombre":"CAELLES VIDAL, MARC"},{"letra":"X","licencia":"19715","nombre":"CAVERO SANCHEZ, ALEIX"},{"letra":"Z","licencia":"15517","nombre":"LIAO MARTÍNEZ, ARNAU"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"TURU OBRADORS, JORDI (A)","jugador_rival":"CAELLES VIDAL, MARC (Y)","parciales":["11-1","11-8","11-6"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"PASCUAL PARELLADA, LEANDRE (B)","jugador_rival":"CAVERO SANCHEZ, ALEIX (X)","parciales":["10-12","11-8","11-7","8-11","7-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"ARGELAGUET FRANQUELO, PAU (C)","jugador_rival":"LIAO MARTÍNEZ, ARNAU (Z)","parciales":["4-11","9-11","8-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"2 - 1"},{"orden":4,"tipo":"Individual","jugador_falcons":"TURU OBRADORS, JORDI (A)","jugador_rival":"CAVERO SANCHEZ, ALEIX (X)","parciales":["11-2","11-2","9-11","11-3"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"2 - 2"},{"orden":5,"tipo":"Individual","jugador_falcons":"ARGELAGUET FRANQUELO, PAU (C)","jugador_rival":"CAELLES VIDAL, MARC (Y)","parciales":["14-16","9-11","11-9","5-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"3 - 2"},{"orden":6,"tipo":"Individual","jugador_falcons":"PASCUAL PARELLADA, LEANDRE (B)","jugador_rival":"LIAO MARTÍNEZ, ARNAU (Z)","parciales":["6-11","10-12","11-8","11-8","9-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"4 - 2"}],"totales":{"juegos":"11 / 13","puntos":"229 / 212"}} },
    { id: 708, jornada: 'Jornada 8', date: '2026-11-22', time: '10:30', opponent: 'CPP IGUALADA', team: '3ª A "A"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '1-5', acta: {"categoria":"3ª A \"A\" - Grupo 3","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027A\u0027","jornada":8,"fecha":"2026-11-22","hora":"10:30","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E. \u0027A\u0027","visitante":"CPP IGUALADA","marcador_global":"1 - 5","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"15071","nombre":"LLOVET ORTEGA, AGNÈS"},{"letra":"X","licencia":"14307","nombre":"TRALLERO GARCIA, ONA"},{"letra":"Z","licencia":"4670","nombre":"ARGELAGUET FRANQUELO, PAU"}],"alineacion_rival":[{"letra":"A","licencia":"14197","nombre":"PIÑAR FERNANDEZ, RICARD"},{"letra":"B","licencia":"18536","nombre":"RIVERO LAFOZ, ERIC"},{"letra":"C","licencia":"19162","nombre":"RIVERO BORREGA, JORDI"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"LLOVET ORTEGA, AGNÈS (Y)","jugador_rival":"PIÑAR FERNANDEZ, RICARD (A)","parciales":["4-11","5-11","13-11","6-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"TRALLERO GARCIA, ONA (X)","jugador_rival":"RIVERO LAFOZ, ERIC (B)","parciales":["9-11","8-11","9-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 2"},{"orden":3,"tipo":"Individual","jugador_falcons":"ARGELAGUET FRANQUELO, PAU (Z)","jugador_rival":"RIVERO BORREGA, JORDI (C)","parciales":["11-9","11-9","11-4"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 2"},{"orden":4,"tipo":"Individual","jugador_falcons":"TRALLERO GARCIA, ONA (X)","jugador_rival":"PIÑAR FERNANDEZ, RICARD (A)","parciales":["8-11","9-11","11-8","9-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"1 - 3"},{"orden":5,"tipo":"Individual","jugador_falcons":"LLOVET ORTEGA, AGNÈS (Y)","jugador_rival":"RIVERO BORREGA, JORDI (C)","parciales":["4-11","9-11","11-9","11-13"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"1 - 4"},{"orden":6,"tipo":"Individual","jugador_falcons":"ARGELAGUET FRANQUELO, PAU (Z)","jugador_rival":"RIVERO LAFOZ, ERIC (B)","parciales":["8-11","12-10","7-11","9-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"1 - 5"}],"totales":{"juegos":"7 / 15","puntos":"195 / 227"}} },
    { id: 709, jornada: 'Jornada 9', date: '2026-11-28', time: '16:00', opponent: 'CTT CARDEDEU EIG', team: '3ª A "A"', location: 'Visitante', venue: 'GIMNÀS ESCOLA DOLORS GRANÉS, C/ LLUÍS VIVES, S/N,, 08440 CARDEDEU', played: true, status: 'Finalizado', result: '3-4', acta: {"categoria":"3ª A \"A\" - Grupo 3","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027A\u0027","jornada":9,"fecha":"2026-11-28","hora":"16:00","pabellon":"GIMNÀS ESCOLA DOLORS GRANÉS, C/ LLUÍS VIVES, S/N, 08440 CARDEDEU","condicion":"Visitante","local":"CTT CARDEDEU EIG","visitante":"FALCONS SABADELL A.E. \u0027A\u0027","marcador_global":"4 - 3","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"14384","nombre":"CAYELLAS BONILLO, CARLA"},{"letra":"X","licencia":"15071","nombre":"LLOVET ORTEGA, AGNÈS"},{"letra":"Z","licencia":"14307","nombre":"TRALLERO GARCIA, ONA"}],"alineacion_rival":[{"letra":"A","licencia":"14689","nombre":"GARCÍA ROSA, JAVIER"},{"letra":"B","licencia":"16122","nombre":"CLAVERA SOLEY, JAUME"},{"letra":"C","licencia":"20878","nombre":"TEIXIDÓ REQUESENS, ALBERT"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"CAYELLAS BONILLO, CARLA (Y)","jugador_rival":"GARCÍA ROSA, JAVIER (A)","parciales":["4-11","8-11","7-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"LLOVET ORTEGA, AGNÈS (X)","jugador_rival":"CLAVERA SOLEY, JAUME (B)","parciales":["5-11","12-14","9-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"2 - 0"},{"orden":3,"tipo":"Individual","jugador_falcons":"TRALLERO GARCIA, ONA (Z)","jugador_rival":"TEIXIDÓ REQUESENS, ALBERT (C)","parciales":["11-5","11-3","7-11","9-11","11-7"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"2 - 1"},{"orden":4,"tipo":"Individual","jugador_falcons":"LLOVET ORTEGA, AGNÈS (X)","jugador_rival":"GARCÍA ROSA, JAVIER (A)","parciales":["11-5","11-2","11-3"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"2 - 2"},{"orden":5,"tipo":"Individual","jugador_falcons":"CAYELLAS BONILLO, CARLA (Y)","jugador_rival":"TEIXIDÓ REQUESENS, ALBERT (C)","parciales":["3-11","2-11","5-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"3 - 2"},{"orden":6,"tipo":"Individual","jugador_falcons":"TRALLERO GARCIA, ONA (Z)","jugador_rival":"CLAVERA SOLEY, JAUME (B)","parciales":["6-11","6-11","11-8","11-6","11-8"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"3 - 3"},{"orden":7,"tipo":"Dobles","jugador_falcons":"LLOVET ORTEGA, AGNÈS / TRALLERO GARCIA, ONA (D)","jugador_rival":"CLAVERA SOLEY, JAUME / GARCÍA ROSA, JAVIER (D)","parciales":["12-10","8-11","9-11","11-6","10-12"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"4 - 3"}],"totales":{"juegos":"11 / 16","puntos":"232 / 243"}} },
    { id: 710, jornada: 'Jornada 10', date: '2026-12-13', time: '11:00', opponent: 'CLUB ARIEL \'A\'', team: '3ª A "A"', location: 'Visitante', venue: 'C/ MAIGNON, 16, BAIXOS, 08024 BARCELONA', played: false, status: 'Pendiente por jugar', result: null },
    { id: 711, jornada: 'Jornada 11', date: '2027-01-10', time: '11:00', opponent: 'CTT VILANOVA I LA GELTRU', team: '3ª A "A"', location: 'Visitante', venue: 'PAVELLO MUNICIPAL D\'ESPORTS. PL. CASERNAS S/N, 08800 VILANOVA I LA GELTRU', played: false, status: 'Pendiente por jugar', result: null },
    { id: 712, jornada: 'Jornada 12', date: '2027-01-17', time: '10:30', opponent: 'CTT VILASSAR \'B\'', team: '3ª A "A"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 713, jornada: 'Jornada 13', date: '2027-01-23', time: '11:00', opponent: 'CC SANTS', team: '3ª A "A"', location: 'Visitante', venue: 'C/ ANTONI CAMPMANY, 72-76, 08014 BARCELONA', played: false, status: 'Pendiente por jugar', result: null },
    { id: 714, jornada: 'Jornada 14', date: '2027-01-31', time: '10:30', opponent: 'CLUB ESPORTIU BONASPORT', team: '3ª A "A"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 715, jornada: 'Jornada 15', date: '2027-02-21', time: '11:00', opponent: 'CTT BAUHAUS Castelldefels', team: '3ª A "A"', location: 'Visitante', venue: 'PASSEIG DEL PITORT 198-200 (CANTONADA AV.DEL CANAL), 08860 CASTELLDEFELS', played: false, status: 'Pendiente por jugar', result: null },
    { id: 716, jornada: 'Jornada 16', date: '2027-03-07', time: '10:30', opponent: 'TT ELS 8 LA GARRIGA', team: '3ª A "A"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 717, jornada: 'Jornada 17', date: '2027-03-14', time: '11:00', opponent: 'CPP IGUALADA', team: '3ª A "A"', location: 'Visitante', venue: 'POLIESPORTIU LES COMES (CARRER CARLES RIBA, S/N), 08700 IGUALADA', played: false, status: 'Pendiente por jugar', result: null },
    { id: 718, jornada: 'Jornada 18', date: '2027-04-04', time: '10:30', opponent: 'CTT CARDEDEU EIG', team: '3ª A "A"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    // ── 3ª A "B" (Grupo 1) ──
    { id: 801, jornada: 'Jornada 1', date: '2026-09-27', time: '10:30', opponent: 'LLUÏSOS D\'HORTA TT', team: '3ª A "B"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '4-2', acta: {"categoria":"3ª A \"B\" - Grupo 1","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027B\u0027","jornada":1,"fecha":"2026-09-27","hora":"10:30","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E. \u0027B\u0027","visitante":"LLUÏSOS D\u0027HORTA TT","marcador_global":"4 - 2","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"17507","nombre":"SOLER CROSAS, ALBERT"},{"letra":"B","licencia":"15823","nombre":"AYNO CAMPILLO, BIEL"},{"letra":"C","licencia":"14174","nombre":"RAMÍREZ BERMÚDEZ, RAFAEL"}],"alineacion_rival":[{"letra":"Y","licencia":"19052","nombre":"PALACIOS SALVADO, MIGUEL ANGEL"},{"letra":"X","licencia":"18177","nombre":"MARTINEZ SOUSA, JAUME"},{"letra":"Z","licencia":"20811","nombre":"TARRIDA CARRERA, ORIOL"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"SOLER CROSAS, ALBERT (A)","jugador_rival":"PALACIOS SALVADO, MIGUEL ANGEL (Y)","parciales":["11-2","11-5","11-1"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"AYNO CAMPILLO, BIEL (B)","jugador_rival":"MARTINEZ SOUSA, JAUME (X)","parciales":["8-11","16-14","9-11","5-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"RAMÍREZ BERMÚDEZ, RAFAEL (C)","jugador_rival":"TARRIDA CARRERA, ORIOL (Z)","parciales":["11-3","11-1","11-1"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"2 - 1"},{"orden":4,"tipo":"Individual","jugador_falcons":"SOLER CROSAS, ALBERT (A)","jugador_rival":"MARTINEZ SOUSA, JAUME (X)","parciales":["13-11","9-11","9-11","7-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"2 - 2"},{"orden":5,"tipo":"Individual","jugador_falcons":"RAMÍREZ BERMÚDEZ, RAFAEL (C)","jugador_rival":"PALACIOS SALVADO, MIGUEL ANGEL (Y)","parciales":["11-1","11-2","11-6"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"3 - 2"},{"orden":6,"tipo":"Individual","jugador_falcons":"AYNO CAMPILLO, BIEL (B)","jugador_rival":"TARRIDA CARRERA, ORIOL (Z)","parciales":["11-3","11-4","11-1"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"4 - 2"}],"totales":{"juegos":"14 / 6","puntos":"208 / 121"}} },
    { id: 802, jornada: 'Jornada 2', date: '2026-10-11', time: '10:30', opponent: 'MOLLET 2002 TT', team: '3ª A "B"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '4-2', acta: {"categoria":"3ª A \"B\" - Grupo 1","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027B\u0027","jornada":2,"fecha":"2026-10-11","hora":"10:30","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E. \u0027B\u0027","visitante":"MOLLET 2002 TT","marcador_global":"4 - 2","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"4228","nombre":"MARTI NANCLARES, RICARD"},{"letra":"X","licencia":"14174","nombre":"RAMÍREZ BERMÚDEZ, RAFAEL"},{"letra":"Z","licencia":"16128","nombre":"BELLA BARBA, IVAN"}],"alineacion_rival":[{"letra":"A","licencia":"22511","nombre":"WESTHOFEN, MARTÍN"},{"letra":"B","licencia":"12166","nombre":"ROCA CARREIRA, JOAN"},{"letra":"C","licencia":"22510","nombre":"GÓNZALEZ SODRIC, CLIMENT"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"MARTI NANCLARES, RICARD (Y)","jugador_rival":"WESTHOFEN, MARTÍN (A)","parciales":["4-11","11-6","11-8","6-11","6-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"RAMÍREZ BERMÚDEZ, RAFAEL (X)","jugador_rival":"ROCA CARREIRA, JOAN (B)","parciales":["11-4","11-8","11-9"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"BELLA BARBA, IVAN (Z)","jugador_rival":"GÓNZALEZ SODRIC, CLIMENT (C)","parciales":["11-1","11-8","11-3"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"2 - 1"},{"orden":4,"tipo":"Individual","jugador_falcons":"RAMÍREZ BERMÚDEZ, RAFAEL (X)","jugador_rival":"WESTHOFEN, MARTÍN (A)","parciales":["11-6","11-9","11-2"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"3 - 1"},{"orden":5,"tipo":"Individual","jugador_falcons":"MARTI NANCLARES, RICARD (Y)","jugador_rival":"GÓNZALEZ SODRIC, CLIMENT (C)","parciales":["11-6","11-6","12-10"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"4 - 1"},{"orden":6,"tipo":"Individual","jugador_falcons":"BELLA BARBA, IVAN (Z)","jugador_rival":"ROCA CARREIRA, JOAN (B)","parciales":["11-9","4-11","11-13","10-12"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"4 - 2"}],"totales":{"juegos":"15 / 6","puntos":"207 / 164"}} },
    { id: 803, jornada: 'Jornada 3', date: '2026-10-18', time: '10:00', opponent: 'CTT ELS AMICS TERRASSA', team: '3ª A "B"', location: 'Visitante', venue: 'CTRA. DE MATADEPERA, 323, 08225 TERRASSA', played: true, status: 'Finalizado', result: '4-2', acta: {"categoria":"3ª A \"B\" - Grupo 1","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027B\u0027","jornada":3,"fecha":"2026-10-18","hora":"10:00","pabellon":"CTRA. DE MATADEPERA, 323, 08225 TERRASSA","condicion":"Visitante","local":"CTT ELS AMICS TERRASSA","visitante":"FALCONS SABADELL A.E. \u0027B\u0027","marcador_global":"2 - 4","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"16128","nombre":"BELLA BARBA, IVAN"},{"letra":"X","licencia":"4228","nombre":"MARTI NANCLARES, RICARD"},{"letra":"Z","licencia":"19429","nombre":"DIAZ GENIS, JORDI"}],"alineacion_rival":[{"letra":"A","licencia":"8920","nombre":"GARCIA VALL, JOSE"},{"letra":"B","licencia":"6182","nombre":"MARTINEZ RIBAS, RAMON"},{"letra":"C","licencia":"14180","nombre":"AGUILAR HUGUET, ANTONI"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"BELLA BARBA, IVAN (Y)","jugador_rival":"GARCIA VALL, JOSE (A)","parciales":["7-11","5-11","8-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"MARTI NANCLARES, RICARD (X)","jugador_rival":"MARTINEZ RIBAS, RAMON (B)","parciales":["11-8","11-4","11-3"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"DIAZ GENIS, JORDI (Z)","jugador_rival":"AGUILAR HUGUET, ANTONI (C)","parciales":["11-13","12-10","12-10","11-8"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"1 - 2"},{"orden":4,"tipo":"Individual","jugador_falcons":"MARTI NANCLARES, RICARD (X)","jugador_rival":"GARCIA VALL, JOSE (A)","parciales":["6-11","9-11","11-8","6-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"2 - 2"},{"orden":5,"tipo":"Individual","jugador_falcons":"BELLA BARBA, IVAN (Y)","jugador_rival":"AGUILAR HUGUET, ANTONI (C)","parciales":["7-11","12-10","11-8","10-12","11-9"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"2 - 3"},{"orden":6,"tipo":"Individual","jugador_falcons":"DIAZ GENIS, JORDI (Z)","jugador_rival":"MARTINEZ RIBAS, RAMON (B)","parciales":["5-11","11-6","8-11","11-6","11-5"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"2 - 4"}],"totales":{"juegos":"13 / 11","puntos":"228 / 219"}} },
    { id: 804, jornada: 'Jornada 4', date: '2026-10-25', time: '10:30', opponent: 'CTT ATENEU 1882', team: '3ª A "B"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '1-5', acta: {"categoria":"3ª A \"B\" - Grupo 1","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027B\u0027","jornada":4,"fecha":"2026-10-25","hora":"10:30","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E. \u0027B\u0027","visitante":"CTT ATENEU 1882","marcador_global":"1 - 5","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"17507","nombre":"SOLER CROSAS, ALBERT"},{"letra":"B","licencia":"16128","nombre":"BELLA BARBA, IVAN"},{"letra":"C","licencia":"19429","nombre":"DIAZ GENIS, JORDI"}],"alineacion_rival":[{"letra":"Y","licencia":"13217","nombre":"MARTINEZ RODRIGUEZ, FRANCISCO"},{"letra":"X","licencia":"20825","nombre":"RUIZ SANCHEZ, JOEL"},{"letra":"Z","licencia":"17608","nombre":"ARMENTEROS BOTÍ, CIRO"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"SOLER CROSAS, ALBERT (A)","jugador_rival":"MARTINEZ RODRIGUEZ, FRANCISCO (Y)","parciales":["11-8","11-9","4-11","8-11","11-13"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"BELLA BARBA, IVAN (B)","jugador_rival":"RUIZ SANCHEZ, JOEL (X)","parciales":["5-11","6-11","6-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 2"},{"orden":3,"tipo":"Individual","jugador_falcons":"DIAZ GENIS, JORDI (C)","jugador_rival":"ARMENTEROS BOTÍ, CIRO (Z)","parciales":["4-11","11-4","11-7","11-9"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"1 - 2"},{"orden":4,"tipo":"Individual","jugador_falcons":"SOLER CROSAS, ALBERT (A)","jugador_rival":"RUIZ SANCHEZ, JOEL (X)","parciales":["9-11","5-11","10-12"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"1 - 3"},{"orden":5,"tipo":"Individual","jugador_falcons":"DIAZ GENIS, JORDI (C)","jugador_rival":"MARTINEZ RODRIGUEZ, FRANCISCO (Y)","parciales":["7-11","9-11","14-16"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"1 - 4"},{"orden":6,"tipo":"Individual","jugador_falcons":"BELLA BARBA, IVAN (B)","jugador_rival":"ARMENTEROS BOTÍ, CIRO (Z)","parciales":["6-11","9-11","9-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"1 - 5"}],"totales":{"juegos":"5 / 16","puntos":"177 / 221"}} },
    { id: 805, jornada: 'Jornada 5', date: '2026-11-01', time: '11:00', opponent: 'CLUB ARIEL \'B\'', team: '3ª A "B"', location: 'Visitante', venue: 'C/ MAIGNON, 16, BAIXOS, 08024 BARCELONA', played: true, status: 'Finalizado', result: '1-5', acta: {"categoria":"3ª A \"B\" - Grupo 1","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027B\u0027","jornada":5,"fecha":"2026-11-01","hora":"11:00","pabellon":"C/ MAIGNON, 16, BAIXOS, 08024 BARCELONA","condicion":"Visitante","local":"CLUB ARIEL \u0027B\u0027","visitante":"FALCONS SABADELL A.E. \u0027B\u0027","marcador_global":"5 - 1","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"21017","nombre":"PRIETO CARDOZO, ALVARO EDUARDO"},{"letra":"B","licencia":"15823","nombre":"AYNO CAMPILLO, BIEL"},{"letra":"C","licencia":"4228","nombre":"MARTI NANCLARES, RICARD"}],"alineacion_rival":[{"letra":"Y","licencia":"20484","nombre":"TORT ARMENGOL, JOSEP"},{"letra":"X","licencia":"16102","nombre":"SANTACANA ARIÑO, XAVIER"},{"letra":"Z","licencia":"22734","nombre":"PESTARINO, MARCOS WENCESLAO"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"PRIETO CARDOZO, ALVARO EDUARDO (A)","jugador_rival":"TORT ARMENGOL, JOSEP (Y)","parciales":["9-11","11-3","7-11","6-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"AYNO CAMPILLO, BIEL (B)","jugador_rival":"SANTACANA ARIÑO, XAVIER (X)","parciales":["3-11","11-8","11-13","9-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"2 - 0"},{"orden":3,"tipo":"Individual","jugador_falcons":"MARTI NANCLARES, RICARD (C)","jugador_rival":"PESTARINO, MARCOS WENCESLAO (Z)","parciales":["2-11","11-6","6-11","10-12"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"3 - 0"},{"orden":4,"tipo":"Individual","jugador_falcons":"PRIETO CARDOZO, ALVARO EDUARDO (A)","jugador_rival":"SANTACANA ARIÑO, XAVIER (X)","parciales":["6-11","8-11","4-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"4 - 0"},{"orden":5,"tipo":"Individual","jugador_falcons":"MARTI NANCLARES, RICARD (C)","jugador_rival":"TORT ARMENGOL, JOSEP (Y)","parciales":["17-15","5-11","5-11","11-9","11-6"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"4 - 1"},{"orden":6,"tipo":"Individual","jugador_falcons":"AYNO CAMPILLO, BIEL (B)","jugador_rival":"PESTARINO, MARCOS WENCESLAO (Z)","parciales":["7-11","7-11","11-13"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"5 - 1"}],"totales":{"juegos":"6 / 17","puntos":"188 / 239"}} },
    { id: 806, jornada: 'Jornada 6', date: '2026-11-08', time: '10:30', opponent: 'LLUÏSOS DE GRÀCIA', team: '3ª A "B"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '2-4', acta: {"categoria":"3ª A \"B\" - Grupo 1","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027B\u0027","jornada":6,"fecha":"2026-11-08","hora":"10:30","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E. \u0027B\u0027","visitante":"LLUÏSOS DE GRÀCIA","marcador_global":"2 - 4","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"15823","nombre":"AYNO CAMPILLO, BIEL"},{"letra":"X","licencia":"4228","nombre":"MARTI NANCLARES, RICARD"},{"letra":"Z","licencia":"16128","nombre":"BELLA BARBA, IVAN"}],"alineacion_rival":[{"letra":"A","licencia":"19154","nombre":"RUIZ PLA, MANEL"},{"letra":"B","licencia":"15586","nombre":"BARDAJÍ DELATTE, TEO"},{"letra":"C","licencia":"21189","nombre":"MEDINA LEÓN, ALVARO"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"AYNO CAMPILLO, BIEL (Y)","jugador_rival":"RUIZ PLA, MANEL (A)","parciales":["6-11","11-3","11-6","12-10"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"MARTI NANCLARES, RICARD (X)","jugador_rival":"BARDAJÍ DELATTE, TEO (B)","parciales":["4-11","8-11","11-7","11-5","5-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"BELLA BARBA, IVAN (Z)","jugador_rival":"MEDINA LEÓN, ALVARO (C)","parciales":["9-11","9-11","5-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"1 - 2"},{"orden":4,"tipo":"Individual","jugador_falcons":"MARTI NANCLARES, RICARD (X)","jugador_rival":"RUIZ PLA, MANEL (A)","parciales":["11-5","11-1","11-4"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"2 - 2"},{"orden":5,"tipo":"Individual","jugador_falcons":"AYNO CAMPILLO, BIEL (Y)","jugador_rival":"MEDINA LEÓN, ALVARO (C)","parciales":["7-11","8-11","8-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"2 - 3"},{"orden":6,"tipo":"Individual","jugador_falcons":"BELLA BARBA, IVAN (Z)","jugador_rival":"BARDAJÍ DELATTE, TEO (B)","parciales":["2-11","2-11","5-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"2 - 4"}],"totales":{"juegos":"8 / 13","puntos":"167 / 184"}} },
    { id: 807, jornada: 'Jornada 7', date: '2026-11-14', time: '11:00', opponent: 'TT SANT ANDREU', team: '3ª A "B"', location: 'Visitante', venue: 'C/ COROLEU, 15, 2N, 08030 BARCELONA', played: true, status: 'Finalizado', result: '2-4', acta: {"categoria":"3ª A \"B\" - Grupo 1","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027B\u0027","jornada":7,"fecha":"2026-11-14","hora":"11:00","pabellon":"C/ COROLEU, 15, 2N, 08030 BARCELONA","condicion":"Visitante","local":"TT SANT ANDREU","visitante":"FALCONS SABADELL A.E. \u0027B\u0027","marcador_global":"4 - 2","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"4228","nombre":"MARTI NANCLARES, RICARD"},{"letra":"X","licencia":"19429","nombre":"DIAZ GENIS, JORDI"},{"letra":"Z","licencia":"16128","nombre":"BELLA BARBA, IVAN"}],"alineacion_rival":[{"letra":"A","licencia":"5430","nombre":"OLIVES TORRES, MIGUEL ANTON"},{"letra":"B","licencia":"12955","nombre":"TO GUARDIOLA, PERE"},{"letra":"C","licencia":"19245","nombre":"BLANCO IRANZO, MANUEL"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"MARTI NANCLARES, RICARD (Y)","jugador_rival":"OLIVES TORRES, MIGUEL ANTON (A)","parciales":["10-12","11-13","12-14"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"DIAZ GENIS, JORDI (X)","jugador_rival":"TO GUARDIOLA, PERE (B)","parciales":["7-11","7-11","6-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"2 - 0"},{"orden":3,"tipo":"Individual","jugador_falcons":"BELLA BARBA, IVAN (Z)","jugador_rival":"BLANCO IRANZO, MANUEL (C)","parciales":["11-5","11-6","11-7"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"2 - 1"},{"orden":4,"tipo":"Individual","jugador_falcons":"DIAZ GENIS, JORDI (X)","jugador_rival":"OLIVES TORRES, MIGUEL ANTON (A)","parciales":["7-11","8-11","9-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"3 - 1"},{"orden":5,"tipo":"Individual","jugador_falcons":"MARTI NANCLARES, RICARD (Y)","jugador_rival":"BLANCO IRANZO, MANUEL (C)","parciales":["11-2","11-8","11-5"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"3 - 2"},{"orden":6,"tipo":"Individual","jugador_falcons":"BELLA BARBA, IVAN (Z)","jugador_rival":"TO GUARDIOLA, PERE (B)","parciales":["7-11","7-11","14-12","10-12"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"4 - 2"}],"totales":{"juegos":"7 / 12","puntos":"181 / 184"}} },
    { id: 808, jornada: 'Jornada 8', date: '2026-11-22', time: '10:30', opponent: 'CTT SANTA P FECOSAUTO', team: '3ª A "B"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '2-4', acta: {"categoria":"3ª A \"B\" - Grupo 1","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027B\u0027","jornada":8,"fecha":"2026-11-22","hora":"10:30","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E. \u0027B\u0027","visitante":"CTT SANTA P FECOSAUTO","marcador_global":"2 - 4","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"16128","nombre":"BELLA BARBA, IVAN"},{"letra":"X","licencia":"11510","nombre":"ROMAN GONZALEZ, MIGUEL"},{"letra":"Z","licencia":"19429","nombre":"DIAZ GENIS, JORDI"}],"alineacion_rival":[{"letra":"A","licencia":"19003","nombre":"LOPEZ MONTERRUBIO, MIGUEL ANGEL"},{"letra":"B","licencia":"17204","nombre":"CAÑADAS MAROTO, ANTONIO JAVIER"},{"letra":"C","licencia":"18936","nombre":"MARTINEZ SEGUER, JOAQUIM"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"BELLA BARBA, IVAN (Y)","jugador_rival":"LOPEZ MONTERRUBIO, MIGUEL ANGEL (A)","parciales":["6-11","7-11","5-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"ROMAN GONZALEZ, MIGUEL (X)","jugador_rival":"CAÑADAS MAROTO, ANTONIO JAVIER (B)","parciales":["11-13","8-11","3-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 2"},{"orden":3,"tipo":"Individual","jugador_falcons":"DIAZ GENIS, JORDI (Z)","jugador_rival":"MARTINEZ SEGUER, JOAQUIM (C)","parciales":["12-10","10-12","11-8","6-11","13-11"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"1 - 2"},{"orden":4,"tipo":"Individual","jugador_falcons":"ROMAN GONZALEZ, MIGUEL (X)","jugador_rival":"LOPEZ MONTERRUBIO, MIGUEL ANGEL (A)","parciales":["6-11","7-11","7-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"1 - 3"},{"orden":5,"tipo":"Individual","jugador_falcons":"BELLA BARBA, IVAN (Y)","jugador_rival":"MARTINEZ SEGUER, JOAQUIM (C)","parciales":["11-4","11-9","11-7"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"2 - 3"},{"orden":6,"tipo":"Individual","jugador_falcons":"DIAZ GENIS, JORDI (Z)","jugador_rival":"CAÑADAS MAROTO, ANTONIO JAVIER (B)","parciales":["6-11","8-11","9-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"2 - 4"}],"totales":{"juegos":"6 / 14","puntos":"168 / 206"}} },
    { id: 809, jornada: 'Jornada 9', date: '2026-11-29', time: '10:30', opponent: 'TT PARETS', team: '3ª A "B"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '1-5', acta: {"categoria":"3ª A \"B\" - Grupo 1","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E. \u0027B\u0027","jornada":9,"fecha":"2026-11-29","hora":"10:30","pabellon":"C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC,08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E. 'B'","visitante":"TT PARETS","marcador_global":"1 - 5","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"4228","nombre":"MARTI NANCLARES, RICARD"},{"letra":"X","licencia":"17507","nombre":"SOLER CROSAS, ALBERT"},{"letra":"Z","licencia":"15823","nombre":"AYNO CAMPILLO, BIEL"}],"alineacion_rival":[{"letra":"A","licencia":"674","nombre":"LOPEZ MARTIN, MANOLO"},{"letra":"B","licencia":"3468","nombre":"MOMPART FERNANDEZ, JORDI"},{"letra":"C","licencia":"8075","nombre":"GIL AGUILAR, ANTONIO"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"MARTI NANCLARES, RICARD (Y)","jugador_rival":"LOPEZ MARTIN, MANOLO (A)","parciales":["6-11","2-11","2-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"SOLER CROSAS, ALBERT (X)","jugador_rival":"MOMPART FERNANDEZ, JORDI (B)","parciales":["8-11","5-11","6-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 2"},{"orden":3,"tipo":"Individual","jugador_falcons":"AYNO CAMPILLO, BIEL (Z)","jugador_rival":"GIL AGUILAR, ANTONIO (C)","parciales":["10-12","11-7","12-10","9-11","11-9"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"1 - 2"},{"orden":4,"tipo":"Individual","jugador_falcons":"SOLER CROSAS, ALBERT (X)","jugador_rival":"LOPEZ MARTIN, MANOLO (A)","parciales":["5-11","9-11","11-8","6-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"1 - 3"},{"orden":5,"tipo":"Individual","jugador_falcons":"MARTI NANCLARES, RICARD (Y)","jugador_rival":"GIL AGUILAR, ANTONIO (C)","parciales":["5-11","11-3","4-11","11-7","4-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"1 - 4"},{"orden":6,"tipo":"Individual","jugador_falcons":"AYNO CAMPILLO, BIEL (Z)","jugador_rival":"MOMPART FERNANDEZ, JORDI (B)","parciales":["6-11","2-11","1-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"1 - 5"}],"totales":{"juegos":"6 / 17","puntos":"157 / 232"}} },
    { id: 810, jornada: 'Jornada 10', date: '2026-12-12', time: '11:00', opponent: 'LLUÏSOS D\'HORTA TT', team: '3ª A "B"', location: 'Visitante', venue: 'FELIU I CODINA, 7 I 9, 08031 BARCELONA', played: false, status: 'Pendiente por jugar', result: null },
    { id: 811, jornada: 'Jornada 11', date: '2027-01-09', time: '17:00', opponent: 'MOLLET 2002 TT', team: '3ª A "B"', location: 'Visitante', venue: 'C/PABLO PICASSO, 103 (ENTRADA PISTES DE FULBET), 08100 MOLLET DEL VALLES', played: false, status: 'Pendiente por jugar', result: null },
    { id: 812, jornada: 'Jornada 12', date: '2027-01-17', time: '10:30', opponent: 'CTT ELS AMICS TERRASSA', team: '3ª A "B"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 813, jornada: 'Jornada 13', date: '2027-01-24', time: '11:00', opponent: 'CTT ATENEU 1882', team: '3ª A "B"', location: 'Visitante', venue: 'CARRER DE FRANCESC MACIÀ, 57 (GIMNÀS DE L\'ATENEU INSTRUCTIU), 08970 SANT JOAN DESPI', played: false, status: 'Pendiente por jugar', result: null },
    { id: 814, jornada: 'Jornada 14', date: '2027-01-31', time: '10:30', opponent: 'CLUB ARIEL \'B\'', team: '3ª A "B"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 815, jornada: 'Jornada 15', date: '2027-02-20', time: '17:00', opponent: 'LLUÏSOS DE GRÀCIA', team: '3ª A "B"', location: 'Visitante', venue: 'PLAÇA DEL NORD, 7-10, 08024 BARCELONA', played: false, status: 'Pendiente por jugar', result: null },
    { id: 816, jornada: 'Jornada 16', date: '2027-03-07', time: '10:30', opponent: 'TT SANT ANDREU', team: '3ª A "B"', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 817, jornada: 'Jornada 17', date: '2027-03-14', time: '11:00', opponent: 'CTT SANTA P FECOSAUTO', team: '3ª A "B"', location: 'Visitante', venue: 'C/ PUIG I CADAFALCH, 50 DAVANT ESCOLA SAGRADA FAMILIA, 08130 SANTA PERPETUA', played: false, status: 'Pendiente por jugar', result: null },
    { id: 818, jornada: 'Jornada 18', date: '2027-04-04', time: '10:00', opponent: 'TT PARETS', team: '3ª A "B"', location: 'Visitante', venue: 'ESC. PAU VILA, C/PARE J M IMBERT,39 (ENTRADA PEDRA DEL DIABLE ), 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    // ── Primera Comarcal (Grupo 2) ──
    { id: 901, jornada: 'Jornada 1', date: '2026-09-27', time: '10:00', opponent: 'CTT ELS AMICS TERRASSA', team: 'Primera Comarcal', location: 'Visitante', venue: 'CTRA. DE MATADEPERA, 323, 08225 TERRASSA', played: true, status: 'Finalizado', result: '6-0', acta: {"categoria":"Primera Comarcal - Grupo 2","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":1,"fecha":"2026-09-27","hora":"10:00","pabellon":"CTRA. DE MATADEPERA, 323, 08225 TERRASSA","condicion":"Visitante","local":"CTT ELS AMICS TERRASSA","visitante":"FALCONS SABADELL A.E.","marcador_global":"0 - 6","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"16665","nombre":"DEL MORAL RIPOLLES, BRUNO"},{"letra":"B","licencia":"19294","nombre":"CUYAS SANZ, XAVI"},{"letra":"C","licencia":"21017","nombre":"PRIETO CARDOZO, ALVARO EDUARDO"}],"alineacion_rival":[{"letra":"Y","licencia":"19957","nombre":"GARCIA TORRES, ÉNAR"},{"letra":"X","licencia":"17805","nombre":"SOLER PELAEZ, ENARA"},{"letra":"Z","licencia":"19958","nombre":"SORIANO SANTIAGO, MIA"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"DEL MORAL RIPOLLES, BRUNO (A)","jugador_rival":"GARCIA TORRES, ÉNAR (Y)","parciales":["5-11","11-7","11-3","11-4"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"CUYAS SANZ, XAVI (B)","jugador_rival":"SOLER PELAEZ, ENARA (X)","parciales":["11-2","11-2","11-6"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 2"},{"orden":3,"tipo":"Individual","jugador_falcons":"PRIETO CARDOZO, ALVARO EDUARDO (C)","jugador_rival":"SORIANO SANTIAGO, MIA (Z)","parciales":["11-4","11-6","11-5"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 3"},{"orden":4,"tipo":"Individual","jugador_falcons":"DEL MORAL RIPOLLES, BRUNO (A)","jugador_rival":"SOLER PELAEZ, ENARA (X)","parciales":["11-5","11-7","11-2"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 4"},{"orden":5,"tipo":"Individual","jugador_falcons":"PRIETO CARDOZO, ALVARO EDUARDO (C)","jugador_rival":"GARCIA TORRES, ÉNAR (Y)","parciales":["11-7","9-11","15-13","11-9"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"0 - 5"},{"orden":6,"tipo":"Individual","jugador_falcons":"CUYAS SANZ, XAVI (B)","jugador_rival":"SORIANO SANTIAGO, MIA (Z)","parciales":["11-5","11-1","11-8"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 6"}],"totales":{"juegos":"18 / 2","puntos":"216 / 118"}} },
    { id: 902, jornada: 'Jornada 3', date: '2026-10-18', time: '10:30', opponent: 'LLUÏSOS DE GRÀCIA', team: 'Primera Comarcal', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '6-0', acta: {"categoria":"Primera Comarcal - Grupo 2","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":3,"fecha":"2026-10-18","hora":"10:30","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E.","visitante":"LLUÏSOS DE GRÀCIA","marcador_global":"6 - 0","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"6567","nombre":"CHAVARRIA GARCIA, ISAAC"},{"letra":"X","licencia":"16136","nombre":"PAGES IGNACIO, ARNAU"},{"letra":"Z","licencia":"19294","nombre":"CUYAS SANZ, XAVI"}],"alineacion_rival":[{"letra":"A","licencia":"19618","nombre":"LOMBARTE I BORRELL, NURIA"},{"letra":"B","licencia":"20033","nombre":"NICOLAU CAPOBIANCO, AARON"},{"letra":"C","licencia":"17966","nombre":"CASTELLÓ RAMOS, JOAQUIM"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"CHAVARRIA GARCIA, ISAAC (Y)","jugador_rival":"LOMBARTE I BORRELL, NURIA (A)","parciales":["11-3","11-2","11-6"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"PAGES IGNACIO, ARNAU (X)","jugador_rival":"NICOLAU CAPOBIANCO, AARON (B)","parciales":["9-11","11-7","11-6","8-11","12-10"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"2 - 0"},{"orden":3,"tipo":"Individual","jugador_falcons":"CUYAS SANZ, XAVI (Z)","jugador_rival":"CASTELLÓ RAMOS, JOAQUIM (C)","parciales":["3-11","14-12","11-9","11-4"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"3 - 0"},{"orden":4,"tipo":"Individual","jugador_falcons":"PAGES IGNACIO, ARNAU (X)","jugador_rival":"LOMBARTE I BORRELL, NURIA (A)","parciales":["11-2","11-5","11-4"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"4 - 0"},{"orden":5,"tipo":"Individual","jugador_falcons":"CHAVARRIA GARCIA, ISAAC (Y)","jugador_rival":"CASTELLÓ RAMOS, JOAQUIM (C)","parciales":["11-6","11-7","11-2"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"5 - 0"},{"orden":6,"tipo":"Individual","jugador_falcons":"CUYAS SANZ, XAVI (Z)","jugador_rival":"NICOLAU CAPOBIANCO, AARON (B)","parciales":["11-2","11-6","11-5"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"6 - 0"}],"totales":{"juegos":"18 / 3","puntos":"222 / 131"}} },
    { id: 903, jornada: 'Jornada 4', date: '2026-10-24', time: '17:00', opponent: 'CTT GRANOLLERS', team: 'Primera Comarcal', location: 'Visitante', venue: 'C/CAMP DE LES MORERES S/N GIMNÀS PISTES ATLETISME, 08402 GRANOLLERS', played: true, status: 'Finalizado', result: '2-4', acta: {"categoria":"Primera Comarcal - Grupo 2","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":4,"fecha":"2026-10-24","hora":"17:00","pabellon":"C/ CAMP DE LES MORERES S/N - GIMNÀS PISTES ATLETISME, 08402 GRANOLLERS","condicion":"Visitante","local":"CTT GRANOLLERS","visitante":"FALCONS SABADELL A.E.","marcador_global":"4 - 2","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"6567","nombre":"CHAVARRIA GARCIA, ISAAC"},{"letra":"B","licencia":"16665","nombre":"DEL MORAL RIPOLLES, BRUNO"},{"letra":"C","licencia":"18397","nombre":"GOMEZ MESEGUER, VICTOR"}],"alineacion_rival":[{"letra":"Y","licencia":"22223","nombre":"YAZDANIKARIZI, MORTEZA"},{"letra":"X","licencia":"16593","nombre":"PARDO PÉREZ, MARTÍ"},{"letra":"Z","licencia":"19080","nombre":"HIERRO ARQUES, DAMIAN MANUEL"},{"letra":"Z (Res)","licencia":"20852","nombre":"CORTÉS SECO, JERÓNIMO"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"CHAVARRIA GARCIA, ISAAC (A)","jugador_rival":"YAZDANIKARIZI, MORTEZA (Y)","parciales":["7-11","5-11","5-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"DEL MORAL RIPOLLES, BRUNO (B)","jugador_rival":"PARDO PÉREZ, MARTÍ (X)","parciales":["8-11","11-8","11-8","11-7"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"GOMEZ MESEGUER, VICTOR (C)","jugador_rival":"HIERRO ARQUES, DAMIAN MANUEL (Z)","parciales":["4-11","6-11","5-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"2 - 1"},{"orden":4,"tipo":"Individual","jugador_falcons":"CHAVARRIA GARCIA, ISAAC (A)","jugador_rival":"PARDO PÉREZ, MARTÍ (X)","parciales":["8-11","6-11","11-13"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"3 - 1"},{"orden":5,"tipo":"Individual","jugador_falcons":"GOMEZ MESEGUER, VICTOR (C)","jugador_rival":"YAZDANIKARIZI, MORTEZA (Y)","parciales":["7-11","6-11","8-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"4 - 1"},{"orden":6,"tipo":"Individual","jugador_falcons":"DEL MORAL RIPOLLES, BRUNO (B)","jugador_rival":"CORTÉS SECO, JERÓNIMO (Z)","parciales":["12-10","11-8","11-8"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"4 - 2"}],"totales":{"juegos":"6 / 13","puntos":"153 / 194"}} },
    { id: 904, jornada: 'Jornada 5', date: '2026-11-01', time: '10:30', opponent: 'MONISTROL TTC', team: 'Primera Comarcal', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '1-5', acta: {"categoria":"Primera Comarcal - Grupo 2","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":5,"fecha":"2026-11-01","hora":"10:30","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E.","visitante":"MONISTROL TTC","marcador_global":"1 - 5","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"6567","nombre":"CHAVARRIA GARCIA, ISAAC"},{"letra":"X","licencia":"16665","nombre":"DEL MORAL RIPOLLES, BRUNO"},{"letra":"Z","licencia":"11510","nombre":"ROMAN GONZALEZ, MIGUEL"}],"alineacion_rival":[{"letra":"A","licencia":"11506","nombre":"ALERT SUADES, VLADIMIR"},{"letra":"B","licencia":"22484","nombre":"RIVERO FLORES, FERNANDO"},{"letra":"C","licencia":"20636","nombre":"MILLA MORENO, XAVIER"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"CHAVARRIA GARCIA, ISAAC (Y)","jugador_rival":"ALERT SUADES, VLADIMIR (A)","parciales":["5-11","6-11","9-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"DEL MORAL RIPOLLES, BRUNO (X)","jugador_rival":"RIVERO FLORES, FERNANDO (B)","parciales":["11-9","9-11","7-11","3-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"0 - 2"},{"orden":3,"tipo":"Individual","jugador_falcons":"ROMAN GONZALEZ, MIGUEL (Z)","jugador_rival":"MILLA MORENO, XAVIER (C)","parciales":["12-10","6-11","4-11","9-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"0 - 3"},{"orden":4,"tipo":"Individual","jugador_falcons":"DEL MORAL RIPOLLES, BRUNO (X)","jugador_rival":"ALERT SUADES, VLADIMIR (A)","parciales":["8-11","11-13","9-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 4"},{"orden":5,"tipo":"Individual","jugador_falcons":"CHAVARRIA GARCIA, ISAAC (Y)","jugador_rival":"MILLA MORENO, XAVIER (C)","parciales":["7-11","5-11","5-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 5"},{"orden":6,"tipo":"Individual","jugador_falcons":"ROMAN GONZALEZ, MIGUEL (Z)","jugador_rival":"RIVERO FLORES, FERNANDO (B)","parciales":["11-5","11-7","11-7"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 5"}],"totales":{"juegos":"5 / 15","puntos":"159 / 205"}} },
    { id: 905, jornada: 'Jornada 6', date: '2026-11-07', time: '17:00', opponent: 'CTT BARCELONA', team: 'Primera Comarcal', location: 'Visitante', venue: 'AV. JOSEP V. FOIX, 85, 08034 BARCELONA', played: true, status: 'Finalizado', result: '0-6', acta: {"categoria":"Primera Comarcal - Grupo 2","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":6,"fecha":"2026-11-07","hora":"17:00","pabellon":"AV. JOSEP V. FOIX, 85, 08034 BARCELONA","condicion":"Visitante","local":"CTT BARCELONA","visitante":"FALCONS SABADELL A.E.","marcador_global":"6 - 0","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"18397","nombre":"GOMEZ MESEGUER, VICTOR"},{"letra":"X","licencia":"14384","nombre":"CAYELLAS BONILLO, CARLA"},{"letra":"Z","licencia":"16865","nombre":"D\u0027ANGELO MARTI, PAU"}],"alineacion_rival":[{"letra":"A","licencia":"17395","nombre":"CACHADIÑA TALLO, PAU"},{"letra":"B","licencia":"19688","nombre":"GIL BORRELL, ADRIÀ"},{"letra":"C","licencia":"14772","nombre":"MONTANE OBACH, BERNAT"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"GOMEZ MESEGUER, VICTOR (Y)","jugador_rival":"CACHADIÑA TALLO, PAU (A)","parciales":["5-11","7-11","8-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"CAYELLAS BONILLO, CARLA (X)","jugador_rival":"GIL BORRELL, ADRIÀ (B)","parciales":["11-7","11-13","11-13","10-12"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"2 - 0"},{"orden":3,"tipo":"Individual","jugador_falcons":"D\u0027ANGELO MARTI, PAU (Z)","jugador_rival":"MONTANE OBACH, BERNAT (C)","parciales":["4-11","9-11","8-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"3 - 0"},{"orden":4,"tipo":"Individual","jugador_falcons":"CAYELLAS BONILLO, CARLA (X)","jugador_rival":"CACHADIÑA TALLO, PAU (A)","parciales":["11-9","11-8","9-11","4-11","6-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"4 - 0"},{"orden":5,"tipo":"Individual","jugador_falcons":"GOMEZ MESEGUER, VICTOR (Y)","jugador_rival":"MONTANE OBACH, BERNAT (C)","parciales":["5-11","11-7","9-11","6-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"5 - 0"},{"orden":6,"tipo":"Individual","jugador_falcons":"D\u0027ANGELO MARTI, PAU (Z)","jugador_rival":"GIL BORRELL, ADRIÀ (B)","parciales":["6-11","10-12","11-9","8-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"6 - 0"}],"totales":{"juegos":"5 / 18","puntos":"191 / 244"}} },
    { id: 906, jornada: 'Jornada 7', date: '2026-11-15', time: '10:30', opponent: 'CTT VILAFRANCA', team: 'Primera Comarcal', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '3-4', acta: {"categoria":"Primera Comarcal - Grupo 2","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":7,"fecha":"2026-11-15","hora":"10:30","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E.","visitante":"CTT VILAFRANCA","marcador_global":"3 - 4","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"6567","nombre":"CHAVARRIA GARCIA, ISAAC"},{"letra":"B","licencia":"16748","nombre":"GOMEZ LEON, MADELIN"},{"letra":"C","licencia":"21017","nombre":"PRIETO CARDOZO, ALVARO EDUARDO"}],"alineacion_rival":[{"letra":"Y","licencia":"19135","nombre":"CLEMENTE CORAL, MARC"},{"letra":"X","licencia":"22831","nombre":"COTS WEBERMANN, XAVIER"},{"letra":"Z","licencia":"17993","nombre":"ADMETLLA DELCLOS, DIDAC"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"CHAVARRIA GARCIA, ISAAC (A)","jugador_rival":"CLEMENTE CORAL, MARC (Y)","parciales":["7-11","9-11","10-12"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"GOMEZ LEON, MADELIN (B)","jugador_rival":"COTS WEBERMANN, XAVIER (X)","parciales":["8-11","6-11","11-1","11-9","8-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"0 - 2"},{"orden":3,"tipo":"Individual","jugador_falcons":"PRIETO CARDOZO, ALVARO EDUARDO (C)","jugador_rival":"ADMETLLA DELCLOS, DIDAC (Z)","parciales":["11-5","4-11","7-11","11-5","11-0"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"1 - 2"},{"orden":4,"tipo":"Individual","jugador_falcons":"CHAVARRIA GARCIA, ISAAC (A)","jugador_rival":"COTS WEBERMANN, XAVIER (X)","parciales":["11-9","11-2","4-11","6-11","13-11"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"2 - 2"},{"orden":5,"tipo":"Individual","jugador_falcons":"PRIETO CARDOZO, ALVARO EDUARDO (C)","jugador_rival":"CLEMENTE CORAL, MARC (Y)","parciales":["11-7","11-2","11-3"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"3 - 2"},{"orden":6,"tipo":"Individual","jugador_falcons":"GOMEZ LEON, MADELIN (B)","jugador_rival":"ADMETLLA DELCLOS, DIDAC (Z)","parciales":["10-12","6-11","11-9","5-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"3 - 3"},{"orden":7,"tipo":"Dobles","jugador_falcons":"GOMEZ LEON, MADELIN / PRIETO CARDOZO, ALVARO EDUARDO (D)","jugador_rival":"ADMETLLA DELCLOS, DIDAC / CLEMENTE CORAL, MARC (D)","parciales":["11-9","10-12","9-11","8-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"3 - 4"}],"totales":{"juegos":"13 / 16","puntos":"262 / 251"}} },
    { id: 907, jornada: 'Jornada 8', date: '2026-11-22', time: '10:00', opponent: 'CTT CASTELLGALÍ', team: 'Primera Comarcal', location: 'Visitante', venue: 'C/ AFORES, 11 "BARRI LA FÀBRICA"(AL COSTAT FÀBRICA RÈTRO), 08297 CASTELLGALÍ', played: true, status: 'Finalizado', result: '2-4', acta: {"categoria":"Primera Comarcal - Grupo 2","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":8,"fecha":"2026-11-22","hora":"10:00","pabellon":"C/ AFORES, 11 BARRI LA FÀBRICA, 08297 CASTELLGALÍ","condicion":"Visitante","local":"CTT CASTELLGALÍ","visitante":"FALCONS SABADELL A.E.","marcador_global":"4 - 2","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"21266","nombre":"BALART ROS, ERIC"},{"letra":"X","licencia":"21017","nombre":"PRIETO CARDOZO, ALVARO EDUARDO"},{"letra":"Z","licencia":"6567","nombre":"CHAVARRIA GARCIA, ISAAC"}],"alineacion_rival":[{"letra":"A","licencia":"19952","nombre":"ABARCA SAMAYOA, JOSUE MIGUEL"},{"letra":"B","licencia":"22086","nombre":"REYES NAVARRO, BIEL"},{"letra":"C","licencia":"20745","nombre":"GONZÁLEZ LÓPEZ, GERMAN"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"BALART ROS, ERIC (Y)","jugador_rival":"ABARCA SAMAYOA, JOSUE MIGUEL (A)","parciales":["11-6","3-11","8-11","5-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"PRIETO CARDOZO, ALVARO EDUARDO (X)","jugador_rival":"REYES NAVARRO, BIEL (B)","parciales":["10-12","9-11","8-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"2 - 0"},{"orden":3,"tipo":"Individual","jugador_falcons":"CHAVARRIA GARCIA, ISAAC (Z)","jugador_rival":"GONZÁLEZ LÓPEZ, GERMAN (C)","parciales":["5-11","11-7","11-8","10-12","9-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"3 - 0"},{"orden":4,"tipo":"Individual","jugador_falcons":"PRIETO CARDOZO, ALVARO EDUARDO (X)","jugador_rival":"ABARCA SAMAYOA, JOSUE MIGUEL (A)","parciales":["11-8","6-11","13-15","2-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"4 - 0"},{"orden":5,"tipo":"Individual","jugador_falcons":"BALART ROS, ERIC (Y)","jugador_rival":"GONZÁLEZ LÓPEZ, GERMAN (C)","parciales":["11-9","11-6","8-11","11-6"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"4 - 1"},{"orden":6,"tipo":"Individual","jugador_falcons":"CHAVARRIA GARCIA, ISAAC (Z)","jugador_rival":"REYES NAVARRO, BIEL (B)","parciales":["13-11","8-11","5-11","11-8","12-10"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"4 - 2"}],"totales":{"juegos":"10 / 15","puntos":"222 / 250"}} },
    { id: 908, jornada: 'Jornada 9', date: '2026-11-29', time: '10:30', opponent: 'CPP IGUALADA', team: 'Primera Comarcal', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '5-1', acta: {"categoria":"Primera Comarcal - Grupo 2","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":9,"fecha":"2026-11-29","hora":"10:30","pabellon":"C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC,08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E.","visitante":"CPP IGUALADA","marcador_global":"5 - 1","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"6567","nombre":"CHAVARRIA GARCIA, ISAAC"},{"letra":"X","licencia":"19294","nombre":"CUYAS SANZ, XAVI"},{"letra":"Z","licencia":"21017","nombre":"PRIETO CARDOZO, ALVARO EDUARDO"}],"alineacion_rival":[{"letra":"A","licencia":"21089","nombre":"GEL AGUADO, ALEJANDRO"},{"letra":"B","licencia":"21597","nombre":"SUSANNA LÓPEZ, CINTO"},{"letra":"C","licencia":"22633","nombre":"PAINO PRAT, BIEL"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"CHAVARRIA GARCIA, ISAAC (Y)","jugador_rival":"GEL AGUADO, ALEJANDRO (A)","parciales":["11-8","15-17","14-12","11-13","8-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"CUYAS SANZ, XAVI (X)","jugador_rival":"SUSANNA LÓPEZ, CINTO (B)","parciales":["11-8","6-11","11-4","11-6"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"PRIETO CARDOZO, ALVARO EDUARDO (Z)","jugador_rival":"PAINO PRAT, BIEL (C)","parciales":["11-5","11-4","11-5"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"2 - 1"},{"orden":4,"tipo":"Individual","jugador_falcons":"CUYAS SANZ, XAVI (X)","jugador_rival":"GEL AGUADO, ALEJANDRO (A)","parciales":["11-4","11-6","13-11"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"3 - 1"},{"orden":5,"tipo":"Individual","jugador_falcons":"CHAVARRIA GARCIA, ISAAC (Y)","jugador_rival":"PAINO PRAT, BIEL (C)","parciales":["11-9","11-13","11-9","11-6"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"4 - 1"},{"orden":6,"tipo":"Individual","jugador_falcons":"PRIETO CARDOZO, ALVARO EDUARDO (Z)","jugador_rival":"SUSANNA LÓPEZ, CINTO (B)","parciales":["11-4","11-2","8-11","11-6"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"5 - 1"}],"totales":{"juegos":"17 / 6","puntos":"251 / 185"}} },
    { id: 909, jornada: 'Jornada 10', date: '2026-12-13', time: '10:30', opponent: 'CTT ELS AMICS TERRASSA', team: 'Primera Comarcal', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 910, jornada: 'Jornada 12', date: '2027-01-17', time: '11:00', opponent: 'LLUÏSOS DE GRÀCIA', team: 'Primera Comarcal', location: 'Visitante', venue: 'PLAÇA DEL NORD, 7-10, 08024 BARCELONA', played: false, status: 'Pendiente por jugar', result: null },
    { id: 911, jornada: 'Jornada 13', date: '2027-01-24', time: '10:30', opponent: 'CTT GRANOLLERS', team: 'Primera Comarcal', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 912, jornada: 'Jornada 14', date: '2027-01-31', time: '10:00', opponent: 'MONISTROL TTC', team: 'Primera Comarcal', location: 'Visitante', venue: 'ESPAI JOAN CARLES AMAT – AVGDA ABAT ESCARRÉ S/N, 08691 MONISTROL DE MONTSERRAT', played: false, status: 'Pendiente por jugar', result: null },
    { id: 913, jornada: 'Jornada 15', date: '2027-02-21', time: '10:30', opponent: 'CTT BARCELONA', team: 'Primera Comarcal', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 914, jornada: 'Jornada 16', date: '2027-03-06', time: '17:00', opponent: 'CTT VILAFRANCA', team: 'Primera Comarcal', location: 'Visitante', venue: 'C/MESTRE RECASENS, 10, 08720 VILAFRANCA DEL PENEDES', played: false, status: 'Pendiente por jugar', result: null },
    { id: 915, jornada: 'Jornada 17', date: '2027-03-14', time: '10:30', opponent: 'CTT CASTELLGALÍ', team: 'Primera Comarcal', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 916, jornada: 'Jornada 18', date: '2027-04-04', time: '11:00', opponent: 'CPP IGUALADA', team: 'Primera Comarcal', location: 'Visitante', venue: 'POLIESPORTIU LES COMES (CARRER CARLES RIBA, S/N), 08700 IGUALADA', played: false, status: 'Pendiente por jugar', result: null },
    // ── Segunda Comarcal (Grupo 1) ──
    { id: 1101, jornada: 'Jornada 2', date: '2026-10-11', time: '10:00', opponent: 'CTT CARDEDEU EIG', team: 'Segunda Comarcal', location: 'Visitante', venue: 'GIMNÀS ESCOLA DOLORS GRANÉS, C/ LLUÍS VIVES, S/N,, 08440 CARDEDEU', played: true, status: 'Finalizado', result: '4-2', acta: {"categoria":"Segunda Comarcal - Grupo 1","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":2,"fecha":"2026-10-11","hora":"10:00","pabellon":"GIMNÀS ESCOLA DOLORS GRANÉS, C/ LLUÍS VIVES, S/N, 08440 CARDEDEU","condicion":"Visitante","local":"CTT CARDEDEU EIG","visitante":"FALCONS SABADELL A.E.","marcador_global":"2 - 4","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"6567","nombre":"CHAVARRIA GARCIA, ISAAC"},{"letra":"B","licencia":"14384","nombre":"CAYELLAS BONILLO, CARLA"},{"letra":"C","licencia":"14738","nombre":"CAPILLAS NOSAS, LAIA"}],"alineacion_rival":[{"letra":"Y","licencia":"19367","nombre":"YELAMOS BATLLES, SERGI"},{"letra":"X","licencia":"21040","nombre":"LLOREDA GERONÈS, JOAN"},{"letra":"Z","licencia":"21504","nombre":"MÉNDEZ PRADO, ORIOL"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"CHAVARRIA GARCIA, ISAAC (A)","jugador_rival":"YELAMOS BATLLES, SERGI (Y)","parciales":["11-8","11-2","11-7"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"CAYELLAS BONILLO, CARLA (B)","jugador_rival":"LLOREDA GERONÈS, JOAN (X)","parciales":["6-11","3-11","11-7","11-2","12-14"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"CAPILLAS NOSAS, LAIA (C)","jugador_rival":"MÉNDEZ PRADO, ORIOL (Z)","parciales":["8-11","7-11","11-9","15-13","11-8"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"1 - 2"},{"orden":4,"tipo":"Individual","jugador_falcons":"CHAVARRIA GARCIA, ISAAC (A)","jugador_rival":"LLOREDA GERONÈS, JOAN (X)","parciales":["9-11","4-11","5-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"2 - 2"},{"orden":5,"tipo":"Individual","jugador_falcons":"CAPILLAS NOSAS, LAIA (C)","jugador_rival":"YELAMOS BATLLES, SERGI (Y)","parciales":["11-9","11-9","11-9"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"2 - 3"},{"orden":6,"tipo":"Individual","jugador_falcons":"CAYELLAS BONILLO, CARLA (B)","jugador_rival":"MÉNDEZ PRADO, ORIOL (Z)","parciales":["11-7","11-5","13-11"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"2 - 4"}],"totales":{"juegos":"14 / 8","puntos":"214 / 197"}} },
    { id: 1102, jornada: 'Jornada 3', date: '2026-10-18', time: '10:30', opponent: 'CTT MOIANES', team: 'Segunda Comarcal', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '1-5', acta: {"categoria":"Segunda Comarcal - Grupo 1","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":3,"fecha":"2026-10-18","hora":"10:30","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E.","visitante":"CTT MOIANES","marcador_global":"1 - 5","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"21266","nombre":"BALART ROS, ERIC"},{"letra":"X","licencia":"16748","nombre":"GOMEZ LEON, MADELIN"},{"letra":"Z","licencia":"16865","nombre":"D\u0027ANGELO MARTI, PAU"}],"alineacion_rival":[{"letra":"A","licencia":"13648","nombre":"FERNANDEZ MATARIN, ADRIA"},{"letra":"B","licencia":"22481","nombre":"MARTIN DOMINGO, FRANCISCO JAVIER"},{"letra":"C","licencia":"22367","nombre":"GENTIL SOLÀ, ARNAU"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"BALART ROS, ERIC (Y)","jugador_rival":"FERNANDEZ MATARIN, ADRIA (A)","parciales":["7-11","5-11","9-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"GOMEZ LEON, MADELIN (X)","jugador_rival":"MARTIN DOMINGO, FRANCISCO JAVIER (B)","parciales":["11-7","8-11","5-11","8-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"0 - 2"},{"orden":3,"tipo":"Individual","jugador_falcons":"D\u0027ANGELO MARTI, PAU (Z)","jugador_rival":"GENTIL SOLÀ, ARNAU (C)","parciales":["3-11","5-11","7-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 3"},{"orden":4,"tipo":"Individual","jugador_falcons":"GOMEZ LEON, MADELIN (X)","jugador_rival":"FERNANDEZ MATARIN, ADRIA (A)","parciales":["9-11","5-11","1-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 4"},{"orden":5,"tipo":"Individual","jugador_falcons":"BALART ROS, ERIC (Y)","jugador_rival":"GENTIL SOLÀ, ARNAU (C)","parciales":["8-11","3-11","11-13"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 5"},{"orden":6,"tipo":"Individual","jugador_falcons":"D\u0027ANGELO MARTI, PAU (Z)","jugador_rival":"MARTIN DOMINGO, FRANCISCO JAVIER (B)","parciales":["7-11","11-9","6-11","11-3","11-9"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"1 - 5"}],"totales":{"juegos":"4 / 17","puntos":"151 / 217"}} },
    { id: 1103, jornada: 'Jornada 4', date: '2026-10-25', time: '10:00', opponent: 'CTT CASTELLGALÍ', team: 'Segunda Comarcal', location: 'Visitante', venue: 'C/ AFORES, 11 "BARRI LA FÀBRICA"(AL COSTAT FÀBRICA RÈTRO), 08297 CASTELLGALÍ', played: true, status: 'Finalizado', result: '1-5', acta: {"categoria":"Segunda Comarcal - Grupo 1","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":4,"fecha":"2026-10-25","hora":"10:00","pabellon":"C/ AFORES, 11 BARRI LA FÀBRICA, 08297 CASTELLGALÍ","condicion":"Visitante","local":"CTT CASTELLGALÍ","visitante":"FALCONS SABADELL A.E.","marcador_global":"5 - 1","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"17627","nombre":"SECHURAN ASCA, JUAN JOSE"},{"letra":"X","licencia":"21017","nombre":"PRIETO CARDOZO, ALVARO EDUARDO"},{"letra":"Z","licencia":"21212","nombre":"SECHURAN SOTELO, TIAGO"}],"alineacion_rival":[{"letra":"A","licencia":"20631","nombre":"LOZANO COLOMER, CRISTIAN"},{"letra":"B","licencia":"20821","nombre":"MORENO BETRIAN, UNAI"},{"letra":"C","licencia":"19319","nombre":"CALVET XAVER, ORIOL"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"SECHURAN ASCA, JUAN JOSE (Y)","jugador_rival":"LOZANO COLOMER, CRISTIAN (A)","parciales":["3-11","11-9","11-8","11-7"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"PRIETO CARDOZO, ALVARO EDUARDO (X)","jugador_rival":"MORENO BETRIAN, UNAI (B)","parciales":["10-12","1-11","9-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"SECHURAN SOTELO, TIAGO (Z)","jugador_rival":"CALVET XAVER, ORIOL (C)","parciales":["2-11","6-11","7-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"2 - 1"},{"orden":4,"tipo":"Individual","jugador_falcons":"PRIETO CARDOZO, ALVARO EDUARDO (X)","jugador_rival":"LOZANO COLOMER, CRISTIAN (A)","parciales":["5-11","5-11","7-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"3 - 1"},{"orden":5,"tipo":"Individual","jugador_falcons":"SECHURAN ASCA, JUAN JOSE (Y)","jugador_rival":"CALVET XAVER, ORIOL (C)","parciales":["11-7","5-11","8-11","11-5","10-12"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"4 - 1"},{"orden":6,"tipo":"Individual","jugador_falcons":"SECHURAN SOTELO, TIAGO (Z)","jugador_rival":"MORENO BETRIAN, UNAI (B)","parciales":["9-11","6-11","2-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"5 - 1"}],"totales":{"juegos":"5 / 16","puntos":"150 / 214"}} },
    { id: 1104, jornada: 'Jornada 5', date: '2026-11-01', time: '10:30', opponent: 'SOSMATIC BADALONA', team: 'Segunda Comarcal', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '5-1', acta: {"categoria":"Segunda Comarcal - Grupo 1","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":5,"fecha":"2026-11-01","hora":"10:30","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E.","visitante":"SOSMATIC BADALONA","marcador_global":"5 - 1","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"19294","nombre":"CUYAS SANZ, XAVI"},{"letra":"B","licencia":"21266","nombre":"BALART ROS, ERIC"},{"letra":"C","licencia":"14384","nombre":"CAYELLAS BONILLO, CARLA"}],"alineacion_rival":[{"letra":"Y","licencia":"18903","nombre":"LAPEÑA BENOMAR, GERARD"},{"letra":"X","licencia":"19522","nombre":"SILVA SAN ISIDORO, BIEL"},{"letra":"Z","licencia":"20222","nombre":"ESCAMILLA GONZÀLEZ, HÈCTOR"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"CUYAS SANZ, XAVI (A)","jugador_rival":"LAPEÑA BENOMAR, GERARD (Y)","parciales":["11-8","11-9","11-9"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"BALART ROS, ERIC (B)","jugador_rival":"SILVA SAN ISIDORO, BIEL (X)","parciales":["11-6","11-5","11-6"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"2 - 0"},{"orden":3,"tipo":"Individual","jugador_falcons":"CAYELLAS BONILLO, CARLA (C)","jugador_rival":"ESCAMILLA GONZÀLEZ, HÈCTOR (Z)","parciales":["10-12","13-11","8-11","11-5","11-8"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"3 - 0"},{"orden":4,"tipo":"Individual","jugador_falcons":"CUYAS SANZ, XAVI (A)","jugador_rival":"SILVA SAN ISIDORO, BIEL (X)","parciales":["11-8","11-6","11-1"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"4 - 0"},{"orden":5,"tipo":"Individual","jugador_falcons":"CAYELLAS BONILLO, CARLA (C)","jugador_rival":"LAPEÑA BENOMAR, GERARD (Y)","parciales":["10-12","11-9","9-11","9-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"4 - 1"},{"orden":6,"tipo":"Individual","jugador_falcons":"BALART ROS, ERIC (B)","jugador_rival":"ESCAMILLA GONZÀLEZ, HÈCTOR (Z)","parciales":["12-10","11-8","11-5"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"5 - 1"}],"totales":{"juegos":"16 / 5","puntos":"225 / 171"}} },
    { id: 1105, jornada: 'Jornada 6', date: '2026-11-07', time: '16:30', opponent: 'CTT RODA DE TER', team: 'Segunda Comarcal', location: 'Visitante', venue: 'C/ESCOLES,2 DAVANT DEL PRIMER PAS DE VIANANTS I DE LA PARADA D\'AUTOBUSOS (CARRER ESCOLES, 15), 08510 RODA DE TER', played: true, status: 'Finalizado', result: '0-6', acta: {"categoria":"Segunda Comarcal - Grupo 1","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":6,"fecha":"2026-11-07","hora":"16:30","pabellon":"C/ ESCOLES, 15, 08510 RODA DE TER","condicion":"Visitante","local":"CTT RODA DE TER","visitante":"FALCONS SABADELL A.E.","marcador_global":"6 - 0","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"21015","nombre":"SERRANO PERICH, ALEIX"},{"letra":"B","licencia":"18738","nombre":"CANO BROSA, ALEIX"},{"letra":"C","licencia":"19880","nombre":"JIMENEZ RIVERA, SERGI"}],"alineacion_rival":[{"letra":"Y","licencia":"377","nombre":"LLOBET SUBIRANA, JAUME"},{"letra":"X","licencia":"12000","nombre":"ARUMI CROSAS, GIL"},{"letra":"Z","licencia":"7777","nombre":"CHAVES MARTINEZ, MIGUEL ANGEL"},{"letra":"Z (Res)","licencia":"8344","nombre":"CHAVES IZQUIERDO, CARLOS ARTURO"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"SERRANO PERICH, ALEIX (A)","jugador_rival":"LLOBET SUBIRANA, JAUME (Y)","parciales":["11-13","2-11","5-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"CANO BROSA, ALEIX (B)","jugador_rival":"ARUMI CROSAS, GIL (X)","parciales":["7-11","5-11","8-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"2 - 0"},{"orden":3,"tipo":"Individual","jugador_falcons":"JIMENEZ RIVERA, SERGI (C)","jugador_rival":"CHAVES MARTINEZ, MIGUEL ANGEL (Z)","parciales":["9-11","11-9","2-11","8-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"3 - 0"},{"orden":4,"tipo":"Individual","jugador_falcons":"SERRANO PERICH, ALEIX (A)","jugador_rival":"ARUMI CROSAS, GIL (X)","parciales":["5-11","8-11","2-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"4 - 0"},{"orden":5,"tipo":"Individual","jugador_falcons":"JIMENEZ RIVERA, SERGI (C)","jugador_rival":"LLOBET SUBIRANA, JAUME (Y)","parciales":["7-11","6-11","4-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"5 - 0"},{"orden":6,"tipo":"Individual","jugador_falcons":"CANO BROSA, ALEIX (B)","jugador_rival":"CHAVES IZQUIERDO, CARLOS ARTURO (Z)","parciales":["10-12","11-7","11-8","7-11","2-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"6 - 0"}],"totales":{"juegos":"3 / 18","puntos":"141 / 225"}} },
    { id: 1106, jornada: 'Jornada 7', date: '2026-11-15', time: '10:30', opponent: 'CTT RUBI', team: 'Segunda Comarcal', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '0-6', acta: {"categoria":"Segunda Comarcal - Grupo 1","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":7,"fecha":"2026-11-15","hora":"10:30","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E.","visitante":"CTT RUBI","marcador_global":"0 - 6","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"21212","nombre":"SECHURAN SOTELO, TIAGO"},{"letra":"X","licencia":"17627","nombre":"SECHURAN ASCA, JUAN JOSE"},{"letra":"Z","licencia":"21015","nombre":"SERRANO PERICH, ALEIX"}],"alineacion_rival":[{"letra":"A","licencia":"22804","nombre":"FERRERAS LORENZO, DANIEL"},{"letra":"B","licencia":"22871","nombre":"FERRIN, DIEGO JOSÉ"},{"letra":"C","licencia":"4495","nombre":"SAMPONS VILA, JOSEP"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"SECHURAN SOTELO, TIAGO (Y)","jugador_rival":"FERRERAS LORENZO, DANIEL (A)","parciales":["12-10","11-9","7-11","8-11","5-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"SECHURAN ASCA, JUAN JOSE (X)","jugador_rival":"FERRIN, DIEGO JOSÉ (B)","parciales":["8-11","9-11","9-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 2"},{"orden":3,"tipo":"Individual","jugador_falcons":"SERRANO PERICH, ALEIX (Z)","jugador_rival":"SAMPONS VILA, JOSEP (C)","parciales":["9-11","4-11","13-11","11-6","5-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"0 - 3"},{"orden":4,"tipo":"Individual","jugador_falcons":"SECHURAN ASCA, JUAN JOSE (X)","jugador_rival":"FERRERAS LORENZO, DANIEL (A)","parciales":["7-11","6-11","11-8","8-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"0 - 4"},{"orden":5,"tipo":"Individual","jugador_falcons":"SECHURAN SOTELO, TIAGO (Y)","jugador_rival":"SAMPONS VILA, JOSEP (C)","parciales":["3-11","5-11","11-6","7-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"0 - 5"},{"orden":6,"tipo":"Individual","jugador_falcons":"SERRANO PERICH, ALEIX (Z)","jugador_rival":"FERRIN, DIEGO JOSÉ (B)","parciales":["5-11","4-11","11-3","11-9","9-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"0 - 6"}],"totales":{"juegos":"8 / 18","puntos":"209 / 260"}} },
    { id: 1107, jornada: 'Jornada 9', date: '2026-11-29', time: '10:30', opponent: 'CTT SENTMENAT - ACTIVIJOC', team: 'Segunda Comarcal', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '1-5', acta: {"categoria":"Segunda Comarcal - Grupo 1","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":9,"fecha":"2026-11-29","hora":"10:30","pabellon":"C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC,08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E.","visitante":"CTT SENTMENAT - ACTIVIJOC","marcador_global":"1 - 5","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"17627","nombre":"SECHURAN ASCA, JUAN JOSE"},{"letra":"B","licencia":"18397","nombre":"GOMEZ MESEGUER, VICTOR"},{"letra":"C","licencia":"21212","nombre":"SECHURAN SOTELO, TIAGO"}],"alineacion_rival":[{"letra":"Y","licencia":"17296","nombre":"MONTANERO BENAVIDES, JUAN MANUEL"},{"letra":"X","licencia":"1425","nombre":"ALAEZ LOPEZ, CARLOS"},{"letra":"Z","licencia":"7932","nombre":"TORAL VIVES, SANTI"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"SECHURAN ASCA, JUAN JOSE (A)","jugador_rival":"MONTANERO BENAVIDES, JUAN MANUEL (Y)","parciales":["5-11","2-11","7-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"GOMEZ MESEGUER, VICTOR (B)","jugador_rival":"ALAEZ LOPEZ, CARLOS (X)","parciales":["4-11","6-11","6-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 2"},{"orden":3,"tipo":"Individual","jugador_falcons":"SECHURAN SOTELO, TIAGO (C)","jugador_rival":"TORAL VIVES, SANTI (Z)","parciales":["11-8","11-6","7-11","4-11","6-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"0 - 3"},{"orden":4,"tipo":"Individual","jugador_falcons":"SECHURAN ASCA, JUAN JOSE (A)","jugador_rival":"ALAEZ LOPEZ, CARLOS (X)","parciales":["4-11","8-11","8-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 4"},{"orden":5,"tipo":"Individual","jugador_falcons":"SECHURAN SOTELO, TIAGO (C)","jugador_rival":"MONTANERO BENAVIDES, JUAN MANUEL (Y)","parciales":["8-11","3-11","4-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"0 - 5"},{"orden":6,"tipo":"Individual","jugador_falcons":"GOMEZ MESEGUER, VICTOR (B)","jugador_rival":"TORAL VIVES, SANTI (Z)","parciales":["5-11","12-10","11-7","11-9"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"1 - 5"}],"totales":{"juegos":"5 / 16","puntos":"143 / 216"}} },
    { id: 1108, jornada: 'Jornada 11', date: '2027-01-10', time: '10:30', opponent: 'CTT CARDEDEU EIG', team: 'Segunda Comarcal', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 1109, jornada: 'Jornada 12', date: '2027-01-17', time: '11:00', opponent: 'CTT MOIANES', team: 'Segunda Comarcal', location: 'Visitante', venue: 'FABRICA CAN COMADRAN CARRER FELIU COMADRAN 9-13, 08180 MOIA', played: false, status: 'Pendiente por jugar', result: null },
    { id: 1110, jornada: 'Jornada 13', date: '2027-01-24', time: '10:30', opponent: 'CTT CASTELLGALÍ', team: 'Segunda Comarcal', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 1111, jornada: 'Jornada 14', date: '2027-01-31', time: '11:00', opponent: 'SOSMATIC BADALONA', team: 'Segunda Comarcal', location: 'Visitante', venue: 'C/SANT ANASTASI, 14, 08911 BADALONA', played: false, status: 'Pendiente por jugar', result: null },
    { id: 1112, jornada: 'Jornada 15', date: '2027-02-21', time: '10:30', opponent: 'CTT RODA DE TER', team: 'Segunda Comarcal', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 1113, jornada: 'Jornada 16', date: '2027-03-07', time: '10:00', opponent: 'CTT RUBI', team: 'Segunda Comarcal', location: 'Visitante', venue: 'CARRER MALLORCA RUBÍ 90-118, 08191 RUBI', played: false, status: 'Pendiente por jugar', result: null },
    { id: 1114, jornada: 'Jornada 18', date: '2027-04-03', time: '17:00', opponent: 'CTT SENTMENAT - ACTIVIJOC', team: 'Segunda Comarcal', location: 'Visitante', venue: 'CENTRE ESPORTIU TEXTIL BESOS 1A PLANTA (C/POCA FARINA S/N), 08181 SENTMENAT', played: false, status: 'Pendiente por jugar', result: null },
    // ── 3ª B de Veteranos (Grupo 1) ──
    { id: 1201, jornada: 'Jornada 1', date: '2026-10-01', time: '20:00', opponent: 'LLUÏSOS DE GRÀCIA \'B\'', team: '3ª B de Veteranos', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '6-0', acta: {"categoria":"3ª B de Veteranos - Grupo 1","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":1,"fecha":"2026-10-01","hora":"20:00","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E.","visitante":"LLUÏSOS DE GRÀCIA \u0027B\u0027","marcador_global":"6 - 0","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"19454","nombre":"FRUIT, GAËL"},{"letra":"B","licencia":"17412","nombre":"TURU OBRADORS, JORDI"},{"letra":"C","licencia":"10148","nombre":"PLAZA ZAMORA, SANTI"}],"alineacion_rival":[{"letra":"Y","licencia":"508","nombre":"GARCIA-ROJAS JAILE, RAMON JUAN"},{"letra":"X","licencia":"16486","nombre":"CASADEMUNT BORRÀS, ANDREU"},{"letra":"Z","licencia":"597","nombre":"CENDRA BERTRAN, JOSEP ORIOL"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (A)","jugador_rival":"GARCIA-ROJAS JAILE, RAMON JUAN (Y)","parciales":["11-3","11-6","11-9"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"TURU OBRADORS, JORDI (B)","jugador_rival":"CASADEMUNT BORRÀS, ANDREU (X)","parciales":["11-3","11-5","11-9"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"2 - 0"},{"orden":3,"tipo":"Individual","jugador_falcons":"PLAZA ZAMORA, SANTI (C)","jugador_rival":"CENDRA BERTRAN, JOSEP ORIOL (Z)","parciales":["11-7","11-7","11-7"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"3 - 0"},{"orden":4,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (A)","jugador_rival":"CASADEMUNT BORRÀS, ANDREU (X)","parciales":["11-8","11-3","11-7"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"4 - 0"},{"orden":5,"tipo":"Individual","jugador_falcons":"PLAZA ZAMORA, SANTI (C)","jugador_rival":"GARCIA-ROJAS JAILE, RAMON JUAN (Y)","parciales":["11-5","11-3","11-7"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"5 - 0"},{"orden":6,"tipo":"Individual","jugador_falcons":"TURU OBRADORS, JORDI (B)","jugador_rival":"CENDRA BERTRAN, JOSEP ORIOL (Z)","parciales":["11-8","11-8","11-3"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"6 - 0"}],"totales":{"juegos":"18 / 0","puntos":"198 / 108"}} },
    { id: 1202, jornada: 'Jornada 2', date: '2026-10-07', time: '20:00', opponent: 'TITUS BADALONA', team: '3ª B de Veteranos', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '5-1', acta: {"categoria":"3ª B de Veteranos - Grupo 1","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":2,"fecha":"2026-10-07","hora":"20:00","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E.","visitante":"TITUS BADALONA","marcador_global":"5 - 1","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"10148","nombre":"PLAZA ZAMORA, SANTI"},{"letra":"X","licencia":"17412","nombre":"TURU OBRADORS, JORDI"},{"letra":"Z","licencia":"4569","nombre":"FERRER OTERO, JOSE ERNESTO"}],"alineacion_rival":[{"letra":"A","licencia":"11627","nombre":"MARSÀ SOLEY, MIGUEL"},{"letra":"B","licencia":"10351","nombre":"GARRIGA TORRES, SERGI"},{"letra":"C","licencia":"13064","nombre":"REQUENA MARTÍNEZ, ÓSCAR"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"PLAZA ZAMORA, SANTI (Y)","jugador_rival":"MARSÀ SOLEY, MIGUEL (A)","parciales":["11-8","6-11","7-11","9-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"TURU OBRADORS, JORDI (X)","jugador_rival":"GARRIGA TORRES, SERGI (B)","parciales":["11-7","11-7","11-7"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"FERRER OTERO, JOSE ERNESTO (Z)","jugador_rival":"REQUENA MARTÍNEZ, ÓSCAR (C)","parciales":["11-7","11-6","11-9"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"2 - 1"},{"orden":4,"tipo":"Individual","jugador_falcons":"TURU OBRADORS, JORDI (X)","jugador_rival":"MARSÀ SOLEY, MIGUEL (A)","parciales":["11-7","11-0","11-4"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"3 - 1"},{"orden":5,"tipo":"Individual","jugador_falcons":"PLAZA ZAMORA, SANTI (Y)","jugador_rival":"REQUENA MARTÍNEZ, ÓSCAR (C)","parciales":["17-15","11-7","11-4"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"4 - 1"},{"orden":6,"tipo":"Individual","jugador_falcons":"FERRER OTERO, JOSE ERNESTO (Z)","jugador_rival":"GARRIGA TORRES, SERGI (B)","parciales":["11-6","11-3","11-6"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"5 - 1"}],"totales":{"juegos":"16 / 3","puntos":"204 / 136"}} },
    { id: 1203, jornada: 'Jornada 3', date: '2026-10-19', time: '20:30', opponent: 'CTT SANTA P FECOSAUTO', team: '3ª B de Veteranos', location: 'Visitante', venue: 'C/ PUIG I CADAFALCH, 50 DAVANT ESCOLA SAGRADA FAMILIA, 08130 SANTA PERPETUA', played: true, status: 'Finalizado', result: '1-5', acta: {"categoria":"3ª B de Veteranos - Grupo 1","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":3,"fecha":"2026-10-19","hora":"20:30","pabellon":"C/ PUIG I CADAFALCH, 50 DAVANT ESCOLA SAGRADA FAMILIA, 08130 SANTA PERPÈTUA","condicion":"Visitante","local":"CTT SANTA P FECOSAUTO","visitante":"FALCONS SABADELL A.E.","marcador_global":"5 - 1","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"1067","nombre":"ZARAGOZA OLMO, XAVIER"},{"letra":"X","licencia":"12875","nombre":"ORTUÑO JUÁREZ, JORDI"},{"letra":"Z","licencia":"17412","nombre":"TURU OBRADORS, JORDI"}],"alineacion_rival":[{"letra":"A","licencia":"530","nombre":"ORTEGA FERNANDEZ, JUAN ANTONIO"},{"letra":"B","licencia":"328","nombre":"BOIX LAMAÑA, ANGEL ANTONIO"},{"letra":"C","licencia":"14565","nombre":"MATTSSON, TONY MICHAEL"},{"letra":"C (Res)","licencia":"286","nombre":"CARMONA RODRIGUEZ, MANUEL"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"ZARAGOZA OLMO, XAVIER (Y)","jugador_rival":"ORTEGA FERNANDEZ, JUAN ANTONIO (A)","parciales":["9-11","8-11","8-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"ORTUÑO JUÁREZ, JORDI (X)","jugador_rival":"BOIX LAMAÑA, ANGEL ANTONIO (B)","parciales":["7-11","3-11","4-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"2 - 0"},{"orden":3,"tipo":"Individual","jugador_falcons":"TURU OBRADORS, JORDI (Z)","jugador_rival":"MATTSSON, TONY MICHAEL (C)","parciales":["2-11","12-14","12-10","7-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"3 - 0"},{"orden":4,"tipo":"Individual","jugador_falcons":"ORTUÑO JUÁREZ, JORDI (X)","jugador_rival":"ORTEGA FERNANDEZ, JUAN ANTONIO (A)","parciales":["6-11","7-11","10-12"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"4 - 0"},{"orden":5,"tipo":"Individual","jugador_falcons":"ZARAGOZA OLMO, XAVIER (Y)","jugador_rival":"CARMONA RODRIGUEZ, MANUEL (C)","parciales":["11-7","8-11","11-9","8-11","11-7"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"4 - 1"},{"orden":6,"tipo":"Individual","jugador_falcons":"TURU OBRADORS, JORDI (Z)","jugador_rival":"BOIX LAMAÑA, ANGEL ANTONIO (B)","parciales":["5-11","13-11","6-11","6-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"5 - 1"}],"totales":{"juegos":"5 / 17","puntos":"174 / 235"}} },
    { id: 1204, jornada: 'Jornada 4', date: '2026-11-04', time: '20:00', opponent: 'CTT VILASSAR', team: '3ª B de Veteranos', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '5-1', acta: {"categoria":"3ª B de Veteranos - Grupo 1","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":4,"fecha":"2026-11-04","hora":"20:00","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E.","visitante":"CTT VILASSAR","marcador_global":"5 - 1","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"19454","nombre":"FRUIT, GAËL"},{"letra":"X","licencia":"17507","nombre":"SOLER CROSAS, ALBERT"},{"letra":"Z","licencia":"17412","nombre":"TURU OBRADORS, JORDI"}],"alineacion_rival":[{"letra":"A","licencia":"19316","nombre":"GUANTER BALLESTA, JOSEP MARIA"},{"letra":"B","licencia":"17139","nombre":"PARRA PUJOL, LLORENÇ AUGUST"},{"letra":"C","licencia":"12981","nombre":"CARBONELL VINYET, TURA"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (Y)","jugador_rival":"GUANTER BALLESTA, JOSEP MARIA (A)","parciales":["11-9","11-1","11-5"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"SOLER CROSAS, ALBERT (X)","jugador_rival":"PARRA PUJOL, LLORENÇ AUGUST (B)","parciales":["11-4","11-8","11-9"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"2 - 0"},{"orden":3,"tipo":"Individual","jugador_falcons":"TURU OBRADORS, JORDI (Z)","jugador_rival":"CARBONELL VINYET, TURA (C)","parciales":["11-6","9-11","11-4","8-11","11-8"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"3 - 0"},{"orden":4,"tipo":"Individual","jugador_falcons":"SOLER CROSAS, ALBERT (X)","jugador_rival":"GUANTER BALLESTA, JOSEP MARIA (A)","parciales":["9-11","11-5","10-12","11-9","11-7"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"4 - 0"},{"orden":5,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (Y)","jugador_rival":"CARBONELL VINYET, TURA (C)","parciales":["11-7","10-12","11-3","6-11","12-14"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"4 - 1"},{"orden":6,"tipo":"Individual","jugador_falcons":"TURU OBRADORS, JORDI (Z)","jugador_rival":"PARRA PUJOL, LLORENÇ AUGUST (B)","parciales":["11-3","11-5","11-0"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"5 - 1"}],"totales":{"juegos":"17 / 7","puntos":"251 / 175"}} },
    { id: 1205, jornada: 'Jornada 5', date: '2026-11-10', time: '20:00', opponent: 'CTT SANT FELIU DE CODINES', team: '3ª B de Veteranos', location: 'Visitante', venue: 'PL. JOSEP UMBERT ROSAS S/N CENTRE CIVIC LA FONTETA, 08182 SANT FELIU DE CODINES', played: true, status: 'Finalizado', result: '6-0', acta: {"categoria":"3ª B de Veteranos - Grupo 1","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":5,"fecha":"2026-11-10","hora":"20:00","pabellon":"PL. JOSEP UMBERT ROSAS S/N - CENTRE CÍVIC LA FONTETA, 08182 SANT FELIU DE CODINES","condicion":"Visitante","local":"CTT SANT FELIU DE CODINES","visitante":"FALCONS SABADELL A.E.","marcador_global":"0 - 6","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"17412","nombre":"TURU OBRADORS, JORDI"},{"letra":"B","licencia":"19454","nombre":"FRUIT, GAËL"},{"letra":"C","licencia":"2399","nombre":"CALBET MIGUEL, ORIOL"}],"alineacion_rival":[{"letra":"Y","licencia":"3136","nombre":"CASTELLS GARRIGA, FRANCESC"},{"letra":"X","licencia":"291","nombre":"SOLÀ BEUMALA, JOSÉ"},{"letra":"Z","licencia":"458","nombre":"MUÑOZ HERNANDEZ, M. ELENA"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"TURU OBRADORS, JORDI (A)","jugador_rival":"CASTELLS GARRIGA, FRANCESC (Y)","parciales":["12-10","11-7","11-6"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (B)","jugador_rival":"SOLÀ BEUMALA, JOSÉ (X)","parciales":["11-7","11-2","9-11","3-11","12-10"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"0 - 2"},{"orden":3,"tipo":"Individual","jugador_falcons":"CALBET MIGUEL, ORIOL (C)","jugador_rival":"MUÑOZ HERNANDEZ, M. ELENA (Z)","parciales":["11-9","11-6","11-7"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 3"},{"orden":4,"tipo":"Individual","jugador_falcons":"TURU OBRADORS, JORDI (A)","jugador_rival":"SOLÀ BEUMALA, JOSÉ (X)","parciales":["12-10","12-10","6-11","8-11","11-6"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"0 - 4"},{"orden":5,"tipo":"Individual","jugador_falcons":"CALBET MIGUEL, ORIOL (C)","jugador_rival":"CASTELLS GARRIGA, FRANCESC (Y)","parciales":["11-4","11-5","14-12"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 5"},{"orden":6,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (B)","jugador_rival":"MUÑOZ HERNANDEZ, M. ELENA (Z)","parciales":["11-8","11-6","12-10"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 6"}],"totales":{"juegos":"18 / 4","puntos":"232 / 179"}} },
    { id: 1206, jornada: 'Jornada 6', date: '2026-11-18', time: '20:00', opponent: 'CTT ELS AMICS TERRASSA', team: '3ª B de Veteranos', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '6-0', acta: {"categoria":"3ª B de Veteranos - Grupo 1","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":6,"fecha":"2026-11-18","hora":"20:00","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E.","visitante":"CTT ELS AMICS TERRASSA","marcador_global":"6 - 0","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"19454","nombre":"FRUIT, GAËL"},{"letra":"X","licencia":"7026","nombre":"CAMPOS GUINOVART, RAMON"},{"letra":"Z","licencia":"17412","nombre":"TURU OBRADORS, JORDI"}],"alineacion_rival":[{"letra":"A","licencia":"18002","nombre":"XU, FUWEI"},{"letra":"B","licencia":"8841","nombre":"PEREZ MOTA, RAUL"},{"letra":"C","licencia":"6902","nombre":"ARIAS AGUILERA, JORDI"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (Y)","jugador_rival":"XU, FUWEI (A)","parciales":["11-6","8-11","11-9","11-4"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"CAMPOS GUINOVART, RAMON (X)","jugador_rival":"PEREZ MOTA, RAUL (B)","parciales":["11-5","11-7","11-7"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"2 - 0"},{"orden":3,"tipo":"Individual","jugador_falcons":"TURU OBRADORS, JORDI (Z)","jugador_rival":"ARIAS AGUILERA, JORDI (C)","parciales":["11-7","11-8","11-3"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"3 - 0"},{"orden":4,"tipo":"Individual","jugador_falcons":"CAMPOS GUINOVART, RAMON (X)","jugador_rival":"XU, FUWEI (A)","parciales":["8-11","11-8","11-8","11-5"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"4 - 0"},{"orden":5,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (Y)","jugador_rival":"ARIAS AGUILERA, JORDI (C)","parciales":["11-7","11-3","11-6"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"5 - 0"},{"orden":6,"tipo":"Individual","jugador_falcons":"TURU OBRADORS, JORDI (Z)","jugador_rival":"PEREZ MOTA, RAUL (B)","parciales":["11-6","6-11","11-8","11-6"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"6 - 0"}],"totales":{"juegos":"18 / 3","puntos":"220 / 146"}} },
    { id: 1207, jornada: 'Jornada 7', date: '2026-11-24', time: '20:00', opponent: 'CN SANT ANDREU', team: '3ª B de Veteranos', location: 'Visitante', venue: 'RAMBLA DE FABRA I PUIG, 47, 08030 BARCELONA', played: true, status: 'Finalizado', result: '4-2', acta: {"categoria":"3ª B de Veteranos - Grupo 1","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":7,"fecha":"2026-11-24","hora":"20:00","pabellon":"RAMBLA DE FABRA I PUIG, 47, 08030 BARCELONA","condicion":"Visitante","local":"CN SANT ANDREU","visitante":"FALCONS SABADELL A.E.","marcador_global":"2 - 4","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"17412","nombre":"TURU OBRADORS, JORDI"},{"letra":"B","licencia":"4569","nombre":"FERRER OTERO, JOSE ERNESTO"},{"letra":"C","licencia":"17507","nombre":"SOLER CROSAS, ALBERT"}],"alineacion_rival":[{"letra":"Y","licencia":"614","nombre":"MARTINEZ MEREGAL.LI, FRANCISCO"},{"letra":"X","licencia":"13059","nombre":"MEDINA VARGAS, EDWIN"},{"letra":"Z","licencia":"8327","nombre":"MORATA SANCHEZ, MANUEL"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"TURU OBRADORS, JORDI (A)","jugador_rival":"MARTINEZ MEREGAL.LI, FRANCISCO (Y)","parciales":["9-11","13-11","11-6","6-11","5-11"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"FERRER OTERO, JOSE ERNESTO (B)","jugador_rival":"MEDINA VARGAS, EDWIN (X)","parciales":["6-11","11-4","9-11","11-6","11-5"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"1 - 1"},{"orden":3,"tipo":"Individual","jugador_falcons":"SOLER CROSAS, ALBERT (C)","jugador_rival":"MORATA SANCHEZ, MANUEL (Z)","parciales":["11-8","12-10","11-7"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 2"},{"orden":4,"tipo":"Individual","jugador_falcons":"TURU OBRADORS, JORDI (A)","jugador_rival":"MEDINA VARGAS, EDWIN (X)","parciales":["11-9","11-5","12-10"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 3"},{"orden":5,"tipo":"Individual","jugador_falcons":"SOLER CROSAS, ALBERT (C)","jugador_rival":"MARTINEZ MEREGAL.LI, FRANCISCO (Y)","parciales":["11-9","9-11","3-11","9-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"2 - 3"},{"orden":6,"tipo":"Individual","jugador_falcons":"FERRER OTERO, JOSE ERNESTO (B)","jugador_rival":"MORATA SANCHEZ, MANUEL (Z)","parciales":["11-6","14-12","8-11","12-10"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"2 - 4"}],"totales":{"juegos":"15 / 9","puntos":"237 / 217"}} },
    { id: 1208, jornada: 'Jornada 8', date: '2026-12-01', time: '20:30', opponent: 'LLUÏSOS DE GRÀCIA \'B\'', team: '3ª B de Veteranos', location: 'Visitante', venue: 'PLAÇA DEL NORD, 7-10, 08024 BARCELONA', played: true, status: 'Finalizado', result: '6-0', acta: {"categoria": "3ª B de Veteranos - Grupo 1", "temporada": "2026-2027", "equipo": "FALCONS SABADELL A.E.", "jornada": 8, "fecha": "2026-12-01", "hora": "20:30", "pabellon": "PLAÇA DEL NORD, 7-10, 08024 BARCELONA", "condicion": "Visitante", "local": "LLUÏSOS DE GRÀCIA 'B'", "visitante": "FALCONS SABADELL A.E.", "marcador_global": "0 - 6", "arbitro": "", "alineacion_falcons": [{"letra": "A", "licencia": "17412", "nombre": "TURU OBRADORS, JORDI"}, {"letra": "B", "licencia": "19454", "nombre": "FRUIT, GAËL"}, {"letra": "C", "licencia": "11143", "nombre": "BORRELL SERRACANT, CARLES"}], "alineacion_rival": [{"letra": "Y", "licencia": "12579", "nombre": "MUÑOZ SIMON, JOAN"}, {"letra": "X", "licencia": "18922", "nombre": "ROSAS QUEVEDO, ARIEL ALBERTO"}, {"letra": "Z", "licencia": "597", "nombre": "CENDRA BERTRAN, JOSEP ORIOL"}], "encuentros": [{"orden": 1, "tipo": "Individual", "jugador_falcons": "TURU OBRADORS, JORDI (A)", "jugador_rival": "MUÑOZ SIMON, JOAN (Y)", "parciales": ["11-9", "12-10", "11-8"], "sets_falcons": 3, "sets_rival": 0, "marcador_acumulado": "0 - 1"}, {"orden": 2, "tipo": "Individual", "jugador_falcons": "FRUIT, GAËL (B)", "jugador_rival": "ROSAS QUEVEDO, ARIEL ALBERTO (X)", "parciales": ["11-9", "11-7", "11-5"], "sets_falcons": 3, "sets_rival": 0, "marcador_acumulado": "0 - 2"}, {"orden": 3, "tipo": "Individual", "jugador_falcons": "BORRELL SERRACANT, CARLES (C)", "jugador_rival": "CENDRA BERTRAN, JOSEP ORIOL (Z)", "parciales": ["15-13", "13-11", "13-11"], "sets_falcons": 3, "sets_rival": 0, "marcador_acumulado": "0 - 3"}, {"orden": 4, "tipo": "Individual", "jugador_falcons": "TURU OBRADORS, JORDI (A)", "jugador_rival": "ROSAS QUEVEDO, ARIEL ALBERTO (X)", "parciales": ["11-7", "8-11", "11-3", "11-7"], "sets_falcons": 3, "sets_rival": 1, "marcador_acumulado": "0 - 4"}, {"orden": 5, "tipo": "Individual", "jugador_falcons": "BORRELL SERRACANT, CARLES (C)", "jugador_rival": "MUÑOZ SIMON, JOAN (Y)", "parciales": ["11-8", "11-7", "11-4"], "sets_falcons": 3, "sets_rival": 0, "marcador_acumulado": "0 - 5"}, {"orden": 6, "tipo": "Individual", "jugador_falcons": "FRUIT, GAËL (B)", "jugador_rival": "CENDRA BERTRAN, JOSEP ORIOL (Z)", "parciales": ["11-4", "12-10", "11-5"], "sets_falcons": 3, "sets_rival": 0, "marcador_acumulado": "0 - 6"}], "totales": {"juegos": "18 / 1", "puntos": "216 / 149"}} },
    { id: 1209, jornada: 'Jornada 9', date: '2026-12-14', time: '20:00', opponent: 'TITUS BADALONA', team: '3ª B de Veteranos', location: 'Visitante', venue: '* JUGA A: L\'INSTITUT ALBÉNIZ, ENTRADA PER C/ JOAN JUNCEDA S/N 08915 BADALONA, 08915 BADALONA', played: false, status: 'Pendiente por jugar', result: null },
    { id: 1210, jornada: 'Jornada 10', date: '2027-01-13', time: '20:00', opponent: 'CTT SANTA P FECOSAUTO', team: '3ª B de Veteranos', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 1211, jornada: 'Jornada 11', date: '2027-01-19', time: '20:00', opponent: 'CTT VILASSAR', team: '3ª B de Veteranos', location: 'Visitante', venue: 'INSTITUT JAUME ALMERA CARRER TORRENT GALBANYA, S/N (DAVANT N.5), 08339 VILASSAR DE DALT', played: false, status: 'Pendiente por jugar', result: null },
    { id: 1212, jornada: 'Jornada 12', date: '2027-01-27', time: '20:00', opponent: 'CTT SANT FELIU DE CODINES', team: '3ª B de Veteranos', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 1213, jornada: 'Jornada 13', date: '2027-02-02', time: '20:00', opponent: 'CTT ELS AMICS TERRASSA', team: '3ª B de Veteranos', location: 'Visitante', venue: 'CTRA. DE MATADEPERA, 323, 08225 TERRASSA', played: false, status: 'Pendiente por jugar', result: null },
    { id: 1214, jornada: 'Jornada 14', date: '2027-02-17', time: '20:00', opponent: 'CN SANT ANDREU', team: '3ª B de Veteranos', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    // ── 4ª C de Veteranos (Grupo 2) ──
    { id: 1301, jornada: 'Jornada 1', date: '2026-09-29', time: '20:00', opponent: 'CTT BAUHAUS Castelldefels', team: '4ª C de Veteranos', location: 'Visitante', venue: 'PASSEIG DEL PITORT 198-200 (CANTONADA AV.DEL CANAL), 08860 CASTELLDEFELS', played: true, status: 'Finalizado', result: '3-4', acta: {"categoria":"4ª C de Veteranos - Grupo 2","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":1,"fecha":"2026-09-29","hora":"20:00","pabellon":"PASSEIG DEL PITORT 198-200 (CANTONADA AV. DEL CANAL), 08860 CASTELLDEFELS","condicion":"Visitante","local":"CTT BAUHAUS Castelldefels","visitante":"FALCONS SABADELL A.E.","marcador_global":"4 - 3","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"19429","nombre":"DIAZ GENIS, JORDI"},{"letra":"X","licencia":"4228","nombre":"MARTI NANCLARES, RICARD"},{"letra":"Z","licencia":"2399","nombre":"CALBET MIGUEL, ORIOL"}],"alineacion_rival":[{"letra":"A","licencia":"12919","nombre":"ARZUMANYAN KHOJAYAN, MANVEL"},{"letra":"B","licencia":"15565","nombre":"TONCA, NICOLAE"},{"letra":"C","licencia":"18707","nombre":"SOLÍS GÓMEZ, JONATAN"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"DIAZ GENIS, JORDI (Y)","jugador_rival":"ARZUMANYAN KHOJAYAN, MANVEL (A)","parciales":["6-11","11-5","11-6","9-11","10-12"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"MARTI NANCLARES, RICARD (X)","jugador_rival":"TONCA, NICOLAE (B)","parciales":["11-7","9-11","11-7","10-12","11-13"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"2 - 0"},{"orden":3,"tipo":"Individual","jugador_falcons":"CALBET MIGUEL, ORIOL (Z)","jugador_rival":"SOLÍS GÓMEZ, JONATAN (C)","parciales":["11-4","11-8","11-5"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"2 - 1"},{"orden":4,"tipo":"Individual","jugador_falcons":"MARTI NANCLARES, RICARD (X)","jugador_rival":"ARZUMANYAN KHOJAYAN, MANVEL (A)","parciales":["11-7","11-7","11-7"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"2 - 2"},{"orden":5,"tipo":"Individual","jugador_falcons":"DIAZ GENIS, JORDI (Y)","jugador_rival":"SOLÍS GÓMEZ, JONATAN (C)","parciales":["6-11","13-11","11-13","7-11"],"sets_falcons":1,"sets_rival":3,"marcador_acumulado":"3 - 2"},{"orden":6,"tipo":"Individual","jugador_falcons":"CALBET MIGUEL, ORIOL (Z)","jugador_rival":"TONCA, NICOLAE (B)","parciales":["11-2","11-9","3-11","10-12","12-10"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"3 - 3"},{"orden":7,"tipo":"Dobles","jugador_falcons":"MARTI NANCLARES, RICARD / CALBET MIGUEL, ORIOL (D)","jugador_rival":"TONCA, NICOLAE / SOLÍS GÓMEZ, JONATAN (D)","parciales":["9-11","6-11","6-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"4 - 3"}],"totales":{"juegos":"14 / 14","puntos":"270 / 256"}} },
    { id: 1302, jornada: 'Jornada 2', date: '2026-10-07', time: '20:00', opponent: 'CTT LA BISBAL DEL PENEDÈS \'B\'', team: '4ª C de Veteranos', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '6-0', acta: {"categoria":"4ª C de Veteranos - Grupo 2","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":2,"fecha":"2026-10-07","hora":"20:00","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E.","visitante":"CTT LA BISBAL DEL PENEDÈS \u0027B\u0027","marcador_global":"6 - 0","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"4228","nombre":"MARTI NANCLARES, RICARD"},{"letra":"B","licencia":"2399","nombre":"CALBET MIGUEL, ORIOL"},{"letra":"C","licencia":"10192","nombre":"SERRANO FERRON, EMMANUEL"}],"alineacion_rival":[{"letra":"Y","licencia":"20185","nombre":"VIDAL FERRE, RAFAEL"},{"letra":"X","licencia":"22858","nombre":"COLL SENDRA, JOSE"},{"letra":"Z","licencia":"20287","nombre":"DOBLAS COLL, FRANCESC XAVIER"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"MARTI NANCLARES, RICARD (A)","jugador_rival":"VIDAL FERRE, RAFAEL (Y)","parciales":["11-9","11-5","11-7"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"CALBET MIGUEL, ORIOL (B)","jugador_rival":"COLL SENDRA, JOSE (X)","parciales":["11-5","11-1","11-4"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"2 - 0"},{"orden":3,"tipo":"Individual","jugador_falcons":"SERRANO FERRON, EMMANUEL (C)","jugador_rival":"DOBLAS COLL, FRANCESC XAVIER (Z)","parciales":["11-6","11-5","11-4"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"3 - 0"},{"orden":4,"tipo":"Individual","jugador_falcons":"MARTI NANCLARES, RICARD (A)","jugador_rival":"COLL SENDRA, JOSE (X)","parciales":["11-9","11-6","11-8"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"4 - 0"},{"orden":5,"tipo":"Individual","jugador_falcons":"SERRANO FERRON, EMMANUEL (C)","jugador_rival":"VIDAL FERRE, RAFAEL (Y)","parciales":["11-2","11-5","11-1"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"5 - 0"},{"orden":6,"tipo":"Individual","jugador_falcons":"CALBET MIGUEL, ORIOL (B)","jugador_rival":"DOBLAS COLL, FRANCESC XAVIER (Z)","parciales":["11-3","11-6","11-6"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"6 - 0"}],"totales":{"juegos":"18 / 0","puntos":"198 / 92"}} },
    { id: 1303, jornada: 'Jornada 3', date: '2026-10-20', time: '20:00', opponent: 'CTT CASTELLGALÍ', team: '4ª C de Veteranos', location: 'Visitante', venue: 'C/ AFORES, 11 "BARRI LA FÀBRICA"(AL COSTAT FÀBRICA RÈTRO), 08297 CASTELLGALÍ', played: true, status: 'Finalizado', result: '6-0', acta: {"categoria":"4ª C de Veteranos - Grupo 2","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":3,"fecha":"2026-10-20","hora":"20:00","pabellon":"C/ AFORES, 11 BARRI LA FÀBRICA, 08297 CASTELLGALÍ","condicion":"Visitante","local":"CTT CASTELLGALÍ","visitante":"FALCONS SABADELL A.E.","marcador_global":"0 - 6","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"19454","nombre":"FRUIT, GAËL"},{"letra":"B","licencia":"10148","nombre":"PLAZA ZAMORA, SANTI"},{"letra":"C","licencia":"2399","nombre":"CALBET MIGUEL, ORIOL"}],"alineacion_rival":[{"letra":"Y","licencia":"15546","nombre":"CARRIQUE BELMONTE, ENRIQUE"},{"letra":"X","licencia":"7307","nombre":"FLORES BOIXADER, EMMA"},{"letra":"Z","licencia":"19168","nombre":"SANCHEZ ALCAIDE, ALFONS"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (A)","jugador_rival":"CARRIQUE BELMONTE, ENRIQUE (Y)","parciales":["11-2","11-0","11-3"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"PLAZA ZAMORA, SANTI (B)","jugador_rival":"FLORES BOIXADER, EMMA (X)","parciales":["11-6","11-5","9-11","3-11","12-10"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"0 - 2"},{"orden":3,"tipo":"Individual","jugador_falcons":"CALBET MIGUEL, ORIOL (C)","jugador_rival":"SANCHEZ ALCAIDE, ALFONS (Z)","parciales":["11-5","11-3","11-5"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 3"},{"orden":4,"tipo":"Individual","jugador_falcons":"FRUIT, GAËL (A)","jugador_rival":"FLORES BOIXADER, EMMA (X)","parciales":["11-8","11-6","11-13","13-11"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"0 - 4"},{"orden":5,"tipo":"Individual","jugador_falcons":"CALBET MIGUEL, ORIOL (C)","jugador_rival":"CARRIQUE BELMONTE, ENRIQUE (Y)","parciales":["11-3","11-5","11-6"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 5"},{"orden":6,"tipo":"Individual","jugador_falcons":"PLAZA ZAMORA, SANTI (B)","jugador_rival":"SANCHEZ ALCAIDE, ALFONS (Z)","parciales":["11-4","11-5","11-2"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 6"}],"totales":{"juegos":"18 / 3","puntos":"224 / 124"}} },
    { id: 1304, jornada: 'Jornada 4', date: '2026-11-04', time: '20:00', opponent: 'ATT PREMIÀ DE MAR', team: '4ª C de Veteranos', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '6-0', acta: {"categoria":"4ª C de Veteranos - Grupo 2","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":4,"fecha":"2026-11-04","hora":"20:00","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E.","visitante":"ATT PREMIÀ DE MAR","marcador_global":"6 - 0","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"11143","nombre":"BORRELL SERRACANT, CARLES"},{"letra":"B","licencia":"10192","nombre":"SERRANO FERRON, EMMANUEL"},{"letra":"C","licencia":"2399","nombre":"CALBET MIGUEL, ORIOL"}],"alineacion_rival":[{"letra":"Y","licencia":"20814","nombre":"LLORET PEREZ, VICENÇ"},{"letra":"X","licencia":"18928","nombre":"BOGYAY, MICHAEL ROBERT SIMON"},{"letra":"Z","licencia":"22622","nombre":"VIVES RAMON, MANEL"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"BORRELL SERRACANT, CARLES (A)","jugador_rival":"LLORET PEREZ, VICENÇ (Y)","parciales":["11-8","11-9","11-2"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"SERRANO FERRON, EMMANUEL (B)","jugador_rival":"BOGYAY, MICHAEL ROBERT SIMON (X)","parciales":["11-9","11-7","11-5"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"2 - 0"},{"orden":3,"tipo":"Individual","jugador_falcons":"CALBET MIGUEL, ORIOL (C)","jugador_rival":"VIVES RAMON, MANEL (Z)","parciales":["11-5","12-10","14-12"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"3 - 0"},{"orden":4,"tipo":"Individual","jugador_falcons":"BORRELL SERRACANT, CARLES (A)","jugador_rival":"BOGYAY, MICHAEL ROBERT SIMON (X)","parciales":["11-2","11-5","9-11","11-7"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"4 - 0"},{"orden":5,"tipo":"Individual","jugador_falcons":"CALBET MIGUEL, ORIOL (C)","jugador_rival":"LLORET PEREZ, VICENÇ (Y)","parciales":["11-6","11-8","6-11","11-7"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"5 - 0"},{"orden":6,"tipo":"Individual","jugador_falcons":"SERRANO FERRON, EMMANUEL (B)","jugador_rival":"VIVES RAMON, MANEL (Z)","parciales":["11-6","11-5","11-7"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"6 - 0"}],"totales":{"juegos":"18 / 2","puntos":"217 / 142"}} },
    { id: 1305, jornada: 'Jornada 5', date: '2026-11-10', time: '20:00', opponent: 'CTT GRANOLLERS \'A\'', team: '4ª C de Veteranos', location: 'Visitante', venue: 'C/CAMP DE LES MORERES S/N GIMNÀS PISTES ATLETISME, 08402 GRANOLLERS', played: true, status: 'Finalizado', result: '5-1', acta: {"categoria":"4ª C de Veteranos - Grupo 2","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":5,"fecha":"2026-11-10","hora":"20:00","pabellon":"C/ CAMP DE LES MORERES S/N - GIMNÀS PISTES ATLETISME, 08402 GRANOLLERS","condicion":"Visitante","local":"CTT GRANOLLERS \u0027A\u0027","visitante":"FALCONS SABADELL A.E.","marcador_global":"1 - 5","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"11143","nombre":"BORRELL SERRACANT, CARLES"},{"letra":"B","licencia":"17507","nombre":"SOLER CROSAS, ALBERT"},{"letra":"C","licencia":"4228","nombre":"MARTI NANCLARES, RICARD"}],"alineacion_rival":[{"letra":"Y","licencia":"19080","nombre":"HIERRO ARQUES, DAMIAN MANUEL"},{"letra":"X","licencia":"18626","nombre":"SÁNCHEZ GARCÍA, QUIM"},{"letra":"Z","licencia":"20852","nombre":"CORTÉS SECO, JERÓNIMO"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"BORRELL SERRACANT, CARLES (A)","jugador_rival":"HIERRO ARQUES, DAMIAN MANUEL (Y)","parciales":["11-4","11-8","11-8"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"SOLER CROSAS, ALBERT (B)","jugador_rival":"SÁNCHEZ GARCÍA, QUIM (X)","parciales":["11-4","11-5","11-7"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 2"},{"orden":3,"tipo":"Individual","jugador_falcons":"MARTI NANCLARES, RICARD (C)","jugador_rival":"CORTÉS SECO, JERÓNIMO (Z)","parciales":["11-8","11-7","8-11","11-8"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"0 - 3"},{"orden":4,"tipo":"Individual","jugador_falcons":"BORRELL SERRACANT, CARLES (A)","jugador_rival":"SÁNCHEZ GARCÍA, QUIM (X)","parciales":["11-8","11-6","11-4"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 4"},{"orden":5,"tipo":"Individual","jugador_falcons":"MARTI NANCLARES, RICARD (C)","jugador_rival":"HIERRO ARQUES, DAMIAN MANUEL (Y)","parciales":["10-12","8-11","6-11"],"sets_falcons":0,"sets_rival":3,"marcador_acumulado":"1 - 4"},{"orden":6,"tipo":"Individual","jugador_falcons":"SOLER CROSAS, ALBERT (B)","jugador_rival":"CORTÉS SECO, JERÓNIMO (Z)","parciales":["11-5","11-4","11-7"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"1 - 5"}],"totales":{"juegos":"15 / 4","puntos":"197 / 138"}} },
    { id: 1306, jornada: 'Jornada 6', date: '2026-11-18', time: '20:00', opponent: 'CATT SANT CELONI', team: '4ª C de Veteranos', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '5-1', acta: {"categoria":"4ª C de Veteranos - Grupo 2","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":6,"fecha":"2026-11-18","hora":"20:00","pabellon":"SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL","condicion":"Local","local":"FALCONS SABADELL A.E.","visitante":"CATT SANT CELONI","marcador_global":"5 - 1","arbitro":"","alineacion_falcons":[{"letra":"Y","licencia":"4569","nombre":"FERRER OTERO, JOSE ERNESTO"},{"letra":"X","licencia":"2399","nombre":"CALBET MIGUEL, ORIOL"},{"letra":"Z","licencia":"10148","nombre":"PLAZA ZAMORA, SANTI"}],"alineacion_rival":[{"letra":"A","licencia":"4661","nombre":"CORBACHO ANTILLANO, ALEJANDRO"},{"letra":"B","licencia":"13086","nombre":"DE FEDERICO ARROYO, DANIEL"},{"letra":"C","licencia":"524","nombre":"TORT HEREDIA, DAVID"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"FERRER OTERO, JOSE ERNESTO (Y)","jugador_rival":"CORBACHO ANTILLANO, ALEJANDRO (A)","parciales":["9-11","11-6","11-2","7-11","11-5"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"1 - 0"},{"orden":2,"tipo":"Individual","jugador_falcons":"CALBET MIGUEL, ORIOL (X)","jugador_rival":"DE FEDERICO ARROYO, DANIEL (B)","parciales":["11-4","8-11","11-13","12-10","11-6"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"2 - 0"},{"orden":3,"tipo":"Individual","jugador_falcons":"PLAZA ZAMORA, SANTI (Z)","jugador_rival":"TORT HEREDIA, DAVID (C)","parciales":["11-8","7-11","11-3","6-11","10-12"],"sets_falcons":2,"sets_rival":3,"marcador_acumulado":"2 - 1"},{"orden":4,"tipo":"Individual","jugador_falcons":"CALBET MIGUEL, ORIOL (X)","jugador_rival":"CORBACHO ANTILLANO, ALEJANDRO (A)","parciales":["10-12","11-3","11-6","11-3"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"3 - 1"},{"orden":5,"tipo":"Individual","jugador_falcons":"FERRER OTERO, JOSE ERNESTO (Y)","jugador_rival":"TORT HEREDIA, DAVID (C)","parciales":["11-2","11-7","11-9"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"4 - 1"},{"orden":6,"tipo":"Individual","jugador_falcons":"PLAZA ZAMORA, SANTI (Z)","jugador_rival":"DE FEDERICO ARROYO, DANIEL (B)","parciales":["11-4","10-12","11-7","9-11","11-9"],"sets_falcons":3,"sets_rival":2,"marcador_acumulado":"5 - 1"}],"totales":{"juegos":"17 / 10","puntos":"275 / 209"}} },
    { id: 1307, jornada: 'Jornada 7', date: '2026-11-24', time: '20:00', opponent: 'CTT VILASSAR L\'OBRERA', team: '4ª C de Veteranos', location: 'Visitante', venue: 'INSTITUT JAUME ALMERA CARRER TORRENT GALBANYA, S/N (DAVANT N.5), 08339 VILASSAR DE DALT', played: true, status: 'Finalizado', result: '6-0', acta: {"categoria":"4ª C de Veteranos - Grupo 2","temporada":"2026-2027","equipo":"FALCONS SABADELL A.E.","jornada":7,"fecha":"2026-11-24","hora":"20:00","pabellon":"INSTITUT JAUME ALMERA - CARRER TORRENT GALBANYA, S/N, 08339 VILASSAR DE DALT","condicion":"Visitante","local":"CTT VILASSAR L\u0027OBRERA","visitante":"FALCONS SABADELL A.E.","marcador_global":"0 - 6","arbitro":"","alineacion_falcons":[{"letra":"A","licencia":"2399","nombre":"CALBET MIGUEL, ORIOL"},{"letra":"B","licencia":"11143","nombre":"BORRELL SERRACANT, CARLES"},{"letra":"C","licencia":"10192","nombre":"SERRANO FERRON, EMMANUEL"}],"alineacion_rival":[{"letra":"Y","licencia":"16013","nombre":"VALLESPI MIRO, GUILLEM"},{"letra":"X","licencia":"19305","nombre":"PASQUIN FERRER, ROMÀN"},{"letra":"Z","licencia":"15086","nombre":"BAHUAUD, JEAN-FRANCOIS"}],"encuentros":[{"orden":1,"tipo":"Individual","jugador_falcons":"CALBET MIGUEL, ORIOL (A)","jugador_rival":"VALLESPI MIRO, GUILLEM (Y)","parciales":["11-2","11-1","11-4"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 1"},{"orden":2,"tipo":"Individual","jugador_falcons":"BORRELL SERRACANT, CARLES (B)","jugador_rival":"PASQUIN FERRER, ROMÀN (X)","parciales":["11-0","11-5","11-2"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 2"},{"orden":3,"tipo":"Individual","jugador_falcons":"SERRANO FERRON, EMMANUEL (C)","jugador_rival":"BAHUAUD, JEAN-FRANCOIS (Z)","parciales":["15-13","11-7","11-4"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 3"},{"orden":4,"tipo":"Individual","jugador_falcons":"CALBET MIGUEL, ORIOL (A)","jugador_rival":"PASQUIN FERRER, ROMÀN (X)","parciales":["11-1","11-6","11-5"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 4"},{"orden":5,"tipo":"Individual","jugador_falcons":"SERRANO FERRON, EMMANUEL (C)","jugador_rival":"VALLESPI MIRO, GUILLEM (Y)","parciales":["11-13","11-1","11-3","11-4"],"sets_falcons":3,"sets_rival":1,"marcador_acumulado":"0 - 5"},{"orden":6,"tipo":"Individual","jugador_falcons":"BORRELL SERRACANT, CARLES (B)","jugador_rival":"BAHUAUD, JEAN-FRANCOIS (Z)","parciales":["11-6","12-10","11-5"],"sets_falcons":3,"sets_rival":0,"marcador_acumulado":"0 - 6"}],"totales":{"juegos":"18 / 1","puntos":"214 / 92"}} },
    { id: 1308, jornada: 'Jornada 8', date: '2026-12-02', time: '20:00', opponent: 'CTT BAUHAUS Castelldefels', team: '4ª C de Veteranos', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: true, status: 'Finalizado', result: '6-0', acta: {"categoria": "4ª C de Veteranos - Grupo 2", "temporada": "2026-2027", "equipo": "FALCONS SABADELL A.E.", "jornada": 8, "fecha": "2026-12-02", "hora": "20:00", "pabellon": "C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL", "condicion": "Local", "local": "FALCONS SABADELL A.E.", "visitante": "CTT BAUHAUS Castelldefels", "marcador_global": "6 - 0", "arbitro": "", "alineacion_falcons": [{"letra": "A", "licencia": "4569", "nombre": "FERRER OTERO, JOSE ERNESTO"}, {"letra": "B", "licencia": "10148", "nombre": "PLAZA ZAMORA, SANTI"}, {"letra": "C", "licencia": "10192", "nombre": "SERRANO FERRON, EMMANUEL"}], "alineacion_rival": [{"letra": "Y", "licencia": "15565", "nombre": "TONCA, NICOLAE"}, {"letra": "X", "licencia": "18707", "nombre": "SOLÍS GÓMEZ, JONATAN"}, {"letra": "Z", "licencia": "12919", "nombre": "ARZUMANYAN KHOJAYAN, MANVEL"}], "encuentros": [{"orden": 1, "tipo": "Individual", "jugador_falcons": "FERRER OTERO, JOSE ERNESTO (A)", "jugador_rival": "TONCA, NICOLAE (Y)", "parciales": ["11-3", "11-9", "11-6"], "sets_falcons": 3, "sets_rival": 0, "marcador_acumulado": "1 - 0"}, {"orden": 2, "tipo": "Individual", "jugador_falcons": "PLAZA ZAMORA, SANTI (B)", "jugador_rival": "SOLÍS GÓMEZ, JONATAN (X)", "parciales": ["12-10", "11-7", "11-3"], "sets_falcons": 3, "sets_rival": 0, "marcador_acumulado": "2 - 0"}, {"orden": 3, "tipo": "Individual", "jugador_falcons": "SERRANO FERRON, EMMANUEL (C)", "jugador_rival": "ARZUMANYAN KHOJAYAN, MANVEL (Z)", "parciales": ["11-6", "11-6", "11-3"], "sets_falcons": 3, "sets_rival": 0, "marcador_acumulado": "3 - 0"}, {"orden": 4, "tipo": "Individual", "jugador_falcons": "FERRER OTERO, JOSE ERNESTO (A)", "jugador_rival": "SOLÍS GÓMEZ, JONATAN (X)", "parciales": ["11-4", "11-4", "11-3"], "sets_falcons": 3, "sets_rival": 0, "marcador_acumulado": "4 - 0"}, {"orden": 5, "tipo": "Individual", "jugador_falcons": "SERRANO FERRON, EMMANUEL (C)", "jugador_rival": "TONCA, NICOLAE (Y)", "parciales": ["11-4", "11-3", "11-2"], "sets_falcons": 3, "sets_rival": 0, "marcador_acumulado": "5 - 0"}, {"orden": 6, "tipo": "Individual", "jugador_falcons": "PLAZA ZAMORA, SANTI (B)", "jugador_rival": "ARZUMANYAN KHOJAYAN, MANVEL (Z)", "parciales": ["11-5", "11-7", "11-7"], "sets_falcons": 3, "sets_rival": 0, "marcador_acumulado": "6 - 0"}], "totales": {"juegos": "18 / 0", "puntos": "199 / 92"}} },
    { id: 1309, jornada: 'Jornada 9', date: '2026-12-15', time: '20:00', opponent: 'CTT LA BISBAL DEL PENEDÈS \'B\'', team: '4ª C de Veteranos', location: 'Visitante', venue: 'POLIESPORTIU MUNICIPAL, AVINGUDA BAIX PENEDÈS, 1, 43717 LA BISBAL DEL PENEDÈS', played: false, status: 'Pendiente por jugar', result: null },
    { id: 1310, jornada: 'Jornada 10', date: '2027-01-13', time: '20:00', opponent: 'CTT CASTELLGALÍ', team: '4ª C de Veteranos', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 1311, jornada: 'Jornada 11', date: '2027-01-19', time: '20:00', opponent: 'ATT PREMIÀ DE MAR', team: '4ª C de Veteranos', location: 'Visitante', venue: 'C/D\'ANTONI GAUDÍ, 30, 08330 PREMIA DE MAR', played: false, status: 'Pendiente por jugar', result: null },
    { id: 1312, jornada: 'Jornada 12', date: '2027-01-27', time: '20:00', opponent: 'CTT GRANOLLERS \'A\'', team: '4ª C de Veteranos', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null },
    { id: 1313, jornada: 'Jornada 13', date: '2027-02-02', time: '20:00', opponent: 'CATT SANT CELONI', team: '4ª C de Veteranos', location: 'Visitante', venue: 'AV. CATALUNYA, S/N PAVELLÓ ONZE DE SETEMBRE, 08470 SANT CELONI', played: false, status: 'Pendiente por jugar', result: null },
    { id: 1314, jornada: 'Jornada 14', date: '2027-02-17', time: '20:00', opponent: 'CTT VILASSAR L\'OBRERA', team: '4ª C de Veteranos', location: 'Local', venue: 'C\\MARIA DE BELL-LLOC Nº35. SALA TENNIS TAULA BALSAC, 08208 SABADELL', played: false, status: 'Pendiente por jugar', result: null }
];

const mockData = {
    users: JSON.parse(localStorage.getItem('mockUsers')) || defaultUsers,
    messages: JSON.parse(localStorage.getItem('mockMessages')) || defaultMessages,
    videos: [
        { id: 1, title: 'Técnica de Saque Cortado', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ', level: 1 },
        { id: 2, title: 'Táctica de Dobles', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ', level: 2 }
    ],
    news: [
        {
            id: 'vilafranca-classificatori-2026-12-06',
            date: '2026-12-06',
            title: {
                ca: 'Torneig Classificatori de Vilafranca: 3 places per a l\'Estatal i un primer reserva',
                es: 'Torneo Clasificatorio de Vilafranca: 3 plazas para el Estatal y un primer reserva',
                en: 'Vilafranca Qualifying Tournament: 3 Spots for the National Tournament and 1 First Reserve'
            },
            content: {
                ca: 'Durant el dia 5 i 6 de desembre s’ha dut a terme el torneig classificatori a Vilafranca. Un total de set palistes de falcons han participat en l’esdeveniment. Tres palistes han assolit la plaça pel torneig estatal i tenim un primer reserva.\n• Aina Casanovas segona classificada infantil femení\n• Agnès Llovet tercera classificada infantil femení\n• Zoe Hernán cinquena classificada cadet femení\n• Arnau Prieto setè classificat juvenil masculí\n• Isaac Chavarria 11è classificat adaptat peu\n• Óscar Ramírez 12è classificat infantil masculí\n• Eric Balart cau a 1/16 de final\n• Ona Trallero 4a de grup\nBon torneig pels palistes de falcons!',
                es: 'Durante los días 5 y 6 de diciembre se ha disputado el torneo clasificatorio en Vilafranca. Un total de siete palistas de Falcons han participado en el evento. Tres palistas han logrado plaza para el torneo estatal y tenemos un primer reserva.\n• Aina Casanovas segunda clasificada infantil femenino\n• Agnès Llovet tercera clasificada infantil femenino\n• Zoe Hernán quinta clasificada cadete femenino\n• Arnau Prieto séptimo clasificado juvenil masculino\n• Isaac Chavarria 11.º clasificado adaptado de pie\n• Óscar Ramírez 12.º clasificado infantil masculino\n• Eric Balart cae en 1/16 de final\n• Ona Trallero 4.ª de grupo\n¡Buen torneo para los palistas de Falcons!',
                en: 'On December 5 and 6, the qualifying tournament took place in Vilafranca. Falcons players took part in the event, with three players securing a spot for the National Tournament and one finishing as first reserve.\n• Aina Casanovas — 2nd place, U15 Girls (Infantil Femení)\n• Agnès Llovet — 3rd place, U15 Girls (Infantil Femení)\n• Zoe Hernán — 5th place, U17 Girls (Cadet Femení)\n• Arnau Prieto — 7th place, U19 Boys (Juvenil Masculí)\n• Isaac Chavarria — 11th place, Standing Para (Adaptat Peu)\n• Óscar Ramírez — 12th place, U15 Boys (Infantil Masculí)\n• Eric Balart — reached the Round of 32 (1/16 finals)\n• Ona Trallero — 4th in group stage\nGreat tournament for the Falcons players!'
            },
            image: 'images/news/vilafranca-2026-podium.jpg',
            images: [
                'images/news/vilafranca-2026-podium.jpg',
                'images/news/vilafranca-2026-equip.jpg',
                'images/news/vilafranca-2026-accio-1.jpg',
                'images/news/vilafranca-2026-accio-2.jpg',
                'images/news/vilafranca-2026-jugadors.jpg'
            ]
        }
    ],
    calendar: JSON.parse(localStorage.getItem('mockCalendar')) || defaultCalendar,
    fctt_calendar: [
        // 1. Liga Sènior RTB (Por Jornadas y Play-Offs)
        { start: '2026-09-27', end: '2026-09-27', event_name: 'Lliga Sènior RTB - Jornada 1', category: 'lliga-senior', categoryLabel: 'Lliga Sènior' },
        { start: '2026-10-04', end: '2026-10-04', event_name: 'Lliga Sènior RTB - Jornada 2', category: 'lliga-senior', categoryLabel: 'Lliga Sènior' },
        { start: '2026-10-18', end: '2026-10-18', event_name: 'Lliga Sènior RTB - Jornada 3', category: 'lliga-senior', categoryLabel: 'Lliga Sènior' },
        { start: '2026-10-25', end: '2026-10-25', event_name: 'Lliga Sènior RTB - Jornada 4', category: 'lliga-senior', categoryLabel: 'Lliga Sènior' },
        { start: '2026-11-01', end: '2026-11-01', event_name: 'Lliga Sènior RTB - Jornada 5', category: 'lliga-senior', categoryLabel: 'Lliga Sènior' },
        { start: '2026-11-08', end: '2026-11-08', event_name: 'Lliga Sènior RTB - Jornada 6', category: 'lliga-senior', categoryLabel: 'Lliga Sènior' },
        { start: '2026-11-15', end: '2026-11-15', event_name: 'Lliga Sènior RTB - Jornada 7', category: 'lliga-senior', categoryLabel: 'Lliga Sènior' },
        { start: '2026-11-22', end: '2026-11-22', event_name: 'Lliga Sènior RTB - Jornada 8', category: 'lliga-senior', categoryLabel: 'Lliga Sènior' },
        { start: '2026-11-29', end: '2026-11-29', event_name: 'Lliga Sènior RTB - Jornada 9', category: 'lliga-senior', categoryLabel: 'Lliga Sènior' },
        { start: '2026-12-13', end: '2026-12-13', event_name: 'Lliga Sènior RTB - Jornada 10', category: 'lliga-senior', categoryLabel: 'Lliga Sènior' },
        { start: '2027-01-10', end: '2027-01-10', event_name: 'Lliga Sènior RTB - Jornada 11', category: 'lliga-senior', categoryLabel: 'Lliga Sènior' },
        { start: '2027-01-17', end: '2027-01-17', event_name: 'Lliga Sènior RTB - Jornada 12', category: 'lliga-senior', categoryLabel: 'Lliga Sènior' },
        { start: '2027-01-24', end: '2027-01-24', event_name: 'Lliga Sènior RTB - Jornada 13', category: 'lliga-senior', categoryLabel: 'Lliga Sènior' },
        { start: '2027-01-31', end: '2027-01-31', event_name: 'Lliga Sènior RTB - Jornada 14', category: 'lliga-senior', categoryLabel: 'Lliga Sènior' },
        { start: '2027-02-21', end: '2027-02-21', event_name: 'Lliga Sènior RTB - Jornada 15', category: 'lliga-senior', categoryLabel: 'Lliga Sènior' },
        { start: '2027-03-07', end: '2027-03-07', event_name: 'Lliga Sènior RTB - Jornada 16', category: 'lliga-senior', categoryLabel: 'Lliga Sènior' },
        { start: '2027-03-14', end: '2027-03-14', event_name: 'Lliga Sènior RTB - Jornada 17', category: 'lliga-senior', categoryLabel: 'Lliga Sènior' },
        { start: '2027-04-04', end: '2027-04-04', event_name: 'Lliga Sènior RTB - Jornada 18', category: 'lliga-senior', categoryLabel: 'Lliga Sènior' },
        { start: '2027-04-25', end: '2027-04-25', event_name: 'Play-Offs Lliga Sènior RTB (Jornada 1)', category: 'lliga-senior', categoryLabel: 'Lliga Sènior' },
        { start: '2027-05-02', end: '2027-05-02', event_name: 'Play-Offs Lliga Sènior RTB (Jornada 2)', category: 'lliga-senior', categoryLabel: 'Lliga Sènior' },
        { start: '2027-05-09', end: '2027-05-09', event_name: 'Play-Offs Lliga Sènior RTB (Jornada 3)', category: 'lliga-senior', categoryLabel: 'Lliga Sènior' },
        { start: '2027-05-23', end: '2027-05-23', event_name: 'Play-Offs Lliga Sènior RTB (Jornada 4)', category: 'lliga-senior', categoryLabel: 'Lliga Sènior' },
        { start: '2027-05-29', end: '2027-05-30', event_name: 'Finals RTB', category: 'lliga-senior', categoryLabel: 'Lliga Sènior' },

        // 2. Liga Veterans RTB (1ª Fase, 2ª Fase y Play-Offs)
        { start: '2026-09-29', end: '2026-09-29', event_name: 'Lliga Veterans RTB - 1ª Fase - Jornada 1', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },
        { start: '2026-10-06', end: '2026-10-06', event_name: 'Lliga Veterans RTB - 1ª Fase - Jornada 2', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },
        { start: '2026-10-20', end: '2026-10-20', event_name: 'Lliga Veterans RTB - 1ª Fase - Jornada 3', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },
        { start: '2026-11-03', end: '2026-11-03', event_name: 'Lliga Veterans RTB - 1ª Fase - Jornada 4', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },
        { start: '2026-11-10', end: '2026-11-10', event_name: 'Lliga Veterans RTB - 1ª Fase - Jornada 5', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },
        { start: '2026-11-17', end: '2026-11-17', event_name: 'Lliga Veterans RTB - 1ª Fase - Jornada 6', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },
        { start: '2026-11-24', end: '2026-11-24', event_name: 'Lliga Veterans RTB - 1ª Fase - Jornada 7', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },
        { start: '2026-12-01', end: '2026-12-01', event_name: 'Lliga Veterans RTB - 1ª Fase - Jornada 8', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },
        { start: '2026-12-15', end: '2026-12-15', event_name: 'Lliga Veterans RTB - 1ª Fase - Jornada 9', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },
        { start: '2027-01-12', end: '2027-01-12', event_name: 'Lliga Veterans RTB - 1ª Fase - Jornada 10', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },
        { start: '2027-01-19', end: '2027-01-19', event_name: 'Lliga Veterans RTB - 1ª Fase - Jornada 11', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },
        { start: '2027-01-26', end: '2027-01-26', event_name: 'Lliga Veterans RTB - 1ª Fase - Jornada 12', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },
        { start: '2027-02-02', end: '2027-02-02', event_name: 'Lliga Veterans RTB - 1ª Fase - Jornada 13', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },
        { start: '2027-02-16', end: '2027-02-16', event_name: 'Lliga Veterans RTB - 1ª Fase - Jornada 14', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },
        { start: '2027-03-02', end: '2027-03-02', event_name: 'Lliga Veterans RTB - 2ª Fase - Jornada 1', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },
        { start: '2027-03-09', end: '2027-03-09', event_name: 'Lliga Veterans RTB - 2ª Fase - Jornada 2', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },
        { start: '2027-03-16', end: '2027-03-16', event_name: 'Lliga Veterans RTB - 2ª Fase - Jornada 3', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },
        { start: '2027-03-23', end: '2027-03-23', event_name: 'Lliga Veterans RTB - 2ª Fase - Jornada 4', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },
        { start: '2027-04-06', end: '2027-04-06', event_name: 'Lliga Veterans RTB - 2ª Fase - Jornada 5', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },
        { start: '2027-04-13', end: '2027-04-13', event_name: 'Lliga Veterans RTB - 2ª Fase - Jornada 6', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },
        { start: '2027-04-20', end: '2027-04-20', event_name: 'Lliga Veterans RTB - 2ª Fase - Jornada 7', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },
        { start: '2027-04-27', end: '2027-04-27', event_name: 'Lliga Veterans RTB - 2ª Fase - Jornada 8', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },
        { start: '2027-05-11', end: '2027-05-11', event_name: 'Lliga Veterans RTB - 3ª Fase (Play-Offs) - Jornada 1', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },
        { start: '2027-05-18', end: '2027-05-18', event_name: 'Lliga Veterans RTB - 3ª Fase (Play-Offs) - Jornada 2', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },
        { start: '2027-05-25', end: '2027-05-25', event_name: 'Lliga Veterans RTB - 3ª Fase (Play-Offs) - Jornada 3', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },
        { start: '2027-06-01', end: '2027-06-01', event_name: 'Lliga Veterans RTB - 3ª Fase (Play-Offs) - Jornada 4', category: 'lliga-veterans', categoryLabel: 'Lliga Veterans' },

        // 3. Circuit Open Barcelona (RTB)
        { start: '2026-10-24', end: '2026-10-24', event_name: 'Open BCN Veteranos (+50 / +65)', category: 'open-bcn', categoryLabel: 'Open BCN (RTB)' },
        { start: '2026-10-31', end: '2026-10-31', event_name: 'Open BCN Absoluto / Preferente / 1ª', category: 'open-bcn', categoryLabel: 'Open BCN (RTB)' },
        { start: '2026-11-14', end: '2026-11-14', event_name: 'Open BCN Veteranos (+40 / +60 / Vet \'B\')', category: 'open-bcn', categoryLabel: 'Open BCN (RTB)' },
        { start: '2026-11-28', end: '2026-11-28', event_name: 'Open BCN Dobles / Femenino / 2ª-3ª', category: 'open-bcn', categoryLabel: 'Open BCN (RTB)' },
        { start: '2027-01-09', end: '2027-01-09', event_name: 'Open BCN Veteranos (+50 / +65)', category: 'open-bcn', categoryLabel: 'Open BCN (RTB)' },
        { start: '2027-01-16', end: '2027-01-16', event_name: 'Open BCN Absoluto / Preferente / 1ª', category: 'open-bcn', categoryLabel: 'Open BCN (RTB)' },
        { start: '2027-01-30', end: '2027-01-30', event_name: 'Open BCN Dobles / Femenino / 2ª-3ª', category: 'open-bcn', categoryLabel: 'Open BCN (RTB)' },
        { start: '2027-03-06', end: '2027-03-06', event_name: 'Open BCN Veteranos (+40 / +60 / Vet \'B\')', category: 'open-bcn', categoryLabel: 'Open BCN (RTB)' },
        { start: '2027-04-03', end: '2027-04-03', event_name: 'Open BCN Absoluto / Preferente / 1ª', category: 'open-bcn', categoryLabel: 'Open BCN (RTB)' },
        { start: '2027-04-10', end: '2027-04-10', event_name: 'Open BCN Veteranos (+50 / +65)', category: 'open-bcn', categoryLabel: 'Open BCN (RTB)' },
        { start: '2027-04-24', end: '2027-04-24', event_name: 'Open BCN Femenino / 2ª-3ª', category: 'open-bcn', categoryLabel: 'Open BCN (RTB)' },
        { start: '2027-05-08', end: '2027-05-08', event_name: 'Open BCN Veteranos (+40 / +60 / Vet \'B\')', category: 'open-bcn', categoryLabel: 'Open BCN (RTB)' },
        { start: '2027-06-12', end: '2027-06-13', event_name: 'TOP Open Barcelona', category: 'open-bcn', categoryLabel: 'Open BCN (RTB)' },

        // 4. Circuit Promeses RTB y Copa Femenina
        { start: '2026-10-04', end: '2026-10-04', event_name: 'Promeses RTB - 1', category: 'promeses-fem', categoryLabel: 'Promeses / Copa Fem.' },
        { start: '2026-10-31', end: '2026-10-31', event_name: 'Copa Femenina - 1', category: 'promeses-fem', categoryLabel: 'Promeses / Copa Fem.' },
        { start: '2026-11-08', end: '2026-11-08', event_name: 'Promeses RTB - 2', category: 'promeses-fem', categoryLabel: 'Promeses / Copa Fem.' },
        { start: '2026-11-21', end: '2026-11-21', event_name: 'Copa Femenina - 2', category: 'promeses-fem', categoryLabel: 'Promeses / Copa Fem.' },
        { start: '2026-12-12', end: '2026-12-12', event_name: 'Promeses RTB - 3', category: 'promeses-fem', categoryLabel: 'Promeses / Copa Fem.' },
        { start: '2027-01-23', end: '2027-01-23', event_name: 'Promeses RTB - 4 y Copa Femenina - 3', category: 'promeses-fem', categoryLabel: 'Promeses / Copa Fem.' },
        { start: '2027-02-20', end: '2027-02-21', event_name: 'Promeses RTB - 5 (sábado) y Copa Femenina - 4 (domingo)', category: 'promeses-fem', categoryLabel: 'Promeses / Copa Fem.' },
        { start: '2027-03-13', end: '2027-03-14', event_name: 'Promeses RTB - 6 (sábado) y Copa Femenina - 5 (domingo)', category: 'promeses-fem', categoryLabel: 'Promeses / Copa Fem.' },
        { start: '2027-04-10', end: '2027-04-10', event_name: 'Copa Femenina - 6', category: 'promeses-fem', categoryLabel: 'Promeses / Copa Fem.' },
        { start: '2027-04-17', end: '2027-04-17', event_name: 'Campionat de Barcelona Promeses "A"', category: 'promeses-fem', categoryLabel: 'Promeses / Copa Fem.' },
        { start: '2027-05-22', end: '2027-05-22', event_name: 'Top Promeses FCTT', category: 'promeses-fem', categoryLabel: 'Promeses / Copa Fem.' },

        // 5. Campeonatos de Cataluña (FCTT) y Opens Catalanes
        { start: '2026-09-05', end: '2026-09-06', event_name: 'Open Internacional de Vic', category: 'fctt', categoryLabel: 'FCTT / Catalunya' },
        { start: '2026-09-12', end: '2026-09-13', event_name: 'Open Olot', category: 'fctt', categoryLabel: 'FCTT / Catalunya' },
        { start: '2026-09-26', end: '2026-09-27', event_name: 'Open Catalunya - 1', category: 'fctt', categoryLabel: 'FCTT / Catalunya' },
        { start: '2026-12-06', end: '2026-12-08', event_name: 'Campionat de Catalunya Absolut y Equips Mixts', category: 'fctt', categoryLabel: 'FCTT / Catalunya' },
        { start: '2026-12-19', end: '2026-12-23', event_name: 'Campionat de Catalunya de Joves', category: 'fctt', categoryLabel: 'FCTT / Catalunya' },
        { start: '2027-02-06', end: '2027-02-07', event_name: 'Campionat de Catalunya de Joves (Dobles Mixt)', category: 'fctt', categoryLabel: 'FCTT / Catalunya' },
        { start: '2027-02-13', end: '2027-02-14', event_name: 'Campionat de Catalunya de Veterans (Individual y Dobles)', category: 'fctt', categoryLabel: 'FCTT / Catalunya' },
        { start: '2027-02-27', end: '2027-02-28', event_name: 'Open Catalunya - 2', category: 'fctt', categoryLabel: 'FCTT / Catalunya' },
        { start: '2027-03-20', end: '2027-03-21', event_name: 'Campionat de Catalunya de Veterans por Equipos', category: 'fctt', categoryLabel: 'FCTT / Catalunya' },
        { start: '2027-03-22', end: '2027-03-23', event_name: 'Top Català de Joves', category: 'fctt', categoryLabel: 'FCTT / Catalunya' },
        { start: '2027-05-15', end: '2027-05-16', event_name: 'Open Catalunya - 3', category: 'fctt', categoryLabel: 'FCTT / Catalunya' },
        { start: '2027-06-05', end: '2027-06-06', event_name: 'Campionat de Catalunya Absolut - Adaptat', category: 'fctt', categoryLabel: 'FCTT / Catalunya' },

        // 6. Competiciones Estatales e Internacionales Destacadas (RFETM / WTT)
        { start: '2026-10-30', end: '2026-11-01', event_name: 'Torneig Internacional de Veterans de Salou', category: 'rfetm', categoryLabel: 'RFETM / Estatal' },
        { start: '2026-12-05', end: '2026-12-08', event_name: 'Torneo Clasificatorio Estatal', category: 'rfetm', categoryLabel: 'RFETM / Estatal' },
        { start: '2027-02-06', end: '2027-02-14', event_name: 'Torneo Estatal (todas las categorías) y Campeonato de España Absoluto / Copas SS.MM. (10-12 feb.)', category: 'rfetm', categoryLabel: 'RFETM / Estatal' },
        { start: '2027-03-12', end: '2027-03-14', event_name: 'PTT Future Platja d\'Aro', category: 'rfetm', categoryLabel: 'RFETM / Estatal' },
        { start: '2027-03-24', end: '2027-03-28', event_name: 'Top Estatal Jóvenes y Campeonato de España Escolar', category: 'rfetm', categoryLabel: 'RFETM / Estatal' },
        { start: '2027-05-19', end: '2027-05-21', event_name: 'WTT Platja d\'Aro', category: 'rfetm', categoryLabel: 'RFETM / Estatal' },
        { start: '2027-06-20', end: '2027-07-15', dateLabel: 'Junio - Julio 2027', event_name: 'Campeonatos de España (RFETM) y European Veterans Championships', category: 'rfetm', categoryLabel: 'RFETM / Estatal' }
    ],
    events: [
        { "date": "2026-12-06", "event_name": "Campionat de Catalunya Absolut y Equips Mixts" },
        { "date": "2026-12-19", "event_name": "Campionat de Catalunya de Joves" },
        { "date": "2027-02-06", "event_name": "Torneo Estatal y Campeonato de España Absoluto" },
        { "date": "2027-05-19", "event_name": "WTT Platja d'Aro" }
    ],
    rankings: {
        meta: {
            'Primera Nacional Masculina': { team_fullname: 'FALCONS SABADELL - SMATSA AGORA GRUP', category: 'Primera Nacional Masculina - Grupo 4', season: '2026-2027', lastJornada: 9, pos: 6, ej: 9, eg: 5, ep: 4, pf: 29, pc: 26, pts: 10 },
            'Tercera Nacional Masculina': { team_fullname: 'FALCONS SABADELL - SMATSA AGORA GRUP', category: 'Tercera Nacional Masculina - Grupo 1', season: '2026-2027', lastJornada: 9, pos: 2, ej: 9, eg: 8, ep: 1, pf: 40, pc: 15, pts: 16 },
            'División de Honor Femenina': { team_fullname: 'FALCONS SABADELL - SMATSA AGORA GRUP', category: 'División de Honor Femenina - Grupo 2', season: '2026-2027', lastJornada: 9, pos: 4, ej: 8, eg: 5, ep: 3, pf: 27, pc: 22, pts: 10 },
            'Primera Nacional Femenina': { team_fullname: 'FALCONS SABADELL - SMATSA AGORA GRUP', category: 'Primera Nacional Femenina - Grupo 3', season: '2026-2027', lastJornada: 2, pos: 6, ej: 7, eg: 4, ep: 3, pf: 21, pc: 23, pts: 8 },
            'Preferente': { team_fullname: 'FALCONS DE SABADELL', category: 'Preferente - Grupo 3', season: '2026-2027', lastJornada: 9, pos: 10, ej: 9, eg: 2, ep: 7, pf: 22, pc: 34, pts: 4 },
            '2ª A "A"': { team_fullname: 'FALCONS DE SABADELL', category: '2ª A "A" - Grupo 2', season: '2026-2027', lastJornada: 9, pos: 3, ej: 9, eg: 7, ep: 2, pf: 34, pc: 21, pts: 14 },
            '2ª A "B"': { team_fullname: 'FALCONS DE SABADELL', category: '2ª A "B" - Grupo 3', season: '2026-2027', lastJornada: 9, pos: 3, ej: 9, eg: 6, ep: 3, pf: 36, pc: 19, pts: 12 },
            '2ª B': { team_fullname: 'FALCONS DE SABADELL', category: '2ª B - Grupo 1', season: '2026-2027', lastJornada: 9, pos: 6, ej: 9, eg: 4, ep: 5, pf: 26, pc: 30, pts: 8 },
            '3ª A "A"': { team_fullname: 'FALCONS DE SABADELL', category: '3ª A "A" - Grupo 3', season: '2026-2027', lastJornada: 9, pos: 8, ej: 9, eg: 3, ep: 6, pf: 25, pc: 31, pts: 6 },
            '3ª A "B"': { team_fullname: 'FALCONS DE SABADELL', category: '3ª A "B" - Grupo 1', season: '2026-2027', lastJornada: 9, pos: 7, ej: 9, eg: 3, ep: 6, pf: 21, pc: 33, pts: 6 },
            'Primera Comarcal': { team_fullname: 'FALCONS DE SABADELL', category: 'Primera Comarcal - Grupo 2', season: '2026-2027', lastJornada: 9, pos: 5, ej: 8, eg: 3, ep: 5, pf: 25, pc: 24, pts: 6 },
            'Segunda Comarcal': { team_fullname: 'FALCONS DE SABADELL', category: 'Segunda Comarcal - Grupo 1', season: '2026-2027', lastJornada: 9, pos: 7, ej: 7, eg: 2, ep: 5, pf: 12, pc: 30, pts: 4 },
            '3ª B de Veteranos': { team_fullname: 'FALCONS DE SABADELL', category: '3ª B de Veteranos - Grupo 1', season: '2026-2027', lastJornada: 8, pos: 2, ej: 8, eg: 7, ep: 1, pf: 39, pc: 9, pts: 14 },
            '4ª C de Veteranos': { team_fullname: 'FALCONS DE SABADELL', category: '4ª C de Veteranos - Grupo 2', season: '2026-2027', lastJornada: 8, pos: 1, ej: 8, eg: 7, ep: 1, pf: 43, pc: 6, pts: 14 }
        }
    }
};

window.defaultUsers = defaultUsers;
window.defaultCalendar = defaultCalendar;
window.mockData = mockData;