$htmlFile = "c:\Users\acer\.gemini\antigravity\scratch\ae-falcons\teams.html"
$copafFile = "c:\Users\acer\.gemini\antigravity\scratch\ae-falcons\copaf.html"

$content = Get-Content $htmlFile -Raw
$copafContent = Get-Content $copafFile -Raw

# 1. Inject the button after primf
$btnTarget = '<button class="league-btn" onclick="showLeague(event, ''primf'')">Primera División Fem.</button>'
$btnReplacement = $btnTarget + "`r`n                <button class=""league-btn"" onclick=""showLeague(event, 'copaf')"">Copa Catalana Fem.</button>"

$content = $content -replace [regex]::Escape($btnTarget), $btnReplacement

# 2. Inject the HTML block before TERCERA NACIONAL MASCULINA
$divTarget = '            <!-- TERCERA NACIONAL MASCULINA -->'
$divReplacement = $copafContent + "`r`n`r`n" + $divTarget

$content = $content -replace [regex]::Escape($divTarget), $divReplacement

Set-Content $htmlFile $content -Encoding UTF8
Write-Host "Injected COPAF successfully!"
