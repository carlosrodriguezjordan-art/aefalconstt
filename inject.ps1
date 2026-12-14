$html = Get-Content -Raw -Encoding UTF8 "teams.html"
$newBlock = Get-Content -Raw -Encoding UTF8 "segb.html"
$startMarker = "<!-- SEGUNDA B (Grup 2) -->"
$endMarker = "<!-- TERCERA A (Grup 1) -->"

$startIndex = $html.IndexOf($startMarker)
$endIndex = $html.IndexOf($endMarker)

if ($startIndex -ge 0 -and $endIndex -ge 0) {
    $newHtml = $html.Substring(0, $startIndex) + $newBlock + "`r`n            " + $html.Substring($endIndex)
    [IO.File]::WriteAllText("$PWD\teams.html", $newHtml, [System.Text.Encoding]::UTF8)
    Write-Host "Success: Injected Segunda B content."
} else {
    Write-Host "Error: Markers not found. Start: $startIndex End: $endIndex"
}
