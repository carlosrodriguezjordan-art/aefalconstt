$target = "teams.html"
$content = Get-Content $target -Raw -Encoding UTF8

function Get-FileContent($file) {
    if (Test-Path $file) {
        return Get-Content $file -Raw
    }
    return "<!-- $file not found -->"
}

$files = @(
    "dhf.html",
    "primf.html",
    "copaf.html",
    "termn.html",
    "table_9.html",
    "segb.html",
    "tera.html",
    "terb.html",
    "quaa.html",
    "teams_fixed2.html",
    "vet4b.html"
)

$newLeaguesHtml = ""
foreach ($f in $files) {
    $newLeaguesHtml += Get-FileContent $f
    $newLeaguesHtml += "`n`n"
}

$startMarker = "<!-- LEAGUES_START -->"
$endMarker = "<footer>"

$idxStart = $content.IndexOf($startMarker)
$idxEnd = $content.IndexOf($endMarker)

if ($idxStart -ne -1 -and $idxEnd -ne -1) {
    $headerPart = $content.Substring(0, $idxStart)
    $footerPart = $content.Substring($idxEnd)
    $finalContent = $headerPart + $newLeaguesHtml + $footerPart
    Set-Content $target -Value $finalContent -Encoding UTF8
    Write-Host "Manual reconstruction V2 completed."
} else {
    Write-Host "Markers not found."
}
