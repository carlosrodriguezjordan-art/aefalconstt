$files = @("index.html", "teams.html", "coaches.html", "activities.html", "info.html", "login.html")
$baseDir = "c:\Users\acer\.gemini\antigravity\scratch\ae-falcons\"

# 1. Add "Próxima Jornada" link to navbar in all files
foreach ($f in $files) {
    $path = Join-Path $baseDir $f
    if (Test-Path $path) {
        $content = Get-Content $path -Raw
        # Safely insert the next.html link after Inicio
        # Use a regex that matches the Inicio <li> no matter if it has class="active" or not
        $content = $content -replace '(?s)(<li><a href="index\.html"[^>]*>Inicio</a></li>)', "`$1`r`n            <li><a href=`"next.html`">Próxima Jornada</a></li>"
        Set-Content $path $content -Encoding UTF8
    }
}

# 2. Remove "Próximos Partidos Section" from index.html
$indexPath = Join-Path $baseDir "index.html"
$indexContent = Get-Content $indexPath -Raw
$startMarker = "    <!-- Próximos Partidos Section -->"
$endMarker = "    <!-- Values Section -->"

$idxStart = $indexContent.IndexOf($startMarker)
$idxEnd = $indexContent.IndexOf($endMarker)

if ($idxStart -ge 0 -and $idxEnd -gt $idxStart) {
    # Extract the block before and the block after
    $pre = $indexContent.Substring(0, $idxStart)
    $post = $indexContent.Substring($idxEnd)

    $newIndex = $pre + $post
    Set-Content $indexPath $newIndex -Encoding UTF8
    Write-Host "Removed section successfully from index.html"
} else {
    Write-Host "Could not find Próximos Partidos markers."
}

Write-Host "Navbar updated."
