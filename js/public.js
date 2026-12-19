// public.js - Handlers for public pages


document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // 2. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinksContainer = document.querySelector('.nav-links');

    if (hamburger && navLinksContainer) {
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            const isActive = hamburger.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
        });

        const links = navLinksContainer.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinksContainer.classList.remove('active');
            });
        });

        document.addEventListener('click', (e) => {
            if (navLinksContainer.classList.contains('active')) {
                if (!navLinksContainer.contains(e.target) && !hamburger.contains(e.target)) {
                    hamburger.classList.remove('active');
                    navLinksContainer.classList.remove('active');
                }
            }
        });
    }

    // 3. Active link highlight and Team Hash handling
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href') || '';
        const [hrefPage, hrefHash] = href.split('#');
        if (hrefHash) {
            if (hrefPage === currentPath && window.location.hash === `#${hrefHash}`) {
                link.classList.add('active');
            }
        } else if (hrefPage === currentPath) {
            link.classList.add('active');
        }
    });

    if (currentPath === 'teams.html' || currentPath.includes('teams.html')) {
        const hash = window.location.hash.replace('#', '');
        if (hash && typeof showLeagueFromSelect === 'function') {
            const selector = document.getElementById('team-select');
            if (selector && (hash === 'resumen' || document.getElementById('league-' + hash))) {
                selector.value = hash;
                showLeagueFromSelect(hash);
            }
        }
    }

    window.addEventListener('hashchange', () => {
        if (window.location.pathname.includes('teams.html')) {
            const hash = window.location.hash.replace('#', '');
            if (hash && typeof showLeagueFromSelect === 'function') {
                const selector = document.getElementById('team-select');
                if (selector && (hash === 'resumen' || document.getElementById('league-' + hash))) {
                    selector.value = hash;
                    showLeagueFromSelect(hash);
                }
            }
        }
    });

    initI18n();

    // 6. WhatsApp Floating Button
    const waBtn = document.createElement('a');
    waBtn.href = "https://wa.me/34620806458";
    waBtn.classList.add('whatsapp-float');
    waBtn.target = "_blank";
    waBtn.innerHTML = `
        <svg viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
            <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.2-8.5-44.2-27.1-16.4-14.6-27.4-32.7-30.6-38.2-3.2-5.6-.3-8.6 2.5-11.3 2.5-2.5 5.5-6.5 8.3-9.7 2.8-3.3 3.7-5.6 5.5-9.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.7 23.5 9.2 31.6 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
        </svg>
    `;
    document.body.appendChild(waBtn);

    // 7. Instagram Floating Button
    const igBtn = document.createElement('a');
    igBtn.href = "https://www.instagram.com/falconstt/?hl=es";
    igBtn.classList.add('instagram-float');
    igBtn.target = "_blank";
    igBtn.innerHTML = `
        <svg viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
            <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"/>
        </svg>
    `;
    document.body.appendChild(igBtn);
});

const translations = {
    'ca': {
        'nav_home': 'Inici',
        'nav_news': 'Notícies',
        'nav_next': 'Pròxima Jornada',
        'nav_balance': 'Balanç Jornada',
        'balance_title': 'Balanç per <span class="text-primary">Jornada</span>',
        'balance_subtitle': 'Resum global del club jornada a jornada: resultats dels 14 equips, jugadors amb ple de victòries, equips en ratxa i posicions d’ascens.',
        'nav_coaches': 'Staff Tècnic',
        'nav_activities': 'Activitats',
        'nav_teams': 'Equips',
        'nav_fctt_calendar': 'Calendari FCTT',
        'nav_championships': 'Campionats',
        'nav_camp_cat': 'Campionat de Catalunya',
        'camp_page_title': 'Campionats <span class="text-primary">Oficials</span>',
        'camp_page_subtitle': 'Seguiment oficial dels jugadors i jugadores de l’AE Falcons als campionats federats.',
        'camp_select_prompt': 'Selecciona un campionat a dalt per obrir la seva subsecció amb horaris, plantilla i partits.',
        'camp_reus_kicker': 'Falcons SBD · Tennis taula',
        'camp_reus_title': 'Tots els Falcons a Reus 2026',
        'camp_reus_desc': 'Campionat de Catalunya de Joves: partits, rivals i taules dels 13 jugadors i jugadores del club, segons els documents oficials de la Federació Catalana i els canvis comunicats pel club.',
        'camp_reus_meta_dates': '19–24 desembre 2026',
        'camp_reus_meta_venue': 'Pavelló Olímpic de Reus',
        'camp_reus_meta_updated': 'Actualitzat el 19/12/2026 · auditoria completa contra Calendaris 01 (18/12 13:15), 02 (18/12 13:10), 03 (18/12 11:12) i 04 (18/12 11:13)',
        'camp_reus_meta_live': 'Avui (matí «MATI»): directes a les taules 3, 4, 10 i 11',
        'camp_reus_status1_title': 'Canvis d’última hora (17–19/12)',
        'camp_reus_status2_title': 'Equip infantil «A» confirmat',
        'camp_reus_filter_label': 'Filtrar per jugador/a',
        'camp_reus_all_club': 'Tot el club',
        'camp_reus_count_seguros': 'partits segurs',
        'camp_reus_count_cond': 'eliminatòries possibles',
        'camp_reus_count_yt': 'a YouTube',
        'camp_reus_count_yt_poss': 'possible a YouTube',
        'camp_reus_no_play': 'No es juga',
        'camp_reus_roster_title': 'La plantilla',
        'camp_reus_roster_sub': 'Toca un nom per veure només els seus partits',
        'camp_reus_seguros_title': 'Partits segurs',
        'camp_reus_seguros_tag': 'Hora i taula publicades',
        'camp_reus_empty_seguros': 'Sense partits segurs publicats per a aquesta selecció.',
        'camp_reus_cond_title': 'Eliminatòries possibles',
        'camp_reus_cond_tag': 'Si es classifiquen',
        'camp_reus_cond_sub': 'Rondes condicionades als resultats de grups i encreuaments anteriors',
        'camp_reus_empty_cond': 'Sense eliminatòries condicionades per a aquesta selecció.',
        'camp_reus_sources_title': 'Fonts oficials (fctt.cat)',
        'camp_reus_table_word': 'Taula',
        'nav_ppxtt': 'Tornejos PPXTT',
        'nav_info': 'Informació',
        'nav_installations': 'Instal·lacions',
        'nav_login': 'Accés',
        'nav_logout': 'Tancar Sessió',
        'hero_title': '<span class="text-primary">Enforteix</span><br>La Teva Determinació',
        'hero_p': "Uneix-te a la vibrant comunitat de l'AE Falcons de Sabadell. Gaudeix d'entrenaments exclusius, les millors instal·lacions i un ambient immillorable per assolir el teu màxim nivell esportiu.",
        'hero_btn_join': 'Unir-se / Provar',
        'hero_btn_activities': 'Veure Activitats',
        'values_title': 'Els Nostres <span class="text-primary">Valors</span>',
        'val_comp_h3': 'Compromís',
        'val_comp_p': "La nostra dedicació a l'esport i al club és total. Entrenem fort per superar els nostres límits diaris i assolir els objectius proposats.",
        'val_resp_h3': 'Respecte',
        'val_resp_p': "Fomentem la companyonia i el joc net dins i fora de les pistes. Som una família unida per la passió esportiva.",
        'val_exc_h3': 'Excel·lència',
        'val_exc_p': "Busquem la màxima qualitat en els nostres mètodes de formació, amb entrenadors capacitats i una preparació molt competitiva.",
        'news_section_title': 'Últimes <span class="text-primary">Notícies</span>',
        'news_section_p': 'Informa’t de tota l’actualitat de l’AE Falcons Sabadell.',
        'read_more': 'Llegir més',
        'news_photos_word': 'fotos',
        'news_view_gallery': 'Veure galeria',
        'news_view_all': 'Veure totes les notícies →',
        'footer_rights': '© 2026 Tots els drets reservats.',
        'next_jornada_title': 'Pròxima <span class="text-primary">Jornada</span>',
        'next_jornada_p': 'Consulta els detalls del pròxim encontre de tots els nostres equips.',
        'next_match_status': 'Pròxim Partit / Estat',
        'no_scheduled': 'No hi ha partits pendents programats.',
        'local': 'Local',
        'visitante': 'Visitant',
        'pending': 'Pendent',
        'venue_header': 'Seu / Rival',
        'staff_title': 'El Nostre <span class="text-primary">Staff Tècnic</span>',
        'staff_p': 'Coneix els professionals que guien, entrenen i preparem els nostres jugadors cada dia per assolir l’excel·lència.',
        'role_director': 'Director Tècnic',
        'role_head': 'Entrenador Principal',
        'role_coach_player': 'Entrenador i Jugador',
        'role_sparring': 'Cantera / Sparring',
        'desc_carlos': 'Jugador de Primera divisió nacional masculina i director tècnic del club.',
        'desc_rafael': 'Experiència internacional i nombroses medalles en Campionats d’Espanya.',
        'role_sparring_only': 'Sparring',
        'desc_nuria': 'Experiència en lligues nacionals i medalles en Campionats de Catalunya.',
        'desc_josep': 'Jugador format a la cantera que actua com a sparring per a la millora de l’equip.',
        'desc_marti': 'Jugador de la cantera i sparring habitual en la preparació de competicions.',
        'activities_title': 'Pràctiques i <span class="text-primary">Activitats</span>',
        'activities_p': 'Oferim programes adaptats a tots els nivells, des de qui tot just descobreix l’esport fins a competidors d’alt rendiment.',
        'act_init_h3': 'Iniciació',
        'act_init_p': 'Dissenyat per aprendre els fonaments tècnics essencials, la coordinació i les regles del joc en un ambient divertit i segur.',
        'act_tec_h3': 'Tecnificació',
        'act_tec_p': 'Perfeccionament tècnic i tàctic d’alta intensitat per a jugadors de competició.',
        'act_adult_h3': 'Grup Adults',
        'act_adult_p': 'Entrenament adaptat per a jugadors adults. Perfecte per mantenir-se en forma i gaudir de l’esport després de la jornada laboral.',
        'act_free_h3': 'Ús Lliure de Sala',
        'act_free_p': 'Gaudeix de les nostres instal·lacions lliurement per practicar saques, jugar partits amistosos amb companys o simplement divertir-te.',
        'level_init': 'Nivell Iniciació',
        'level_med': 'Nivell Mitjà / Alt',
        'level_ages': 'Totes les edats',
        'level_all': 'Tots els Nivells',
        'schedule': 'Horaris',
        'mon_thu': 'Dilluns a Dijous',
        'mon_tue_thu': 'Dilluns, Dimarts i Dijous',
        'friday': 'Divendres',
        'info_title': 'Informació i <span class="text-primary">Quotes</span>',
        'section_info_title': 'Informació i <span class="text-primary">Quotes</span>',
        'section_info_p': 'Detalls sobre el club, quotes d’entrenament i contacte.',
        'rates_title': "Opcions d'Entrenament – <span class='text-primary'>Quotes</span>",
        'rates_p': 'Aquestes són les quotes per a la temporada 2025-2026.',
        'col_quota': 'Tipus Quota',
        'col_annual': 'Anualitat',
        'col_payment': 'Fraccionament Pagament',
        'col_monthly': 'Quota Mensual',
        'col_obs': 'Observacions',
        'type_federat': 'Federat',
        'type_federat_fem': 'Federat Fem',
        'type_extern': 'Extern',
        'type_escola': 'Escola TT',
        'type_escola_fem': 'Escola TT Fem',
        'obs_federat': '1/2/3/4 dies setmana amb entrenador jugadors federats',
        'obs_extern': "Jugadors d'altres clubs que venen a entrenar",
        'obs_escola': '1/2/3/4 dies a la setmana amb entrenador sense federar',
        'discounts_title': 'Descomptes Familiars',
        'disc_10_cond': 'Mínim tres membres familiars "directes"',
        'disc_10_desc': 'Apliquem un 10% a totes les quotes de la família',
        'disc_15_cond': 'Mínim quatre membres familiars "directes"',
        'disc_15_desc': 'Apliquem un 15% a totes les quotes de la família',
        'payment_methods_title': 'Mètodes de Pagament',
        'pay_method_card': 'Targeta (al club)',
        'pay_method_transfer': 'Transferència Bancària',
        'pay_method_cash': 'Efectiu (al club)',
        'contact_title': 'Contacte',
        'address_label': 'Adreça',
        'email_label': 'Correu Electrònic',
        'phone_label': 'Telèfon',
        'form_send': 'Enviar Sol·licitud',
        'form_name': 'Nom i Cognoms',
        'form_age': 'Edat',
        'form_email': 'Correu Electrònic',
        'form_phone': 'Telèfon de Contacte',
        'trial_title': 'Sol·licitar Prova Gratuïta',
        'trial_p': 'Vine a provar un entrenament sense compromís i descobreix l’ambient del nostre club.',
        'trial_alert': '¡Sol·licitud enviada correctament!',
        'section_teams_title': 'Els Nostres <span class="text-primary">Equips</span> i Classificacions',
        'section_teams_p': 'Segueix el rendiment de tots els nostres equips en les seves respectives categories.',
        'pos_header': 'Pos',
        'team_header': 'Equip',
        'ej_header': 'EJ',
        'eg_header': 'EG',
        'ep_header': 'EP',
        'pf_header': 'PF',
        'pc_header': 'PC',
        'pts_header': 'Pts',
        'official_source': '📄 Veure Font Oficial',
        'results_calendar': 'Calendari i Resultats',
        'inst_title': 'Les nostres <span class="text-primary">Instal·lacions</span>',
        'inst_p': 'Vine a gaudir de la nostra sala d’entrenament totalment equipada.',
        'inst_address': 'Adreça',
        'inst_features': 'Equipament i serveis',
        'inst_f1': 'Sala amb 12 taules professionals',
        'inst_f1_masia': 'Sala amb 2 taules professionals',
        'inst_f2': 'Terra de cautxú esportiu antilliscant',
        'inst_f3': 'Vestidors i zona de descans',
        'inst_f4': 'Sistema d’il·luminació LED d’alta resolució',
        'ppxtt_title': 'Tornejos <span class="text-primary">PPXTT</span> i Opens',
        'ppxtt_p': 'Participa en els tornejos populars i opens organitzats per l’AE Falcons Sabadell.',
        'next_tournaments': 'Pròxims <span class="text-primary">Tornejos PPXTT</span>',
        'april': 'd’Abril',
        'ppxtt_desc_1': 'Competició popular oberta a tots els nivells.',
        'ppxtt_desc_2': 'Jornada festiva de tennis de mesa popular.',
        'ppxtt_desc_3': 'Competició puntuable per al rànquing PPXTT.',
        'all_categories': 'Totes les categories',
        'limit': 'Límit',
        'places': 'places',
        'want_join': 'Vols participar?',
        'join_desc': 'Les inscripcions es realitzen directament a la nostra sala o contactant amb el club.',
        'ppxtt_official_link': 'Inscripcions i Resultats (Web Oficial)',
        'role_board': 'Junta Directiva',
        'role_coach': 'Entrenador',
        'role_player': 'Jugador',
        'win_pct': '% Victòries',
        'victories_label': 'Victòries',
        'squad_title': 'Plantilla de l’Equip',
        'played_short': 'PJ',
        'won_short': 'PG',
        'view_general': 'Vista General',
        'manage_users': 'Gestionar Usuaris',
        'attendance_nav': 'Assistència',
        'nav_trials_dash': 'Proves Gratuïtes',
        'global_chat': 'Xat Global',
        'nav_teams_dash': 'Equips',
        'nav_players_dash': 'Jugadors',
        'nav_callups_dash': 'Convocatòries',
        'nav_profile': 'Perfil',
        'nav_u21_comps': 'Competicions U21',
        'nav_calendar': 'Calendari',
        'nav_my_callup': 'La meva Convocatòria',
        'nav_availability': 'Disponibilitat',
        'board_panel': 'Panell de Junta Directiva',
        'users_registered': 'Usuaris Registrats',
        'chat_messages': 'Missatges de Xat',
        'manage_users_title': 'Gestió d\'Usuaris',
        'system_users': 'Usuaris del Sistema',
        'new_user': 'Nou Usuari',
        'name_header': 'Nom',
        'user_header': 'Usuari',
        'role_header': 'Rol',
        'actions_header': 'Accions',
        'delete_btn': 'Eliminar',
        'manage_teams_title': 'Gestió d\'Equips',
        'next_match_dash': 'Pròxim Partit',
        'away_loc': 'Fora',
        'home_loc': 'Casa',
        'no_players': 'No hi ha jugadors assignats.',
        'more_info': 'Més informació',
        'db_players': 'Base de Dades de Jugadors',
        'gender_header': 'Gènere',
        'age_header': 'Edat',
        'category_header': 'Categoria',
        'team_header_dash': 'Equip Principal',
        'licenses_header': 'Llicències',
        'edit_btn': 'Editar',
        'mark_attendance': 'Marcar Assistència',
        'save_attendance_btn': 'Guardar Assistència',
        'save_draft_btn': 'Guardar Esborrany',
        'attendance_finalized': 'Finalitzat',
        'attendance_list_view': 'Llista de Sessions',
        'attendance_monthly_view': 'Resum Mensual',
        'attendance_closed_msg': 'Aquesta sessió ja està tancada.',
        'editable_until': 'Editable fins a les',
        'confirm_delete_attendance': 'Segur que vols eliminar aquesta sessió d\'assistència?',
        'saturation_label': 'Saturació de Sala',
        'attendance_max_info': 'Capacitat màxima recomanada: 20 jugadors.',
        'avail_view_title': 'Convocatòries i Disponibilitat',
        'selection_status': 'Estat de Selecció',
        'avail_info_p': 'Gestiona la disponibilitat dels jugadors per a les pròximes jornades.',
        'save_callup_btn': 'Guardar Convocatòria',
        'selected': 'Seleccionat',
        'avail_available': 'Disponible',
        'avail_not_avail': 'No Disponible',
        'avail_pending': 'Pendent',
        'profile_title': 'El Meu Perfil',
        'gender_label': 'Gènere',
        'not_specified': 'No especificat',
        'lic_esp': 'Llicència Espanya',
        'lic_cat': 'Llicència Catalana',
        'next_jornadas': 'Pròximes Jornades',
        'calendar_p': 'Calendari d\'encontres per a la temporada actual.',
        'jornada_header': 'Jornada',
        'date_label': 'Data',
        'rival_venue': 'Rival / Seu',
        'location_header': 'Ubicació',
        'no_jornadas': 'No hi ha jornades programades.',
        'no_team': 'Sense Equip',
        'you_are_called': '¡Estàs convocat!',
        'you_are_not_called': 'No estàs convocat',
        'no_callup_yet': 'La convocatòria encara no ha estat publicada.',
        'confirm_avail_title': 'Confirmar Disponibilitat',
        'no_pending_jornadas': 'No hi ha jornades pendents per confirmar.',
        'your_avail': 'La teva Disponibilitat',
        'avail_coach_p': 'Indica al teu entrenador si podràs assistir als pròxims partits.',
        'confirm_my_avail_btn': 'Confirmar la meva Assistència',
        'yes_btn': 'SÍ',
        'no_btn': 'NO',
        'trials_view_title': 'Solicituds de Prova',
        'contacted': 'Contactat',
        'no_trials': 'No hi ha sol·licituds de prova.',
        'trial_form_delivered': 'Full lliurat',
        'trial_form_filled': 'Inscripció feta',
        'mark_contacted': 'Marcar com contactat',
        'trials_info_box': 'Gestió d\'Inscripcions',
        'total': 'Total',
        'contact_header': 'Contacte',
        'status_header': 'Estat',
        'trial_contacted': 'Contactat',
        'trial_first_day': '1r Dia',
        'trial_second_day': '2n Dia',
        'trial_form_collected': 'Recollit Full',
        'trial_form_returned': 'Retornat Full',
        'manage_news_title': 'Gestió de Notícies',
        'new_article': 'Nova Notícia',
        'news_date': 'Data de Publicació',
        'news_title_es': 'Títol (ES)',
        'news_title_ca': 'Títol (CA)',
        'news_title_en': 'Títol (EN)',
        'news_content_es': 'Contingut (ES)',
        'news_content_ca': 'Contingut (CA)',
        'news_content_en': 'Contingut (EN)',
        'news_image_url': 'URL de la Imatge',
        'save_news': 'Guardar Notícia',
        'edit_news': 'Editar Notícia',
        'pass_error_match': 'Les contrasenyes no coincideixen.',
        'add_player_title': 'Afegir Nou Jugador',
        'full_name_ph': 'Nom i Cognoms',
        'phone_ph': 'Telèfon',
        'user_ph': 'Nom d\'Usuari',
        'email_ph': 'Correu Electrònic',
        'pass_ph': 'Contrasenya',
        'pass_ph_verify': 'Verificar Contrasenya',
        'birth_label': 'Data de Naixement',
        'select_ph': 'Seleccionar...',
        'team_female_senior': 'Equip Femení (si escau)',
        'team_veteran': 'Equip Veterans (si escau)',
        'wood_ph': 'Fusta',
        'rubber_f': 'Goma Dreta',
        'rubber_b': 'Goma Revés',
        'cancel_btn': 'Cancel·lar',
        'create_btn': 'Crear Usuari',
        'edit_form_title': 'Editar Fitxa del Jugador',
        'save_btn': 'Guardar Canvis',
        'convocation': 'Convocatòria',
        'back_to_comps': 'Tornar a Competicions',
        'comp_promesas': 'Circuit Promeses',
        'comp_cat': 'Campionat de Catalunya',
        'comp_open': 'Open Catalunya',
        'comp_esp': 'Campionat d\'Espanya',
        'comp_details_btn': 'Veure Detalls',
        'no_comps_assigned': 'No se t\'ha assignat cap competició extra.',
        'comp_promesas_desc': 'Circuit de competició per a joves jugadors de toda Catalunya.',
        'comp_esp_desc': 'La competició més important a nivell nacional.',
        'comp_esp_dates': 'Juny 2026',
        'comp_esp_location': 'Sede TBD',
        'comp_esp_cats': 'Totes les categories edat',
        'cat_benj': 'Benjamí',
        'cat_ben1': 'BEN1',
        'cat_ben2': 'BEN2',
        'cat_alev': 'Aleví',
        'cat_ale1': 'ALE1',
        'cat_ale2': 'ALE2',
        'cat_inf': 'Infantil',
        'cat_inf1': 'INF1',
        'cat_inf2': 'INF2',
        'cat_cad': 'Cadet',
        'cat_cad1': 'CAD1',
        'cat_cad2': 'CAD2',
        'cat_juv': 'Juvenil',
        'cat_juv1': 'JUV1',
        'cat_juv2': 'JUV2',
        'cat_sub21': 'Sub-21',
        'cat_s21_1': 'S21-1',
        'cat_s21_2': 'S21-2',
        'cat_s21_3': 'S21-3',
        'cat_senior': 'Senior',
        'cat_vet40': 'Veterà +40',
        'cat_vet50': 'Veterà +50',
        'cat_vet60': 'Veterà +60',
        'cat_vet70': 'Veterà +70',
        'boy': 'Noi',
        'girl': 'Noia',
        'cat_boy': 'Noi',
        'cat_girl': 'Noia',
        'cat_boys': 'Nois',
        'cat_girls': 'Noies',
        'Primera Nacional Masculina': 'Primera Nacional Masculina',
        'Tercera Nacional Masculina': 'Tercera Nacional Masculina',
        'División de Honor Femenina': 'Divisió d\'Honor Femenina',
        'Primera Nacional Femenina': 'Primera Nacional Femenina',
        'Preferente': 'Preferent',
        '2ª A "A"': '2a A "A"',
        '2ª A "B"': '2a A "B"',
        '2ª B': '2a B',
        '3ª A "A"': '3a A "A"',
        '3ª A "B"': '3a A "B"',
        'Primera Comarcal': 'Primera Comarcal',
        'Segunda Comarcal': 'Segona Comarcal',
        '3ª B de Veteranos': '3a B de Veterans',
        '4ª C de Veteranos': '4a C de Veterans',
        'Sin Equipo': 'Sense Equip',
        'Escuela': 'Escola',
        'global_chat_title': 'Comunitat AE Falcons',
        'from_msg': 'De',
        'send_notice': 'Enviar Avís o Missatge',
        'type_msg': 'Escriu el teu missatge aquí...',
        'post_btn': 'Publicar Missatge',
        'next_match_dash': 'PROPERA JORNADA',
        'home_loc': 'Local',
        'away_loc': 'Fora',
        'read_only_chat': 'Pots llegir els avisos dels entrenadors i la junta.',
        'msg_history': 'Historial de Missatges',
        'no_msgs': 'No hi ha missatges al xat.',
        'shift_header': 'Torn',
        'attendees_header': 'Assistents',
        'saturation_header': 'Saturació (màx 20)',
        'players_header': 'Jugadors',
        'no_attendance_records': 'No hi ha registres d\'assistència',
        'attendance_day_warning': 'Solament es permet assistència de Dilluns a Dijous.',
        'attendance_day_warning_alert': 'Solament es permet registrar assistència de Dilluns a Dijous.',
        'msg_posted_alert': 'Missatge publicat.',
        'user_deleted_alert': 'Usuari eliminat.',
        'user_created_alert': 'Usuari creat.',
        'firebase_error': 'Error de Firebase',
        'avail_confirmed_alert': 'Disponibilitat confirmada per a les pròximes jornades.',
        'profile_updated_alert': 'Fitxa actualitzada.',
        'confirm_delete_trial': 'Vols eliminar aquesta sol·licitud?',
        'news_saved_alert': 'Notícia guardada amb èxit',
        'loading_data': 'Carregant dades globals...',
        'none': 'Cap',
        'conv_regular': 'Titular',
        'conv_reserve': 'Reserva',
        'callup_success': 'Convocatòria guardada amb èxit.',
        'nav_callups_summary': 'Resum Convocatòries',
        'callups_summary_title': 'Resum Global de Convocatòries',
        'export_callups': 'Exportar Convocatòries PDF',
        'nav_stats': 'Estadístiques',
        'team_results_title': 'Classificacions i Resultats',
        'search_placeholder': 'Cercar jugador...',
        'cat_national': 'EQUIPS NACIONALS',
        'cat_provincial': 'CATEGORIES PROVINCIALS',
        'cat_veterans': 'EQUIPS DE VETERANS',
        'btn_standings': 'CLASSIFICACIONS',
        'footer_slogan': 'Formant campions des de la base fins a l’elit.',
        'no_news_available': 'No hi ha notícies disponibles.',
        'select_team_label': 'Selecciona un Equip / Categoria',
        'optgroup_nat_m': 'EQUIPS NACIONALS · MASCULINS',
        'optgroup_nat_f': 'EQUIPS NACIONALS · FEMENINS',
        'optgroup_prov': 'CATEGORIES PROVINCIALS',
        'optgroup_vet': 'EQUIPS DE VETERANS',
        'group_word': 'Grup',
        'matches_word': 'Partits',
        'jornada_word': 'Jornada',
        'status_finished': 'Finalitzat',
        'status_pending': 'Pendent de jugar',
        'status_rest': 'Descansa',
        'rest_round_msg': 'Jornada de descans',
        'to_confirm': 'Per confirmar',
        'btn_view_acta': '📋 Veure Acta Oficial',
        'subtab_overview': '📊 Classificació i Jornades',
        'subtab_stats': '🏓 Estadístiques de Jugadors',
        'no_recent_data': 'Sense dades recents',
        'acta_modal_default_title': 'Acta Oficial del Partit',
        'acta_title_prefix': 'Acta Oficial — Jornada',
        'acta_season': 'Temporada',
        'acta_referee': 'Àrbitre',
        'acta_lineup_falcons': 'Alineació Falcons',
        'acta_lineup_rival': 'Alineació Rival',
        'acta_col_type': 'Tipus',
        'acta_col_falcons_player': 'Jugador Falcons',
        'acta_col_sets_detail': 'Parcials',
        'acta_col_sets': 'Sets',
        'acta_col_rival_player': 'Jugador Rival',
        'acta_col_global': 'Global',
        'acta_type_single': 'Individual',
        'acta_type_doubles': 'Dobles',
        'acta_total_games': 'Jocs totals',
        'acta_total_points': 'Punts totals',
        'acta_close': 'Tancar',
        'stats_heading': 'Estadístiques de Jugadors',
        'stats_auto_note_1': 'Calculat automàticament des de',
        'stats_auto_note_2': 'actes oficials · Prem un jugador per veure el seu historial',
        'stats_col_player': 'Jugador',
        'stats_col_pj': 'PJ',
        'stats_col_pg': 'PG',
        'stats_col_pp': 'PP',
        'stats_col_pct': '% Victòries',
        'stats_col_games': 'Jocs (Sets)',
        'stats_col_points': 'Punts',
        'stats_col_detail': 'Detall',
        'stats_btn_history': 'Veure historial',
        'stats_card_subtitle': 'Fitxa Individual · Estadístiques Oficials',
        'stats_card_singles': 'Partits Individuals',
        'stats_card_games': 'Jocs (Sets) Disputats',
        'stats_card_points': 'Punts Disputats',
        'stats_played': 'Jugats',
        'stats_won': 'Guanyats',
        'stats_lost': 'Perduts',
        'stats_diff': 'Diferència',
        'stats_for': 'A favor',
        'stats_against': 'En contra',
        'stats_history_heading': 'Historial de Partits Individuals',
        'stats_hist_round_date': 'Jornada / Data',
        'stats_hist_rival_club': 'Club Rival',
        'stats_hist_sets': 'Sets',
        'balance_select_round': 'Seleccionar Jornada',
        'balance_weekend_label': 'Cap de setmana:',
        'balance_includes_vet': '(inclou Veterans de la setmana)',
        'balance_season_label': 'Temporada 2026-2027',
        'balance_kicker_summary': 'Marcador Global del Club · Setmana de Referència',
        'balance_summary_heading': 'Resum de la Jornada',
        'balance_eff_suffix': '% Efectivitat',
        'balance_kpi_played': 'Partits Jugats',
        'balance_kpi_wins': 'Victòries',
        'balance_kpi_losses': 'Derrotes',
        'balance_kpi_draws': 'Empats',
        'balance_kpi_eff': 'Efectivitat Global',
        'balance_no_conc': 'Sense concentració aquest cap de setmana',
        'balance_no_conc_pill': 'Sense concentració',
        'balance_no_vet': 'Sense partit de Veterans aquesta setmana',
        'balance_no_match': 'Sense partit a la Jornada',
        'balance_rest_pill': 'Descansa',
        'balance_pending_pill': 'Pendent',
        'balance_acta_short': 'Acta',
        'balance_conc_tag': 'Concentració',
        'balance_vet_tag': 'Vet',
        'balance_rival_tbd': 'Rival per confirmar',
        'balance_kicker_pleno': 'Rendiment Individual · Actes Oficials',
        'balance_pleno_heading': 'Jugadors Destacats · Ple de 2 Punts',
        'balance_player_sing': 'jugador',
        'balance_player_plur': 'jugadors',
        'balance_pleno_badge': 'Ple',
        'balance_pts_short': 'pts',
        'balance_sets_label': 'Sets:',
        'balance_and_word': 'i',
        'balance_pleno_empty': 'Cap jugador va registrar 2 o més victòries individuals a les actes disponibles de la Jornada',
        'balance_kicker_streaks': 'Dinàmica Positiva',
        'balance_streaks_heading': 'Equips en Ratxa',
        'balance_streak_prefix': '🔥 Ratxa de',
        'balance_streak_suffix': 'victòries seguides',
        'balance_last_match': 'Últim:',
        'balance_streaks_empty': 'No hi ha equips amb 2 o més victòries consecutives fins a la Jornada',
        'balance_kicker_promo': 'Classificació Actual · Top 3',
        'balance_promo_heading': 'Posició d’Ascens / Play-Off',
        'balance_promo_leader': '🏆 Líder · Ascens',
        'balance_promo_up': '⬆️ Posició d’Ascens',
        'balance_promo_playoff': '🎯 Zona Play-Off',
        'balance_view_table': 'Veure taula →',
        'balance_promo_empty': 'Actualment no hi ha equips classificats als 3 primers llocs.',
        'balance_no_rounds': 'No hi ha jornades disponibles per mostrar.',
        'balance_form_w': 'V',
        'balance_form_l': 'D',
        'balance_form_d': 'E',
        'balance_title_win': 'Victòria',
        'balance_title_loss': 'Derrota',
        'balance_title_draw': 'Empat',
        'balance_until_j': 'Fins a J',
        'level_prices': 'Temporada 2025/26',
        'prices_title': 'Opcions d\'Entrenament • <span class="text-primary">Quotes</span>',
        'prices_enroll': '<strong style="color:#ccc;">Matrícula:</strong> 35 € en efectiu / VISA (nous jugadors Federats o Escola TT)',
        'prices_member': '<strong style="color:#ccc;">Soci:</strong> Preus en funció del grup (nen / jove / adult / jubilat / adaptat)',
        'disc_25_cond': 'Mínim cinc membres familiars "directes"',
        'disc_25_desc': 'Apliquem un 25% a totes les quotes de la família',
        'pay_fed': '185 € Set / 185 € Gen / 142 € Abr',
        'pay_fed_fem': '185 € Set / 175 € Gen / 84 € Abr',
        'pay_ext': '90 € Octubre / 86 € Gener',
        'pay_esc': '185 € Oct / 185 € Gen / 108 € Abr',
        'pay_esc_fem': '185 € Oct / 150 € Gen / 74 € Abr',
        'monthly_fed': '46,54 € al mes x 11 mesos',
        'monthly_fed_fem': '40,36 € al mes x 11 mesos',
        'monthly_ext': '16 € al mes x 11 mesos',
        'monthly_esc': '43,45 € al mes x 11 mesos',
        'monthly_esc_fem': '37,18 € al mes x 11 mesos',
        'ph_name': 'El teu nom complet',
        'ph_age': 'La teva edat',
        'ph_email': 'el-teu@email.com',
        'ph_phone': 'El teu telèfon',
        'view_google_maps': 'Veure a Google Maps',
        'calendar_page_title': 'Calendari FCTT - AE Falcons',
        'calendar_header_p': 'Calendari oficial de competicions i lligues per jornades — Temporada 2026/2027 (FCTT · RTB · RFETM).',
        'calendar_box_info': 'Temporada 2026/2027 — Competicions oficials FCTT, RTB Barcelona i RFETM / WTT.',
        'calendar_official_link': 'Veure Font Oficial FCTT ↗',
        'cal_filter_all': 'Tots',
        'cal_filter_senior': 'Lliga Sènior',
        'cal_filter_vet': 'Lliga Veterans',
        'cal_filter_open': 'Open BCN (RTB)',
        'cal_filter_promeses': 'Promeses / Copa Fem.',
        'cal_filter_fctt': 'FCTT / Catalunya',
        'cal_filter_rfetm': 'RFETM / Estatal',
        'cal_show_past': 'Mostrar dates passades',
        'cal_col_scope': 'Àmbit / Categoria',
        'event_label': 'Competició / Esdeveniment',
        'cal_empty': 'No hi ha esdeveniments programats per a aquest filtre.',
        'cal_past_tag': 'Finalitzat',
        'ppxtt_desc_solidari': 'Edició solidària puntuable per al rànquing PPXTT.',
        'ppxtt_morning': 'Matí',
        'ppxtt_table_title': 'Calendari <span class="text-primary">Temporada 2026-2027</span>',
        'ppxtt_col_edition': 'Edició',
        'ppxtt_col_date': 'Data',
        'ppxtt_col_schedule': 'Horari',
        'ppxtt_col_venue': 'Seu',
        'ppxtt_col_places': 'Places',
        'ppxtt_no_upcoming': 'No hi ha tornejos pròxims programats.',
        'ppxtt_solidari_tag': 'Solidari',
        'btn_standings_summary': 'Resum de Classificacions',
        'btn_team_detail': 'Detall per Equip',
        'summary_select_option': '📊 Resum de Classificacions (14 Equips)',
        'summary_kicker': 'Vista Comparativa Global · Temporada 2026-2027',
        'summary_title': 'Resum de <span class="text-primary">Classificacions</span>',
        'summary_subtitle': 'Posició actual dels 14 equips de l’AE Falcons Sabadell, balanç de victòries i ratxa dels últims 5 partits.',
        'summary_kpi_teams': 'Equips',
        'summary_kpi_top': 'Líder / Ascens (Top 2)',
        'summary_kpi_balance': 'Balanç Global',
        'summary_kpi_winpct': 'Efectivitat del Club',
        'summary_col_team': 'Equip / Categoria',
        'summary_col_pos': 'Posició',
        'summary_col_pj': 'PJ',
        'summary_col_w': 'G',
        'summary_col_d': 'E',
        'summary_col_l': 'P',
        'summary_col_pts': 'Pts',
        'summary_col_last5': 'Últims 5',
        'summary_col_action': 'Detall',
        'summary_view_team': 'Veure equip',
        'summary_zone_leader': '🏆 Líder · Ascens',
        'summary_zone_promo': '⬆️ Ascens / Play-Off',
        'summary_zone_relegation': '⬇️ Zona descens',
        'summary_form_w': 'G',
        'summary_form_l': 'P',
        'summary_form_d': 'E',
        'summary_form_dir': 'Més antic → Últim',
        'summary_no_matches': 'Sense partits disputats',
        'summary_teams_count': 'equips',
        'summary_j_prefix': 'J'
    },
    'es': {
        'nav_home': 'Inicio',
        'nav_news': 'Noticias',
        'nav_next': 'Próxima Jornada',
        'nav_balance': 'Balance Jornada',
        'balance_title': 'Balance por <span class="text-primary">Jornada</span>',
        'balance_subtitle': 'Resumen global del club jornada a jornada: resultados de los 14 equipos, jugadores con pleno de victorias, equipos en racha y posiciones de ascenso.',
        'nav_coaches': 'Staff Técnico',
        'nav_activities': 'Actividades',
        'nav_teams': 'Equipos',
        'nav_fctt_calendar': 'Calendario FCTT',
        'nav_championships': 'Campeonatos',
        'nav_camp_cat': 'Campeonato de Cataluña',
        'camp_page_title': 'Campeonatos <span class="text-primary">Oficiales</span>',
        'camp_page_subtitle': 'Seguimiento oficial de los jugadores y jugadoras del AE Falcons en los campeonatos federados.',
        'camp_select_prompt': 'Selecciona un campeonato arriba para abrir su subsección con horarios, plantilla y partidos.',
        'camp_reus_kicker': 'Falcons SBD · Tennis taula',
        'camp_reus_title': 'Todos los Falcons en Reus 2026',
        'camp_reus_desc': 'Campionat de Catalunya de Joves: partidos, rivales y mesas de los 13 jugadores y jugadoras del club, según los documentos oficiales de la Federació Catalana y los cambios comunicados por el club.',
        'camp_reus_meta_dates': '19–24 diciembre 2026',
        'camp_reus_meta_venue': 'Pavelló Olímpic de Reus',
        'camp_reus_meta_updated': 'Actualizado el 19/12/2026 · auditoría completa contra Calendaris 01 (18/12 13:15), 02 (18/12 13:10), 03 (18/12 11:12) y 04 (18/12 11:13)',
        'camp_reus_meta_live': 'Hoy (mañana «MATI»): directos en mesas 3, 4, 10 y 11',
        'camp_reus_status1_title': 'Cambios de última hora (17–19/12)',
        'camp_reus_status2_title': 'Equipo infantil «A» confirmado',
        'camp_reus_filter_label': 'Filtrar por jugador/a',
        'camp_reus_all_club': 'Todo el club',
        'camp_reus_count_seguros': 'partidos seguros',
        'camp_reus_count_cond': 'eliminatorias posibles',
        'camp_reus_count_yt': 'en YouTube',
        'camp_reus_count_yt_poss': 'posible en YouTube',
        'camp_reus_no_play': 'No se juega',
        'camp_reus_roster_title': 'La plantilla',
        'camp_reus_roster_sub': 'Toca un nombre para ver solo sus partidos',
        'camp_reus_seguros_title': 'Partidos seguros',
        'camp_reus_seguros_tag': 'Hora y mesa publicadas',
        'camp_reus_empty_seguros': 'Sin partidos seguros publicados para esta selección.',
        'camp_reus_cond_title': 'Eliminatorias posibles',
        'camp_reus_cond_tag': 'Si se clasifican',
        'camp_reus_cond_sub': 'Rondas condicionadas a los resultados de grupos y cruces anteriores',
        'camp_reus_empty_cond': 'Sin eliminatorias condicionadas para esta selección.',
        'camp_reus_sources_title': 'Fuentes oficiales (fctt.cat)',
        'camp_reus_table_word': 'Mesa',
        'nav_ppxtt': 'PPXTT',
        'nav_info': 'Información',
        'nav_installations': 'Instalaciones',
        'nav_login': 'Login',
        'nav_logout': 'Cerrar Sesión',
        'hero_title': '<span class="text-primary">Fortalece</span><br>Tu Determinación',
        'hero_p': 'Únete a la vibrante comunidad del AE Falcons de Sabadell. Disfruta de entrenamientos exclusivos, las mejores instalaciones y un ambiente inmejorable para alcanzar tu máximo nivel deportivo.',
        'hero_btn_join': 'Unirse / Probar',
        'hero_btn_activities': 'Ver Actividades',
        'values_title': 'Nuestros <span class="text-primary">Valores</span>',
        'val_comp_h3': 'Compromiso',
        'val_comp_p': 'Nuestra dedicación al deporte y al club es total. Entrenamos duro para superar nuestros límites diarios y alcanzar los objetivos propuestos.',
        'val_resp_h3': 'Respeto',
        'val_resp_p': 'Fomentamos el compañerismo y el juego limpio dentro y fuera de las pistas. Somos una familia unida por la pasión deportiva.',
        'val_exc_h3': 'Excelencia',
        'val_exc_p': 'Buscamos la máxima calidad en nuestros métodos de formación, con entrenadores capacitados y una preparación muy competitiva.',
        'news_section_title': 'Últimas <span class="text-primary">Noticias</span>',
        'news_section_p': 'Infórmate de toda la actualidad del AE Falcons Sabadell.',
        'read_more': 'Leer más',
        'news_photos_word': 'fotos',
        'news_view_gallery': 'Ver galería',
        'news_view_all': 'Ver todas las noticias →',
        'footer_rights': '© 2026 Todos los derechos reservados.',
        'next_jornada_title': 'Próxima <span class="text-primary">Jornada</span>',
        'next_jornada_p': 'Consulta los detalles del próximo encuentro de todos nuestros equipos.',
        'next_match_status': 'Próximo Partido / Estado',
        'no_scheduled': 'No hay partidos pendientes programados.',
        'local': 'Local',
        'visitante': 'Visitante',
        'pending': 'Pendiente',
        'venue_header': 'Sede / Rival',
        'staff_title': 'Nuestro <span class="text-primary">Staff Técnico</span>',
        'staff_p': 'Conoce a los profesionales que guían, entrenan y preparan a nuestros jugadores cada día para alcanzar la excelencia.',
        'role_director': 'Director Técnico',
        'role_head': 'Entrenador Principal',
        'role_coach_player': 'Entrenador y Jugador',
        'role_sparring': 'Cantera / Sparring',
        'desc_carlos': 'Jugador de Primera división nacional masculina y director técnico del club.',
        'desc_rafael': 'Experiencia internacional y numerosas medallas en Campeonatos de España.',
        'role_sparring_only': 'Sparring',
        'desc_nuria': 'Experiencia en ligas nacionales y medallas en Campeonatos de Cataluña.',
        'desc_josep': 'Jugador formado en la cantera que actúa como sparring para la mejora del equipo.',
        'desc_marti': 'Jugador de la cantera y sparring habitual en la preparación de competiciones.',
        'activities_title': 'Prácticas y <span class="text-primary">Actividades</span>',
        'activities_p': 'Ofrecemos programas adaptados a todos los niveles, desde quienes recién descubren el deporte hasta competidores de alto rendimiento.',
        'act_init_h3': 'Iniciación',
        'act_init_p': 'Diseñado para aprender los fundamentos técnicos esenciales, la coordinación y las reglas del juego en un ambiente divertido y seguro.',
        'act_tec_h3': 'Tecnificación',
        'act_tec_p': 'Perfeccionamiento técnico y táctico de alta intensidad para jugadores de competición.',
        'act_adult_h3': 'Grupo Adultos',
        'act_adult_p': 'Entrenamiento adaptado para jugadores adultos. Perfecto para mantenerse en forma y disfrutar del deporte tras la jornada laboral.',
        'act_free_h3': 'Uso Libre de Sala',
        'act_free_p': 'Disfruta de nuestras instalaciones libremente para practicar saques, jugar partidos amistosos con compañeros o simplemente divertirte.',
        'level_init': 'Nivel Iniciación',
        'level_med': 'Nivel Medio / Alto',
        'level_ages': 'Todas las edades',
        'level_all': 'Todos los Niveles',
        'schedule': 'Horarios',
        'mon_thu': 'Lunes a Jueves',
        'mon_tue_thu': 'Lunes, Martes y Jueves',
        'friday': 'Viernes',
        'info_title': 'Información y <span class="text-primary">Cuotas</span>',
        'section_info_title': 'Información y <span class="text-primary">Cuotas</span>',
        'section_info_p': 'Detalles sobre el club, cuotas de entrenamiento y contacto.',
        'rates_title': "Opciones de Entrenamiento – <span class='text-primary'>Cuotas</span>",
        'rates_p': 'Estas son las cuotas para la temporada 2025-2026.',
        'col_quota': 'Tipo Cuota',
        'col_annual': 'Anualidad',
        'col_payment': 'Fraccionamiento Pago',
        'col_monthly': 'Cuota Mensual',
        'col_obs': 'Observaciones',
        'type_federat': 'Federado',
        'type_federat_fem': 'Federado Fem',
        'type_extern': 'Externo',
        'type_escola': 'Escuela TT',
        'type_escola_fem': 'Escuela TT Fem',
        'obs_federat': '1/2/3/4 días semana con entrenador jugadores federados',
        'obs_extern': 'Jugadores de otros clubes que vienen a entrenar',
        'obs_escola': '1/2/3/4 días a la semana con entrenador sin federar',
        'discounts_title': 'Descuentos Familiares',
        'disc_10_cond': 'Mínimo tres miembros familiares "directos"',
        'disc_10_desc': 'Aplicamos un 10% a todas las cuotas de la familia',
        'disc_15_cond': 'Mínimo cuatro miembros familiares "directos"',
        'disc_15_desc': 'Aplicamos un 15% a todas las cuotas de la familia',
        'payment_methods_title': 'Métodos de Pago',
        'pay_method_card': 'Tarjeta (en el club)',
        'pay_method_transfer': 'Transferencia Bancaria',
        'pay_method_cash': 'Efectivo (en el club)',
        'contact_title': 'Contacto',
        'address_label': 'Dirección',
        'email_label': 'Correo Electrónico',
        'phone_label': 'Teléfono',
        'form_send': 'Enviar Solicitud',
        'form_name': 'Nombre y Apellidos',
        'form_age': 'Edad',
        'form_email': 'Correo Electrónico',
        'form_phone': 'Teléfono de Contacto',
        'trial_title': 'Solicitar Prueba Gratuita',
        'trial_p': 'Ven a probar un entrenamiento sin compromiso y descubre el ambiente de nuestro club.',
        'trial_alert': '¡Solicitud enviada correctamente!',
        'section_teams_title': 'Nuestros <span class="text-primary">Equipos</span> y Clasificaciones',
        'section_teams_p': 'Sigue el rendimiento de todos nuestros equipos en sus respectivas categorías.',
        'pos_header': 'Pos',
        'team_header': 'Equipo',
        'ej_header': 'EJ',
        'eg_header': 'EG',
        'ep_header': 'EP',
        'pf_header': 'PF',
        'pc_header': 'PC',
        'pts_header': 'Pts',
        'official_source': '📄 Ver Fuente Oficial',
        'results_calendar': 'Calendario y Resultados',
        'inst_title': 'Nuestras <span class="text-primary">Instalaciones</span>',
        'inst_p': 'Ven a disfrutar de nuestra sala de entrenamiento totalmente equipada.',
        'inst_address': 'Dirección',
        'inst_features': 'Equipamiento y servicios',
        'inst_f1': 'Sala con 12 mesas profesionales',
        'inst_f1_masia': 'Sala con 2 mesas profesionales',
        'inst_f2': 'Suelo de caucho deportivo antideslizante',
        'inst_f3': 'Vestuarios y zona de descanso',
        'inst_f4': 'Sistema de iluminación LED de alta resolución',
        'ppxtt_title': 'Torneos <span class="text-primary">PPXTT</span> y Opens',
        'ppxtt_p': 'Participa en los torneos populares y opens organizados por el AE Falcons Sabadell.',
        'next_tournaments': 'Próximos <span class="text-primary">Torneos PPXTT</span>',
        'april': 'de Abril',
        'ppxtt_desc_1': 'Competición popular abierta a todos los niveles.',
        'ppxtt_desc_2': 'Jornada festiva de tenis de mesa popular.',
        'ppxtt_desc_3': 'Competición puntuable para el ranking PPXTT.',
        'all_categories': 'Todas las categorías',
        'limit': 'Límite',
        'places': 'plazas',
        'want_join': '¿Quieres participar?',
        'join_desc': 'Las inscripciones se realizan directamente en nuestra sala o contactando con el club.',
        'ppxtt_official_link': 'Inscripciones y Resultados (Web Oficial)',
        'role_board': 'Junta Directiva',
        'role_coach': 'Entrenador',
        'role_player': 'Jugador',
        'win_pct': '% Victorias',
        'victories_label': 'Victorias',
        'squad_title': 'Plantilla del Equipo',
        'played_short': 'PJ',
        'won_short': 'PG',
        'view_general': 'Vista General',
        'manage_users': 'Gestionar Usuarios',
        'attendance_nav': 'Asistencia',
        'nav_trials_dash': 'Pruebas Gratuitas',
        'global_chat': 'Chat Global',
        'nav_teams_dash': 'Equipos',
        'nav_players_dash': 'Jugadores',
        'nav_callups_dash': 'Convocatorias',
        'nav_profile': 'Perfil',
        'nav_u21_comps': 'Competiciones U21',
        'nav_calendar': 'Calendario',
        'nav_my_callup': 'Mi Convocatoria',
        'nav_availability': 'Disponibilidad',
        'board_panel': 'Panel de Junta Directiva',
        'users_registered': 'Usuarios Registrados',
        'chat_messages': 'Mensajes de Chat',
        'manage_users_title': 'Gestión de Usuarios',
        'system_users': 'Usuarios del Sistema',
        'new_user': 'Nuevo Usuario',
        'name_header': 'Nombre',
        'user_header': 'Usuario',
        'role_header': 'Rol',
        'actions_header': 'Acciones',
        'delete_btn': 'Eliminar',
        'manage_teams_title': 'Gestión de Equipos',
        'next_match_dash': 'Próximo Partido',
        'away_loc': 'Fuera',
        'home_loc': 'Casa',
        'no_players': 'No hay jugadores asignados.',
        'more_info': 'Más información',
        'db_players': 'Base de Datos de Jugadores',
        'gender_header': 'Género',
        'age_header': 'Edad',
        'category_header': 'Categoría',
        'team_header_dash': 'Equipo Principal',
        'licenses_header': 'Licencias',
        'edit_btn': 'Editar',
        'mark_attendance': 'Marcar Asistencia',
        'save_attendance_btn': 'Guardar Asistencia',
        'save_draft_btn': 'Guardar Borrador',
        'attendance_finalized': 'Finalizado',
        'attendance_list_view': 'Lista de Sesiones',
        'attendance_monthly_view': 'Resumen Mensual',
        'attendance_closed_msg': 'Esta sesión ya está cerrada.',
        'editable_until': 'Editable hasta las',
        'confirm_delete_attendance': '¿Seguro que quieres eliminar esta sesión de asistencia?',
        'saturation_label': 'Saturación de Sala',
        'attendance_max_info': 'Capacidad máxima recomendada: 20 jugadores.',
        'avail_view_title': 'Convocatorias y Disponibilidad',
        'selection_status': 'Estado de Selección',
        'avail_info_p': 'Gestiona la disponibilidad de los jugadores para las próximas jornadas.',
        'save_callup_btn': 'Guardar Convocatoria',
        'selected': 'Seleccionado',
        'avail_available': 'Disponible',
        'avail_not_avail': 'No Disponible',
        'avail_pending': 'Pendiente',
        'profile_title': 'Mi Perfil',
        'gender_label': 'Género',
        'not_specified': 'No especificado',
        'lic_esp': 'Licencia España',
        'lic_cat': 'Licencia Catalana',
        'next_jornadas': 'Próximas Jornadas',
        'calendar_p': 'Calendario de encuentros para la temporada actual.',
        'jornada_header': 'Jornada',
        'date_label': 'Fecha',
        'rival_venue': 'Rival / Sede',
        'location_header': 'Ubicación',
        'no_jornadas': 'No hay jornadas programadas.',
        'no_team': 'Sin Equipo',
        'you_are_called': '¡Estás convocado!',
        'you_are_not_called': 'No estás convocado',
        'no_callup_yet': 'La convocatoria aún no ha sido publicada.',
        'confirm_avail_title': 'Confirmar Disponibilidad',
        'no_pending_jornadas': 'No hay jornadas pendientes por confirmar.',
        'your_avail': 'Tu Disponibilidad',
        'avail_coach_p': 'Indica a tu entrenador si podrás asistir a los próximos partidos.',
        'confirm_my_avail_btn': 'Confirmar mi Asistencia',
        'yes_btn': 'SÍ',
        'no_btn': 'NO',
        'trials_view_title': 'Solicitudes de Prueba',
        'contacted': 'Contactado',
        'no_trials': 'No hay solicitudes de prueba.',
        'trial_form_delivered': 'Hoja entregada',
        'trial_form_filled': 'Inscripción hecha',
        'mark_contacted': 'Marcar como contactado',
        'trials_info_box': 'Gestión de Inscripciones',
        'total': 'Total',
        'contact_header': 'Contacto',
        'status_header': 'Estado',
        'trial_contacted': 'Contactado',
        'trial_first_day': '1er Día',
        'trial_second_day': '2º Día',
        'trial_form_collected': 'Recogido Hoja',
        'trial_form_returned': 'Devuelto Hoja',
        'manage_news_title': 'Gestión de Noticias',
        'new_article': 'Nuevo Artículo',
        'news_date': 'Fecha de Publicación',
        'news_title_es': 'Título (ES)',
        'news_title_ca': 'Título (CA)',
        'news_title_en': 'Título (EN)',
        'news_content_es': 'Contenido (ES)',
        'news_content_ca': 'Contenido (CA)',
        'news_content_en': 'Contenido (EN)',
        'news_image_url': 'URL de la Imagen',
        'save_news': 'Guardar Noticia',
        'edit_news': 'Editar Noticia',
        'pass_error_match': 'Las contraseñas no coinciden.',
        'add_player_title': 'Añadir Nuevo Jugador',
        'full_name_ph': 'Nombre y Apellidos',
        'phone_ph': 'Teléfono',
        'user_ph': 'Nombre de Usuario',
        'email_ph': 'Correo Electrónico',
        'pass_ph': 'Contraseña',
        'pass_ph_verify': 'Verificar Contraseña',
        'birth_label': 'Fecha de Nacimiento',
        'select_ph': 'Seleccionar...',
        'team_female_senior': 'Equipo Femenino (si procede)',
        'team_veteran': 'Equipo Veterano (si procede)',
        'wood_ph': 'Madera',
        'rubber_f': 'Goma Derecha',
        'rubber_b': 'Goma Revés',
        'cancel_btn': 'Cancelar',
        'create_btn': 'Crear Usuario',
        'edit_form_title': 'Editar Ficha del Jugador',
        'save_btn': 'Guardar Cambios',
        'convocation': 'Convocatoria',
        'back_to_comps': 'Volver a Competiciones',
        'comp_promesas': 'Circuito Promesas',
        'comp_cat': 'Campeonato de Cataluña',
        'comp_open': 'Open Cataluña',
        'comp_esp': 'Campeonato de España',
        'comp_details_btn': 'Ver Detalles',
        'no_comps_assigned': 'No se te ha asignado ninguna competición extra.',
        'comp_promesas_desc': 'Circuito de competición para jóvenes jugadores de toda Cataluña.',
        'comp_esp_desc': 'La competición más importante a nivel nacional.',
        'comp_esp_dates': 'Junio 2026',
        'comp_esp_location': 'Sede TBD',
        'comp_esp_cats': 'Todas las categorías edad',
        'cat_benj': 'Benjamín',
        'cat_ben1': 'BEN1',
        'cat_ben2': 'BEN2',
        'cat_alev': 'Alevín',
        'cat_ale1': 'ALE1',
        'cat_ale2': 'ALE2',
        'cat_inf': 'Infantil',
        'cat_inf1': 'INF1',
        'cat_inf2': 'INF2',
        'cat_cad': 'Cadete',
        'cat_cad1': 'CAD1',
        'cat_cad2': 'CAD2',
        'cat_juv': 'Juvenil',
        'cat_juv1': 'JUV1',
        'cat_juv2': 'JUV2',
        'cat_sub21': 'Sub-21',
        'cat_s21_1': 'S21-1',
        'cat_s21_2': 'S21-2',
        'cat_s21_3': 'S21-3',
        'cat_senior': 'Senior',
        'cat_vet40': 'Veterano +40',
        'cat_vet50': 'Veterano +50',
        'cat_vet60': 'Veterano +60',
        'cat_vet70': 'Veterano +70',
        'boy': 'Chico',
        'girl': 'Chica',
        'cat_boy': 'Chico',
        'cat_girl': 'Chica',
        'cat_boys': 'Chicos',
        'cat_girls': 'Chicas',
        'Primera Nacional Masculina': 'Primera Nacional Masculina',
        'Tercera Nacional Masculina': 'Tercera Nacional Masculina',
        'División de Honor Femenina': 'División de Honor Femenina',
        'Primera Nacional Femenina': 'Primera Nacional Femenina',
        'Preferente': 'Preferente',
        '2ª A "A"': '2ª A "A"',
        '2ª A "B"': '2ª A "B"',
        '2ª B': '2ª B',
        '3ª A "A"': '3ª A "A"',
        '3ª A "B"': '3ª A "B"',
        'Primera Comarcal': 'Primera Comarcal',
        'Segunda Comarcal': 'Segunda Comarcal',
        '3ª B de Veteranos': '3ª B de Veteranos',
        '4ª C de Veteranos': '4ª C de Veteranos',
        'Sin Equipo': 'Sin Equipo',
        'Escuela': 'Escuela',
        'global_chat_title': 'Comunidad AE Falcons',
        'from_msg': 'De',
        'send_notice': 'Enviar Aviso o Mensaje',
        'type_msg': 'Escribe tu mensaje aquí...',
        'post_btn': 'Publicar Mensaje',
        'next_match_dash': 'PRÓXIMA JORNADA',
        'home_loc': 'Local',
        'away_loc': 'Fuera',
        'read_only_chat': 'Puedes leer los avisos de los entrenadores y la junta.',
        'msg_history': 'Historial de Mensajes',
        'no_msgs': 'No hay mensajes en el chat.',
        'shift_header': 'Turno',
        'attendees_header': 'Asistentes',
        'saturation_header': 'Saturación (máx 20)',
        'players_header': 'Jugadores',
        'no_attendance_records': 'No hay registros de asistencia',
        'attendance_day_warning': 'Solo se permite asistencia de Lunes a Jueves.',
        'attendance_day_warning_alert': 'Solo se permite registrar asistencia de Lunes a Jueves.',
        'msg_posted_alert': 'Mensaje publicado.',
        'user_deleted_alert': 'Usuario eliminado.',
        'user_created_alert': 'Usuario creado.',
        'firebase_error': 'Error de Firebase',
        'avail_confirmed_alert': 'Disponibilidad confirmada para tus próximas jornadas.',
        'profile_updated_alert': 'Ficha actualizada.',
        'confirm_delete_trial': '¿Eliminar esta solicitud?',
        'news_saved_alert': 'Noticia guardada con éxito',
        'loading_data': 'Cargando datos globales...',
        'none': 'Ninguno',
        'conv_regular': 'Titular',
        'conv_reserve': 'Reserva',
        'callup_success': 'Convocatoria guardada con éxito.',
        'nav_callups_summary': 'Resumen Convocatorias',
        'callups_summary_title': 'Resumen Global de Convocatorias',
        'export_callups': 'Exportar Convocatorias PDF',
        'nav_stats': 'Estadísticas',
        'team_results_title': 'Clasificaciones y Resultados',
        'search_placeholder': 'Buscar jugador...',
        'cat_national': 'EQUIPOS NACIONALES',
        'cat_provincial': 'CATEGORÍAS PROVINCIALES',
        'cat_veterans': 'EQUIPOS DE VETERANOS',
        'btn_standings': 'CLASIFICACIONES',
        'footer_slogan': 'Formando campeones desde la base hasta la élite.',
        'no_news_available': 'No hay noticias disponibles.',
        'select_team_label': 'Selecciona un Equipo / Categoría',
        'optgroup_nat_m': 'EQUIPOS NACIONALES · MASCULINOS',
        'optgroup_nat_f': 'EQUIPOS NACIONALES · FEMENINOS',
        'optgroup_prov': 'CATEGORÍAS PROVINCIALES',
        'optgroup_vet': 'EQUIPOS DE VETERANOS',
        'group_word': 'Grupo',
        'matches_word': 'Partidos',
        'jornada_word': 'Jornada',
        'status_finished': 'Finalizado',
        'status_pending': 'Pendiente por jugar',
        'status_rest': 'Descansa',
        'rest_round_msg': 'Jornada de descanso',
        'to_confirm': 'Por confirmar',
        'btn_view_acta': '📋 Ver Acta Oficial',
        'subtab_overview': '📊 Clasificación y Jornadas',
        'subtab_stats': '🏓 Estadísticas de Jugadores',
        'no_recent_data': 'Sin datos recientes',
        'acta_modal_default_title': 'Acta Oficial del Partido',
        'acta_title_prefix': 'Acta Oficial — Jornada',
        'acta_season': 'Temporada',
        'acta_referee': 'Árbitro',
        'acta_lineup_falcons': 'Alineación Falcons',
        'acta_lineup_rival': 'Alineación Rival',
        'acta_col_type': 'Tipo',
        'acta_col_falcons_player': 'Jugador Falcons',
        'acta_col_sets_detail': 'Parciales',
        'acta_col_sets': 'Sets',
        'acta_col_rival_player': 'Jugador Rival',
        'acta_col_global': 'Global',
        'acta_type_single': 'Individual',
        'acta_type_doubles': 'Dobles',
        'acta_total_games': 'Juegos totales',
        'acta_total_points': 'Puntos totales',
        'acta_close': 'Cerrar',
        'stats_heading': 'Estadísticas de Jugadores',
        'stats_auto_note_1': 'Calculado automáticamente desde',
        'stats_auto_note_2': 'actas oficiales · Pulsa un jugador para ver su historial',
        'stats_col_player': 'Jugador',
        'stats_col_pj': 'PJ',
        'stats_col_pg': 'PG',
        'stats_col_pp': 'PP',
        'stats_col_pct': '% Victorias',
        'stats_col_games': 'Juegos (Sets)',
        'stats_col_points': 'Puntos',
        'stats_col_detail': 'Detalle',
        'stats_btn_history': 'Ver historial',
        'stats_card_subtitle': 'Ficha Individual · Estadísticas Oficiales',
        'stats_card_singles': 'Partidos Individuales',
        'stats_card_games': 'Juegos (Sets) Disputados',
        'stats_card_points': 'Puntos Disputados',
        'stats_played': 'Jugados',
        'stats_won': 'Ganados',
        'stats_lost': 'Perdidos',
        'stats_diff': 'Diferencia',
        'stats_for': 'A favor',
        'stats_against': 'En contra',
        'stats_history_heading': 'Historial de Partidos Individuales',
        'stats_hist_round_date': 'Jornada / Fecha',
        'stats_hist_rival_club': 'Club Rival',
        'stats_hist_sets': 'Sets',
        'balance_select_round': 'Seleccionar Jornada',
        'balance_weekend_label': 'Fin de semana:',
        'balance_includes_vet': '(incluye Veteranos de la semana)',
        'balance_season_label': 'Temporada 2026-2027',
        'balance_kicker_summary': 'Marcador Global del Club · Semana de Referencia',
        'balance_summary_heading': 'Resumen de la Jornada',
        'balance_eff_suffix': '% Efectividad',
        'balance_kpi_played': 'Partidos Jugados',
        'balance_kpi_wins': 'Victorias',
        'balance_kpi_losses': 'Derrotas',
        'balance_kpi_draws': 'Empates',
        'balance_kpi_eff': 'Efectividad Global',
        'balance_no_conc': 'Sin concentración este fin de semana',
        'balance_no_conc_pill': 'Sin concentración',
        'balance_no_vet': 'Sin partido de Veteranos esta semana',
        'balance_no_match': 'Sin partido en Jornada',
        'balance_rest_pill': 'Descansa',
        'balance_pending_pill': 'Pendiente',
        'balance_acta_short': 'Acta',
        'balance_conc_tag': 'Concentración',
        'balance_vet_tag': 'Vet',
        'balance_rival_tbd': 'Rival por confirmar',
        'balance_kicker_pleno': 'Rendimiento Individual · Actas Oficiales',
        'balance_pleno_heading': 'Jugadores Destacados · Pleno de 2 Puntos',
        'balance_player_sing': 'jugador',
        'balance_player_plur': 'jugadores',
        'balance_pleno_badge': 'Pleno',
        'balance_pts_short': 'pts',
        'balance_sets_label': 'Sets:',
        'balance_and_word': 'y',
        'balance_pleno_empty': 'Ningún jugador registró 2 o más victorias individuales en las actas disponibles de la Jornada',
        'balance_kicker_streaks': 'Dinámica Positiva',
        'balance_streaks_heading': 'Equipos en Racha',
        'balance_streak_prefix': '🔥 Racha de',
        'balance_streak_suffix': 'victorias seguidas',
        'balance_last_match': 'Último:',
        'balance_streaks_empty': 'No hay equipos con 2 o más victorias consecutivas hasta la Jornada',
        'balance_kicker_promo': 'Clasificación Actual · Top 3',
        'balance_promo_heading': 'Posición de Ascenso / Play-Off',
        'balance_promo_leader': '🏆 Líder · Ascenso',
        'balance_promo_up': '⬆️ Posición de Ascenso',
        'balance_promo_playoff': '🎯 Zona Play-Off',
        'balance_view_table': 'Ver tabla →',
        'balance_promo_empty': 'Actualmente no hay equipos clasificados en los 3 primeros puestos.',
        'balance_no_rounds': 'No hay jornadas disponibles para mostrar.',
        'balance_form_w': 'V',
        'balance_form_l': 'D',
        'balance_form_d': 'E',
        'balance_title_win': 'Victoria',
        'balance_title_loss': 'Derrota',
        'balance_title_draw': 'Empate',
        'balance_until_j': 'Hasta J',
        'level_prices': 'Temporada 2025/26',
        'prices_title': 'Opciones de Entrenamiento • <span class="text-primary">Cuotas</span>',
        'prices_enroll': '<strong style="color:#ccc;">Matrícula:</strong> 35 € en efectivo / VISA (nuevos jugadores Federados o Escuela TT)',
        'prices_member': '<strong style="color:#ccc;">Socio:</strong> Precios según grupo (niño / joven / adulto / jubilado / adaptado)',
        'disc_25_cond': 'Mínimo cinco miembros familiares "directos"',
        'disc_25_desc': 'Aplicamos un 25% a todas las cuotas de la familia',
        'pay_fed': '185 € Sep / 185 € Ene / 142 € Abr',
        'pay_fed_fem': '185 € Sep / 175 € Ene / 84 € Abr',
        'pay_ext': '90 € Octubre / 86 € Enero',
        'pay_esc': '185 € Oct / 185 € Ene / 108 € Abr',
        'pay_esc_fem': '185 € Oct / 150 € Ene / 74 € Abr',
        'monthly_fed': '46,54 € al mes x 11 meses',
        'monthly_fed_fem': '40,36 € al mes x 11 meses',
        'monthly_ext': '16 € al mes x 11 meses',
        'monthly_esc': '43,45 € al mes x 11 meses',
        'monthly_esc_fem': '37,18 € al mes x 11 meses',
        'ph_name': 'Tu nombre completo',
        'ph_age': 'Tu edad',
        'ph_email': 'tu@email.com',
        'ph_phone': 'Tu número',
        'view_google_maps': 'Ver en Google Maps',
        'calendar_page_title': 'Calendario FCTT - AE Falcons',
        'calendar_header_p': 'Calendario oficial de competiciones y ligas por jornadas — Temporada 2026/2027 (FCTT · RTB · RFETM).',
        'calendar_box_info': 'Temporada 2026/2027 — Competiciones oficiales FCTT, RTB Barcelona y RFETM / WTT.',
        'calendar_official_link': 'Ver Fuente Oficial FCTT ↗',
        'cal_filter_all': 'Todos',
        'cal_filter_senior': 'Liga Sénior',
        'cal_filter_vet': 'Liga Veteranos',
        'cal_filter_open': 'Open BCN (RTB)',
        'cal_filter_promeses': 'Promesas / Copa Fem.',
        'cal_filter_fctt': 'FCTT / Cataluña',
        'cal_filter_rfetm': 'RFETM / Estatal',
        'cal_show_past': 'Mostrar fechas pasadas',
        'cal_col_scope': 'Ámbito / Categoría',
        'event_label': 'Competición / Evento',
        'cal_empty': 'No hay eventos programados para este filtro.',
        'cal_past_tag': 'Finalizado',
        'ppxtt_desc_solidari': 'Edición solidaria puntuable para el ranking PPXTT.',
        'ppxtt_morning': 'Mañana',
        'ppxtt_table_title': 'Calendario <span class="text-primary">Temporada 2026-2027</span>',
        'ppxtt_col_edition': 'Edición',
        'ppxtt_col_date': 'Fecha',
        'ppxtt_col_schedule': 'Horario',
        'ppxtt_col_venue': 'Sede',
        'ppxtt_col_places': 'Plazas',
        'ppxtt_no_upcoming': 'No hay torneos próximos programados.',
        'ppxtt_solidari_tag': 'Solidario',
        'btn_standings_summary': 'Resumen de Clasificaciones',
        'btn_team_detail': 'Detalle por Equipo',
        'summary_select_option': '📊 Resumen de Clasificaciones (14 Equipos)',
        'summary_kicker': 'Vista Comparativa Global · Temporada 2026-2027',
        'summary_title': 'Resumen de <span class="text-primary">Clasificaciones</span>',
        'summary_subtitle': 'Posición actual de los 14 equipos del AE Falcons Sabadell, balance de victorias y racha de los últimos 5 partidos.',
        'summary_kpi_teams': 'Equipos',
        'summary_kpi_top': 'Cabeza / Ascenso (Top 2)',
        'summary_kpi_balance': 'Balance Global',
        'summary_kpi_winpct': 'Efectividad del Club',
        'summary_col_team': 'Equipo / Categoría',
        'summary_col_pos': 'Posición',
        'summary_col_pj': 'PJ',
        'summary_col_w': 'V',
        'summary_col_d': 'E',
        'summary_col_l': 'D',
        'summary_col_pts': 'Pts',
        'summary_col_last5': 'Últimos 5',
        'summary_col_action': 'Detalle',
        'summary_view_team': 'Ver equipo',
        'summary_zone_leader': '🏆 Líder · Ascenso',
        'summary_zone_promo': '⬆️ Ascenso / Play-Off',
        'summary_zone_relegation': '⬇️ Zona descenso',
        'summary_form_w': 'V',
        'summary_form_l': 'D',
        'summary_form_d': 'E',
        'summary_form_dir': 'Más antiguo → Último',
        'summary_no_matches': 'Sin partidos disputados',
        'summary_teams_count': 'equipos',
        'summary_j_prefix': 'J'
    },
    'en': {
        'nav_home': 'Home',
        'nav_news': 'News',
        'nav_next': 'Next Matchday',
        'nav_balance': 'Round Summary',
        'balance_title': 'Matchday <span class="text-primary">Summary</span>',
        'balance_subtitle': 'Club-wide round overview: results across all 14 teams, undefeated 2-point players, winning streaks, and promotion-zone standings.',
        'nav_coaches': 'Technical Staff',
        'nav_activities': 'Activities',
        'nav_teams': 'Teams',
        'nav_fctt_calendar': 'FCTT Calendar',
        'nav_championships': 'Championships',
        'nav_camp_cat': 'Catalonia Championship',
        'camp_page_title': 'Official <span class="text-primary">Championships</span>',
        'camp_page_subtitle': 'Official tracking of AE Falcons players in federated championships.',
        'camp_select_prompt': 'Select a championship above to open its subsection with schedules, squad and matches.',
        'camp_reus_kicker': 'Falcons SBD · Table Tennis',
        'camp_reus_title': 'All Falcons in Reus 2026',
        'camp_reus_desc': 'Catalonia Youth Championship: matches, opponents and tables for the club’s 13 players, according to official Catalan Federation documents and updates communicated by the club.',
        'camp_reus_meta_dates': '19–24 December 2026',
        'camp_reus_meta_venue': 'Pavelló Olímpic de Reus',
        'camp_reus_meta_updated': 'Updated 19/12/2026 · full audit against Calendaris 01 (18/12 13:15), 02 (18/12 13:10), 03 (18/12 11:12) & 04 (18/12 11:13)',
        'camp_reus_meta_live': 'Today (morning “MATI”): live streams on tables 3, 4, 10 & 11',
        'camp_reus_status1_title': 'Last-minute changes (17–19/12)',
        'camp_reus_status2_title': 'U13 girls “A” team confirmed',
        'camp_reus_filter_label': 'Filter by player',
        'camp_reus_all_club': 'Whole club',
        'camp_reus_count_seguros': 'confirmed matches',
        'camp_reus_count_cond': 'possible knockout rounds',
        'camp_reus_count_yt': 'on YouTube',
        'camp_reus_count_yt_poss': 'possible on YouTube',
        'camp_reus_no_play': 'Not played',
        'camp_reus_roster_title': 'The squad',
        'camp_reus_roster_sub': 'Tap a name to view only their matches',
        'camp_reus_seguros_title': 'Confirmed matches',
        'camp_reus_seguros_tag': 'Time and table published',
        'camp_reus_empty_seguros': 'No confirmed matches published for this selection.',
        'camp_reus_cond_title': 'Possible knockout rounds',
        'camp_reus_cond_tag': 'If qualified',
        'camp_reus_cond_sub': 'Rounds dependent on group results and previous ties',
        'camp_reus_empty_cond': 'No conditional knockout rounds for this selection.',
        'camp_reus_sources_title': 'Official sources (fctt.cat)',
        'camp_reus_table_word': 'Table',
        'nav_ppxtt': 'PPXTT',
        'nav_info': 'Information',
        'nav_installations': 'Facilities',
        'nav_login': 'Login',
        'nav_logout': 'Logout',
        'hero_title': '<span class="text-primary">Strengthen</span><br>Your Determination',
        'hero_p': 'Join the vibrant community of AE Falcons de Sabadell. Enjoy exclusive training, the best facilities and an unbeatable atmosphere to reach your maximum sports level.',
        'hero_btn_join': 'Join / Try',
        'hero_btn_activities': 'View Activities',
        'values_title': 'Our <span class="text-primary">Values</span>',
        'val_comp_h3': 'Commitment',
        'val_comp_p': 'Our dedication to the sport and the club is total. We train hard to exceed our daily limits and achieve our goals.',
        'val_resp_h3': 'Respect',
        'val_resp_p': 'We foster companionship and fair play on and off the courts. We are a family united by sporting passion.',
        'val_exc_h3': 'Excellence',
        'val_exc_p': 'We seek maximum quality in our training methods, with qualified coaches and very competitive preparation.',
        'news_section_title': 'Latest <span class="text-primary">News</span>',
        'news_section_p': 'Keep up to date with all the latest news from AE Falcons Sabadell.',
        'read_more': 'Read more',
        'news_photos_word': 'photos',
        'news_view_gallery': 'View gallery',
        'news_view_all': 'View all news →',
        'footer_rights': '© 2026 All rights reserved.',
        'next_jornada_title': 'Next <span class="text-primary">Matchday</span>',
        'next_jornada_p': 'Check the details of the next match of all our teams.',
        'next_match_status': 'Next Match / Status',
        'no_scheduled': 'No pending matches scheduled.',
        'local': 'Home',
        'visitante': 'Away',
        'pending': 'Pending',
        'venue_header': 'Venue / Rival',
        'staff_title': 'Our <span class="text-primary">Technical Staff</span>',
        'staff_p': 'Meet the professionals who guide, train and prepare our players every day to achieve excellence.',
        'role_director': 'Technical Director',
        'role_head': 'Head Coach',
        'role_coach_player': 'Coach and Player',
        'role_sparring': 'Academy / Sparring',
        'desc_carlos': 'National first division player and technical director of the club.',
        'desc_rafael': 'International experience and numerous medals in Spanish Championships.',
        'role_sparring_only': 'Sparring',
        'desc_nuria': 'Experience in national leagues and medals in Catalan Championships.',
        'desc_josep': 'Player formed in the academy who acts as a sparring for team improvement.',
        'desc_marti': 'Academy player and regular sparring partner in competition prep.',
        'activities_title': 'Practice and <span class="text-primary">Activities</span>',
        'activities_p': 'We offer programs adapted to all levels, from those just discovering the sport to high-performance competitors.',
        'act_init_h3': 'Beginners',
        'act_init_p': 'Designed to learn the essential technical fundamentals, coordination and rules of the game in a fun and safe environment.',
        'act_tec_h3': 'Technification',
        'act_tec_p': 'High intensity technical and tactical improvement for competitive players.',
        'act_adult_h3': 'Adults Group',
        'act_adult_p': 'Adapted training for adult players. Perfect for staying in shape and enjoying the sport after the workday.',
        'act_free_h3': 'Free Hall Use',
        'act_free_p': 'Enjoy our facilities freely to practice serves, play friendly matches with teammates or just have fun.',
        'level_init': 'Beginner Level',
        'level_med': 'Intermediate / High Level',
        'level_ages': 'All ages',
        'level_all': 'All Levels',
        'schedule': 'Schedules',
        'mon_thu': 'Monday to Thursday',
        'mon_tue_thu': 'Monday, Tuesday and Thursday',
        'friday': 'Friday',
        'info_title': 'Information and <span class="text-primary">Fees</span>',
        'section_info_title': 'Information and <span class="text-primary">Fees</span>',
        'section_info_p': 'Details about the club, training fees and contact information.',
        'rates_title': "Training Options – <span class='text-primary'>Fees</span>",
        'rates_p': 'These are the fees for the 2025-2026 season.',
        'col_quota': 'Fee Type',
        'col_annual': 'Annual Total',
        'col_payment': 'Instalments',
        'col_monthly': 'Monthly Fee',
        'col_obs': 'Remarks',
        'type_federat': 'Federated',
        'type_federat_fem': 'Federated Women',
        'type_extern': 'External',
        'type_escola': 'Academy',
        'type_escola_fem': 'Academy Women',
        'obs_federat': '1/2/3/4 days per week with coach (federated players)',
        'obs_extern': 'Players from other clubs who come to train',
        'obs_escola': '1/2/3/4 days per week with coach (non-federated)',
        'discounts_title': 'Family Discounts',
        'disc_10_cond': 'At least three "direct" family members',
        'disc_10_desc': '10% discount applied to all family fees',
        'disc_15_cond': 'At least four "direct" family members',
        'disc_15_desc': '15% discount applied to all family fees',
        'payment_methods_title': 'Payment Methods',
        'pay_method_card': 'Card (at the club)',
        'pay_method_transfer': 'Bank Transfer',
        'pay_method_cash': 'Cash (at the club)',
        'contact_title': 'Contact',
        'address_label': 'Address',
        'email_label': 'Email Address',
        'phone_label': 'Phone',
        'form_send': 'Send Request',
        'form_name': 'Full Name',
        'form_age': 'Age',
        'form_email': 'Email Address',
        'form_phone': 'Phone Number',
        'trial_title': 'Request Free Trial',
        'trial_p': 'Come and try a session without commitment and discover our club atmosphere.',
        'trial_alert': 'Request sent successfully!',
        'section_teams_title': 'Our <span class="text-primary">Teams</span> and Standings',
        'section_teams_p': 'Follow the performance of all our teams in their respective categories.',
        'pos_header': 'Pos',
        'team_header': 'Team',
        'ej_header': 'GP',
        'eg_header': 'GW',
        'ep_header': 'GL',
        'pf_header': 'PF',
        'pc_header': 'PA',
        'pts_header': 'Pts',
        'official_source': '📄 View Official Source',
        'results_calendar': 'Calendar and Results',
        'inst_title': 'Our <span class="text-primary">Facilities</span>',
        'inst_p': 'Come and enjoy our fully equipped training room.',
        'inst_address': 'Address',
        'inst_features': 'Equipment and services',
        'inst_f1': 'Room with 12 professional tables',
        'inst_f1_masia': 'Room with 2 professional tables',
        'inst_f2': 'Non-slip sports rubber floor',
        'inst_f3': 'Locker rooms and rest area',
        'inst_f4': 'High resolution LED lighting system',
        'ppxtt_title': '<span class="text-primary">PPXTT</span> Tournaments &amp; Opens',
        'ppxtt_p': 'Participate in the popular tournaments and opens organized by AE Falcons Sabadell.',
        'next_tournaments': 'Upcoming <span class="text-primary">PPXTT Tournaments</span>',
        'april': 'of April',
        'ppxtt_desc_1': 'Popular competition open to all levels.',
        'ppxtt_desc_2': 'Festive day of popular table tennis.',
        'ppxtt_desc_3': 'Ranking competition for PPXTT.',
        'all_categories': 'All categories',
        'limit': 'Limit',
        'places': 'places',
        'want_join': 'Want to participate?',
        'join_desc': 'Registrations are made directly in our room or by contacting the club.',
        'ppxtt_official_link': 'Registrations and Results (Official Web)',
        'role_board': 'Board of Directors',
        'role_coach': 'Coach',
        'role_player': 'Player',
        'win_pct': 'Win %',
        'victories_label': 'Wins',
        'squad_title': 'Team Squad',
        'played_short': 'GP',
        'won_short': 'GW',
        'view_general': 'General View',
        'manage_users': 'Manage Users',
        'attendance_nav': 'Attendance',
        'nav_trials_dash': 'Trial Requests',
        'global_chat': 'Global Chat',
        'nav_teams_dash': 'Teams',
        'nav_players_dash': 'Players',
        'nav_callups_dash': 'Callups',
        'nav_profile': 'Profile',
        'nav_u21_comps': 'U21 Competitions',
        'nav_calendar': 'Calendar',
        'nav_my_callup': 'My Callup',
        'nav_availability': 'Availability',
        'board_panel': 'Board of Directors Panel',
        'users_registered': 'Registered Users',
        'chat_messages': 'Chat Messages',
        'manage_users_title': 'User Management',
        'system_users': 'System Users',
        'new_user': 'New User',
        'name_header': 'Name',
        'user_header': 'Username',
        'role_header': 'Role',
        'actions_header': 'Actions',
        'delete_btn': 'Delete',
        'manage_teams_title': 'Team Management',
        'next_match_dash': 'Next Match',
        'away_loc': 'Away',
        'home_loc': 'Home',
        'no_players': 'No players assigned.',
        'more_info': 'More info',
        'db_players': 'Players Database',
        'gender_header': 'Gender',
        'age_header': 'Age',
        'category_header': 'Category',
        'team_header_dash': 'Main Team',
        'licenses_header': 'Licenses',
        'edit_btn': 'Edit',
        'mark_attendance': 'Mark Attendance',
        'save_attendance_btn': 'Save Attendance',
        'save_draft_btn': 'Save Draft',
        'attendance_finalized': 'Finalized',
        'attendance_list_view': 'Sessions List',
        'attendance_monthly_view': 'Monthly Summary',
        'attendance_closed_msg': 'This session is now closed.',
        'editable_until': 'Editable until',
        'confirm_delete_attendance': 'Are you sure you want to delete this attendance session?',
        'saturation_label': 'Hall Saturation',
        'attendance_max_info': 'Maximum recommended capacity: 20 players.',
        'avail_view_title': 'Callups and Availability',
        'selection_status': 'Selection Status',
        'avail_info_p': 'Manage player availability for upcoming matchdays.',
        'save_callup_btn': 'Save Callup',
        'selected': 'Selected',
        'avail_available': 'Available',
        'avail_not_avail': 'Not Available',
        'avail_pending': 'Pending',
        'profile_title': 'My Profile',
        'gender_label': 'Gender',
        'not_specified': 'Not specified',
        'lic_esp': 'Spanish License',
        'lic_cat': 'Catalan License',
        'next_jornadas': 'Upcoming Matchdays',
        'calendar_p': 'Match schedule for the current season.',
        'jornada_header': 'Matchday',
        'date_label': 'Date',
        'rival_venue': 'Rival / Venue',
        'location_header': 'Location',
        'no_jornadas': 'No matches scheduled.',
        'no_team': 'No Team',
        'you_are_called': 'You are called up!',
        'you_are_not_called': 'You are not called up',
        'no_callup_yet': 'The callup has not been published yet.',
        'confirm_avail_title': 'Confirm Availability',
        'no_pending_jornadas': 'No pending matchdays to confirm.',
        'your_avail': 'Your Availability',
        'avail_coach_p': 'Tell your coach if you will be available for upcoming matches.',
        'confirm_my_avail_btn': 'Confirm my Attendance',
        'yes_btn': 'YES',
        'no_btn': 'NO',
        'trials_view_title': 'Trial Requests',
        'contacted': 'Contacted',
        'no_trials': 'No trial requests.',
        'trial_form_delivered': 'Sheet delivered',
        'trial_form_filled': 'Registration done',
        'mark_contacted': 'Mark as contacted',
        'trials_info_box': 'Registration Management',
        'total': 'Total',
        'contact_header': 'Contact',
        'status_header': 'Status',
        'trial_contacted': 'Contacted',
        'trial_first_day': 'Day 1',
        'trial_second_day': 'Day 2',
        'trial_form_collected': 'Form Coll.',
        'trial_form_returned': 'Form Ret.',
        'manage_news_title': 'News Management',
        'new_article': 'New Article',
        'news_date': 'Publication Date',
        'news_title_es': 'Title (ES)',
        'news_title_ca': 'Title (CA)',
        'news_title_en': 'Title (EN)',
        'news_content_es': 'Content (ES)',
        'news_content_ca': 'Content (CA)',
        'news_content_en': 'Content (EN)',
        'news_image_url': 'Image URL',
        'save_news': 'Save News',
        'edit_news': 'Edit News',
        'pass_error_match': 'Passwords do not match.',
        'add_player_title': 'Add New Player',
        'full_name_ph': 'Full Name',
        'phone_ph': 'Phone',
        'user_ph': 'Username',
        'email_ph': 'Email Address',
        'pass_ph': 'Password',
        'pass_ph_verify': 'Verify Password',
        'birth_label': 'Date of Birth',
        'select_ph': 'Select...',
        'team_female_senior': 'Female Team (if applies)',
        'team_veteran': 'Veteran Team (if applies)',
        'wood_ph': 'Wood',
        'rubber_f': 'Forehand Rubber',
        'rubber_b': 'Backhand Rubber',
        'cancel_btn': 'Cancel',
        'create_btn': 'Create User',
        'edit_form_title': 'Edit Player File',
        'save_btn': 'Save Changes',
        'convocation': 'Callup',
        'back_to_comps': 'Back to Competitions',
        'comp_promesas': 'Promesas Circuit',
        'comp_cat': 'Catalan Championship',
        'comp_open': 'Catalonia Open',
        'comp_esp': 'Spanish Championship',
        'comp_details_btn': 'View Details',
        'no_comps_assigned': 'No extra competitions assigned.',
        'comp_promesas_desc': 'Competition circuit for young players across Catalonia.',
        'comp_esp_desc': 'The most important national competition.',
        'comp_esp_dates': 'June 2026',
        'comp_esp_location': 'Venue TBD',
        'comp_esp_cats': 'All age categories',
        'cat_benj': 'Benjamin',
        'cat_ben1': 'BEN1',
        'cat_ben2': 'BEN2',
        'cat_alev': 'Alevin',
        'cat_ale1': 'ALE1',
        'cat_ale2': 'ALE2',
        'cat_inf': 'Infantile',
        'cat_inf1': 'INF1',
        'cat_inf2': 'INF2',
        'cat_cad': 'Cadet',
        'cat_cad1': 'CAD1',
        'cat_cad2': 'CAD2',
        'cat_juv': 'Junior',
        'cat_juv1': 'JUV1',
        'cat_juv2': 'JUV2',
        'cat_sub21': 'Sub-21',
        'cat_s21_1': 'S21-1',
        'cat_s21_2': 'S21-2',
        'cat_s21_3': 'S21-3',
        'cat_senior': 'Senior',
        'cat_vet40': 'Veteran +40',
        'cat_vet50': 'Veteran +50',
        'cat_vet60': 'Veteran +60',
        'cat_vet70': 'Veteran +70',
        'boy': 'Boy',
        'girl': 'Girl',
        'cat_boy': 'Boy',
        'cat_girl': 'Girl',
        'cat_boys': 'Boys',
        'cat_girls': 'Girls',
        'Primera Nacional Masculina': 'Men\'s First National Division',
        'Tercera Nacional Masculina': 'Men\'s Third National Division',
        'División de Honor Femenina': 'Women\'s Honor Division',
        'Primera Nacional Femenina': 'Women\'s National First Division',
        'Preferente': 'Preferent',
        '2ª A "A"': '2nd A "A"',
        '2ª A "B"': '2nd A "B"',
        '2ª B': '2nd B',
        '3ª A "A"': '3rd A "A"',
        '3ª A "B"': '3rd A "B"',
        'Primera Comarcal': 'First Comarcal',
        'Segunda Comarcal': 'Second Comarcal',
        '3ª B de Veteranos': 'Veterans 3rd B',
        '4ª C de Veteranos': 'Veterans 4th C',
        'Sin Equipo': 'No Team',
        'Escuela': 'School',
        'global_chat_title': 'AE Falcons Community',
        'from_msg': 'From',
        'send_notice': 'Send Notice or Message',
        'type_msg': 'Type your message here...',
        'post_btn': 'Post Message',
        'next_match_dash': 'NEXT MATCH',
        'home_loc': 'Home',
        'away_loc': 'Away',
        'read_only_chat': 'You can read notices from coaches and the board.',
        'msg_history': 'Message History',
        'no_msgs': 'No messages in chat.',
        'shift_header': 'Shift',
        'attendees_header': 'Attendees',
        'saturation_header': 'Saturation (max 20)',
        'players_header': 'Players',
        'no_attendance_records': 'No attendance records found',
        'attendance_day_warning': 'Only Monday to Thursday attendance is allowed.',
        'attendance_day_warning_alert': 'Only Monday to Thursday attendance recording is allowed.',
        'msg_posted_alert': 'Message posted.',
        'user_deleted_alert': 'User deleted.',
        'user_created_alert': 'User created.',
        'firebase_error': 'Firebase Error',
        'avail_confirmed_alert': 'Availability confirmed for your upcoming matchdays.',
        'profile_updated_alert': 'Profile updated.',
        'confirm_delete_trial': 'Delete this request?',
        'news_saved_alert': 'News saved successfully',
        'loading_data': 'Loading global data...',
        'none': 'None',
        'conv_regular': 'Regular',
        'conv_reserve': 'Reserve',
        'callup_success': 'Callup saved successfully.',
        'nav_callups_summary': 'Callups Summary',
        'callups_summary_title': 'Global Callups Summary',
        'export_callups': 'Export Callups PDF',
        'nav_stats': 'Statistics',
        'team_results_title': 'Standings and Results',
        'search_placeholder': 'Search player...',
        'cat_national': 'NATIONAL TEAMS',
        'cat_provincial': 'PROVINCIAL CATEGORIES',
        'cat_veterans': 'VETERANS TEAMS',
        'btn_standings': 'STANDINGS',
        'footer_slogan': 'Developing champions from grassroots to elite.',
        'no_news_available': 'No news available.',
        'select_team_label': 'Select a Team / Category',
        'optgroup_nat_m': 'NATIONAL TEAMS · MEN',
        'optgroup_nat_f': 'NATIONAL TEAMS · WOMEN',
        'optgroup_prov': 'PROVINCIAL CATEGORIES',
        'optgroup_vet': 'VETERANS TEAMS',
        'group_word': 'Group',
        'matches_word': 'Matches',
        'jornada_word': 'Matchday',
        'status_finished': 'Finished',
        'status_pending': 'Pending',
        'status_rest': 'Rest',
        'rest_round_msg': 'Rest round',
        'to_confirm': 'To be confirmed',
        'btn_view_acta': '📋 View Official Match Sheet',
        'subtab_overview': '📊 Standings & Matchdays',
        'subtab_stats': '🏓 Player Statistics',
        'no_recent_data': 'No recent data',
        'acta_modal_default_title': 'Official Match Sheet',
        'acta_title_prefix': 'Official Match Sheet — Matchday',
        'acta_season': 'Season',
        'acta_referee': 'Referee',
        'acta_lineup_falcons': 'Falcons Lineup',
        'acta_lineup_rival': 'Opponent Lineup',
        'acta_col_type': 'Type',
        'acta_col_falcons_player': 'Falcons Player',
        'acta_col_sets_detail': 'Game Scores',
        'acta_col_sets': 'Sets',
        'acta_col_rival_player': 'Opponent Player',
        'acta_col_global': 'Score',
        'acta_type_single': 'Singles',
        'acta_type_doubles': 'Doubles',
        'acta_total_games': 'Total games',
        'acta_total_points': 'Total points',
        'acta_close': 'Close',
        'stats_heading': 'Player Statistics',
        'stats_auto_note_1': 'Automatically calculated from',
        'stats_auto_note_2': 'official match sheets · Click a player to view history',
        'stats_col_player': 'Player',
        'stats_col_pj': 'MP',
        'stats_col_pg': 'W',
        'stats_col_pp': 'L',
        'stats_col_pct': 'Win %',
        'stats_col_games': 'Games (Sets)',
        'stats_col_points': 'Points',
        'stats_col_detail': 'Detail',
        'stats_btn_history': 'View history',
        'stats_card_subtitle': 'Player Profile · Official Stats',
        'stats_card_singles': 'Singles Matches',
        'stats_card_games': 'Games (Sets) Played',
        'stats_card_points': 'Points Played',
        'stats_played': 'Played',
        'stats_won': 'Won',
        'stats_lost': 'Lost',
        'stats_diff': 'Diff',
        'stats_for': 'For',
        'stats_against': 'Against',
        'stats_history_heading': 'Singles Match History',
        'stats_hist_round_date': 'Matchday / Date',
        'stats_hist_rival_club': 'Opponent Club',
        'stats_hist_sets': 'Sets',
        'balance_select_round': 'Select Matchday',
        'balance_weekend_label': 'Weekend:',
        'balance_includes_vet': '(includes mid-week Veterans)',
        'balance_season_label': '2026-2027 Season',
        'balance_kicker_summary': 'Club Global Scoreboard · Reference Week',
        'balance_summary_heading': 'Matchday Summary',
        'balance_eff_suffix': '% Win Rate',
        'balance_kpi_played': 'Matches Played',
        'balance_kpi_wins': 'Wins',
        'balance_kpi_losses': 'Losses',
        'balance_kpi_draws': 'Draws',
        'balance_kpi_eff': 'Overall Win Rate',
        'balance_no_conc': 'No concentration tournament this weekend',
        'balance_no_conc_pill': 'No event',
        'balance_no_vet': 'No Veterans match this week',
        'balance_no_match': 'No match in Matchday',
        'balance_rest_pill': 'Rest',
        'balance_pending_pill': 'Pending',
        'balance_acta_short': 'Sheet',
        'balance_conc_tag': 'Concentration',
        'balance_vet_tag': 'Vet',
        'balance_rival_tbd': 'Opponent TBD',
        'balance_kicker_pleno': 'Individual Performance · Official Match Sheets',
        'balance_pleno_heading': 'Top Performers · 2-Point Sweep',
        'balance_player_sing': 'player',
        'balance_player_plur': 'players',
        'balance_pleno_badge': 'Sweep',
        'balance_pts_short': 'pts',
        'balance_sets_label': 'Sets:',
        'balance_and_word': 'and',
        'balance_pleno_empty': 'No player recorded 2 or more singles wins in available sheets for Matchday',
        'balance_kicker_streaks': 'Positive Momentum',
        'balance_streaks_heading': 'Teams on a Streak',
        'balance_streak_prefix': '🔥 Streak of',
        'balance_streak_suffix': 'consecutive wins',
        'balance_last_match': 'Last:',
        'balance_streaks_empty': 'No teams with 2 or more consecutive wins through Matchday',
        'balance_kicker_promo': 'Current Standings · Top 3',
        'balance_promo_heading': 'Promotion / Play-Off Zone',
        'balance_promo_leader': '🏆 Leader · Promotion',
        'balance_promo_up': '⬆️ Promotion Spot',
        'balance_promo_playoff': '🎯 Play-Off Zone',
        'balance_view_table': 'View table →',
        'balance_promo_empty': 'Currently no teams are in the top 3 positions.',
        'balance_no_rounds': 'No matchdays available to display.',
        'balance_form_w': 'W',
        'balance_form_l': 'L',
        'balance_form_d': 'D',
        'balance_title_win': 'Win',
        'balance_title_loss': 'Loss',
        'balance_title_draw': 'Draw',
        'balance_until_j': 'Through MD',
        'level_prices': '2025/26 Season',
        'prices_title': 'Training Options • <span class="text-primary">Fees</span>',
        'prices_enroll': '<strong style="color:#ccc;">Registration:</strong> €35 cash / VISA (new Federated or Table Tennis School players)',
        'prices_member': '<strong style="color:#ccc;">Membership:</strong> Prices based on category (child / youth / adult / senior / adapted)',
        'disc_25_cond': 'At least five "direct" family members',
        'disc_25_desc': '25% discount applied to all family fees',
        'pay_fed': '€185 Sep / €185 Jan / €142 Apr',
        'pay_fed_fem': '€185 Sep / €175 Jan / €84 Apr',
        'pay_ext': '€90 October / €86 January',
        'pay_esc': '€185 Oct / €185 Jan / €108 Apr',
        'pay_esc_fem': '€185 Oct / €150 Jan / €74 Apr',
        'monthly_fed': '€46.54 / month x 11 months',
        'monthly_fed_fem': '€40.36 / month x 11 months',
        'monthly_ext': '€16 / month x 11 months',
        'monthly_esc': '€43.45 / month x 11 months',
        'monthly_esc_fem': '€37.18 / month x 11 months',
        'ph_name': 'Your full name',
        'ph_age': 'Your age',
        'ph_email': 'your@email.com',
        'ph_phone': 'Your phone number',
        'view_google_maps': 'View on Google Maps',
        'calendar_page_title': 'FCTT Calendar - AE Falcons',
        'calendar_header_p': 'Official competition and league schedule by matchday — 2026/2027 Season (FCTT · RTB · RFETM).',
        'calendar_box_info': '2026/2027 Season — Official FCTT, RTB Barcelona & RFETM / WTT competitions.',
        'calendar_official_link': 'View Official FCTT Source ↗',
        'cal_filter_all': 'All',
        'cal_filter_senior': 'Senior League',
        'cal_filter_vet': 'Veterans League',
        'cal_filter_open': 'Open BCN (RTB)',
        'cal_filter_promeses': 'Promeses / Women Cup',
        'cal_filter_fctt': 'FCTT / Catalonia',
        'cal_filter_rfetm': 'RFETM / National',
        'cal_show_past': 'Show past dates',
        'cal_col_scope': 'Scope / Category',
        'event_label': 'Competition / Event',
        'cal_empty': 'No events scheduled for this filter.',
        'cal_past_tag': 'Finished',
        'ppxtt_desc_solidari': 'Charity edition counting towards the PPXTT ranking.',
        'ppxtt_morning': 'Morning',
        'ppxtt_table_title': 'Schedule <span class="text-primary">2026-2027 Season</span>',
        'ppxtt_col_edition': 'Edition',
        'ppxtt_col_date': 'Date',
        'ppxtt_col_schedule': 'Schedule',
        'ppxtt_col_venue': 'Venue',
        'ppxtt_col_places': 'Spots',
        'ppxtt_no_upcoming': 'No upcoming tournaments scheduled.',
        'ppxtt_solidari_tag': 'Charity',
        'btn_standings_summary': 'Standings Summary',
        'btn_team_detail': 'Team Details',
        'summary_select_option': '📊 Standings Summary (14 Teams)',
        'summary_kicker': 'Club-Wide Overview · 2026-2027 Season',
        'summary_title': 'Standings <span class="text-primary">Summary</span>',
        'summary_subtitle': 'Current standings for all 14 AE Falcons Sabadell teams, win-loss balance, and last 5 matches form.',
        'summary_kpi_teams': 'Teams',
        'summary_kpi_top': 'Top 2 / Promotion',
        'summary_kpi_balance': 'Overall Record',
        'summary_kpi_winpct': 'Club Win Rate',
        'summary_col_team': 'Team / Category',
        'summary_col_pos': 'Position',
        'summary_col_pj': 'MP',
        'summary_col_w': 'W',
        'summary_col_d': 'T',
        'summary_col_l': 'L',
        'summary_col_pts': 'Pts',
        'summary_col_last5': 'Last 5',
        'summary_col_action': 'Detail',
        'summary_view_team': 'View team',
        'summary_zone_leader': '🏆 Leader · Promotion',
        'summary_zone_promo': '⬆️ Promotion / Play-Off',
        'summary_zone_relegation': '⬇️ Relegation zone',
        'summary_form_w': 'W',
        'summary_form_l': 'L',
        'summary_form_d': 'T',
        'summary_form_dir': 'Oldest → Latest',
        'summary_no_matches': 'No matches played',
        'summary_teams_count': 'teams',
        'summary_j_prefix': 'MD'
    }
};

const __langListeners = [];

function getCurrentLang() {
    const saved = localStorage.getItem('selectedLang') || localStorage.getItem('lang') || 'es';
    return translations[saved] ? saved : 'es';
}

function registerLangListener(fn) {
    if (typeof fn === 'function' && !__langListeners.includes(fn)) {
        __langListeners.push(fn);
    }
}

function translateTeamName(name, lang) {
    if (!name) return '';
    return t(name, lang);
}

function translateLocation(loc, lang) {
    const l = lang || getCurrentLang();
    const s = String(loc || '').trim();
    const lower = s.toLowerCase();
    if (lower.includes('local') || lower === 'home' || lower.includes('🏠')) return `🏠 ${t('local', l)}`;
    if (lower.includes('visit') || lower === 'away' || lower.includes('✈')) return `✈️ ${t('visitante', l)}`;
    if (lower.includes('descans') || lower === 'rest' || lower.includes('💤')) return `💤 ${t('status_rest', l)}`;
    return s;
}

function normalizeTeamKey(name) {
    return String(name || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[’‘´]/g, "'")
        .replace(/[“”]/g, '"')
        .replace(/\s+/g, ' ')
        .trim()
        .toUpperCase();
}

function deduplicateStandingsTable(leagueEl) {
    const tbody = leagueEl.querySelector('.standings-table tbody');
    if (!tbody || tbody.dataset.deduped === '1') return;
    tbody.dataset.deduped = '1';

    const rows = Array.from(tbody.querySelectorAll('tr'));
    const byKey = new Map();
    const toRemove = [];
    let mergedAny = false;

    rows.forEach((tr) => {
        const tds = tr.querySelectorAll('td');
        if (tds.length < 8) return;
        const key = normalizeTeamKey(tds[1].textContent);
        if (!key) return;
        if (!byKey.has(key)) {
            byKey.set(key, tr);
            return;
        }
        mergedAny = true;
        const target = byKey.get(key);
        const targetTds = target.querySelectorAll('td');
        for (let i = 2; i <= 7; i++) {
            const a = parseInt(targetTds[i].textContent.trim(), 10);
            const b = parseInt(tds[i].textContent.trim(), 10);
            if (!Number.isNaN(a) && !Number.isNaN(b)) {
                const sum = String(a + b);
                const strong = targetTds[i].querySelector('strong');
                if (strong) strong.textContent = sum;
                else targetTds[i].textContent = sum;
            }
        }
        if (tr.classList.contains('highlight')) target.classList.add('highlight');
        toRemove.push(tr);
    });

    if (!mergedAny) return;
    toRemove.forEach((tr) => tr.remove());

    const cleanRows = Array.from(tbody.querySelectorAll('tr'));
    cleanRows.sort((ra, rb) => {
        const ta = ra.querySelectorAll('td');
        const tb = rb.querySelectorAll('td');
        const ptsA = parseInt(ta[7]?.textContent.trim(), 10) || 0;
        const ptsB = parseInt(tb[7]?.textContent.trim(), 10) || 0;
        if (ptsB !== ptsA) return ptsB - ptsA;
        const pfA = parseInt(ta[5]?.textContent.trim(), 10) || 0;
        const pcA = parseInt(ta[6]?.textContent.trim(), 10) || 0;
        const pfB = parseInt(tb[5]?.textContent.trim(), 10) || 0;
        const pcB = parseInt(tb[6]?.textContent.trim(), 10) || 0;
        const diffDiff = (pfB - pcB) - (pfA - pcA);
        if (diffDiff !== 0) return diffDiff;
        return pfB - pfA;
    });
    cleanRows.forEach((tr, idx) => {
        const posTd = tr.querySelector('td');
        if (posTd) posTd.textContent = String(idx + 1);
        tbody.appendChild(tr);
    });
}

function translateTeamsPage(lang) {
    const l = lang || getCurrentLang();
    const teamSelect = document.getElementById('team-select');
    if (!teamSelect) return;

    document.querySelectorAll('#team-select optgroup').forEach(og => {
        const key = og.getAttribute('data-i18n-label');
        if (key) og.label = t(key, l);
    });

    document.querySelectorAll('.league-content').forEach(leagueEl => {
        deduplicateStandingsTable(leagueEl);
        // 1. Subtítulo de categoría "(Nombre Equipo - Grupo X)" en h2
        const h2Span = leagueEl.querySelector('h2 span.text-primary');
        if (h2Span) {
            if (!h2Span.dataset.origText) h2Span.dataset.origText = h2Span.textContent.trim();
            const m = h2Span.dataset.origText.match(/^\((.+?)\s*-\s*(?:Grupo|Grup|Group)\s+([^)]+)\)$/i);
            if (m) {
                h2Span.textContent = `(${translateTeamName(m[1].trim(), l)} - ${t('group_word', l)} ${m[2].trim()})`;
            }
        }

        // 2. Cabeceras de la tabla de clasificación
        const ths = leagueEl.querySelectorAll('.standings-table thead th');
        const colKeys = ['pos_header', 'team_header', 'ej_header', 'eg_header', 'ep_header', 'pf_header', 'pc_header', 'pts_header'];
        if (ths.length === colKeys.length) {
            ths.forEach((th, idx) => { th.textContent = t(colKeys[idx], l); });
        }

        // 3. Subtítulo "Partidos Nombre Equipo (Grupo X)"
        const matchesSub = leagueEl.querySelector('.matches-section > div span.text-gray');
        if (matchesSub) {
            if (!matchesSub.dataset.origText) matchesSub.dataset.origText = matchesSub.textContent.trim();
            const m = matchesSub.dataset.origText.match(/^(?:Partidos|Partits|Matches)\s+(.+?)\s*\((?:Grupo|Grup|Group)\s+([^)]+)\)$/i);
            if (m) {
                matchesSub.textContent = `${t('matches_word', l)} ${translateTeamName(m[1].trim(), l)} (${t('group_word', l)} ${m[2].trim()})`;
            }
        }

        // 4. Tarjetas de jornadas
        leagueEl.querySelectorAll('.matches-section .card').forEach(card => {
            const topRow = card.firstElementChild;
            if (topRow && topRow.children.length >= 2) {
                const jSpan = topRow.children[0];
                if (!jSpan.dataset.origText) jSpan.dataset.origText = jSpan.textContent.trim();
                jSpan.textContent = jSpan.dataset.origText.replace(/^(?:Jornada|Matchday)\b/i, t('jornada_word', l));

                const locSpan = topRow.children[1];
                if (!locSpan.dataset.origText) locSpan.dataset.origText = locSpan.textContent.trim();
                locSpan.textContent = translateLocation(locSpan.dataset.origText, l);
            }

            const bottomRow = card.children[2];
            if (bottomRow && bottomRow.children.length >= 2) {
                const statusSpan = bottomRow.children[1];
                if (!statusSpan.dataset.origText) statusSpan.dataset.origText = statusSpan.textContent.trim();
                const origLower = statusSpan.dataset.origText.toLowerCase();
                if (origLower.includes('finaliz') || origLower === 'finished') statusSpan.textContent = t('status_finished', l);
                else if (origLower.includes('pendent') || origLower.includes('pendient') || origLower === 'pending') statusSpan.textContent = t('status_pending', l);
                else if (origLower.includes('descans') || origLower === 'rest') statusSpan.textContent = t('status_rest', l);
            }

            const actaBtn = card.querySelector('.acta-btn');
            if (actaBtn) actaBtn.innerHTML = t('btn_view_acta', l);
        });
    });
}

function initI18n() {
    const langIcons = document.querySelectorAll('.lang-icon');
    const currentLang = getCurrentLang();

    applyLanguage(currentLang, false);

    if (!window.__i18nBound) {
        window.__i18nBound = true;
        langIcons.forEach(icon => {
            icon.addEventListener('click', (e) => {
                e.preventDefault();
                const lang = icon.getAttribute('data-lang') || (icon.title.includes('Catal') ? 'ca' : icon.title.includes('English') ? 'en' : 'es');
                if (lang && translations[lang]) {
                    localStorage.setItem('selectedLang', lang);
                    localStorage.setItem('lang', lang);
                    applyLanguage(lang, true);
                }
            });
        });
    }
}

function applyLanguage(lang, refreshDynamic = true) {
    const dict = translations[lang];
    if (!dict) return;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const val = dict[key];
        if (val === undefined) return;
        if ((el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') && el.hasAttribute('placeholder')) {
            el.placeholder = val;
        } else if (el.tagName === 'TITLE' || el.tagName === 'OPTION') {
            el.textContent = String(val).replace(/<[^>]*>/g, '');
        } else {
            el.innerHTML = val;
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key] !== undefined) el.placeholder = dict[key];
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        if (dict[key] !== undefined) el.title = dict[key];
    });

    document.querySelectorAll('[data-i18n-label]').forEach(el => {
        const key = el.getAttribute('data-i18n-label');
        if (dict[key] !== undefined) el.label = dict[key];
    });

    // Update active flag state
    document.querySelectorAll('.lang-icon').forEach(icon => {
        const iLang = icon.getAttribute('data-lang');
        if (iLang === lang) {
            icon.classList.add('active');
        } else {
            icon.classList.remove('active');
        }
    });

    document.documentElement.lang = lang;

    if (refreshDynamic) {
        if (document.getElementById('news-container')) renderNewsSection();
        if (document.querySelector('.squad-container')) renderSquads();
        if (document.getElementById('next-jornada-container')) renderNextJornadaPublic();
        if (document.getElementById('team-select')) translateTeamsPage(lang);
        if (typeof window.__refreshStandingsSummary === 'function') window.__refreshStandingsSummary(lang);
        if (typeof window.__refreshPlayerStats === 'function') window.__refreshPlayerStats(lang);
        if (typeof window.__refreshBalancePage === 'function') window.__refreshBalancePage(lang);
        if (typeof window.__refreshCampeonatoReus === 'function') window.__refreshCampeonatoReus(lang);
        const actaOverlay = document.getElementById('acta-modal-overlay');
        if (actaOverlay && actaOverlay.classList.contains('open') && window.__lastOpenActaMatch) {
            openActaModal(window.__lastOpenActaMatch);
        }
        __langListeners.forEach(fn => {
            try { fn(lang); } catch (e) { console.error(e); }
        });
    }

    if (typeof window.onLangChange === 'function') {
        window.onLangChange(lang);
    }
}

window.getCurrentLang = getCurrentLang;
window.registerLangListener = registerLangListener;
window.translateTeamName = translateTeamName;
window.translateLocation = translateLocation;

async function loadFirebaseScripts() {
    if (window.firebase && window.db) return true;
    
    function loadScript(src) {
        return new Promise((resolve, reject) => {
            if (document.querySelector(`script[src="${src}"]`)) {
                resolve();
                return;
            }
            const s = document.createElement('script');
            s.src = src;
            s.onload = resolve;
            s.onerror = reject;
            document.head.appendChild(s);
        });
    }
    
    try {
        await loadScript('https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js');
        await loadScript('https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore-compat.js');
        await loadScript('https://www.gstatic.com/firebasejs/10.7.1/firebase-auth-compat.js');
        await loadScript('js/firebase-config.js'); // Uses compat now
        return true;
    } catch (e) {
        console.error("Error cargando Firebase scripts", e);
        return false;
    }
}

function formatNewsDate(dateStr) {
    const m = String(dateStr || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? `${m[3]}/${m[2]}/${m[1]}` : String(dateStr || '');
}

function getNewsLocalizedField(field, lang) {
    if (!field) return '';
    if (typeof field === 'string') return field;
    return field[lang] || field.es || field.ca || field.en || '';
}

function getNewsImages(item) {
    if (item && Array.isArray(item.images) && item.images.length > 0) {
        return item.images.filter(Boolean);
    }
    return (item && item.image) ? [item.image] : [];
}

function formatNewsContentHtml(rawText) {
    const lines = String(rawText || '').split(/\r?\n/);
    const chunks = [];
    let listItems = [];

    const flushList = () => {
        if (listItems.length > 0) {
            chunks.push(`<ul class="news-results-list">${listItems.join('')}</ul>`);
            listItems = [];
        }
    };

    lines.forEach(line => {
        const trimmed = line.trim();
        if (!trimmed) return;
        const bulletMatch = trimmed.match(/^(?:[•·]|-)\s*(.+)$/);
        if (bulletMatch) {
            listItems.push(`<li>${escapeActaHtml(bulletMatch[1])}</li>`);
        } else {
            flushList();
            chunks.push(`<p>${escapeActaHtml(trimmed)}</p>`);
        }
    });
    flushList();
    return chunks.join('');
}

function getNewsExcerpt(rawText, maxLen = 160) {
    const firstPara = String(rawText || '')
        .split(/\r?\n/)
        .map(l => l.trim())
        .find(l => l && !/^(?:[•·]|-)\s*/.test(l)) || '';
    return firstPara.length > maxLen ? `${firstPara.slice(0, maxLen).trim()}...` : firstPara;
}

let activeNewsModalState = { images: [], index: 0 };

function ensureNewsModal() {
    let overlay = document.getElementById('news-modal-overlay');
    if (overlay) return overlay;

    overlay = document.createElement('div');
    overlay.id = 'news-modal-overlay';
    overlay.className = 'acta-modal-overlay news-modal-overlay';
    overlay.innerHTML = `
        <div class="acta-modal news-modal" role="dialog" aria-modal="true" aria-labelledby="news-modal-title">
            <div class="acta-modal-header">
                <div>
                    <div id="news-modal-date" class="news-date" style="margin-bottom:6px;"></div>
                    <h3 id="news-modal-title" style="margin:0; font-size:1.35rem; color:#fff; font-family:var(--font-heading);"></h3>
                </div>
                <button type="button" class="acta-modal-close" aria-label="Cerrar">&times;</button>
            </div>
            <div class="acta-modal-body news-modal-body">
                <div class="news-gallery-stage" id="news-gallery-stage">
                    <button type="button" class="news-gallery-nav news-gallery-prev" aria-label="Anterior">&#10094;</button>
                    <img id="news-gallery-main" class="news-gallery-main" src="" alt="">
                    <button type="button" class="news-gallery-nav news-gallery-next" aria-label="Siguiente">&#10095;</button>
                    <span id="news-gallery-counter" class="news-gallery-counter"></span>
                </div>
                <div id="news-gallery-thumbs" class="news-gallery-thumbs"></div>
                <div id="news-modal-article" class="news-modal-article news-body-rich"></div>
            </div>
        </div>
    `;
    document.body.appendChild(overlay);

    const closeModal = () => overlay.classList.remove('open');
    const stepPhoto = (delta) => {
        const imgs = activeNewsModalState.images;
        if (!imgs || imgs.length <= 1) return;
        const nextIdx = (activeNewsModalState.index + delta + imgs.length) % imgs.length;
        setNewsModalPhoto(nextIdx);
    };

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay || e.target.closest('.acta-modal-close')) {
            closeModal();
        }
    });
    overlay.querySelector('.news-gallery-prev').addEventListener('click', () => stepPhoto(-1));
    overlay.querySelector('.news-gallery-next').addEventListener('click', () => stepPhoto(1));

    document.addEventListener('keydown', (e) => {
        if (!overlay.classList.contains('open')) return;
        if (e.key === 'Escape') closeModal();
        else if (e.key === 'ArrowLeft') stepPhoto(-1);
        else if (e.key === 'ArrowRight') stepPhoto(1);
    });

    return overlay;
}

function setNewsModalPhoto(idx) {
    const overlay = document.getElementById('news-modal-overlay');
    if (!overlay) return;
    const imgs = activeNewsModalState.images;
    if (!imgs || imgs.length === 0) return;

    const safeIdx = Math.max(0, Math.min(idx, imgs.length - 1));
    activeNewsModalState.index = safeIdx;

    const mainImg = overlay.querySelector('#news-gallery-main');
    const counterEl = overlay.querySelector('#news-gallery-counter');
    mainImg.src = imgs[safeIdx];
    counterEl.textContent = `${safeIdx + 1} / ${imgs.length}`;

    overlay.querySelectorAll('.news-gallery-thumb').forEach((btn, i) => {
        btn.classList.toggle('active', i === safeIdx);
    });
}

function openNewsModal(newsItem, startIdx = 0) {
    const overlay = ensureNewsModal();
    const lang = getCurrentLang();
    const titleStr = getNewsLocalizedField(newsItem.title, lang);
    const contentStr = getNewsLocalizedField(newsItem.content, lang);
    const imgs = getNewsImages(newsItem);

    activeNewsModalState = { images: imgs, index: 0 };

    overlay.querySelector('#news-modal-date').textContent = formatNewsDate(newsItem.date);
    overlay.querySelector('#news-modal-title').textContent = titleStr;
    overlay.querySelector('#news-gallery-main').alt = titleStr;
    overlay.querySelector('#news-modal-article').innerHTML = formatNewsContentHtml(contentStr);

    const stageEl = overlay.querySelector('#news-gallery-stage');
    const thumbsEl = overlay.querySelector('#news-gallery-thumbs');
    const prevBtn = overlay.querySelector('.news-gallery-prev');
    const nextBtn = overlay.querySelector('.news-gallery-next');
    const counterEl = overlay.querySelector('#news-gallery-counter');

    if (imgs.length === 0) {
        stageEl.style.display = 'none';
        thumbsEl.style.display = 'none';
    } else {
        stageEl.style.display = 'flex';
        const showControls = imgs.length > 1;
        prevBtn.style.display = showControls ? 'flex' : 'none';
        nextBtn.style.display = showControls ? 'flex' : 'none';
        counterEl.style.display = showControls ? 'inline-block' : 'none';

        if (showControls) {
            thumbsEl.style.display = 'grid';
            thumbsEl.innerHTML = imgs.map((src, i) => `
                <button type="button" class="news-gallery-thumb${i === 0 ? ' active' : ''}" data-index="${i}" aria-label="Foto ${i + 1}">
                    <img src="${escapeActaHtml(src)}" alt="${escapeActaHtml(titleStr)} (${i + 1})">
                </button>
            `).join('');
            thumbsEl.querySelectorAll('.news-gallery-thumb').forEach(btn => {
                btn.addEventListener('click', () => {
                    setNewsModalPhoto(parseInt(btn.getAttribute('data-index'), 10) || 0);
                });
            });
        } else {
            thumbsEl.style.display = 'none';
            thumbsEl.innerHTML = '';
        }
        setNewsModalPhoto(startIdx);
    }

    overlay.classList.add('open');
}

async function renderNewsSection() {
    const container = document.getElementById('news-container');
    if (!container) return;

    const lang = getCurrentLang();
    const localNews = (typeof mockData !== 'undefined' && Array.isArray(mockData.news)) ? mockData.news : [];
    const mergedMap = new Map();
    localNews.forEach(item => {
        if (item) mergedMap.set(String(item.id ?? Math.random()), item);
    });

    try {
        const res = await fetch('data/noticias.json', { cache: 'no-store' });
        if (res.ok) {
            const jsonData = await res.json();
            const jsonNews = Array.isArray(jsonData.noticias) ? jsonData.noticias : [];
            jsonNews.forEach(item => {
                if (!item) return;
                const key = String(item.id ?? Math.random());
                if (!mergedMap.has(key)) {
                    const imgs = Array.isArray(item.imagenes) && item.imagenes.length > 0
                        ? item.imagenes.filter(Boolean)
                        : (item.imagen ? [item.imagen] : []);
                    mergedMap.set(key, {
                        id: item.id,
                        date: item.fecha,
                        title: { es: item.titulo, ca: item.titulo, en: item.titulo },
                        content: { es: item.contenido || item.resumen || '', ca: item.contenido || item.resumen || '', en: item.contenido || item.resumen || '' },
                        image: imgs[0] || '',
                        images: imgs,
                        category: item.categoria || '',
                        sourceUrl: item.fuente_url || '',
                        sourceName: item.fuente_nombre || '',
                    });
                }
            });
        }
    } catch (e) {
        console.warn("No se pudo cargar data/noticias.json:", e);
    }

    try {
        const loaded = await loadFirebaseScripts();
        if (loaded && window.db) {
            const querySnapshot = await window.db.collection("news").get();
            querySnapshot.docs.forEach(doc => {
                const data = { id: doc.id, ...doc.data() };
                mergedMap.set(String(data.id), data);
            });
        }
    } catch (e) {
        console.warn("Firebase no disponible en noticias, usando datos locales.", e);
    }

    const news = Array.from(mergedMap.values());
    if (news.length === 0) {
        container.innerHTML = `<p class="text-gray" style="text-align:center;">${t('no_news_available')}</p>`;
        return;
    }

    const latestNews = news.slice().sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3);
    const isSingle = latestNews.length === 1;

    if (isSingle) {
        const n = latestNews[0];
        const titleStr = getNewsLocalizedField(n.title, lang);
        const contentStr = getNewsLocalizedField(n.content, lang);
        const imgs = getNewsImages(n);
        const coverSrc = imgs[0] || '';
        const galleryLabel = imgs.length > 1
            ? `${t('news_view_gallery')} (${imgs.length} ${t('news_photos_word')})`
            : t('read_more');

        container.innerHTML = `
            <article class="card news-card news-card-featured" data-news-idx="0">
                <div class="news-featured-media">
                    <div class="news-cover-wrap" role="button" tabindex="0" aria-label="${escapeActaHtml(t('news_view_gallery'))}">
                        <img class="news-cover-img" src="${escapeActaHtml(coverSrc)}" alt="${escapeActaHtml(titleStr)}">
                        ${imgs.length > 1 ? `<span class="news-photo-badge">${imgs.length} ${escapeActaHtml(t('news_photos_word'))}</span>` : ''}
                    </div>
                    ${imgs.length > 1 ? `
                        <div class="news-thumbs">
                            ${imgs.map((src, i) => `
                                <button type="button" class="news-thumb${i === 0 ? ' active' : ''}" data-thumb-idx="${i}" aria-label="Foto ${i + 1}">
                                    <img src="${escapeActaHtml(src)}" alt="${escapeActaHtml(titleStr)} (${i + 1})">
                                </button>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
                <div class="news-featured-body">
                    <div class="news-date">${escapeActaHtml(formatNewsDate(n.date))}</div>
                    <h3 class="news-title">${escapeActaHtml(titleStr)}</h3>
                    <div class="news-body-rich">${formatNewsContentHtml(contentStr)}</div>
                    <div class="news-actions">
                        <button type="button" class="btn btn-outline news-gallery-btn">${escapeActaHtml(galleryLabel)}</button>
                    </div>
                </div>
            </article>
        `;

        const cardEl = container.querySelector('.news-card-featured');
        const coverWrap = cardEl.querySelector('.news-cover-wrap');
        const coverImg = cardEl.querySelector('.news-cover-img');
        const galleryBtn = cardEl.querySelector('.news-gallery-btn');
        let activeIdx = 0;

        const openAtActive = () => openNewsModal(n, activeIdx);
        coverWrap.addEventListener('click', openAtActive);
        coverWrap.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openAtActive();
            }
        });
        galleryBtn.addEventListener('click', openAtActive);

        cardEl.querySelectorAll('.news-thumb').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-thumb-idx'), 10) || 0;
                activeIdx = idx;
                coverImg.src = imgs[idx];
                cardEl.querySelectorAll('.news-thumb').forEach((b, i) => b.classList.toggle('active', i === idx));
            });
            btn.addEventListener('dblclick', () => {
                const idx = parseInt(btn.getAttribute('data-thumb-idx'), 10) || 0;
                openNewsModal(n, idx);
            });
        });
        return;
    }

    container.innerHTML = latestNews.map((n, cardIdx) => {
        const titleStr = getNewsLocalizedField(n.title, lang);
        const contentStr = getNewsLocalizedField(n.content, lang);
        const imgs = getNewsImages(n);
        const coverSrc = imgs[0] || '';
        const mediaHtml = coverSrc
            ? `
                <div class="news-cover-wrap news-cover-compact" role="button" tabindex="0">
                    <img class="news-cover-img" src="${escapeActaHtml(coverSrc)}" alt="${escapeActaHtml(titleStr)}">
                    ${imgs.length > 1 ? `<span class="news-photo-badge">${imgs.length} ${escapeActaHtml(t('news_photos_word'))}</span>` : ''}
                </div>
            `
            : `
                <div class="news-cover-wrap news-cover-compact" role="button" tabindex="0" style="display:flex; align-items:center; justify-content:center; padding:20px; background:linear-gradient(135deg,#0f172a,#1e293b); text-align:center;">
                    <span style="font-family:var(--font-heading); color:#e2e8f0; text-transform:uppercase; letter-spacing:1px; font-size:1rem;">${escapeActaHtml(n.category || 'AE Falcons Sabadell')}</span>
                </div>
            `;
        return `
            <article class="card news-card" data-news-idx="${cardIdx}">
                ${mediaHtml}
                ${imgs.length > 1 ? `
                    <div class="news-thumbs news-thumbs-compact">
                        ${imgs.slice(0, 5).map((src, i) => `
                            <button type="button" class="news-thumb${i === 0 ? ' active' : ''}" data-thumb-idx="${i}" aria-label="Foto ${i + 1}">
                                <img src="${escapeActaHtml(src)}" alt="${escapeActaHtml(titleStr)} (${i + 1})">
                            </button>
                        `).join('')}
                    </div>
                ` : ''}
                <div class="news-card-body">
                    <div class="news-date">${escapeActaHtml(formatNewsDate(n.date))}</div>
                    <h3 class="news-title">${escapeActaHtml(titleStr)}</h3>
                    <p class="news-excerpt">${escapeActaHtml(getNewsExcerpt(contentStr))}</p>
                    <button type="button" class="btn btn-outline news-read-btn">${escapeActaHtml(t('read_more'))}</button>
                </div>
            </article>
        `;
    }).join('');

    container.querySelectorAll('.news-card').forEach(cardEl => {
        const cardIdx = parseInt(cardEl.getAttribute('data-news-idx'), 10) || 0;
        const item = latestNews[cardIdx];
        if (!item) return;

        cardEl.querySelector('.news-cover-wrap').addEventListener('click', () => openNewsModal(item, 0));
        cardEl.querySelector('.news-read-btn').addEventListener('click', () => openNewsModal(item, 0));
        cardEl.querySelectorAll('.news-thumb').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-thumb-idx'), 10) || 0;
                openNewsModal(item, idx);
            });
        });
    });
}

function getPlayerStats(player, teamName, rankingsData) {
    if (!rankingsData) {
        if (typeof mockData !== 'undefined' && mockData.rankings) {
            rankingsData = mockData.rankings;
        } else {
            return null;
        }
    }
    
    const normalize = (str) => str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
    const espLic = player.n_ficha_esp ? String(player.n_ficha_esp) : null;
    const catLic = player.n_ficha_cat ? String(player.n_ficha_cat) : null;
    const normName = player.name ? normalize(player.name) : '';

    let rankingsMatch = (espLic ? rankingsData[espLic] : null) || (catLic ? rankingsData[catLic] : null);
    
    if (!rankingsMatch && normName) {
        if (rankingsData[normName]) {
            rankingsMatch = rankingsData[normName];
        } else {
            const keys = Object.keys(rankingsData);
            const matchingKey = keys.find(k => {
                const normK = normalize(k);
                return normK.includes(normName) || normName.includes(normK);
            });
            if (matchingKey) rankingsMatch = rankingsData[matchingKey];
        }
    }

    if (!rankingsMatch) return null;
    if (teamName && rankingsMatch[teamName]) return rankingsMatch[teamName];
    
    const values = Object.values(rankingsMatch);
    return values.length > 0 ? values[0] : null;
}

function calculateCategory(birthday) {
    if (!birthday) return 'N/A';
    const birthYear = new Date(birthday).getFullYear();
    const currentYear = new Date().getFullYear(); // 2026
    const ageForCategory = (currentYear - birthYear) - 1;

    if (ageForCategory <= 10) {
        if (ageForCategory <= 8) return t('cat_benj'); 
        return birthYear === 2016 ? t('cat_ben1') : t('cat_ben2');
    }
    if (ageForCategory <= 12) return birthYear === 2014 ? t('cat_ale1') : t('cat_ale2');
    if (ageForCategory <= 14) return birthYear === 2012 ? t('cat_inf1') : t('cat_inf2');
    if (ageForCategory <= 16) return birthYear === 2010 ? t('cat_cad1') : t('cat_cad2');
    if (ageForCategory <= 18) return birthYear === 2008 ? t('cat_juv1') : t('cat_juv2');
    if (ageForCategory <= 21) {
        if (birthYear === 2006) return t('cat_s21_1');
        if (birthYear === 2005) return t('cat_s21_2');
        return t('cat_s21_3');
    }
    if (ageForCategory < 39) return t('cat_senior');
    if (ageForCategory < 50) return t('cat_vet40');
    if (ageForCategory < 60) return t('cat_vet50');
    if (ageForCategory < 70) return t('cat_vet60');
    return t('cat_vet70');
}

async function renderSquads() {
    const containers = document.querySelectorAll('.squad-container');
    if (containers.length === 0) return;

    const lang = getCurrentLang();
    let users = [];
    let rankingsData = null;

    try {
        const loaded = await loadFirebaseScripts();
        if (loaded && window.db) {
            const uSnap = await window.db.collection("users").get();
            users = uSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            
            const rSnap = await window.db.collection("settings").doc("rankings").get();
            if (rSnap.exists) rankingsData = rSnap.data();
        } else {
            throw new Error('No db');
        }
    } catch (e) {
        console.warn("Firebase no disponible en squads, usando local", e);
        users = (typeof mockData !== 'undefined' && mockData.users) ? mockData.users : [];
    }

    containers.forEach(container => {
        const teamName = container.getAttribute('data-team');
        const players = users.filter(u => u.role === 'player' && u.team === teamName);
        
        if (players.length === 0) {
            container.innerHTML = '';
            return;
        }

        let html = `
            <div style="margin-top: 30px; border-top: 1px solid #333; padding-top: 25px;">
                <h4 style="color: var(--color-primary); font-family: var(--font-heading); text-transform: uppercase; font-size: 1.1rem; margin-bottom: 20px;">
                    ${t('squad_title')}
                </h4>
                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 15px;">
        `;

        players.forEach(p => {
            const stats = getPlayerStats(p, teamName, rankingsData);
            const category = calculateCategory(p.birthday);
            html += `
                <div class="card" style="padding: 15px; background: rgba(255,255,255,0.03); border: 1px solid #222; border-radius: 8px;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 5px;">
                        <div style="font-weight: 500; color: white;">${p.name}</div>
                        <span style="font-size: 0.65rem; background: rgba(255,255,255,0.1); padding: 2px 5px; border-radius: 4px; color: var(--color-primary); font-weight: bold;">${category}</span>
                    </div>
                    ${stats ? `
                        <div style="display: flex; align-items: center; gap: 10px; margin-top: 8px;">
                            <span style="font-size: 1.1rem; font-weight: bold; color: #4caf50;">${stats.pct}</span>
                            <div style="font-size: 0.75rem; color: #888; line-height: 1.2;">
                                <div>${stats.pg} ${t('won_short')}</div>
                                <div>${stats.pj} ${t('played_short')}</div>
                            </div>
                        </div>
                    ` : `
                        <div style="font-size: 0.7rem; color: #555; margin-top: 8px;">${t('no_recent_data')}</div>
                    `}
                </div>
            `;
        });

        html += `</div></div>`;
        container.innerHTML = html;
    });
}

async function renderNextJornadaPublic() {
    const container = document.getElementById('next-jornada-container');
    if (!container) return;
    
    // Attempt to sync from Firebase if we have the configuration
    if (window.db && typeof window.syncDataFromFirebase === 'function') {
        await window.syncDataFromFirebase();
    }
    
    const calendar = (typeof mockData !== 'undefined' && mockData.calendar) ? mockData.calendar : [];
    
    const summaryTeams = [
        'Primera Nacional Masculina', 'Tercera Nacional Masculina',
        'División de Honor Femenina', 'Primera Nacional Femenina',
        'Preferente', '2ª A "A"', '2ª A "B"', '2ª B',
        '3ª A "A"', '3ª A "B"', 'Primera Comarcal', 'Segunda Comarcal',
        '3ª B de Veteranos', '4ª C de Veteranos'
    ];
    
    let html = '';

    // Sort teams to ensure consistency
    summaryTeams.forEach(tn => {
        const nextMatch = calendar.filter(m => m.team === tn && !m.played)
                          .sort((a,b) => new Date(a.date) - new Date(b.date))
                          .find(m => new Date(m.date) >= new Date().setHours(0,0,0,0));
        
        const displayTeamName = translateTeamName(tn);

        if (!nextMatch || nextMatch.location === 'Descansa') {
            const jBadge = nextMatch && nextMatch.jornada
                ? String(nextMatch.jornada).replace(/^(?:Jornada|Matchday)\b/i, t('jornada_word'))
                : '';
            html += `
                <div class="team-block">
                    <div style="margin-bottom: 20px; border-bottom: 1px solid #333; padding-bottom: 15px;">
                        <h2 class="font-heading" style="margin: 0; font-size: 1.4rem; color: #fff;">
                            ${displayTeamName}
                        </h2>
                    </div>
                    <div class="match-info" style="padding: 0 10px;">
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                ${jBadge ? `<span class="badge badge-jornada" style="margin-right: 10px;">${jBadge}</span>` : ''}
                                <span style="color: #aaa; font-size: 1rem;">${t('rest_round_msg')}</span>
                            </div>
                            <span style="text-transform: uppercase; font-size: 0.8rem; letter-spacing: 1px; color: #90caf9; font-weight: 700;">
                                ${translateLocation('Descansa')}
                            </span>
                        </div>
                    </div>
                </div>
            `;
            return;
        }

        const jText = nextMatch.jornada ? String(nextMatch.jornada).replace(/^(?:Jornada|Matchday)\b/i, t('jornada_word')) : '---';

        html += `
            <div class="team-block">
                <div style="margin-bottom: 20px; border-bottom: 1px solid #333; padding-bottom: 15px;">
                    <h2 class="font-heading" style="margin: 0; font-size: 1.4rem; color: #fff;">
                        ${displayTeamName}
                    </h2>
                </div>
                
                <div class="match-info" style="padding: 0 10px;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
                        <div>
                            <span class="badge badge-jornada" style="margin-right: 10px;">
                                ${jText}
                            </span>
                            <span style="color: #888; font-size: 0.9rem; font-weight: 500;">
                                <i class="far fa-calendar-alt" style="margin-right: 5px;"></i> ${nextMatch.date} 
                                ${nextMatch.time ? `<i class="far fa-clock" style="margin-left: 10px; margin-right: 5px;"></i> ${nextMatch.time}h` : ''}
                            </span>
                        </div>
                        <span style="text-transform: uppercase; font-size: 0.75rem; letter-spacing: 1px; color: ${nextMatch.location === 'Local' ? 'var(--color-primary)' : '#888'}; font-weight: 700;">
                            ${translateLocation(nextMatch.location)}
                        </span>
                    </div>
                    
                    <div style="font-size: 1.2rem; color: white; font-weight: 700; line-height: 1.3; margin-bottom: 8px; font-family: var(--font-heading); letter-spacing: 0.5px;">
                        ${nextMatch.location === 'Local' ? `FALCONS SABADELL <span style="color:var(--color-primary); margin: 0 10px;">VS</span> ${nextMatch.opponent}` : `${nextMatch.opponent} <span style="color:var(--color-primary); margin: 0 10px;">VS</span> FALCONS SABADELL`}
                    </div>
                    <div style="color: #666; font-size: 0.85rem; display: flex; align-items: center; gap: 8px;">
                        <i class="fas fa-map-marker-alt" style="color: #444;"></i> 
                        <span>${nextMatch.venue || (nextMatch.location === 'Local' ? 'Sabadell (Can Balsach)' : t('to_confirm'))}</span>
                    </div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html || `<div class="text-center text-gray" style="padding: 100px 20px; background: var(--color-bg-card); border-radius: 8px;">
        <i class="fas fa-calendar-times" style="font-size: 3rem; margin-bottom: 20px; opacity: 0.3;"></i>
        <p style="font-size: 1.2rem;">${t('no_jornadas')}</p>
    </div>`;
}

function t(key, lang) {
    const l = lang || getCurrentLang();
    if (translations[l] && translations[l][key] !== undefined) return translations[l][key];
    if (translations.es && translations.es[key] !== undefined) return translations.es[key];
    return key;
}

// Global scope for dashboard
window.t = t;

// =========================================================================
// Actas Oficiales de Partidos (Modal en teams.html)
// =========================================================================
const TEAM_LEAGUE_ID_MAP = {
    'Primera Nacional Masculina': 'league-primn',
    'Tercera Nacional Masculina': 'league-termn',
    'División de Honor Femenina': 'league-dhf',
    'Primera Nacional Femenina': 'league-primf',
    'Preferente': 'league-pref',
    '2ª A "A"': 'league-segaa',
    '2ª A "B"': 'league-segab',
    '2ª B': 'league-segb',
    '3ª A "A"': 'league-teraa',
    '3ª A "B"': 'league-terab',
    'Primera Comarcal': 'league-primc',
    'Segunda Comarcal': 'league-segc',
    '3ª B de Veteranos': 'league-vet3b',
    '4ª C de Veteranos': 'league-vet4c'
};

function escapeActaHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function ensureActaModal() {
    let overlay = document.getElementById('acta-modal-overlay');
    if (overlay) return overlay;

    overlay = document.createElement('div');
    overlay.id = 'acta-modal-overlay';
    overlay.className = 'acta-modal-overlay';
    overlay.innerHTML = `
        <div class="acta-modal" role="dialog" aria-modal="true" aria-labelledby="acta-modal-title">
            <div class="acta-modal-header">
                <div>
                    <div id="acta-modal-subtitle" style="font-size:0.78rem; text-transform:uppercase; letter-spacing:1px; color:var(--color-primary); font-weight:600;"></div>
                    <h3 id="acta-modal-title" class="font-heading" style="margin:4px 0 0; font-size:1.35rem; color:#fff;">${t('acta_modal_default_title')}</h3>
                </div>
                <button type="button" class="acta-modal-close" aria-label="${t('acta_close')}">&times;</button>
            </div>
            <div class="acta-modal-body" id="acta-modal-body"></div>
        </div>
    `;
    document.body.appendChild(overlay);

    const close = () => {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    };
    overlay.querySelector('.acta-modal-close').addEventListener('click', close);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) close();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('open')) close();
    });

    return overlay;
}

function openActaModal(match) {
    if (!match || !match.acta) return;
    window.__lastOpenActaMatch = match;
    const acta = match.acta;
    const overlay = ensureActaModal();
    const subtitleEl = document.getElementById('acta-modal-subtitle');
    const titleEl = document.getElementById('acta-modal-title');
    const bodyEl = document.getElementById('acta-modal-body');

    const closeBtnEl = overlay.querySelector('.acta-modal-close');
    if (closeBtnEl) closeBtnEl.setAttribute('aria-label', t('acta_close'));

    const isWin = (() => {
        const res = String(match.result || '').split('-').map(Number);
        return res.length === 2 && res[0] > res[1];
    })();
    const scoreColor = isWin ? '#4CAF50' : '#f44336';
    const condIcon = translateLocation(acta.condicion);
    const dateParts = String(acta.fecha || '').split('-');
    const dateLabel = dateParts.length === 3 ? `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}` : (acta.fecha || '');

    let displayCat = acta.categoria || translateTeamName(match.team);
    const catMatch = String(displayCat || '').match(/^(.+?)\s*-\s*(?:Grupo|Grup|Group)\s+(.+)$/i);
    if (catMatch) {
        displayCat = `${translateTeamName(catMatch[1].trim())} - ${t('group_word')} ${catMatch[2].trim()}`;
    }

    subtitleEl.textContent = `${displayCat} · ${t('acta_season')} ${acta.temporada || '2026-2027'}`;
    titleEl.textContent = `${t('acta_title_prefix')} ${acta.jornada}`;

    const falconsIsLocal = acta.condicion === 'Local';
    const renderLineup = (players) => (players || []).map(p => `
        <div class="acta-player-row">
            <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                <span class="acta-letter">${escapeActaHtml(p.letra)}</span>
                <span style="color:#eee; font-weight:500;">${escapeActaHtml(p.nombre)}</span>
            </div>
            <span class="acta-license">Lic. ${escapeActaHtml(p.licencia)}</span>
        </div>
    `).join('');

    const rowsHtml = (acta.encuentros || []).map(enc => {
        const wonEnc = Number(enc.sets_falcons) > Number(enc.sets_rival);
        const setColor = wonEnc ? '#4CAF50' : '#f44336';
        const isDoubles = String(enc.tipo || '').toLowerCase().includes('dobl');
        const typeLabel = isDoubles ? t('acta_type_doubles') : t('acta_type_single');
        const chips = (enc.parciales || []).map(par => `<span class="acta-set-chip">${escapeActaHtml(par)}</span>`).join('');
        return `
            <tr>
                <td style="text-align:center; color:#888; font-weight:600;">${escapeActaHtml(enc.orden)}</td>
                <td><span class="acta-type-badge${isDoubles ? ' is-doubles' : ''}">${escapeActaHtml(typeLabel)}</span></td>
                <td style="color:#fff; font-weight:500;">${escapeActaHtml(enc.jugador_falcons)}</td>
                <td><div class="acta-sets-wrap">${chips}</div></td>
                <td style="text-align:center; font-weight:700; font-size:0.95rem; color:${setColor}; white-space:nowrap;">${escapeActaHtml(enc.sets_falcons)} - ${escapeActaHtml(enc.sets_rival)}</td>
                <td style="color:#ccc;">${escapeActaHtml(enc.jugador_rival)}</td>
                <td style="text-align:center; font-weight:600; color:#ddd; white-space:nowrap;">${escapeActaHtml(enc.marcador_acumulado)}</td>
            </tr>
        `;
    }).join('');

    bodyEl.innerHTML = `
        <div class="acta-scoreboard">
            <div class="acta-team-name${falconsIsLocal ? ' is-falcons' : ''}">${escapeActaHtml(acta.local)}</div>
            <div class="acta-score-big" style="color:${scoreColor};">${escapeActaHtml(acta.marcador_global)}</div>
            <div class="acta-team-name${!falconsIsLocal ? ' is-falcons' : ''}">${escapeActaHtml(acta.visitante)}</div>
        </div>

        <div class="acta-meta-bar">
            <span>📅 <strong>${escapeActaHtml(dateLabel)}</strong> · ${escapeActaHtml(acta.hora || '')}</span>
            <span>${condIcon}</span>
            <span>📍 ${escapeActaHtml(acta.pabellon || match.venue || '')}</span>
            <span>⚖️ ${t('acta_referee')}: <strong>${escapeActaHtml(acta.arbitro || '-')}</strong></span>
        </div>

        <div class="acta-lineups">
            <div class="acta-lineup-card">
                <h4>${t('acta_lineup_falcons')}</h4>
                ${renderLineup(acta.alineacion_falcons)}
            </div>
            <div class="acta-lineup-card">
                <h4>${t('acta_lineup_rival')}</h4>
                ${renderLineup(acta.alineacion_rival)}
            </div>
        </div>

        <div class="acta-table-wrap">
            <table class="acta-table">
                <thead>
                    <tr>
                        <th style="text-align:center;">#</th>
                        <th>${t('acta_col_type')}</th>
                        <th>${t('acta_col_falcons_player')}</th>
                        <th>${t('acta_col_sets_detail')}</th>
                        <th style="text-align:center;">${t('acta_col_sets')}</th>
                        <th>${t('acta_col_rival_player')}</th>
                        <th style="text-align:center;">${t('acta_col_global')}</th>
                    </tr>
                </thead>
                <tbody>
                    ${rowsHtml}
                </tbody>
            </table>
        </div>

        ${acta.totales ? `
        <div class="acta-totals">
            <span>🏓 ${t('acta_total_games')}: <strong style="color:#fff;">${escapeActaHtml(acta.totales.juegos)}</strong></span>
            <span>🎯 ${t('acta_total_points')}: <strong style="color:#fff;">${escapeActaHtml(acta.totales.puntos)}</strong></span>
        </div>` : ''}
    `;

    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function initMatchActas() {
    const calendar = (typeof mockData !== 'undefined' && Array.isArray(mockData.calendar))
        ? mockData.calendar
        : (typeof defaultCalendar !== 'undefined' && Array.isArray(defaultCalendar) ? defaultCalendar : []);

    const matchesWithActa = calendar.filter(m => m && m.acta);
    if (matchesWithActa.length === 0) return;

    matchesWithActa.forEach(match => {
        const leagueId = TEAM_LEAGUE_ID_MAP[match.team];
        if (!leagueId) return;
        const leagueEl = document.getElementById(leagueId);
        if (!leagueEl) return;

        const cards = leagueEl.querySelectorAll('.matches-section .card');
        const targetPrefix = String(match.jornada || '').trim().toLowerCase();
        const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
        const targetOpp = norm(match.opponent);

        cards.forEach(card => {
            if (card.dataset.actaBound === '1') return;
            const firstSpan = card.querySelector('span');
            if (!firstSpan) return;
            const spanText = firstSpan.textContent.trim().toLowerCase();
            if (!(spanText === targetPrefix || spanText.startsWith(targetPrefix + ' ') || spanText.startsWith(targetPrefix + '•'))) {
                return;
            }
            // Si hay varios partidos en la misma jornada (ej. concentraciones de 1ª Nacional Femenina), verificar rival
            const strongEl = card.querySelector('strong');
            if (strongEl && targetOpp) {
                const cardOpp = norm(strongEl.textContent);
                if (cardOpp && !cardOpp.includes(targetOpp) && !targetOpp.includes(cardOpp)) {
                    return;
                }
            }

            card.dataset.actaBound = '1';
            card.classList.add('has-acta');

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'acta-btn';
            btn.innerHTML = t('btn_view_acta');
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                openActaModal(match);
            });
            card.appendChild(btn);

            card.addEventListener('click', () => openActaModal(match));
        });
    });
}

window.openActaModal = openActaModal;

// =========================================================================
// Estadísticas de Jugadores (Calculadas dinámicamente desde las actas)
// =========================================================================
function computeTeamPlayerStats(matchesWithActa) {
    const playersMap = new Map();
    const licenseToKey = new Map();
    const normPlayerKey = (s) => String(s || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/\s+/g, ' ')
        .trim()
        .toUpperCase();

    matchesWithActa.forEach(match => {
        const acta = match.acta;
        if (!acta || !Array.isArray(acta.encuentros)) return;

        // Mapa de licencias y nombres de la alineación de Falcons en esta acta
        const lineupByLetter = {};
        const lineupByName = {};
        (acta.alineacion_falcons || []).forEach(p => {
            if (p.letra) lineupByLetter[String(p.letra).trim().toUpperCase()] = p;
            if (p.nombre) lineupByName[normPlayerKey(p.nombre)] = p;
        });

        acta.encuentros.forEach(enc => {
            const tipo = String(enc.tipo || '').toLowerCase();
            if (tipo.includes('dobl')) return; // Solo individuales

            const rawName = String(enc.jugador_falcons || '').trim();
            const letterMatch = rawName.match(/\(([A-Z])(?:\s*\([^)]*\))?\)\s*$/i);
            const letter = letterMatch ? letterMatch[1].toUpperCase() : '';
            const cleanName = rawName.replace(/\s*\([A-Z](?:\s*\([^)]*\))?\)\s*$/i, '').trim();

            const lineupInfo = lineupByName[normPlayerKey(cleanName)] || lineupByLetter[letter] || null;
            const canonicalName = lineupInfo ? lineupInfo.nombre : cleanName;
            const rawLic = lineupInfo && lineupInfo.licencia ? String(lineupInfo.licencia).trim() : '';
            const license = rawLic || '-';
            const cleanLicense = /^\d+$/.test(rawLic) ? rawLic : '';
            const nameKey = normPlayerKey(canonicalName);
            const key = (cleanLicense && licenseToKey.get(cleanLicense)) || nameKey;
            if (!key) return;
            if (cleanLicense && !licenseToKey.has(cleanLicense)) {
                licenseToKey.set(cleanLicense, key);
            }

            if (!playersMap.has(key)) {
                playersMap.set(key, {
                    name: canonicalName,
                    license: license,
                    pj: 0,
                    pg: 0,
                    pp: 0,
                    juegosFavor: 0,
                    juegosContra: 0,
                    puntosFavor: 0,
                    puntosContra: 0,
                    history: []
                });
            }

            const p = playersMap.get(key);
            if (p.license === '-' && license !== '-') p.license = license;

            const sf = Number(enc.sets_falcons) || 0;
            const sr = Number(enc.sets_rival) || 0;
            const won = sf > sr;

            p.pj += 1;
            if (won) p.pg += 1;
            else p.pp += 1;
            p.juegosFavor += sf;
            p.juegosContra += sr;

            const parciales = Array.isArray(enc.parciales) ? enc.parciales : [];
            parciales.forEach(par => {
                const nums = String(par).split('-').map(Number);
                if (nums.length === 2 && !isNaN(nums[0]) && !isNaN(nums[1])) {
                    p.puntosFavor += nums[0];
                    p.puntosContra += nums[1];
                }
            });

            const clubRival = acta.condicion === 'Local' ? acta.visitante : acta.local;
            p.history.push({
                jornada: Number(acta.jornada) || 0,
                fecha: acta.fecha || match.date || '',
                clubRival: clubRival || match.opponent || '',
                condicion: acta.condicion || match.location || '',
                jugadorFalcons: rawName,
                jugadorRival: String(enc.jugador_rival || ''),
                parciales: parciales,
                setsFalcons: sf,
                setsRival: sr,
                won: won
            });
        });
    });

    const list = Array.from(playersMap.values());
    list.forEach(p => {
        p.pct = p.pj > 0 ? Math.round((p.pg / p.pj) * 100) : 0;
        p.juegosDif = p.juegosFavor - p.juegosContra;
        p.puntosDif = p.puntosFavor - p.puntosContra;
        p.history.sort((a, b) => b.jornada - a.jornada || b.fecha.localeCompare(a.fecha));
    });

    list.sort((a, b) =>
        b.pct - a.pct ||
        b.pg - a.pg ||
        b.juegosDif - a.juegosDif ||
        b.puntosDif - a.puntosDif ||
        a.name.localeCompare(b.name)
    );

    return list;
}

function formatDiffHtml(diff) {
    if (diff > 0) return `<span class="stats-diff-pos">+${diff}</span>`;
    if (diff < 0) return `<span class="stats-diff-neg">${diff}</span>`;
    return `<span class="stats-diff-zero">0</span>`;
}

function formatIsoShortDate(iso) {
    const parts = String(iso || '').split('-');
    return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : (iso || '');
}

function renderPlayerDetailPanel(container, player) {
    container._activePlayer = player;
    const totalJuegos = player.juegosFavor + player.juegosContra;
    const totalPuntos = player.puntosFavor + player.puntosContra;
    const jPrefix = t('jornada_word').charAt(0).toUpperCase();

    const historyRows = player.history.map(h => {
        const setsCols = [0, 1, 2, 3, 4].map(idx => {
            const val = h.parciales[idx] || '—';
            return `<td class="set-cell">${escapeActaHtml(val)}</td>`;
        }).join('');
        const resClass = h.won ? 'win' : 'loss';
        return `
            <tr>
                <td style="white-space:nowrap;">
                    <strong style="color:#fff;">${jPrefix}${escapeActaHtml(h.jornada)}</strong>
                    <div style="font-size:0.72rem; color:#888;">${escapeActaHtml(formatIsoShortDate(h.fecha))}</div>
                </td>
                <td style="color:#ccc;">${escapeActaHtml(h.clubRival)}</td>
                <td style="color:#fff; font-weight:500;">${escapeActaHtml(h.jugadorFalcons)}</td>
                <td style="color:#ccc;">${escapeActaHtml(h.jugadorRival)}</td>
                ${setsCols}
                <td style="text-align:center;"><span class="res-pill ${resClass}">${h.setsFalcons} - ${h.setsRival}</span></td>
            </tr>
        `;
    }).join('');

    container.style.display = 'block';
    container.innerHTML = `
        <div class="player-detail-header">
            <div>
                <div style="font-size:0.75rem; text-transform:uppercase; letter-spacing:1px; color:var(--color-primary); font-weight:600;">${t('stats_card_subtitle')}</div>
                <h3 class="font-heading" style="margin:4px 0 0; font-size:1.3rem; color:#fff;">
                    ${escapeActaHtml(player.name)}
                    <span class="stats-lic">Lic. ${escapeActaHtml(player.license)}</span>
                </h3>
            </div>
            <button type="button" class="acta-modal-close" id="close-player-detail" aria-label="${t('acta_close')}">&times;</button>
        </div>

        <div class="player-summary-grid">
            <div class="player-summary-card">
                <h4>${t('stats_card_singles')}</h4>
                <div class="player-kpi-grid">
                    <div class="player-kpi-item"><span class="player-kpi-label">${t('stats_played')}</span><span class="player-kpi-val">${player.pj}</span></div>
                    <div class="player-kpi-item"><span class="player-kpi-label">${t('stats_col_pct')}</span><span class="player-kpi-val" style="color:${player.pct >= 50 ? '#4CAF50' : '#ff8a80'};">${player.pct}%</span></div>
                    <div class="player-kpi-item"><span class="player-kpi-label">${t('stats_won')}</span><span class="player-kpi-val" style="color:#4CAF50;">${player.pg}</span></div>
                    <div class="player-kpi-item"><span class="player-kpi-label">${t('stats_lost')}</span><span class="player-kpi-val" style="color:#f44336;">${player.pp}</span></div>
                </div>
            </div>
            <div class="player-summary-card">
                <h4>${t('stats_card_games')}</h4>
                <div class="player-kpi-grid">
                    <div class="player-kpi-item"><span class="player-kpi-label">${t('total')}</span><span class="player-kpi-val">${totalJuegos}</span></div>
                    <div class="player-kpi-item"><span class="player-kpi-label">${t('stats_diff')}</span><span class="player-kpi-val">${formatDiffHtml(player.juegosDif)}</span></div>
                    <div class="player-kpi-item"><span class="player-kpi-label">${t('stats_for')}</span><span class="player-kpi-val">${player.juegosFavor}</span></div>
                    <div class="player-kpi-item"><span class="player-kpi-label">${t('stats_against')}</span><span class="player-kpi-val">${player.juegosContra}</span></div>
                </div>
            </div>
            <div class="player-summary-card">
                <h4>${t('stats_card_points')}</h4>
                <div class="player-kpi-grid">
                    <div class="player-kpi-item"><span class="player-kpi-label">${t('total')}</span><span class="player-kpi-val">${totalPuntos}</span></div>
                    <div class="player-kpi-item"><span class="player-kpi-label">${t('stats_diff')}</span><span class="player-kpi-val">${formatDiffHtml(player.puntosDif)}</span></div>
                    <div class="player-kpi-item"><span class="player-kpi-label">${t('stats_for')}</span><span class="player-kpi-val">${player.puntosFavor}</span></div>
                    <div class="player-kpi-item"><span class="player-kpi-label">${t('stats_against')}</span><span class="player-kpi-val">${player.puntosContra}</span></div>
                </div>
            </div>
        </div>

        <h4 class="font-heading" style="margin:0 0 12px; font-size:0.95rem; text-transform:uppercase; letter-spacing:0.8px; color:#ccc;">${t('stats_history_heading')}</h4>
        <div class="stats-table-wrap">
            <table class="history-table">
                <thead>
                    <tr>
                        <th>${t('stats_hist_round_date')}</th>
                        <th>${t('stats_hist_rival_club')}</th>
                        <th>${t('acta_col_falcons_player')}</th>
                        <th>${t('acta_col_rival_player')}</th>
                        <th style="text-align:center;">J1</th>
                        <th style="text-align:center;">J2</th>
                        <th style="text-align:center;">J3</th>
                        <th style="text-align:center;">J4</th>
                        <th style="text-align:center;">J5</th>
                        <th style="text-align:center;">${t('stats_hist_sets')}</th>
                    </tr>
                </thead>
                <tbody>
                    ${historyRows}
                </tbody>
            </table>
        </div>
    `;

    const closeBtn = container.querySelector('#close-player-detail');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            container._activePlayer = null;
            container.style.display = 'none';
            const parentSection = container.closest('.player-stats-section');
            if (parentSection) {
                parentSection.querySelectorAll('.player-stat-row').forEach(r => r.classList.remove('active-player'));
            }
        });
    }
}

const __playerStatsInstances = [];

function renderStatsSectionHtml(statsSection, teamName, players, actaCount) {
    const rowsHtml = players.map((p, idx) => {
        const barColor = p.pct >= 60 ? '#4CAF50' : (p.pct >= 40 ? '#ff9800' : '#f44336');
        return `
            <tr class="player-stat-row" data-player-idx="${idx}">
                <td>
                    <strong style="color:#fff;">${escapeActaHtml(p.name)}</strong>
                    <span class="stats-lic">Lic. ${escapeActaHtml(p.license)}</span>
                </td>
                <td style="text-align:center; font-weight:600;">${p.pj}</td>
                <td style="text-align:center; color:#4CAF50; font-weight:700;">${p.pg}</td>
                <td style="text-align:center; color:#f44336; font-weight:700;">${p.pp}</td>
                <td>
                    <div class="stats-pct-wrap">
                        <span style="font-weight:700; color:#fff; min-width:38px;">${p.pct} %</span>
                        <div class="stats-pct-bar"><div class="stats-pct-fill" style="width:${p.pct}%; background:${barColor};"></div></div>
                    </div>
                </td>
                <td style="white-space:nowrap;">${p.juegosFavor} / ${p.juegosContra} (${formatDiffHtml(p.juegosDif)})</td>
                <td style="white-space:nowrap;">${p.puntosFavor} / ${p.puntosContra} (${formatDiffHtml(p.puntosDif)})</td>
                <td style="text-align:right;"><button type="button" class="stats-history-btn">${t('stats_btn_history')}</button></td>
            </tr>
        `;
    }).join('');

    const prevDetailPanel = statsSection.querySelector('.player-detail-panel');
    const prevActivePlayer = prevDetailPanel && prevDetailPanel.style.display !== 'none' ? prevDetailPanel._activePlayer : null;

    statsSection.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
            <h3 class="font-heading" style="margin:0; color:#fff;">${t('stats_heading')} — ${escapeActaHtml(translateTeamName(teamName))}</h3>
            <span class="text-gray" style="font-size:0.82rem;">${t('stats_auto_note_1')} ${actaCount} ${t('stats_auto_note_2')}</span>
        </div>
        <div class="stats-table-wrap">
            <table class="stats-table">
                <thead>
                    <tr>
                        <th>${t('stats_col_player')}</th>
                        <th style="text-align:center;">${t('stats_col_pj')}</th>
                        <th style="text-align:center;">${t('stats_col_pg')}</th>
                        <th style="text-align:center;">${t('stats_col_pp')}</th>
                        <th>${t('stats_col_pct')}</th>
                        <th>${t('stats_col_games')}</th>
                        <th>${t('stats_col_points')}</th>
                        <th style="text-align:right;">${t('stats_col_detail')}</th>
                    </tr>
                </thead>
                <tbody>
                    ${rowsHtml}
                </tbody>
            </table>
        </div>
        <div class="player-detail-panel" style="display:none;"></div>
    `;

    const detailPanel = statsSection.querySelector('.player-detail-panel');
    const statRows = statsSection.querySelectorAll('.player-stat-row');
    statRows.forEach(row => {
        row.addEventListener('click', () => {
            const idx = Number(row.getAttribute('data-player-idx'));
            const player = players[idx];
            if (!player) return;
            statRows.forEach(r => r.classList.remove('active-player'));
            row.classList.add('active-player');
            renderPlayerDetailPanel(detailPanel, player);
            detailPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
    });

    if (prevActivePlayer) {
        const matchIdx = players.findIndex(p => p.name === prevActivePlayer.name);
        if (matchIdx >= 0) {
            if (statRows[matchIdx]) statRows[matchIdx].classList.add('active-player');
            renderPlayerDetailPanel(detailPanel, players[matchIdx]);
        }
    }
}

window.__refreshPlayerStats = function () {
    __playerStatsInstances.forEach(inst => {
        inst.btnOverview.textContent = t('subtab_overview');
        inst.btnStats.textContent = `${t('subtab_stats')} (${inst.players.length})`;
        renderStatsSectionHtml(inst.statsSection, inst.teamName, inst.players, inst.actaCount);
    });
};

function initPlayerStats() {
    const calendar = (typeof mockData !== 'undefined' && Array.isArray(mockData.calendar))
        ? mockData.calendar
        : (typeof defaultCalendar !== 'undefined' && Array.isArray(defaultCalendar) ? defaultCalendar : []);

    // Agrupar actas por equipo
    const byTeam = {};
    calendar.forEach(m => {
        if (m && m.acta && m.team) {
            if (!byTeam[m.team]) byTeam[m.team] = [];
            byTeam[m.team].push(m);
        }
    });

    Object.keys(byTeam).forEach(teamName => {
        const leagueId = TEAM_LEAGUE_ID_MAP[teamName];
        if (!leagueId) return;
        const leagueEl = document.getElementById(leagueId);
        if (!leagueEl || leagueEl.dataset.statsInit === '1') return;

        const players = computeTeamPlayerStats(byTeam[teamName]);
        if (players.length === 0) return;

        leagueEl.dataset.statsInit = '1';

        // Localizar elementos existentes dentro del bloque del equipo (header, standings, matches)
        const children = Array.from(leagueEl.children);
        const headerDiv = children[0];
        const contentPanels = children.slice(1); // tabla clasificación + sección partidos

        // Envolver el contenido original (Clasificación y Jornadas)
        const overviewWrap = document.createElement('div');
        overviewWrap.className = 'league-overview-panel';
        contentPanels.forEach(el => overviewWrap.appendChild(el));

        // Crear barra de sub-pestañas
        const subtabs = document.createElement('div');
        subtabs.className = 'league-subtabs';
        subtabs.innerHTML = `
            <button type="button" class="league-subtab-btn active" data-subtab="overview">${t('subtab_overview')}</button>
            <button type="button" class="league-subtab-btn" data-subtab="stats">${t('subtab_stats')} (${players.length})</button>
        `;

        // Crear panel de Estadísticas de Jugadores
        const statsSection = document.createElement('div');
        statsSection.className = 'player-stats-section';
        statsSection.style.display = 'none';

        renderStatsSectionHtml(statsSection, teamName, players, byTeam[teamName].length);

        // Insertar en el DOM después de la cabecera del equipo
        headerDiv.insertAdjacentElement('afterend', subtabs);
        subtabs.insertAdjacentElement('afterend', overviewWrap);
        overviewWrap.insertAdjacentElement('afterend', statsSection);

        // Lógica de cambio de sub-pestaña
        const btnOverview = subtabs.querySelector('[data-subtab="overview"]');
        const btnStats = subtabs.querySelector('[data-subtab="stats"]');
        btnOverview.addEventListener('click', () => {
            btnOverview.classList.add('active');
            btnStats.classList.remove('active');
            overviewWrap.style.display = 'block';
            statsSection.style.display = 'none';
        });
        btnStats.addEventListener('click', () => {
            btnStats.classList.add('active');
            btnOverview.classList.remove('active');
            overviewWrap.style.display = 'none';
            statsSection.style.display = 'block';
        });

        __playerStatsInstances.push({
            teamName,
            players,
            actaCount: byTeam[teamName].length,
            btnOverview,
            btnStats,
            statsSection
        });
    });
}

// ==========================================
// BALANCE POR JORNADA (balance.html)
// ==========================================
const BALANCE_CONCENTRATION_TEAMS = new Set(['Primera Nacional Femenina']);
const BALANCE_VETERAN_TEAMS = new Set(['3ª B de Veteranos', '4ª C de Veteranos']);
const BALANCE_DAY_MS = 86400000;

function parseBalanceJornadaNum(jornadaStr) {
    const m = String(jornadaStr || '').match(/(\d+)/);
    return m ? parseInt(m[1], 10) : 0;
}

function parseBalanceIsoMs(isoStr) {
    const m = String(isoStr || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return null;
    return Date.UTC(parseInt(m[1], 10), parseInt(m[2], 10) - 1, parseInt(m[3], 10));
}

function formatUtcMsShort(ms) {
    const d = new Date(ms);
    const dd = String(d.getUTCDate()).padStart(2, '0');
    const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
    const yyyy = d.getUTCFullYear();
    return `${dd}/${mm}/${yyyy}`;
}

function getWeekendSaturdayMs(ms) {
    const dow = new Date(ms).getUTCDay(); // 0=Dom, 1=Lun, ..., 5=Vie, 6=Sab
    if (dow === 6) return ms;
    if (dow === 0) return ms - BALANCE_DAY_MS;
    if (dow === 5) return ms + BALANCE_DAY_MS;
    // Lun(1)..Jue(4): sábado inmediatamente anterior
    return ms - (dow + 1) * BALANCE_DAY_MS;
}

function parseBalanceResult(resStr) {
    if (!resStr) return { played: false };
    const m = String(resStr).trim().match(/^(\d+)\s*-\s*(\d+)$/);
    if (!m) return { played: false };
    const gf = parseInt(m[1], 10);
    const gc = parseInt(m[2], 10);
    const outcome = gf > gc ? 'win' : (gf < gc ? 'loss' : 'draw');
    return { played: true, gf, gc, outcome, text: `${gf} - ${gc}` };
}

function initBalancePage() {
    const root = document.getElementById('balance-page-root');
    if (!root) return;

    const selectEl = document.getElementById('balance-jornada-select');
    const prevBtn = document.getElementById('balance-prev-btn');
    const nextBtn = document.getElementById('balance-next-btn');
    const metaEl = document.getElementById('balance-jornada-meta');
    const summaryEl = document.getElementById('balance-summary-block');
    const plenoEl = document.getElementById('balance-pleno-block');
    const streaksEl = document.getElementById('balance-streaks-block');
    const promoEl = document.getElementById('balance-promotion-block');

    const calendar = (typeof mockData !== 'undefined' && Array.isArray(mockData.calendar))
        ? mockData.calendar
        : (typeof defaultCalendar !== 'undefined' && Array.isArray(defaultCalendar) ? defaultCalendar : []);

    const rankingsMeta = (typeof mockData !== 'undefined' && mockData.rankings && mockData.rankings.meta)
        ? mockData.rankings.meta
        : {};

    const allTeams = Object.keys(rankingsMeta).length > 0
        ? Object.keys(rankingsMeta)
        : Object.keys(TEAM_LEAGUE_ID_MAP);

    // 1. Construir calendario de fines de semana de referencia desde Liga Sènior / Provinciales / Comarcales
    const refSatCountsByJornada = new Map();
    const playedRefJornadasSet = new Set();
    const allRefJornadasSet = new Set();

    calendar.forEach(m => {
        if (!m || !m.team) return;
        if (BALANCE_CONCENTRATION_TEAMS.has(m.team) || BALANCE_VETERAN_TEAMS.has(m.team)) return;
        const j = parseBalanceJornadaNum(m.jornada);
        if (j <= 0) return;

        allRefJornadasSet.add(j);
        if (parseBalanceResult(m.result).played) {
            playedRefJornadasSet.add(j);
        }

        const ms = parseBalanceIsoMs(m.date);
        if (ms !== null) {
            const satMs = getWeekendSaturdayMs(ms);
            if (!refSatCountsByJornada.has(j)) refSatCountsByJornada.set(j, new Map());
            const counts = refSatCountsByJornada.get(j);
            counts.set(satMs, (counts.get(satMs) || 0) + 1);
        }
    });

    // Para cada jornada de referencia, escoger el sábado más frecuente (moda) como fecha base del fin de semana
    const refWeekends = new Map();
    refSatCountsByJornada.forEach((counts, j) => {
        let bestSat = null;
        let bestCount = -1;
        counts.forEach((cnt, satMs) => {
            if (cnt > bestCount || (cnt === bestCount && (bestSat === null || satMs < bestSat))) {
                bestCount = cnt;
                bestSat = satMs;
            }
        });
        if (bestSat !== null) {
            refWeekends.set(j, {
                jornada: j,
                satMs: bestSat,
                sunMs: bestSat + BALANCE_DAY_MS,
                // Ventana de fin de semana para concentraciones (Viernes a Lunes)
                weekendStartMs: bestSat - BALANCE_DAY_MS,
                weekendEndMs: bestSat + 2 * BALANCE_DAY_MS,
                // Ventana semanal para Veteranos (Viernes anterior a Jueves siguiente)
                weekStartMs: bestSat - BALANCE_DAY_MS,
                weekEndMs: bestSat + 5 * BALANCE_DAY_MS
            });
        }
    });

    const refWeekendList = Array.from(refWeekends.values()).sort((a, b) => a.satMs - b.satMs);

    // 2. Vincular cada partido de Veteranos a la jornada de Liga Sènior más cercana en fecha
    // (priorizando la ventana viernes anterior .. jueves siguiente; máx. 6 días de diferencia)
    const veteranMatchToRefJornada = new Map();
    calendar.forEach(m => {
        if (!m || !BALANCE_VETERAN_TEAMS.has(m.team)) return;
        const ms = parseBalanceIsoMs(m.date);
        if (ms === null || refWeekendList.length === 0) return;

        // Primero buscar coincidencia dentro de [viernes anterior .. jueves siguiente]
        let chosen = null;
        let bestDist = Infinity;
        refWeekendList.forEach(w => {
            if (ms >= w.weekStartMs && ms <= w.weekEndMs) {
                const dist = Math.abs(ms - w.sunMs);
                if (dist < bestDist) {
                    bestDist = dist;
                    chosen = w.jornada;
                }
            }
        });

        // Fallback: jornada de fin de semana más cercana si está a <= 6 días
        if (chosen === null) {
            refWeekendList.forEach(w => {
                const dist = Math.abs(ms - w.sunMs);
                if (dist <= 6 * BALANCE_DAY_MS && dist < bestDist) {
                    bestDist = dist;
                    chosen = w.jornada;
                }
            });
        }

        if (chosen !== null) {
            veteranMatchToRefJornada.set(m, chosen);
        }
    });

    function getMatchesForRound(jNum) {
        const ref = refWeekends.get(jNum) || null;
        return calendar.filter(m => {
            if (!m || !m.team) return false;

            // Excepción 1: Primera Nacional Femenina (Concentraciones por fin de semana)
            if (BALANCE_CONCENTRATION_TEAMS.has(m.team)) {
                if (!ref) return false;
                const ms = parseBalanceIsoMs(m.date);
                return ms !== null && ms >= ref.weekendStartMs && ms <= ref.weekendEndMs;
            }

            // Excepción 2: Equipos de Veteranos (vinculación por proximidad de fechas a la jornada Sènior)
            if (BALANCE_VETERAN_TEAMS.has(m.team)) {
                return veteranMatchToRefJornada.get(m) === jNum;
            }

            // Resto de ligas Sènior / Provinciales / Comarcales
            return parseBalanceJornadaNum(m.jornada) === jNum;
        });
    }

    const playedJornadas = Array.from(playedRefJornadasSet).sort((a, b) => a - b);
    const availableJornadas = playedJornadas.length > 0
        ? playedJornadas
        : Array.from(allRefJornadasSet).sort((a, b) => a - b);

    if (availableJornadas.length === 0) {
        summaryEl.innerHTML = `<p class="text-gray">${t('balance_no_rounds')}</p>`;
        return;
    }

    const latestPlayed = playedJornadas.length > 0
        ? playedJornadas[playedJornadas.length - 1]
        : availableJornadas[0];

    function populateSelectOptions(selectedVal) {
        selectEl.innerHTML = availableJornadas.map(j => {
            const ref = refWeekends.get(j);
            const dateHint = ref ? ` (${formatUtcMsShort(ref.satMs)} - ${formatUtcMsShort(ref.sunMs)})` : '';
            return `<option value="${j}" ${j === selectedVal ? 'selected' : ''}>${t('jornada_word')} ${j}${dateHint}</option>`;
        }).join('');
    }
    populateSelectOptions(latestPlayed);

    let currentActaMatches = [];

    function renderJornada(jNum) {
        currentActaMatches = [];

        // Actualizar estado de botones prev/next
        const idx = availableJornadas.indexOf(jNum);
        prevBtn.disabled = idx <= 0;
        nextBtn.disabled = idx < 0 || idx >= availableJornadas.length - 1;

        const ref = refWeekends.get(jNum) || null;
        if (ref) {
            metaEl.innerHTML = `<i class="far fa-calendar-alt text-primary"></i> ${t('balance_weekend_label')} <strong>${formatUtcMsShort(ref.satMs)} — ${formatUtcMsShort(ref.sunMs)}</strong> <span style="color:#888;">${t('balance_includes_vet')}</span>`;
        } else {
            metaEl.innerHTML = `<i class="far fa-calendar-alt text-primary"></i> ${t('balance_season_label')}`;
        }

        const jornadaMatchesAll = getMatchesForRound(jNum);

        // ------------------------------------------
        // BLOQUE 1: Resumen Global + 14 Equipos
        // ------------------------------------------
        let played = 0, wins = 0, losses = 0, draws = 0;
        const teamCardsHtml = [];

        allTeams.forEach(teamName => {
            const matches = jornadaMatchesAll.filter(m => m.team === teamName);
            const leagueId = TEAM_LEAGUE_ID_MAP[teamName] || '';
            const teamAnchor = leagueId ? `teams.html#${leagueId.replace(/^league-/, '')}` : 'teams.html';
            const isConcentration = BALANCE_CONCENTRATION_TEAMS.has(teamName);
            const isVeteran = BALANCE_VETERAN_TEAMS.has(teamName);
            const displayTeam = translateTeamName(teamName);

            if (matches.length === 0) {
                const emptySubtitle = isConcentration
                    ? t('balance_no_conc')
                    : (isVeteran ? t('balance_no_vet') : `${t('balance_no_match')} ${jNum}`);
                const emptyPill = isConcentration ? t('balance_no_conc_pill') : t('balance_rest_pill');
                teamCardsHtml.push(`
                    <div class="balance-team-row status-rest">
                        <div class="balance-team-info">
                            <a href="${teamAnchor}" class="balance-team-name">${escapeActaHtml(displayTeam)}</a>
                            <span class="balance-team-rival">${emptySubtitle}</span>
                        </div>
                        <div class="balance-team-right">
                            <span class="balance-pill pill-rest">${emptyPill}</span>
                        </div>
                    </div>
                `);
                return;
            }

            matches.forEach(m => {
                const parsed = parseBalanceResult(m.result);
                let rowClass = 'status-pending';
                let pillHtml = `<span class="balance-pill pill-pending">${t('balance_pending_pill')}</span>`;

                if (parsed.played) {
                    played++;
                    if (parsed.outcome === 'win') {
                        wins++;
                        rowClass = 'status-win';
                        pillHtml = `<span class="balance-pill pill-win">${parsed.text}</span>`;
                    } else if (parsed.outcome === 'loss') {
                        losses++;
                        rowClass = 'status-loss';
                        pillHtml = `<span class="balance-pill pill-loss">${parsed.text}</span>`;
                    } else {
                        draws++;
                        rowClass = 'status-draw';
                        pillHtml = `<span class="balance-pill pill-draw">${parsed.text}</span>`;
                    }
                }

                let actaBtnHtml = '';
                if (m.acta) {
                    const actaIdx = currentActaMatches.length;
                    currentActaMatches.push(m);
                    actaBtnHtml = `<button type="button" class="balance-acta-btn" data-acta-idx="${actaIdx}" title="${escapeActaHtml(t('btn_view_acta'))}"><i class="fas fa-clipboard-list"></i> ${t('balance_acta_short')}</button>`;
                }

                const locIcon = String(m.location || '').toLowerCase() === 'local' ? '🏠' : '✈️';
                const mJNum = parseBalanceJornadaNum(m.jornada);
                let prefixTag = '';
                if (isConcentration) {
                    prefixTag = `<span style="color:#ff8a80; font-weight:600;">[${t('balance_conc_tag')} J${mJNum}]</span> `;
                } else if (isVeteran) {
                    const shortD = m.date ? formatIsoShortDate(m.date) : '';
                    prefixTag = `<span style="color:#ffb74d; font-weight:600;">[J${mJNum} ${t('balance_vet_tag')}${shortD ? ' · ' + shortD : ''}]</span> `;
                }
                const rivalText = m.opponent
                    ? `${prefixTag}${locIcon} vs ${escapeActaHtml(m.opponent)}`
                    : `${prefixTag}${t('balance_rival_tbd')}`;

                teamCardsHtml.push(`
                    <div class="balance-team-row ${rowClass}">
                        <div class="balance-team-info">
                            <a href="${teamAnchor}" class="balance-team-name">${escapeActaHtml(displayTeam)}</a>
                            <span class="balance-team-rival">${rivalText}</span>
                        </div>
                        <div class="balance-team-right">
                            ${actaBtnHtml}
                            ${pillHtml}
                        </div>
                    </div>
                `);
            });
        });

        const winPct = played > 0 ? Math.round((wins / played) * 100) : 0;
        const lossPct = played > 0 ? Math.round((losses / played) * 100) : 0;
        const drawChip = draws > 0 ? `<div class="balance-kpi-card kpi-draw"><span class="balance-kpi-val">${draws}</span><span class="balance-kpi-label">${t('balance_kpi_draws')}</span></div>` : '';

        summaryEl.innerHTML = `
            <div class="balance-block-header">
                <div>
                    <span class="balance-kicker">${t('balance_kicker_summary')}</span>
                    <h2 class="font-heading balance-block-title">${t('balance_summary_heading')} ${jNum}</h2>
                </div>
                <span class="balance-eff-badge ${winPct >= 50 ? 'eff-good' : 'eff-low'}">${winPct}${t('balance_eff_suffix')}</span>
            </div>

            <div class="balance-kpi-grid ${draws > 0 ? 'has-draws' : ''}">
                <div class="balance-kpi-card">
                    <span class="balance-kpi-val">${played}</span>
                    <span class="balance-kpi-label">${t('balance_kpi_played')}</span>
                </div>
                <div class="balance-kpi-card kpi-win">
                    <span class="balance-kpi-val">${wins}</span>
                    <span class="balance-kpi-label">${t('balance_kpi_wins')}</span>
                </div>
                <div class="balance-kpi-card kpi-loss">
                    <span class="balance-kpi-val">${losses}</span>
                    <span class="balance-kpi-label">${t('balance_kpi_losses')}</span>
                </div>
                ${drawChip}
                <div class="balance-kpi-card kpi-pct ${winPct >= 50 ? 'kpi-pct-good' : 'kpi-pct-low'}">
                    <span class="balance-kpi-val">${winPct}%</span>
                    <span class="balance-kpi-label">${t('balance_kpi_eff')}</span>
                </div>
            </div>

            <div class="balance-progress-wrap">
                <div class="balance-progress-win" style="width:${winPct}%;"></div>
                <div class="balance-progress-loss" style="width:${lossPct}%;"></div>
            </div>

            <div class="balance-results-grid">
                ${teamCardsHtml.join('')}
            </div>
        `;

        // Vincular botones de Acta Oficial
        summaryEl.querySelectorAll('.balance-acta-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const m = currentActaMatches[Number(btn.getAttribute('data-acta-idx'))];
                if (m && typeof window.openActaModal === 'function') {
                    window.openActaModal(m);
                }
            });
        });

        // ------------------------------------------
        // BLOQUE 2: Jugadores Destacados ("Pleno de 2 Puntos")
        // ------------------------------------------
        const plenos = [];
        jornadaMatchesAll.forEach(m => {
            if (!m.acta || !Array.isArray(m.acta.encuentros)) return;
            const acta = m.acta;
            const rivalClub = m.opponent || (acta.condicion === 'Local' ? acta.visitante : acta.local) || '';
            const playerMap = new Map();

            acta.encuentros.forEach(enc => {
                if (String(enc.tipo || 'Individual').toLowerCase() === 'dobles') return;
                const rawName = String(enc.jugador_falcons || '').trim();
                if (!rawName || rawName === '-') return;
                const key = rawName.toUpperCase();
                if (!playerMap.has(key)) {
                    playerMap.set(key, {
                        name: rawName,
                        team: m.team,
                        rivalClub: rivalClub,
                        pj: 0,
                        pg: 0,
                        winScores: [],
                        matchRef: m
                    });
                }
                const entry = playerMap.get(key);
                const sf = Number(enc.sets_falcons) || 0;
                const sr = Number(enc.sets_rival) || 0;
                entry.pj += 1;
                if (sf > sr) {
                    entry.pg += 1;
                    entry.winScores.push({ score: `${sf}-${sr}`, rival: String(enc.jugador_rival || '') });
                }
            });

            playerMap.forEach(p => {
                if (p.pg >= 2) {
                    plenos.push(p);
                }
            });
        });

        plenos.sort((a, b) =>
            b.pg - a.pg ||
            allTeams.indexOf(a.team) - allTeams.indexOf(b.team) ||
            a.name.localeCompare(b.name)
        );

        const plenoCardsHtml = plenos.length > 0
            ? plenos.map(p => {
                const isPerfect = p.pg === p.pj;
                const badgeText = isPerfect ? `⭐ ${t('balance_pleno_badge')} ${p.pg}/${p.pj}` : `⭐ ${p.pg}/${p.pj} ${t('balance_pts_short')}`;
                const scoresJoined = p.winScores.map(w => `<strong>${escapeActaHtml(w.score)}</strong>`).join(` ${t('balance_and_word')} `);
                return `
                    <div class="pleno-card">
                        <div class="pleno-card-top">
                            <span class="pleno-badge">${badgeText}</span>
                            <span class="pleno-team">${escapeActaHtml(translateTeamName(p.team))}</span>
                        </div>
                        <div class="pleno-player-name">${escapeActaHtml(p.name)}</div>
                        <div class="pleno-detail">
                            <span>vs ${escapeActaHtml(p.rivalClub)}</span>
                            <span class="pleno-scores">${t('balance_sets_label')} ${scoresJoined}</span>
                        </div>
                    </div>
                `;
            }).join('')
            : `<div class="balance-empty-state">${t('balance_pleno_empty')} ${jNum}.</div>`;

        plenoEl.innerHTML = `
            <div class="balance-block-header">
                <div>
                    <span class="balance-kicker">${t('balance_kicker_pleno')}</span>
                    <h2 class="font-heading balance-block-title">${t('balance_pleno_heading')}</h2>
                </div>
                <span class="balance-count-badge">${plenos.length} ${plenos.length === 1 ? t('balance_player_sing') : t('balance_player_plur')}</span>
            </div>
            <div class="pleno-grid">
                ${plenoCardsHtml}
            </div>
        `;

        // ------------------------------------------
        // BLOQUE 3: Equipos en Racha (>= 2 victorias seguidas hasta el cierre de la semana seleccionada)
        // ------------------------------------------
        const cutoffMs = ref ? ref.weekEndMs : null;
        const streaks = [];
        allTeams.forEach(teamName => {
            const teamPlayed = calendar
                .filter(m => {
                    if (!m || m.team !== teamName || !parseBalanceResult(m.result).played) return false;
                    if (cutoffMs !== null) {
                        const ms = parseBalanceIsoMs(m.date);
                        if (ms !== null) return ms <= cutoffMs;
                    }
                    return parseBalanceJornadaNum(m.jornada) <= jNum;
                })
                .sort((a, b) => {
                    const ma = parseBalanceIsoMs(a.date);
                    const mb = parseBalanceIsoMs(b.date);
                    if (ma !== null && mb !== null && ma !== mb) return ma - mb;
                    return parseBalanceJornadaNum(a.jornada) - parseBalanceJornadaNum(b.jornada);
                });

            let streak = 0;
            for (let i = teamPlayed.length - 1; i >= 0; i--) {
                const res = parseBalanceResult(teamPlayed[i].result);
                if (res.outcome === 'win') streak++;
                else break;
            }

            if (streak >= 2) {
                const lastMatch = teamPlayed[teamPlayed.length - 1];
                const lastFive = teamPlayed.slice(-5).map(m => parseBalanceResult(m.result).outcome);
                streaks.push({
                    team: teamName,
                    streak,
                    lastMatch,
                    lastFive
                });
            }
        });

        streaks.sort((a, b) => b.streak - a.streak || allTeams.indexOf(a.team) - allTeams.indexOf(b.team));

        const streakCardsHtml = streaks.length > 0
            ? streaks.map(s => {
                const leagueId = TEAM_LEAGUE_ID_MAP[s.team] || '';
                const teamAnchor = leagueId ? `teams.html#${leagueId.replace(/^league-/, '')}` : 'teams.html';
                const dotsHtml = s.lastFive.map(o => {
                    const dotTitle = o === 'win' ? t('balance_title_win') : (o === 'loss' ? t('balance_title_loss') : t('balance_title_draw'));
                    const dotChar = o === 'win' ? t('balance_form_w') : (o === 'loss' ? t('balance_form_l') : t('balance_form_d'));
                    return `<span class="form-dot form-${o}" title="${dotTitle}">${dotChar}</span>`;
                }).join('');
                return `
                    <div class="streak-card">
                        <div class="streak-card-main">
                            <a href="${teamAnchor}" class="streak-team-name">${escapeActaHtml(translateTeamName(s.team))}</a>
                            <span class="streak-badge">${t('balance_streak_prefix')} ${s.streak} ${t('balance_streak_suffix')}</span>
                        </div>
                        <div class="streak-card-sub">
                            <span>${t('balance_last_match')} ${escapeActaHtml(s.lastMatch.result)} vs ${escapeActaHtml(s.lastMatch.opponent || '')}</span>
                            <div class="form-dots">${dotsHtml}</div>
                        </div>
                    </div>
                `;
            }).join('')
            : `<div class="balance-empty-state">${t('balance_streaks_empty')} ${jNum}.</div>`;

        streaksEl.innerHTML = `
            <div class="balance-block-header">
                <div>
                    <span class="balance-kicker">${t('balance_kicker_streaks')} · ${t('balance_until_j')}${jNum}</span>
                    <h2 class="font-heading balance-block-title">${t('balance_streaks_heading')}</h2>
                </div>
                <span class="balance-count-badge">${streaks.length}</span>
            </div>
            <div class="streak-list">
                ${streakCardsHtml}
            </div>
        `;

        // ------------------------------------------
        // BLOQUE 4: Equipos en Posición de Ascenso / Play-Off
        // ------------------------------------------
        const promoTeams = [];
        allTeams.forEach(teamName => {
            const info = rankingsMeta[teamName];
            if (info && typeof info.pos === 'number' && info.pos >= 1 && info.pos <= 3) {
                promoTeams.push({
                    team: teamName,
                    ...info
                });
            }
        });

        promoTeams.sort((a, b) => a.pos - b.pos || (b.pts || 0) - (a.pts || 0) || allTeams.indexOf(a.team) - allTeams.indexOf(b.team));

        const promoCardsHtml = promoTeams.length > 0
            ? promoTeams.map(tInfo => {
                const leagueId = TEAM_LEAGUE_ID_MAP[tInfo.team] || '';
                const teamAnchor = leagueId ? `teams.html#${leagueId.replace(/^league-/, '')}` : 'teams.html';
                const posClass = tInfo.pos === 1 ? 'pos-gold' : (tInfo.pos === 2 ? 'pos-promo' : 'pos-playoff');
                const statusLabel = tInfo.pos === 1
                    ? t('balance_promo_leader')
                    : (tInfo.pos === 2 ? t('balance_promo_up') : t('balance_promo_playoff'));
                return `
                    <div class="promo-card ${posClass}">
                        <div class="promo-pos-circle">${tInfo.pos}º</div>
                        <div class="promo-info">
                            <div class="promo-top-row">
                                <a href="${teamAnchor}" class="promo-team-name">${escapeActaHtml(translateTeamName(tInfo.team))}</a>
                                <span class="promo-status-badge">${statusLabel}</span>
                            </div>
                            <div class="promo-meta-row">
                                <span><strong>${tInfo.pts}</strong> ${t('balance_pts_short')}</span>
                                <span>·</span>
                                <span>${tInfo.ej} ${t('stats_col_pj')} (${tInfo.eg} ${t('stats_col_pg')} / ${tInfo.ep} ${t('stats_col_pp')})</span>
                                <span>·</span>
                                <a href="${teamAnchor}" class="promo-link">${t('balance_view_table')}</a>
                            </div>
                        </div>
                    </div>
                `;
            }).join('')
            : `<div class="balance-empty-state">${t('balance_promo_empty')}</div>`;

        promoEl.innerHTML = `
            <div class="balance-block-header">
                <div>
                    <span class="balance-kicker">${t('balance_kicker_promo')}</span>
                    <h2 class="font-heading balance-block-title">${t('balance_promo_heading')}</h2>
                </div>
                <span class="balance-count-badge">${promoTeams.length}</span>
            </div>
            <div class="promo-list">
                ${promoCardsHtml}
            </div>
        `;
    }

    selectEl.addEventListener('change', () => {
        renderJornada(parseInt(selectEl.value, 10));
    });
    prevBtn.addEventListener('click', () => {
        const cur = parseInt(selectEl.value, 10);
        const idx = availableJornadas.indexOf(cur);
        if (idx > 0) {
            selectEl.value = String(availableJornadas[idx - 1]);
            renderJornada(availableJornadas[idx - 1]);
        }
    });
    nextBtn.addEventListener('click', () => {
        const cur = parseInt(selectEl.value, 10);
        const idx = availableJornadas.indexOf(cur);
        if (idx >= 0 && idx < availableJornadas.length - 1) {
            selectEl.value = String(availableJornadas[idx + 1]);
            renderJornada(availableJornadas[idx + 1]);
        }
    });

    window.__refreshBalancePage = function () {
        const curVal = parseInt(selectEl.value, 10) || latestPlayed;
        populateSelectOptions(curVal);
        renderJornada(curVal);
    };

    renderJornada(latestPlayed);
}

// ==========================================
// RESUMEN DE CLASIFICACIONES (teams.html)
// ==========================================
const STANDINGS_SUMMARY_GROUPS = [
    {
        titleKey: 'cat_national',
        teams: [
            'Primera Nacional Masculina',
            'Tercera Nacional Masculina',
            'División de Honor Femenina',
            'Primera Nacional Femenina'
        ]
    },
    {
        titleKey: 'cat_provincial',
        teams: [
            'Preferente',
            '2ª A "A"',
            '2ª A "B"',
            '2ª B',
            '3ª A "A"',
            '3ª A "B"',
            'Primera Comarcal',
            'Segunda Comarcal'
        ]
    },
    {
        titleKey: 'cat_veterans',
        teams: [
            '3ª B de Veteranos',
            '4ª C de Veteranos'
        ]
    }
];

function formatOrdinal(pos, lang) {
    const n = Number(pos);
    if (!Number.isFinite(n) || n <= 0) return '—';
    const l = lang || getCurrentLang();
    if (l === 'ca') {
        if (n === 1) return '1r';
        if (n === 2) return '2n';
        if (n === 3) return '3r';
        if (n === 4) return '4t';
        return `${n}è`;
    }
    if (l === 'en') {
        const mod100 = n % 100;
        if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
        const mod10 = n % 10;
        if (mod10 === 1) return `${n}st`;
        if (mod10 === 2) return `${n}nd`;
        if (mod10 === 3) return `${n}rd`;
        return `${n}th`;
    }
    return `${n}º`;
}

function parseTimeToMinutes(timeStr) {
    const m = String(timeStr || '').trim().match(/^(\d{1,2}):(\d{2})/);
    if (!m) return 0;
    return (parseInt(m[1], 10) * 60) + parseInt(m[2], 10);
}

function matchesFalconsRowForTeam(rawCellText, teamName) {
    const normCell = normalizeTeamKey(rawCellText);
    if (!normCell.includes('FALCONS')) return false;

    const suffixMatch = String(teamName || '').match(/"([AB])"\s*$/i);
    if (!suffixMatch) return true;

    const targetLetter = suffixMatch[1].toUpperCase();
    const otherLetter = targetLetter === 'A' ? 'B' : 'A';
    const hasTarget = new RegExp(`['"]${targetLetter}['"]\\s*$|\\b${targetLetter}\\b\\s*$`).test(normCell);
    const hasOther = new RegExp(`['"]${otherLetter}['"]\\s*$|\\b${otherLetter}\\b\\s*$`).test(normCell);
    if (hasTarget) return true;
    if (hasOther) return false;
    return false;
}

function extractTeamStandingStats(teamName, calendar) {
    const rankingsMeta = (typeof mockData !== 'undefined' && mockData.rankings && mockData.rankings.meta)
        ? mockData.rankings.meta
        : {};
    const meta = rankingsMeta[teamName] || null;
    const leagueId = TEAM_LEAGUE_ID_MAP[teamName] || '';
    const leagueEl = leagueId ? document.getElementById(leagueId) : null;

    let totalTeams = 0;
    let domRowStats = null;
    let domGroupLabel = '';

    if (leagueEl) {
        const h2Span = leagueEl.querySelector('h2 span.text-primary');
        if (h2Span) {
            const rawSpan = h2Span.dataset.origText || h2Span.textContent || '';
            const gm = rawSpan.match(/(?:Grupo|Grup|Group)\s+([^)]+)/i);
            if (gm) domGroupLabel = gm[1].trim();
        }

        const rows = Array.from(leagueEl.querySelectorAll('.standings-table tbody tr'));
        totalTeams = rows.length;

        const targetRow = rows.find(r => r.classList.contains('highlight')) || rows.find(r => {
            const tds = r.querySelectorAll('td');
            return tds.length >= 2 && matchesFalconsRowForTeam(tds[1].textContent, teamName);
        });

        if (targetRow) {
            const tds = targetRow.querySelectorAll('td');
            if (tds.length >= 8) {
                const parseCol = (idx) => {
                    const v = parseInt(tds[idx].textContent.trim(), 10);
                    return Number.isNaN(v) ? null : v;
                };
                domRowStats = {
                    pos: parseCol(0),
                    ej: parseCol(2),
                    eg: parseCol(3),
                    ep: parseCol(4),
                    pf: parseCol(5),
                    pc: parseCol(6),
                    pts: parseCol(7)
                };
            }
        }
    }

    const teamFinished = calendar.filter(m => m && m.team === teamName && parseBalanceResult(m.result).played);
    let calcWins = 0;
    let calcLosses = 0;
    let calcDraws = 0;
    teamFinished.forEach(m => {
        const res = parseBalanceResult(m.result);
        if (res.outcome === 'win') calcWins += 1;
        else if (res.outcome === 'loss') calcLosses += 1;
        else if (res.outcome === 'draw') calcDraws += 1;
    });

    const pickNum = (metaVal, domVal, fallbackVal) => {
        if (typeof metaVal === 'number' && !Number.isNaN(metaVal)) return metaVal;
        if (domVal !== null && domVal !== undefined && !Number.isNaN(domVal)) return domVal;
        return fallbackVal;
    };

    const pos = pickNum(meta ? meta.pos : null, domRowStats ? domRowStats.pos : null, null);
    const ej = pickNum(meta ? meta.ej : null, domRowStats ? domRowStats.ej : null, teamFinished.length);
    const eg = pickNum(meta ? meta.eg : null, domRowStats ? domRowStats.eg : null, calcWins);
    const ep = pickNum(meta ? meta.ep : null, domRowStats ? domRowStats.ep : null, calcLosses);
    const draws = Math.max(calcDraws, (ej !== null && eg !== null && ep !== null) ? Math.max(0, ej - eg - ep) : 0);
    const pts = pickNum(meta ? meta.pts : null, domRowStats ? domRowStats.pts : null, (eg * 2) + draws);

    let groupNum = domGroupLabel;
    if (!groupNum && meta && meta.category) {
        const gm = String(meta.category).match(/(?:Grupo|Grup|Group)\s+(.+)$/i);
        if (gm) groupNum = gm[1].trim();
    }

    return {
        teamName,
        shortId: leagueId.replace(/^league-/, ''),
        groupNum,
        pos,
        totalTeams,
        ej,
        eg,
        ep,
        draws,
        pts
    };
}

function getTeamLastFiveMatches(teamName, calendar) {
    return calendar
        .filter(m => m && m.team === teamName && parseBalanceResult(m.result).played)
        .sort((a, b) => {
            const ma = parseBalanceIsoMs(a.date);
            const mb = parseBalanceIsoMs(b.date);
            if (ma !== null && mb !== null && ma !== mb) return ma - mb;
            if (ma !== null && mb === null) return -1;
            if (ma === null && mb !== null) return 1;
            const ta = parseTimeToMinutes(a.time);
            const tb = parseTimeToMinutes(b.time);
            if (ta !== tb) return ta - tb;
            const ja = parseBalanceJornadaNum(a.jornada);
            const jb = parseBalanceJornadaNum(b.jornada);
            if (ja !== jb) return ja - jb;
            return (Number(a.id) || 0) - (Number(b.id) || 0);
        })
        .slice(-5)
        .map(m => {
            const parsed = parseBalanceResult(m.result);
            return {
                outcome: parsed.outcome,
                result: String(m.result || parsed.text).trim(),
                opponent: String(m.opponent || '').trim(),
                jornadaNum: parseBalanceJornadaNum(m.jornada),
                date: m.date || '',
                location: m.location || ''
            };
        });
}

function hideSummaryFormTooltip() {
    const tip = document.getElementById('summary-tooltip-popover');
    if (tip) tip.classList.remove('open');
}

function showSummaryFormTooltip(anchorEl, text) {
    let tip = document.getElementById('summary-tooltip-popover');
    if (!tip) {
        tip = document.createElement('div');
        tip.id = 'summary-tooltip-popover';
        tip.className = 'summary-tooltip-popover';
        tip.setAttribute('role', 'tooltip');
        document.body.appendChild(tip);
    }

    if (tip.classList.contains('open') && tip._anchor === anchorEl) {
        hideSummaryFormTooltip();
        return;
    }

    tip._anchor = anchorEl;
    tip.textContent = text;
    tip.classList.add('open');

    const rect = anchorEl.getBoundingClientRect();
    const tipRect = tip.getBoundingClientRect();
    const margin = 10;
    let left = rect.left + (rect.width / 2) - (tipRect.width / 2);
    left = Math.max(margin, Math.min(left, window.innerWidth - tipRect.width - margin));
    let top = rect.top - tipRect.height - 8;
    if (top < margin) {
        top = rect.bottom + 8;
    }
    tip.style.left = `${Math.round(left)}px`;
    tip.style.top = `${Math.round(top)}px`;
}

if (!window.__summaryTooltipBound) {
    window.__summaryTooltipBound = true;
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.summary-form-dot')) {
            hideSummaryFormTooltip();
        }
    });
    window.addEventListener('scroll', hideSummaryFormTooltip, { passive: true });
    window.addEventListener('resize', hideSummaryFormTooltip, { passive: true });
}

function renderStandingsSummary(langOverride) {
    const container = document.getElementById('standings-summary-view');
    if (!container) return;

    const lang = langOverride || getCurrentLang();
    const calendar = (typeof mockData !== 'undefined' && Array.isArray(mockData.calendar))
        ? mockData.calendar
        : (typeof defaultCalendar !== 'undefined' && Array.isArray(defaultCalendar) ? defaultCalendar : []);

    const allStats = [];
    const statsByGroup = STANDINGS_SUMMARY_GROUPS.map(group => {
        const items = group.teams.map(teamName => {
            const stats = extractTeamStandingStats(teamName, calendar);
            const lastFive = getTeamLastFiveMatches(teamName, calendar);
            const row = { ...stats, lastFive };
            allStats.push(row);
            return row;
        });
        return {
            titleKey: group.titleKey,
            items
        };
    });

    const anyDraws = allStats.some(s => s.draws > 0);
    const totalTeamsCount = allStats.length;
    const top2Count = allStats.filter(s => typeof s.pos === 'number' && s.pos >= 1 && s.pos <= 2).length;
    const totalWins = allStats.reduce((acc, s) => acc + (s.eg || 0), 0);
    const totalLosses = allStats.reduce((acc, s) => acc + (s.ep || 0), 0);
    const totalPlayed = allStats.reduce((acc, s) => acc + (s.ej || 0), 0);
    const winPct = totalPlayed > 0 ? Math.round((totalWins / totalPlayed) * 100) : 0;

    const wShort = t('summary_form_w', lang);
    const lShort = t('summary_form_l', lang);
    const dShort = t('summary_form_d', lang);
    const jPrefix = t('summary_j_prefix', lang);

    const groupsHtml = statsByGroup.map(group => {
        const rowsHtml = group.items.map(item => {
            const displayName = translateTeamName(item.teamName, lang);
            const groupText = item.groupNum ? `${t('group_word', lang)} ${item.groupNum}` : '';
            const posOrd = formatOrdinal(item.pos, lang);
            const totalSuffix = item.totalTeams ? ` <span class="summary-pos-total">/ ${item.totalTeams}</span>` : '';

            let zoneBadgeHtml = '';
            if (item.pos === 1) {
                zoneBadgeHtml = `<span class="summary-zone-badge zone-leader">${escapeActaHtml(t('summary_zone_leader', lang))}</span>`;
            } else if (item.pos === 2) {
                zoneBadgeHtml = `<span class="summary-zone-badge zone-promo">${escapeActaHtml(t('summary_zone_promo', lang))}</span>`;
            } else if (item.pos && item.totalTeams >= 6 && item.pos >= item.totalTeams - 1) {
                zoneBadgeHtml = `<span class="summary-zone-badge zone-relegation">${escapeActaHtml(t('summary_zone_relegation', lang))}</span>`;
            }

            let formHtml = '';
            if (item.lastFive.length === 0) {
                formHtml = `<span class="summary-no-matches">${escapeActaHtml(t('summary_no_matches', lang))}</span>`;
            } else {
                const dots = item.lastFive.map((m, idx) => {
                    const isLatest = idx === item.lastFive.length - 1;
                    const letter = m.outcome === 'win' ? wShort : (m.outcome === 'loss' ? lShort : dShort);
                    const outcomeWord = m.outcome === 'win' ? t('balance_title_win', lang) : (m.outcome === 'loss' ? t('balance_title_loss', lang) : t('balance_title_draw', lang));
                    const roundPart = m.jornadaNum ? `${jPrefix}${m.jornadaNum}` : '';
                    const oppPart = m.opponent ? ` vs ${m.opponent}` : '';
                    const datePart = m.date ? ` · ${formatIsoShortDate(m.date)}` : '';
                    const tipText = `${roundPart ? roundPart + ': ' : ''}${m.result}${oppPart} (${outcomeWord})${datePart}`;
                    const arrow = (isLatest && item.lastFive.length > 1)
                        ? `<span class="summary-form-arrow" aria-hidden="true">→</span>`
                        : '';
                    return `${arrow}<button type="button" class="summary-form-dot form-${m.outcome}${isLatest ? ' is-latest' : ''}" title="${escapeActaHtml(tipText)}" aria-label="${escapeActaHtml(tipText)}" data-tooltip="${escapeActaHtml(tipText)}">${escapeActaHtml(letter)}</button>`;
                }).join('');
                formHtml = `<div class="summary-form-strip" aria-label="${escapeActaHtml(t('summary_form_dir', lang))}">${dots}</div>`;
            }

            return `
                <tr class="summary-team-row">
                    <td class="summary-cell-team" data-label="${escapeActaHtml(t('summary_col_team', lang))}">
                        <button type="button" class="summary-team-link" data-league-target="${escapeActaHtml(item.shortId)}">
                            <span class="summary-team-title">${escapeActaHtml(displayName)}</span>
                            ${groupText ? `<span class="summary-team-group">${escapeActaHtml(groupText)}</span>` : ''}
                        </button>
                    </td>
                    <td class="summary-cell-pos" data-label="${escapeActaHtml(t('summary_col_pos', lang))}">
                        <div class="summary-pos-wrap">
                            <span class="summary-pos-num">${escapeActaHtml(posOrd)}${totalSuffix}</span>
                            ${zoneBadgeHtml}
                        </div>
                    </td>
                    <td class="summary-cell-num" data-label="${escapeActaHtml(t('summary_col_pj', lang))}">${item.ej}</td>
                    <td class="summary-cell-num summary-val-win" data-label="${escapeActaHtml(t('summary_col_w', lang))}">${item.eg}</td>
                    ${anyDraws ? `<td class="summary-cell-num summary-val-draw" data-label="${escapeActaHtml(t('summary_col_d', lang))}">${item.draws}</td>` : ''}
                    <td class="summary-cell-num summary-val-loss" data-label="${escapeActaHtml(t('summary_col_l', lang))}">${item.ep}</td>
                    <td class="summary-cell-pts" data-label="${escapeActaHtml(t('summary_col_pts', lang))}"><strong>${item.pts}</strong></td>
                    <td class="summary-cell-form" data-label="${escapeActaHtml(t('summary_col_last5', lang))} (${escapeActaHtml(t('summary_form_dir', lang))})">
                        ${formHtml}
                    </td>
                    <td class="summary-cell-action">
                        <button type="button" class="summary-team-btn" data-league-target="${escapeActaHtml(item.shortId)}">
                            ${escapeActaHtml(t('summary_view_team', lang))} &rarr;
                        </button>
                    </td>
                </tr>
            `;
        }).join('');

        return `
            <div class="summary-category-block">
                <div class="summary-category-header">
                    <h3 class="font-heading summary-category-title">${escapeActaHtml(t(group.titleKey, lang))}</h3>
                    <span class="summary-category-count">${group.items.length} ${escapeActaHtml(t('summary_teams_count', lang))}</span>
                </div>
                <div class="summary-table-wrap">
                    <table class="summary-standings-table">
                        <thead>
                            <tr>
                                <th>${escapeActaHtml(t('summary_col_team', lang))}</th>
                                <th>${escapeActaHtml(t('summary_col_pos', lang))}</th>
                                <th style="text-align:center;">${escapeActaHtml(t('summary_col_pj', lang))}</th>
                                <th style="text-align:center;">${escapeActaHtml(t('summary_col_w', lang))}</th>
                                ${anyDraws ? `<th style="text-align:center;">${escapeActaHtml(t('summary_col_d', lang))}</th>` : ''}
                                <th style="text-align:center;">${escapeActaHtml(t('summary_col_l', lang))}</th>
                                <th style="text-align:center;">${escapeActaHtml(t('summary_col_pts', lang))}</th>
                                <th>${escapeActaHtml(t('summary_col_last5', lang))} <span class="summary-th-sub">(${escapeActaHtml(t('summary_form_dir', lang))})</span></th>
                                <th style="text-align:right;">${escapeActaHtml(t('summary_col_action', lang))}</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${rowsHtml}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }).join('');

    container.innerHTML = `
        <div class="summary-header-card">
            <div class="summary-header-top">
                <div>
                    <span class="balance-kicker">${escapeActaHtml(t('summary_kicker', lang))}</span>
                    <h2 class="font-heading summary-main-title">${t('summary_title', lang)}</h2>
                    <p class="summary-subtitle">${escapeActaHtml(t('summary_subtitle', lang))}</p>
                </div>
            </div>
            <div class="summary-kpi-grid">
                <div class="summary-kpi-card">
                    <span class="summary-kpi-val">${totalTeamsCount}</span>
                    <span class="summary-kpi-label">${escapeActaHtml(t('summary_kpi_teams', lang))}</span>
                </div>
                <div class="summary-kpi-card kpi-top">
                    <span class="summary-kpi-val">${top2Count}</span>
                    <span class="summary-kpi-label">${escapeActaHtml(t('summary_kpi_top', lang))}</span>
                </div>
                <div class="summary-kpi-card">
                    <span class="summary-kpi-val"><span style="color:#66bb6a;">${totalWins}${escapeActaHtml(wShort)}</span> - <span style="color:#ef5350;">${totalLosses}${escapeActaHtml(lShort)}</span></span>
                    <span class="summary-kpi-label">${escapeActaHtml(t('summary_kpi_balance', lang))} (${totalPlayed} ${escapeActaHtml(t('summary_col_pj', lang))})</span>
                </div>
                <div class="summary-kpi-card ${winPct >= 50 ? 'kpi-good' : 'kpi-low'}">
                    <span class="summary-kpi-val">${winPct}%</span>
                    <span class="summary-kpi-label">${escapeActaHtml(t('summary_kpi_winpct', lang))}</span>
                </div>
            </div>
        </div>
        ${groupsHtml}
    `;

    container.querySelectorAll('[data-league-target]').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-league-target');
            if (targetId && typeof window.showLeagueFromSelect === 'function') {
                window.showLeagueFromSelect(targetId, true);
            }
        });
    });

    container.querySelectorAll('.summary-form-dot').forEach(dot => {
        dot.addEventListener('click', (e) => {
            e.stopPropagation();
            const text = dot.getAttribute('data-tooltip');
            if (text) showSummaryFormTooltip(dot, text);
        });
    });
}

window.__refreshStandingsSummary = renderStandingsSummary;

// ==========================================
// CAMPEONATO DE CATALUÑA — REUS 2026 (campeonatos.html)
// ==========================================
function initCampeonatoReus2026() {
    const chipsEl = document.getElementById('playerChips');
    const rosterEl = document.getElementById('roster');
    const daysEl = document.getElementById('days');
    const condGridEl = document.getElementById('condGrid');
    const countLineEl = document.getElementById('countLine');
    const emptySegurosEl = document.getElementById('emptySeguros');
    const emptyCondEl = document.getElementById('emptyCond');
    const wrapEl = document.querySelector('.campeonato-wrap');

    if (!chipsEl || !rosterEl || !daysEl || !condGridEl || !countLineEl || !emptySegurosEl || !emptyCondEl) {
        return;
    }

    const PLAYERS = [
        { id: "delmoral", name: "Bruno Del Moral", short: "Del Moral", cat: "Aleví masc.", events: "Individual, dobles y equipos" },
        { id: "balart", name: "Eric Balart", short: "Balart", cat: "Aleví masc.", events: "Individual (grupo 10), dobles y equipos" },
        { id: "pascual", name: "Leandre Pascual", short: "Pascual", cat: "Cadete masc.", events: "Individual, dobles y equipos cadete; equipos juvenil" },
        { id: "ramirez", name: "Oscar Ramírez", short: "Ramírez", cat: "Infantil y cadete masc.", events: "Individual, dobles y equipos cadete; individual y dobles infantil; equipos juvenil" },
        { id: "soler", name: "Marcel Soler", short: "Soler", cat: "Infantil masc.", events: "Equipos cadete; individual, dobles y equipos infantil" },
        { id: "pages", name: "Arnau Pagès", short: "Pagès", cat: "Infantil masc.", events: "Equipos infantil" },
        { id: "casanovas", name: "Aina Casanovas", short: "Casanovas", cat: "Infantil y cadete fem.", events: "Baixa en individual cadete e infantil y en dobles cadete; sustituida por Llovet en equipos cadete" },
        { id: "llovet", name: "Agnès Llovet", short: "Llovet", cat: "Infantil y cadete fem.", events: "Individual, dobles y equipos cadete; individual infantil, dobles infantil con Ariadna Arnau y equipos infantil «A»" },
        { id: "hernan", name: "Zoe Hernan", short: "Hernan", cat: "Cadete fem.", events: "Individual cadete (grupo 2) y equipos cadete (grupo 1) con Llovet; dobles cadete no se juega por la baixa de Casanovas" },
        { id: "trallero", name: "Ona Trallero", short: "Trallero", cat: "Infantil fem.", events: "Dobles cadete; equipos sub-21 con Macià; individual y dobles infantil; equipos infantil «A» con Llovet y Cayellas" },
        { id: "cayellas", name: "Carla Cayellas", short: "Cayellas", cat: "Infantil fem.", events: "Individual y dobles infantil; equipos infantil «A» con Trallero y Llovet" },
        { id: "prieto", name: "Arnau Prieto", short: "Prieto", cat: "Juvenil y sub-21 masc.", events: "Individual y dobles sub-21; individual, dobles y equipos juvenil" },
        { id: "macia", name: "Núria Macià", short: "Macià", cat: "Sub-21 fem.", events: "Equipos sub-21 con Trallero" }
    ];

    /* [hora, mesa, prueba, falcons, rival, jugadores, estadoOpcional] */
    const DAYS = [
        {
            title: "Sábado 19 de diciembre",
            sub: "Individuales y dobles · aleví, cadete y sub-21",
            matches: [
                ["09:00", "9", "Individual aleví masc.", "Del Moral", "Jan Amadoz (Lluïsos)", "delmoral"],
                ["09:00", "12", "Individual aleví masc. · grupo 10 · arbitraje", "Balart (árbitro)", "Romeo Jurado vs Marc Adrià Siles", "balart", "arbitraje"],
                ["09:00", "28", "Individual cadete masc.", "Ramírez", "Tomàs Massanas (CTT Barcelona)", "ramirez"],
                ["09:25", "20", "Individual cadete masc.", "Pascual", "Guillem Vergés (Vilablareix)", "pascual"],
                ["09:50", "9", "Individual aleví masc.", "Del Moral", "Martí Casanelles (Sant Cugat)", "delmoral"],
                ["09:50", "12", "Individual aleví masc. · grupo 10", "Balart", "Romeo Jurado (CPP Igualada)", "balart"],
                ["10:15", "20", "Individual cadete masc.", "Pascual", "Dylan Bertolín (L'Hospitalet)", "pascual"],
                ["10:15", "28", "Individual cadete masc.", "Ramírez", "Iu Yuste (Badalona)", "ramirez"],
                ["10:40", "12", "Individual aleví masc. · grupo 10", "Balart", "Adrián Sequera (CTT Santa Perpètua)", "balart"],
                ["11:05", "9", "Individual aleví masc.", "Del Moral", "Nil Peregrí (Cambrils)", "delmoral"],
                ["11:05", "20", "Individual cadete masc.", "Pascual", "Quim Barberà (CN Sabadell)", "pascual"],
                ["11:30", "12", "Individual aleví masc. · grupo 10", "Balart", "Marc Adrià Siles (CETT Esparreguera)", "balart"],
                ["11:30", "28", "Individual cadete masc.", "Ramírez", "Axel Garrido (Els Joves)", "ramirez"],
                ["11:55", "9", "Individual aleví masc.", "Del Moral", "Martí Collell (Girbau Vic)", "delmoral"],
                ["11:55", "12", "Individual aleví masc. · grupo 10 · arbitraje", "Balart (árbitro)", "Romeo Jurado vs Adrián Sequera", "balart", "arbitraje"],
                ["12:20", "12", "Individual aleví masc. · grupo 10", "Balart", "Miquel Muñoz (Club Gimnàstic)", "balart"],
                ["12:20", "20", "Individual cadete masc.", "Pascual", "Yago Isern (Els 8)", "pascual"],
                ["12:45", "28", "Individual cadete masc.", "Ramírez", "Adrià Benet (Borges)", "ramirez"],
                ["13:10", "1", "Individual cadete fem.", "Llovet", "Jana Manresa (Ganxets)", "llovet"],
                ["13:10", "8", "Individual cadete fem. · grupo 2", "Hernan", "Laia Font (CTT Calella)", "hernan"],
                ["13:10", "20", "Individual sub-21 masc.", "Prieto", "Pau Riudavets (CTT Barcelona)", "prieto"],
                ["13:35", "20", "Individual sub-21 masc.", "Prieto", "Pol Bonavila (Ateneu 1882)", "prieto"],
                ["14:00", "8", "Individual cadete fem. · grupo 2 · arbitraje", "Hernan (árbitra)", "Laia Font vs Karen Yang", "hernan", "arbitraje"],
                ["14:00", "21", "Individual sub-21 masc.", "Prieto", "Joan Rivas (Ulldecona)", "prieto"],
                ["14:25", "1", "Individual cadete fem.", "Llovet", "Mar Sierra (Borges)", "llovet"],
                ["14:25", "8", "Individual cadete fem. · grupo 2", "Hernan", "Aina Araque (CTT Ganxets)", "hernan"],
                ["14:25", "21", "Individual sub-21 masc.", "Prieto", "Pablo Lucas (Badalona)", "prieto"],
                ["14:50", "8", "Individual cadete fem. · grupo 2 · arbitraje", "Hernan (árbitra)", "Laia Font vs Aina Araque", "hernan", "arbitraje"],
                ["15:15", "1", "Individual cadete fem.", "Llovet", "Ariadna Arnau (Ripollet)", "llovet"],
                ["15:15", "8", "Individual cadete fem. · grupo 2", "Hernan", "Karen Yang (CN Sabadell)", "hernan"],
                ["16:10", "12", "Dobles cadete masc.", "Pascual / Ramírez", "Romeu Martí / Oriol Roger (Girbau Vic TT)", "pascual ramirez"],
                ["17:40", "4", "Dobles aleví masc.", "Del Moral / Balart", "ganador de Glantz / Glantz (Esparreguera) o Villarroya / Cañada (Ripollet)", "delmoral balart"],
                ["19:10", "6", "Dobles sub-21 masc.", "Prieto / Pau González (Vilablareix)", "Pous / Guinart (Els 8)", "prieto"],
                ["19:10", "11", "Dobles cadete fem. · octavos · baixa — no se juega", "Hernan / Casanovas", "Nikolaewna / Araque (avanzan sin jugar)", "hernan casanovas", "baixa"],
                ["20:10", "2", "Dobles cadete fem. · cuartos", "Trallero / Llovet", "Arnau / Barreda (Ripollet)", "trallero llovet"]
            ]
        },
        {
            title: "Domingo 20 de diciembre",
            sub: "Equipos · aleví, cadete y sub-21",
            matches: [
                ["11:45", "3", "Equipos aleví masc.", "Del Moral / Balart", "CTT Cambrils Oleastrum", "delmoral balart"],
                ["11:45", "23", "Equipos cadete masc.", "Soler / Pascual / Ramírez", "CTT Ripollet", "soler pascual ramirez"],
                ["13:00", "1", "Equipos aleví masc.", "Del Moral / Balart", "Sosmatic Badalona", "delmoral balart"],
                ["13:00", "24", "Equipos cadete masc.", "Soler / Pascual / Ramírez", "Girbau Vic TT", "soler pascual ramirez"],
                ["14:15", "3", "Equipos aleví masc.", "Del Moral / Balart", "UE Sant Cugat B", "delmoral balart"],
                ["14:15", "24", "Equipos cadete masc.", "Soler / Pascual / Ramírez", "Euroclima Badalona", "soler pascual ramirez"],
                ["16:00", "4", "Equipos cadete fem. · grupo 1", "Hernan / Llovet", "Autoescola Tatchepol Ripollet", "hernan llovet"],
                ["16:00", "3", "Equipos sub-21 fem. · baixa — no se juega", "Macià / Trallero", "Girbau Vic TT (baixa)", "macia trallero", "baixa"],
                ["17:30", "2", "Equipos sub-21 fem.", "Macià / Trallero", "CTT Amics Terrassa", "macia trallero"],
                ["19:00", "4", "Equipos cadete fem. · grupo 1", "Hernan / Llovet", "TT Cassà", "hernan llovet"],
                ["19:00", "1", "Equipos sub-21 fem.", "Macià / Trallero", "Sosmatic Badalona", "macia trallero"]
            ]
        },
        {
            title: "Lunes 21 de diciembre",
            sub: "Equipos sub-21 fem. por la mañana · grupos infantil masc. y juvenil masc. por la tarde",
            matches: [
                ["10:30", "4", "Equipos sub-21 fem.", "Macià / Trallero", "UE Sant Cugat", "macia trallero"],
                ["12:00", "12", "Equipos sub-21 fem.", "Macià / Trallero", "CN Sabadell", "macia trallero"],
                ["15:30", "19", "Individual infantil masc. · grupo 19", "Ramírez", "Àlex Jiménez", "ramirez"],
                ["15:55", "8", "Individual infantil masc. · grupo 10", "Soler", "Bernat Dinarés", "soler"],
                ["16:20", "19", "Individual infantil masc. · grupo 19", "Ramírez", "Gael Suarez", "ramirez"],
                ["17:10", "8", "Individual infantil masc. · grupo 10", "Soler", "Pablo Jurado", "soler"],
                ["17:10", "22", "Individual juvenil masc. · grupo 1", "Prieto", "Biel Codolà", "prieto"],
                ["17:35", "19", "Individual infantil masc. · grupo 19", "Ramírez", "Biel Bartolomé", "ramirez"],
                ["18:00", "22", "Individual juvenil masc. · grupo 1", "Prieto", "Mark Zi Yan He", "prieto"],
                ["18:25", "8", "Individual infantil masc. · grupo 10", "Soler", "Eric Hurtado", "soler"],
                ["18:25", "19", "Individual infantil masc. · grupo 19", "Ramírez", "Jordi Murga", "ramirez"],
                ["18:50", "22", "Individual juvenil masc. · grupo 1", "Prieto", "Marti Jimenez", "prieto"],
                ["19:15", "8", "Individual infantil masc. · grupo 10", "Soler", "Jan Palmer", "soler"]
            ]
        },
        {
            title: "Martes 22 de diciembre",
            sub: "Individual y dobles infantil y juvenil · grupos y primeras rondas fijas",
            matches: [
                ["09:00", "9", "Individual infantil fem. · grupo 3", "Llovet", "Elsa Benet", "llovet"],
                ["09:25", "12", "Individual infantil fem. · grupo 5", "Trallero", "Aina Ledesma", "trallero"],
                ["09:25", "22", "Dobles infantil masc.", "Soler / Ramírez", "Joel Daranas / Àlex Jiménez", "soler ramirez"],
                ["09:50", "8", "Individual infantil fem. · grupo 2", "Cayellas", "Iman El Mouhmouh", "cayellas"],
                ["09:50", "9", "Individual infantil fem. · grupo 3", "Llovet", "Elsa Tarragó", "llovet"],
                ["10:40", "8", "Individual infantil fem. · grupo 2", "Cayellas", "Judit Rocabert", "cayellas"],
                ["10:40", "12", "Individual infantil fem. · grupo 5", "Trallero", "Mireia Rodríguez", "trallero"],
                ["11:05", "9", "Individual infantil fem. · grupo 3", "Llovet", "Marta Silvestre", "llovet"],
                ["11:30", "8", "Individual infantil fem. · grupo 2", "Cayellas", "Laura Riba", "cayellas"],
                ["11:55", "9", "Individual infantil fem. · grupo 3", "Llovet", "Sofia Nikolaewna", "llovet"],
                ["11:55", "12", "Individual infantil fem. · grupo 5", "Trallero", "Lia Sitjà", "trallero"],
                ["12:20", "8", "Individual infantil fem. · grupo 2", "Cayellas", "Anna Calbó", "cayellas"],
                ["12:45", "12", "Individual infantil fem. · grupo 5", "Trallero", "Mar Sierra", "trallero"],
                ["16:00", "19", "Dobles juvenil masc. · octavos", "Prieto / Pablo Lucas", "ganadores del cruce previo de las 13:10", "prieto"],
                ["16:30", "12", "Dobles infantil fem. · octavos", "Trallero / Cayellas", "Judit Rocabert / Aina Rocabert", "trallero cayellas"],
                ["17:30", "26", "Dobles infantil fem. · cuartos", "Llovet / Ariadna Arnau", "ganadoras de Benet / Nikolaewna o Riba / Tarrago (directas a cuartos)", "llovet"]
            ]
        },
        {
            title: "Miércoles 23 de diciembre",
            sub: "Equipos infantil y juvenil · grupos y cuartos infantil fem. A",
            matches: [
                ["09:00", "9", "Equipos infantil masc. · grupo G07", "Soler / Pagès", "CPP Igualada", "soler pages"],
                ["09:00", "22", "Equipos juvenil masc. · grupo G01", "Prieto / Pascual / Ramírez", "Reus Deportiu", "prieto pascual ramirez"],
                ["10:15", "21", "Equipos juvenil masc. · grupo G01", "Prieto / Pascual / Ramírez", "CN Sabadell «B»", "prieto pascual ramirez"],
                ["11:30", "16", "Equipos infantil masc. · grupo G07", "Soler / Pagès", "CTT Vilablareix «C»", "soler pages"],
                ["11:30", "22", "Equipos juvenil masc. · grupo G01", "Prieto / Pascual / Ramírez", "Club Gimnàstic", "prieto pascual ramirez"],
                ["12:45", "16", "Equipos infantil masc. · grupo G07", "Soler / Pagès", "Titus Badalona", "soler pages"],
                ["19:00", "2/3/4/5", "Equipos infantil fem. A · cuartos", "Trallero / Llovet / Cayellas (Falcons «A»)", "por asignar (directas a cuartos, sin fase de grupos)", "trallero llovet cayellas"]
            ]
        }
    ];

    const COND = [
        {
            when: "Sábado 19, tarde · 16:40–20:40",
            title: "Eliminatorias individuales",
            yt: "Posible YouTube según la mesa que toque",
            body: "Previas, dieciseisavos, octavos y cuartos según la categoría, para quienes pasen de grupo: <b>Del Moral, Balart, Pascual, Ramírez, Llovet, Hernan y Prieto</b>. En el grupo 2 cadete femenino de <b>Hernan</b> (hoy sábado, mesa 8) se clasifican las dos primeras.",
            players: "delmoral balart pascual ramirez llovet hernan prieto"
        },
        {
            when: "Domingo 20 · 09:30 y 10:30",
            title: "Semifinales y finales individuales",
            yt: "Posible YouTube según la mesa que toque",
            body: "Semifinales a las 09:30 y finales a las 10:30 en aleví, cadete y sub-21, si los Falcons llegan hasta ahí.",
            players: "delmoral balart pascual ramirez llovet hernan prieto"
        },
        {
            when: "Sábado 19, tarde/noche · domingo 20, 09:00 y 10:00",
            title: "Rondas de dobles",
            yt: "YouTube si llegan a la final de dobles cadete femenino: domingo 20 a las 10:00, mesa 11; la semifinal posible es en la mesa 9, sin cámara. El resto de rondas, según la mesa que toque",
            body: "Rondas siguientes de dobles el sábado por la tarde y la noche; semifinales el domingo a las 09:00 y finales a las 10:00. En dobles cadete femenino, si <b>Trallero / Llovet</b> ganan los cuartos del sábado (20:10, mesa 2, vs Arnau/Barreda), la semifinal posible es el <b>domingo 20 a las 09:00 en la mesa 9</b> y la final posible el <b>domingo 20 a las 10:00 en la mesa 11</b>. El dobles cadete femenino <b>Hernan / Casanovas no se juega</b> por la baixa de Casanovas: Nikolaewna/Araque avanzan sin jugar (octavos hoy sábado a las 19:10, mesa 11).",
            players: "delmoral balart pascual ramirez trallero llovet prieto"
        },
        {
            when: "Domingo 20, 17:30 y 19:00 · lunes 21, 09:00, 10:30 y 12:00",
            title: "Eliminatorias de equipos aleví y cadete masc.",
            yt: "YouTube si llegan a las finales: lunes 21 a las 12:00, mesa 11 (aleví) y mesa 10 (cadete masculino), ambas con cámara",
            body: "Cruces de equipos aleví (<b>Del Moral / Balart</b>) y cadete masculino (<b>Soler / Pascual / Ramírez</b>) según la clasificación del grupo. Las finales posibles son el <b>lunes 21 a las 12:00</b>: la aleví en la <b>mesa 11</b> y la cadete masculina en la <b>mesa 10</b>, ambas con cámara.",
            players: "delmoral balart soler pascual ramirez"
        },
        {
            when: "Lunes 21 · 10:30 y 12:00",
            title: "Semifinal y final de equipos cadete fem.",
            yt: "YouTube si llegan a la final: lunes 21 a las 12:00, mesa 3; la semifinal, si toca la mesa 3",
            body: "<b>Hernan / Llovet</b> juegan el grupo 1 el domingo en la mesa 4 (con cámara), y se clasifican los dos primeros. Si pasan: semifinal el lunes a las <b>10:30 (mesa 2 o 3)</b> y final a las <b>12:00 en la mesa 3</b>.",
            players: "hernan llovet"
        },
        {
            when: "Martes 22 · desde las 09:50",
            title: "Eliminatorias individual infantil masc.",
            yt: "YouTube si llegan a la final: martes 22 a las 20:45, mesa 3",
            body: "Se clasifican los dos primeros de cada grupo. Si <b>Soler</b> o <b>Ramírez</b> pasan: previas el martes desde las 09:50, octavos a las 16:30/17:00, cuartos a las 18:00, semifinal a las 19:00 y final a las 20:45 en la mesa 3.",
            players: "soler ramirez"
        },
        {
            when: "Martes 22 · desde las 11:05",
            title: "Rondas de dobles infantil masc.",
            yt: "YouTube si llegan a la final: martes 22 a las 20:15, mesa 10",
            body: "Si <b>Soler / Ramírez</b> ganan su primer partido (09:25, mesa 22): siguiente ronda a las 11:05 en la mesa 28, y después a las 12:45, 16:00 y 17:30, semifinal a las 19:00 y final a las 20:15 en la mesa 10.",
            players: "soler ramirez"
        },
        {
            when: "Martes 22 · desde las 17:00",
            title: "Eliminatorias individual infantil fem.",
            yt: "YouTube si llegan a la final: martes 22 a las 20:45, mesa 4",
            body: "Se clasifican las dos primeras de cada grupo: octavos a las 17:00, cuartos a las 18:30, semifinal a las 19:30 y final a las 20:45 en la mesa 4. <b>Llovet, Cayellas y Trallero</b> necesitan pasar de grupo. <b>Casanovas es baixa</b> en esta prueba.",
            players: "llovet cayellas trallero"
        },
        {
            when: "Martes 22 · desde las 17:30",
            title: "Rondas de dobles infantil fem. Trallero / Cayellas",
            yt: "YouTube si llegan a la final: martes 22 a las 20:15, mesa 3; la semifinal posible es en la mesa 12, sin cámara",
            body: "Tras el resorteo, si <b>Trallero / Cayellas</b> ganan los octavos (16:30, mesa 12, vs Judit Rocabert / Aina Rocabert): cuartos a las 17:30 en la mesa 27 contra Sitjà/Abel, semifinal posible a las <b>19:00 en la mesa 12</b> (sin cámara) y final posible a las <b>20:15 en la mesa 3</b> (YouTube si llegan).",
            players: "trallero cayellas"
        },
        {
            when: "Martes 22 · 19:00 y 20:15",
            title: "Semifinal y final de dobles infantil fem. Llovet / Arnau",
            yt: "YouTube si llegan: semifinal posible martes 22 a las 19:00, mesa 11, y final posible a las 20:15, mesa 3",
            body: "<b>Llovet</b> juega ahora con <b>Ariadna Arnau</b>, directas a cuartos el martes a las <b>17:30 en la mesa 26</b>, contra las ganadoras de <b>Benet / Nikolaewna</b> o <b>Riba / Tarrago</b>. Si ganan: semifinal posible a las <b>19:00 en la mesa 11</b> y final posible a las <b>20:15 en la mesa 3</b>, ambas por YouTube si llegan.",
            players: "llovet"
        },
        {
            when: "Martes 22 · desde las 09:25",
            title: "Eliminatorias individual juvenil masc.",
            yt: "Posible YouTube según la mesa que toque; la final posible es en la mesa 5, sin cámara",
            body: "Si <b>Prieto</b> pasa de grupo: previas el martes a las 09:25, dieciseisavos a las 12:20, octavos a las 17:30, cuartos a las 18:30, semifinal a las 19:30 y final posible el <b>martes 22 a las 20:45 en la mesa 5</b>.",
            players: "prieto"
        },
        {
            when: "Martes 22 · desde las 18:00",
            title: "Rondas de dobles juvenil masc. Prieto / Lucas",
            yt: "YouTube si avanzan: cuartos el martes 22 a las 18:00, mesa 3, y final a las 20:15, mesa 4",
            body: "Si <b>Prieto / Pablo Lucas</b> ganan los octavos (16:00, mesa 19): cuartos a las 18:00 en la mesa 3, semifinal a las 19:00 en la mesa 26 y final a las 20:15 en la mesa 4.",
            players: "prieto"
        },
        {
            when: "Jueves 24 · 09:00 y 10:30",
            title: "Semifinal y final de equipos infantil fem. A",
            yt: "Posible YouTube en la semifinal según la mesa que toque; la final es en la mesa 9, sin cámara",
            body: "Falcons SBD – Smatsa «A» (<b>Trallero / Llovet / Cayellas</b>, composición confirmada) ya está en cuartos (miércoles 19:00, partido fijo, sin fase de grupos). Si gana los cuartos: semifinal el jueves a las 09:00 y final a las 10:30 en la mesa 9. Falcons «B» figura como <b>baixa</b> y no juega el grupo del miércoles.",
            players: "trallero llovet cayellas"
        },
        {
            when: "Miércoles 23, tarde · jueves 24, 09:00 y 10:30",
            title: "Eliminatorias de equipos infantil masc.",
            yt: "YouTube si llegan a la final: jueves 24 a las 10:30, mesa 4",
            body: "Se clasifican los dos primeros del grupo G07. Si <b>Soler / Pagès</b> pasan: eliminatorias el miércoles por la tarde (rondas a las 16:00, 17:30 y 19:00 según la posición y la ronda, cuadro aún sin nombres), semifinal el jueves a las 09:00 (mesa 5/6) y final a las 10:30 en la mesa 4.",
            players: "soler pages"
        },
        {
            when: "Miércoles 23, tarde · jueves 24, 09:00 y 10:30",
            title: "Eliminatorias de equipos juvenil masc.",
            yt: "YouTube si llegan a la final: jueves 24 a las 10:30, mesa 11; la semifinal, si toca la mesa 11",
            body: "Se clasifican los dos primeros del grupo G01. Si <b>Prieto / Pascual / Ramírez</b> pasan: eliminatorias el miércoles (16:00 y 17:30/19:00 según la posición, cuadro aún sin nombres), semifinal el jueves a las 09:00 (mesa 11/12) y final a las 10:30 en la mesa 11.",
            players: "prieto pascual ramirez"
        }
    ];

    const PLAY_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.14v13.72c0 .8.87 1.3 1.56.88l10.5-6.86a1.04 1.04 0 0 0 0-1.76L9.56 4.26A1.04 1.04 0 0 0 8 5.14z"/></svg>';
    const CAM_TABLES = { "3": 1, "4": 1, "10": 1, "11": 1 };
    /* Enlaces YouTube sábado 19/12/2026, solo sesión de mañana «MATI» (canal FCTT).
       Los de la tarde aún no están publicados: no reutilizar estos para la tarde. */
    const YT_SAT_MORNING = {
        "3": "https://www.youtube.com/watch?v=iJOcf7MQCvI",
        "4": "https://www.youtube.com/watch?v=3TUrNzdgTAA",
        "10": "https://www.youtube.com/watch?v=wXylFOYFNhU",
        "11": "https://www.youtube.com/watch?v=vtqibIsaRtg"
    };

    function esc(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    }

    function syncStickyOffsets() {
        const navbar = document.querySelector('.navbar');
        const filtersEl = document.getElementById('filtros');
        const segurosSection = document.getElementById('seguros');
        const navH = navbar ? Math.ceil(navbar.getBoundingClientRect().height) : 110;
        if (wrapEl) {
            wrapEl.style.setProperty('--camp-nav-offset', `${navH}px`);
        }
        if (segurosSection) {
            const filtersH = filtersEl ? Math.ceil(filtersEl.getBoundingClientRect().height) : 130;
            segurosSection.style.scrollMarginTop = `${navH + filtersH + 12}px`;
        }
    }

    // Chips
    chipsEl.innerHTML = '';
    const allChip = document.createElement('button');
    allChip.type = 'button';
    allChip.className = 'chip';
    allChip.setAttribute('aria-pressed', 'true');
    allChip.dataset.player = 'all';
    allChip.textContent = t('camp_reus_all_club');
    chipsEl.appendChild(allChip);

    PLAYERS.forEach(p => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'chip';
        b.textContent = p.short;
        b.setAttribute('aria-pressed', 'false');
        b.dataset.player = p.id;
        chipsEl.appendChild(b);
    });

    // Plantilla
    rosterEl.innerHTML = '';
    PLAYERS.forEach(p => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'player';
        b.dataset.player = p.id;
        b.innerHTML = `<div class="name">${esc(p.name)}</div><div class="cat">${esc(p.cat)}</div><div class="events">${esc(p.events)}</div>`;
        b.addEventListener('click', () => {
            setFilter(p.id);
            syncStickyOffsets();
            const target = document.getElementById('seguros');
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
        rosterEl.appendChild(b);
    });

    // Partidos seguros
    daysEl.innerHTML = '';
    const tableWord = t('camp_reus_table_word');
    const noPlayWord = t('camp_reus_no_play');
    DAYS.forEach((day, dayIdx) => {
        const sec = document.createElement('div');
        sec.className = 'day';
        let html = `<div class="day-head"><h3>${esc(day.title)}</h3><span>${esc(day.sub)}</span></div>`;
        day.matches.forEach(m => {
            const isBaixa = m[6] === 'baixa';
            const isArbitraje = m[6] === 'arbitraje';
            const mesas = String(m[1]).split('/');
            const camCount = mesas.filter(tb => CAM_TABLES[tb]).length;
            const ytKind = (!isBaixa && camCount === mesas.length) ? '1'
                : (!isBaixa && camCount > 0) ? 'possible' : '';
            const isSatMorning = dayIdx === 0 && parseInt(m[0], 10) < 16;
            const isSatAfternoon = dayIdx === 0 && parseInt(m[0], 10) >= 16;
            let ytBadge = '';
            if (ytKind === '1' && isSatMorning && YT_SAT_MORNING[m[1]]) {
                ytBadge = `<a class="yt-badge" href="${YT_SAT_MORNING[m[1]]}" target="_blank" rel="noopener" title="Ver en YouTube: mesa ${esc(m[1])}, sesión de mañana «MATI» del sábado 19">${PLAY_SVG}YouTube · mañana</a>`;
            } else if (ytKind === '1' && isSatAfternoon) {
                ytBadge = `<span class="yt-badge pending" title="Mesa con cámara: enlace de YouTube de la tarde aún sin publicar">${PLAY_SVG}YouTube tarde: pendiente</span>`;
            } else if (ytKind === '1') {
                ytBadge = `<span class="yt-badge" title="Retransmitido por YouTube: mesa con cámara">${PLAY_SVG}YouTube</span>`;
            } else if (ytKind === 'possible') {
                ytBadge = `<span class="yt-badge possible" title="Posible retransmisión por YouTube según la mesa que toque">${PLAY_SVG}Posible YouTube</span>`;
            }
            const mesaLabel = isBaixa ? `${noPlayWord} · ${tableWord} ${m[1]}` : `${tableWord} ${m[1]}`;
            html += `<div class="match${isBaixa ? ' baixa' : ''}${isArbitraje ? ' arbitraje' : ''}" data-players="${esc(m[5])}"${isBaixa ? ' data-baixa="1"' : ''}${isArbitraje ? ' data-arbitraje="1"' : ''}${ytKind ? ` data-yt="${ytKind}"` : ''}>`
                + `<div class="when"><div class="time">${esc(m[0])}</div><span class="mesa" data-mesa-num="${esc(m[1])}"${isBaixa ? ' data-baixa-mesa="1"' : ''}>${esc(mesaLabel)}</span>${ytBadge ? `<br>${ytBadge}` : ''}</div>`
                + `<div class="what"><div class="prueba">${esc(m[2])}</div>`
                + `<div class="who">${esc(m[3])}</div>`
                + `<div class="vs">${isArbitraje ? '' : 'vs '}<b>${esc(m[4])}</b></div></div></div>`;
        });
        sec.innerHTML = html;
        daysEl.appendChild(sec);
    });

    // Eliminatorias posibles
    condGridEl.innerHTML = '';
    COND.forEach(it => {
        const d = document.createElement('div');
        d.className = 'camp-card cond-card';
        d.dataset.players = it.players;
        d.innerHTML = `<div class="when-line">${esc(it.when)}</div>`
            + (it.yt ? `<div class="yt-line${it.yt.indexOf('Posible') === 0 ? ' possible' : ''}">${PLAY_SVG}<span>${esc(it.yt)}</span></div>` : '')
            + `<h3>${esc(it.title)}</h3><p>${it.body}</p>`;
        condGridEl.appendChild(d);
    });

    let current = 'all';

    function matchesFilter(el) {
        if (current === 'all') return true;
        return (` ${el.dataset.players} `).indexOf(` ${current} `) !== -1;
    }

    function applyFilter() {
        let nSeg = 0;
        let nYT = 0;
        let nYTPoss = 0;
        daysEl.querySelectorAll('.day').forEach(day => {
            let visible = 0;
            day.querySelectorAll('.match').forEach(m => {
                const show = matchesFilter(m);
                m.hidden = !show;
                if (show) {
                    visible++;
                    if (!m.dataset.baixa && !m.dataset.arbitraje) nSeg++;
                    if (m.dataset.yt === '1') nYT++;
                    if (m.dataset.yt === 'possible') nYTPoss++;
                }
            });
            day.hidden = visible === 0;
        });

        let nCond = 0;
        condGridEl.querySelectorAll('.cond-card').forEach(c => {
            const show = matchesFilter(c);
            c.hidden = !show;
            if (show) nCond++;
        });

        emptySegurosEl.style.display = nSeg ? 'none' : 'block';
        emptyCondEl.style.display = nCond ? 'none' : 'block';

        const playerObj = PLAYERS.find(p => p.id === current);
        const who = current === 'all' ? t('camp_reus_all_club') : (playerObj ? playerObj.name : '');
        countLineEl.innerHTML = `<strong>${esc(who)}</strong> · ${nSeg} ${esc(t('camp_reus_count_seguros'))} · ${nCond} ${esc(t('camp_reus_count_cond'))}`
            + (nYT ? ` · ${nYT} ${esc(t('camp_reus_count_yt'))}` : '')
            + (nYTPoss ? ` · ${nYTPoss} ${esc(t('camp_reus_count_yt_poss'))}` : '');
    }

    function setFilter(id) {
        current = id;
        chipsEl.querySelectorAll('.chip').forEach(c => {
            c.setAttribute('aria-pressed', c.dataset.player === id ? 'true' : 'false');
        });
        applyFilter();
    }

    chipsEl.addEventListener('click', (e) => {
        const b = e.target.closest('.chip');
        if (b && b.dataset.player) {
            setFilter(b.dataset.player);
        }
    });

    window.__refreshCampeonatoReus = function () {
        allChip.textContent = t('camp_reus_all_club');
        const tw = t('camp_reus_table_word');
        const np = t('camp_reus_no_play');
        daysEl.querySelectorAll('.mesa[data-mesa-num]').forEach(el => {
            const num = el.getAttribute('data-mesa-num');
            el.textContent = el.hasAttribute('data-baixa-mesa') ? `${np} · ${tw} ${num}` : `${tw} ${num}`;
        });
        applyFilter();
        syncStickyOffsets();
    };

    window.addEventListener('resize', syncStickyOffsets);
    window.addEventListener('scroll', syncStickyOffsets, { passive: true });

    applyFilter();
    syncStickyOffsets();
}

function initCampeonatosTabs() {
    const tabs = Array.from(document.querySelectorAll('[data-camp-tab]'));
    const panels = Array.from(document.querySelectorAll('[data-camp-panel]'));
    const emptyState = document.getElementById('camp-empty-state');
    if (tabs.length === 0 || panels.length === 0) return;

    function syncSubmenuActive(activeSlug) {
        document.querySelectorAll('.nav-links .submenu a').forEach(link => {
            const href = link.getAttribute('href') || '';
            const parts = href.split('#');
            if (parts[0] === 'campeonatos.html' && parts[1]) {
                link.classList.toggle('active', Boolean(activeSlug && parts[1] === activeSlug));
            }
        });
    }

    function clearSelection() {
        tabs.forEach(tab => {
            tab.classList.remove('active');
            tab.setAttribute('aria-selected', 'false');
        });
        panels.forEach(panel => {
            panel.hidden = true;
        });
        if (emptyState) emptyState.hidden = false;
        syncSubmenuActive(null);
    }

    function activateTab(slug, { updateHash = false, scroll = false } = {}) {
        const targetPanel = panels.find(p => p.getAttribute('data-camp-panel') === slug);
        if (!targetPanel) {
            clearSelection();
            return;
        }

        if (emptyState) emptyState.hidden = true;

        tabs.forEach(tab => {
            const isMatch = tab.getAttribute('data-camp-tab') === slug;
            tab.classList.toggle('active', isMatch);
            tab.setAttribute('aria-selected', isMatch ? 'true' : 'false');
        });

        panels.forEach(panel => {
            panel.hidden = panel !== targetPanel;
        });

        syncSubmenuActive(slug);

        if (updateHash && window.location.hash !== `#${slug}`) {
            history.replaceState(null, '', `#${slug}`);
        }
        window.dispatchEvent(new Event('resize'));

        if (scroll) {
            targetPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.preventDefault();
            const slug = tab.getAttribute('data-camp-tab');
            if (slug) activateTab(slug, { updateHash: true, scroll: true });
        });
    });

    const initialHash = window.location.hash.replace(/^#/, '');
    if (initialHash) {
        activateTab(initialHash, { updateHash: false, scroll: false });
    } else {
        clearSelection();
    }

    window.addEventListener('hashchange', () => {
        const hashSlug = window.location.hash.replace(/^#/, '');
        if (hashSlug) {
            activateTab(hashSlug, { updateHash: false, scroll: true });
        } else {
            clearSelection();
        }
    });
}

// Initial calls
document.addEventListener('DOMContentLoaded', () => {
    initI18n();
    renderNewsSection();
    renderSquads();
    renderNextJornadaPublic();
    initMatchActas();
    initPlayerStats();
    translateTeamsPage(getCurrentLang());
    renderStandingsSummary(getCurrentLang());
    initBalancePage();
    initCampeonatosTabs();
    initCampeonatoReus2026();
});

