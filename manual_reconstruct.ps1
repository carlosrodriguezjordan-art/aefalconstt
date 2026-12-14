$target = "teams.html"
$content = Get-Content $target -Raw -Encoding UTF8

# Function to get the FULL content of a source file
function Get-FileContent($file) {
    if (Test-Path $file) {
        return Get-Content $file -Raw
    }
    return "<!-- $file not found -->"
}

# Source files in order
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
    
    # Simple Cleanup
    $finalContent = $finalContent -replace 'Ã¢â‚¬Â¢', '•'
    $finalContent = $finalContent -replace 'Ã¢â‚¬â„¢', "'"
    $finalContent = $finalContent -replace 'Ã¡', 'á'
    $finalContent = $finalContent -replace 'Ã³', 'ó'
    $finalContent = $finalContent -replace 'Ãº', 'ú'
    $finalContent = $finalContent -replace 'Ã©', 'é'
    $finalContent = $finalContent -replace 'Ã±', 'ñ'
    
    Set-Content $target -Value $finalContent -Encoding UTF8
    Write-Host "Manual reconstruction completed."
} else {
    Write-Host "Markers not found. Start: $idxStart, End: $idxEnd"
}
