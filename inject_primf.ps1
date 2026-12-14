$htmlFile = "c:\Users\acer\.gemini\antigravity\scratch\ae-falcons\teams.html"
$primfFile = "c:\Users\acer\.gemini\antigravity\scratch\ae-falcons\primf.html"

$content = Get-Content $htmlFile -Raw
$primfContent = Get-Content $primfFile -Raw

# 1. Inject the button after dhf
$btnTarget = '<button class="league-btn active" onclick="showLeague(event, ''dhf'')">D. Honor Femenina</button>'
$btnReplacement = $btnTarget + "`r`n                <button class=""league-btn"" onclick=""showLeague(event, 'primf')"">Primera División Fem.</button>"

$content = $content -replace [regex]::Escape($btnTarget), $btnReplacement

# 2. Inject the HTML block after DHF div ends
# The DHF div ends exactly before "<!-- CUARTA A B (Grup 5) -->"
$divTarget = '            <!-- CUARTA A B (Grup 5) -->'
$divReplacement = $primfContent + "`r`n`r`n" + $divTarget

$content = $content -replace [regex]::Escape($divTarget), $divReplacement

Set-Content $htmlFile $content -Encoding UTF8
Write-Host "Injected PRIMF successfully!"
