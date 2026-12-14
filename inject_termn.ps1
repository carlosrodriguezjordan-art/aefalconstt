$htmlPath = "c:\Users\acer\.gemini\antigravity\scratch\ae-falcons\teams.html"
$htmlContent = Get-Content -Path $htmlPath -Raw -Encoding UTF8
$termnHtml = Get-Content -Path "c:\Users\acer\.gemini\antigravity\scratch\ae-falcons\termn.html" -Raw -Encoding UTF8

# 1. Add button exactly between DHF and Preferente
$oldButton = "<button class=""league-btn active"" onclick=""showLeague(event, 'dhf')"">D. Honor Femenina</button>`r`n                <button class=""league-btn"" onclick=""showLeague(event, 'pref')"">Preferente</button>"
$newButton = "<button class=""league-btn active"" onclick=""showLeague(event, 'dhf')"">D. Honor Femenina</button>`r`n                <button class=""league-btn"" onclick=""showLeague(event, 'termn')"">Tercera Nacional Masc.</button>`r`n                <button class=""league-btn"" onclick=""showLeague(event, 'pref')"">Preferente</button>"

if ($htmlContent.Contains($oldButton)) {
    $htmlContent = $htmlContent.Replace($oldButton, $newButton)
    Write-Host "Button injected."
} else {
    Write-Host "Could not find exactly the button sequence with carriage returns. Attempting another replace..."
    $oldButton2 = "<button class=""league-btn active"" onclick=""showLeague(event, 'dhf')"">D. Honor Femenina</button>`n                <button class=""league-btn"" onclick=""showLeague(event, 'pref')"">Preferente</button>"
    $newButton2 = "<button class=""league-btn active"" onclick=""showLeague(event, 'dhf')"">D. Honor Femenina</button>`n                <button class=""league-btn"" onclick=""showLeague(event, 'termn')"">Tercera Nacional Masc.</button>`n                <button class=""league-btn"" onclick=""showLeague(event, 'pref')"">Preferente</button>"
    $htmlContent = $htmlContent.Replace($oldButton2, $newButton2)
}


# 2. Inject div before <!-- PREFERENTE (Grup 1) --> (line 61)
$prefTag = "            <!-- PREFERENTE (Grup 1) -->"

if ($htmlContent.Contains($prefTag)) {
    $htmlContent = $htmlContent.Replace($prefTag, $termnHtml + "`r`n" + $prefTag)
    [IO.File]::WriteAllText($htmlPath, $htmlContent, [System.Text.Encoding]::UTF8)
    Write-Host "Injected DIV successfully!"
} else {
    Write-Host "Could not find PREFERENTE tag."
}
