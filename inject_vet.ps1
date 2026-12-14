$htmlPath = "c:\Users\acer\.gemini\antigravity\scratch\ae-falcons\teams.html"
$htmlContent = Get-Content -Path $htmlPath -Raw -Encoding UTF8
$vetHtml = Get-Content -Path "c:\Users\acer\.gemini\antigravity\scratch\ae-falcons\vet4b.html" -Raw -Encoding UTF8

# 1. Add button
$oldButton = "<button class=""league-btn"" onclick=""showLeague(event, 'quaab')"">Cuarta A 'B'</button>"
$newButton = "<button class=""league-btn"" onclick=""showLeague(event, 'quaab')"">Cuarta A 'B'</button>`r`n                <button class=""league-btn"" onclick=""showLeague(event, 'vet4b')"">Veteranos 4a 'B'</button>"

$htmlContent = $htmlContent.Replace($oldButton, $newButton)

# 2. Inject div before <script> tag at the bottom
$scriptTag = "            <script>`r`n                function showLeague(event, id) {"

if ($htmlContent.Contains($scriptTag)) {
    $htmlContent = $htmlContent.Replace($scriptTag, $vetHtml + "`r`n" + $scriptTag)
    [IO.File]::WriteAllText($htmlPath, $htmlContent, [System.Text.Encoding]::UTF8)
    Write-Host "Injected successfully!"
} else {
    Write-Host "Could not find script tag."
}
