$inFile = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons\teams.html"
$outFile = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons\next.html"

$html = [System.IO.File]::ReadAllText($inFile, [System.Text.Encoding]::UTF8)

$outHtml = @"
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pr&oacute;xima Jornada - AE Falcons</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Oswald:wght@500;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/style.css">
    <style>
        .page-header { padding-top: 150px; padding-bottom: 50px; text-align: center; background: linear-gradient(to bottom, #111, var(--color-bg-dark)); }
        .team-block { background-color: var(--color-bg-card); border-radius: 8px; padding: 25px; margin-bottom: 40px; border: 1px solid #333; border-top: 4px solid var(--color-primary); }
        .standings-table { width: 100%; border-collapse: collapse; margin-top: 20px; margin-bottom: 20px; font-size: 0.95rem; white-space: nowrap;}
        .standings-table th, .standings-table td { padding: 10px 15px; text-align: left; border-bottom: 1px solid #333; }
        .standings-table th { background-color: rgba(211, 47, 47, 0.1); color: var(--color-primary); font-family: var(--font-heading); text-transform: uppercase;}
        .standings-table tr.highlight { background-color: rgba(255, 255, 255, 0.05); border-left: 4px solid var(--color-primary); }
        .match-card { padding: 20px; border-radius: 6px; background: rgba(255,255,255,0.02); border: 1px solid #222; position: relative; }
        .match-card:hover { background: rgba(255,255,255,0.04); border-color: #444; }
        .badge { padding: 3px 8px; border-radius: 4px; font-size: 0.7rem; font-weight: bold; text-transform: uppercase; letter-spacing: 0.5px; }
        .badge-jornada { background: var(--color-primary); color: white; }
        .badge-location { background: rgba(255,255,255,0.1); color: #ccc; }
    </style>
</head>
<body>
    <nav class="navbar">
        <div class="hamburger">
            <span></span>
            <span></span>
            <span></span>
        </div>
        <a href="index.html" class="logo"><span class="text-primary">AE</span> FALCONS</a>
        <ul class="nav-links">
            <li><a href="index.html" data-i18n="nav_home">Inicio</a></li>
            <li><a href="next.html" class="active" data-i18n="nav_next">Próxima Jornada</a></li>
            <li><a href="coaches.html" data-i18n="nav_coaches">Staff Técnico</a></li>
            <li><a href="activities.html" data-i18n="nav_activities">Actividades</a></li>
            <li><a href="teams.html" data-i18n="nav_teams">Equipos</a></li>
            <li><a href="info.html" data-i18n="nav_info">Información</a></li>
        </ul>
        <div class="nav-actions">
            <div class="lang-switcher">
                <a href="#" class="lang-icon" data-lang="ca" title="Català">
                    <svg viewBox="0 0 9 6" xmlns="http://www.w3.org/2000/svg">
                        <rect width="9" height="6" fill="#f1bf00"/>
                        <rect width="9" height="0.66" y="0.66" fill="#d32f2f"/>
                        <rect width="9" height="0.66" y="2" fill="#d32f2f"/>
                        <rect width="9" height="0.66" y="3.33" fill="#d32f2f"/>
                        <rect width="9" height="0.66" y="4.66" fill="#d32f2f"/>
                    </svg>
                </a>
                <a href="#" class="lang-icon active" data-lang="es" title="Español">
                    <svg viewBox="0 0 750 500" xmlns="http://www.w3.org/2000/svg">
                        <rect width="750" height="500" fill="#c60b1e"/>
                        <rect width="750" height="250" y="125" fill="#ffc400"/>
                    </svg>
                </a>
                <a href="#" class="lang-icon" data-lang="en" title="English">
                    <svg viewBox="0 0 60 30" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0,0 v30 h60 v-30 z" fill="#012169"/>
                        <path stroke="#fff" stroke-width="6" d="M0,0 L60,30 M60,0 L0,30"/>
                        <path stroke="#C8102E" stroke-width="4" d="M0,0 L60,30 M60,0 L0,30"/>
                        <path stroke="#fff" stroke-width="10" d="M30,0 v30 M0,15 h60"/>
                        <path stroke="#C8102E" stroke-width="6" d="M30,0 v30 M0,15 h60"/>
                    </svg>
                </a>
            </div>
            <a href="login.html" class="btn btn-outline" data-i18n="nav_login">Login</a>
        </div>
    </nav>
    <header class="page-header">
        <div class="container">
            <h1 class="section-title" data-i18n="next_jornada_title">Pr&oacute;xima <span class="text-primary">Jornada</span></h1>
            <p class="text-gray" style="max-width: 600px; margin: -30px auto 0;" data-i18n="next_jornada_p">Consulta los detalles del pr&oacute;ximo encuentro de todos nuestros equipos.</p>
        </div>
    </header>
    <section class="section">
        <div class="container">
"@

$teamsStore = @{}

$parts = $html -split '(?=<div id="league-)'
foreach ($p in $parts) {
    if ($p -match '(?s)<div id="league-([a-zA-Z0-9]+)" class="league-content"') {
        $id = $matches[1]
        $block = $p
        
        # Header (find first h2)
        $h2 = ""
        if ($block -match '(?s)<h2.*?</h2>') { $h2 = $matches[0] }
        
        # Table (optional)
        $table = ""
        if ($block -match '(?s)<div style="overflow-x: auto;">\s*<table class="standings-table".*?</table>\s*</div>') {
            $table = $matches[0]
        }
        
        if ($h2 -eq "" -and $p -match '(?s)<h2.*?</h2>') { $h2 = $matches[0] }

        $teamHtml = "`r`n            <div class=`"team-block`">`r`n"
        $teamHtml += "                <div style=`"margin-bottom: 20px; border-bottom: 1px solid #333; padding-bottom: 10px;`">$h2</div>`r`n"

        # Split cards
        $cards = $p -split '(?=<div class="card")'
        $nextCard = ""
        $targetPhase = ""
        
        foreach ($c in $cards) {
            if ($c -match '(?s)<div class="card".*?</div>\s*</div>') {
                $c_clean = $matches[0]
                if ($c_clean -match '(?i)Pendiente|Concentraci.n 6|Por def\.|>\s*-\s*<') {
                    if ($c_clean -notmatch '(?i)descansa') {
                        if ($c_clean -match '<span>\s*((?:Jornada|Concentraci.n|F\d+-J)\s*\d+)') {
                            $targetPhase = $matches[1]
                        }
                        break
                    }
                }
            }
        }
        
        if ($targetPhase -ne "") {
            foreach ($c in $cards) {
                if ($c -match '(?s)<div class="card".*?</div>\s*</div>') {
                    $c_clean = $matches[0]
                    $phaseRegex = [regex]::Escape($targetPhase) + "(?!\d)"
                    if ($c_clean -match $phaseRegex) {
                        if ($c_clean -notmatch '(?i)descansa') {
                            $nextCard += "$c_clean`r`n"
                        }
                    }
                }
            }
        } else {
            # Fallback: find any card with Pendiente, -, or future date
            foreach ($c in $cards) {
                if ($c -match '(?s)<div class="card".*?</div>\s*</div>') {
                    $c_clean = $matches[0]
                    if ($c_clean -match '(?i)Pendiente|Concentraci.n|Por def\.|>\s*-\s*<') {
                        if ($c_clean -notmatch '(?i)descansa') {
                            $nextCard += "$c_clean`r`n"
                            break
                        }
                    }
                }
            }
        }
        
        if ($nextCard -ne "") {
            # Rule: If card title has both teams "Team A - Team B" and NOT a concentration,
            # override the location label if "FALCONS" or "SABADELL" is on one side.
            $fixedCards = @()
            $cardsArr = $nextCard -split '(?=<div class="card")'
            foreach ($c in $cardsArr) {
                if ($c.Trim() -ne "") {
                    $updatedCard = $c
                    if ($updatedCard -match '<strong.*?>(.*?)</strong>') {
                        $pairing = $matches[1]
                        if ($pairing -match ' - ' -and $updatedCard -notmatch '(?i)Concentraci' -and $updatedCard -notmatch '(?i)descansa') {
                            $sides = $pairing -split ' - '
                            $newLoc = ""
                            if ($sides[0] -match '(?i)FALCONS|SABADELL') { $newLoc = "Local" }
                            elseif ($sides[1] -match '(?i)FALCONS|SABADELL') { $newLoc = "Visitante" }
                            
                            if ($newLoc -ne "") {
                                $updatedCard = $updatedCard -replace '>(Pendiente|Local|Visitante)</span>', ">$newLoc</span>"
                                $updatedCard = $updatedCard -replace '>(PENDIENTE|LOCAL|VISITANTE)</span>', ">$newLoc</span>"
                            }
                        }
                    }
                    $fixedCards += $updatedCard
                }
            }
            $nextCard = ($fixedCards -join "").Trim()
            
            $teamHtml += "                <h3 class=`"font-heading`" style=`"font-size: 1.1rem; margin-bottom: 10px; margin-top:20px; color: var(--color-primary);`" data-i18n=`"next_match_status`">Pr&oacute;ximo Partido / Estado</h3>`r`n"
            $teamHtml += "                <div style=`"display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 15px;`">$nextCard</div>`r`n"
        } else {
            $teamHtml += "                <p class=`"text-gray`" style=`"margin-top:20px;`" data-i18n=`"no_scheduled`">No hay partidos pendientes programados.</p>`r`n"
        }
        $teamHtml += "            </div>`r`n"
        
        $teamsStore[$id] = $teamHtml
    }
}

$order = @('dhf', 'primf', 'copaf', 'termn', 'pref', 'segb', 'tera', 'terb', 'quaa', 'quaab', 'vet4b')

foreach ($id in $order) {
    if ($teamsStore.ContainsKey($id)) {
        $outHtml += $teamsStore[$id]
    }
}

$outHtml += @"
        </div>
    </section>
    <footer>
        <h3 class="font-heading"><span class="text-primary">AE</span> FALCONS DE SABADELL</h3>
        <p class="text-gray" style="margin-top: 10px; font-size: 0.9rem;">Formando campeones desde la base hasta la &eacute;lite.</p>
    </footer>
    <script src="js/public.js"></script>
    <script src="js/hamburger.js"></script>
</body>
</html>
"@

[System.IO.File]::WriteAllText($outFile, $outHtml, [System.Text.Encoding]::UTF8)
Write-Host "Static next.html generated successfully with ordered layout."
