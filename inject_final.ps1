$html = Get-Content -Path "c:\Users\acer\.gemini\antigravity\scratch\ae-falcons\teams.html" -Raw -Encoding UTF8
$tera = Get-Content -Path "c:\Users\acer\.gemini\antigravity\scratch\ae-falcons\tera.html" -Raw -Encoding UTF8
$terb = Get-Content -Path "c:\Users\acer\.gemini\antigravity\scratch\ae-falcons\terb.html" -Raw -Encoding UTF8
$quaa = Get-Content -Path "c:\Users\acer\.gemini\antigravity\scratch\ae-falcons\quaa.html" -Raw -Encoding UTF8

$startMarker = "<!-- TERCERA A (Grup 1) -->"
$endMarker = "<!-- D. HONOR FEMENINA (Grup 2) -->"

$startIndex = $html.IndexOf($startMarker)
$endIndex = $html.IndexOf($endMarker)

if ($startIndex -ge 0 -and $endIndex -gt $startIndex) {
    $before = $html.Substring(0, $startIndex)
    $after = $html.Substring($endIndex)
    
    $newContent = $before + $tera + "`n`n" + $terb + "`n`n" + $quaa + "`n`n            " + $after
    [IO.File]::WriteAllText("c:\Users\acer\.gemini\antigravity\scratch\ae-falcons\teams.html", $newContent, [System.Text.Encoding]::UTF8)
    Write-Host "Injected successfully!"
} else {
    Write-Host "Markers not found!"
}
